/**
 * build-pages.mjs — prerenders every route to a static HTML file.
 *
 * Two guarantees matter here:
 *  1. Every legacy URL is emitted at exactly the same path, so no ranking is lost.
 *  2. The <head> contains the full SEO set (title, description, canonical,
 *     hreflang, OG, Twitter, JSON-LD) BEFORE any JavaScript runs.
 *
 * Uses react-dom/server (via the SSR bundle built by `vite build --ssr`),
 * including Suspense fallbacks, so lazy() routes still prerender.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, copyFileSync, writeFileSync as wf } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DIST = join(ROOT, "dist");
const SSR_ENTRY = join(ROOT, "dist-ssr", "entry-server.js");
const LEGACY = join(ROOT, "..");

if (!existsSync(SSR_ENTRY)) {
  console.error("[build-pages] missing dist-ssr/entry-server.js — run `npm run build:server` first");
  process.exit(1);
}

const { render } = await import(`file://${SSR_ENTRY.replace(/\\/g, "/")}`);
const seo = JSON.parse(readFileSync(join(ROOT, "src", "data", "seo.generated.json"), "utf8"));
const pages = seo.pages;
const content = JSON.parse(readFileSync(join(ROOT, "src", "data", "content.generated.json"), "utf8"));

// Optional site verification codes for search engines (Bing, Google, Yandex, Naver)
let verifications = { bing: "", google: "", yandex: "", naver: "" };
const verifFile = join(ROOT, "src", "data", "site-verification.json");
if (existsSync(verifFile)) {
  try {
    verifications = { ...verifications, ...JSON.parse(readFileSync(verifFile, "utf8")) };
  } catch {}
}

const ORIGIN = "https://instacalc.in";
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Reads the built CSS so it can be inlined (critical CSS = no render block). */
function readCss() {
  const assets = join(DIST, "assets");
  if (!existsSync(assets)) return "";
  return readdirSync(assets)
    .filter((f) => f.endsWith(".css"))
    .map((f) => readFileSync(join(assets, f), "utf8"))
    .join("\n");
}

/** Finds the built JS entry so the page can hydrate. */
function findEntryScript() {
  const html = join(DIST, "index.html");
  if (existsSync(html)) {
    const m = readFileSync(html, "utf8").match(/<script[^>]*src="([^"]+)"[^>]*><\/script>/);
    if (m) return m[1];
  }
  const assets = join(DIST, "assets");
  if (existsSync(assets)) {
    const js = readdirSync(assets).filter((f) => f.endsWith(".js") && f.startsWith("main-"));
    if (js.length) return `/assets/${js[0]}`;
  }
  return "";
}

function buildHead(page, css, entry, body, opts = {}) {
  // `marker` writes data-page on <html>. The 404 document uses it so the client
  // renders the NotFound page even though the address bar shows the URL that
  // was actually requested (see App.tsx).
  const marker = opts.marker ? ` data-page="${esc(opts.marker)}"` : "";
  // Emit the page's OWN url as canonical. 24 legacy pages declared a canonical
  // pointing at a different page (e.g. every /ru/ page pointed at its English
  // twin) even though they carried distinct translated titles and a matching
  // hreflang — self-referencing canonicals are the correct signal and keep
  // those locales indexed.
  const canonical = `${ORIGIN}${page.path === "/" ? "/" : page.path}`;
  const alternates = (page.alternates ?? [])
    .map((a) => `<link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}">`)
    .join("\n  ");

  // JSON-LD with WebApplication and BreadcrumbList rich schemas
  const allJsonLd = [...(page.jsonLd ?? [])];
  const hasApp = allJsonLd.some((j) => j && (j["@type"] === "WebApplication" || j["@type"] === "SoftwareApplication"));
  if (!hasApp && /calculator|calculadora|conversor|tax|interest|pay|dsr|isa|pension|benefit/.test(page.path)) {
    allJsonLd.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: (page.ogTitle ?? page.title).split(/\s+[|\-–—]\s+/)[0].trim(),
      url: canonical,
      description: page.description,
      applicationCategory: "FinanceApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: page.locale === "ko" ? "KRW" : page.locale === "ja" ? "JPY" : page.locale === "us" ? "USD" : page.locale === "ru" ? "RUB" : page.locale === "es" ? "EUR" : "INR",
      },
    });
  }
  const hasBreadcrumb = allJsonLd.some((j) => j && j["@type"] === "BreadcrumbList");
  if (!hasBreadcrumb && page.path !== "/" && !page.path.endsWith("/")) {
    allJsonLd.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: page.locale === "ko" ? "홈" : page.locale === "ja" ? "ホーム" : page.locale === "ru" ? "Главная" : page.locale === "es" ? "Inicio" : "Home",
          item: `${ORIGIN}${page.locale === "en" ? "/" : `/${page.locale}/`}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: (page.ogTitle ?? page.title).split(/\s+[|\-–—]\s+/)[0].trim(),
          item: canonical,
        },
      ],
    });
  }

  const jsonLd = allJsonLd
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`)
    .join("\n  ");

  // The single SEO record this page needs, inlined for the client. Only the
  // fields the runtime actually reads are included — the 475 kB dataset stays
  // on the server.
  const inline = {
    path: page.path,
    locale: page.locale,
    title: page.title,
    description: page.description,
    keywords: page.keywords ?? "",
    h1: page.h1 ?? "",
    themeColor: page.themeColor ?? "#0284c7",
    ogTitle: page.ogTitle ?? "",
    ogImage: page.ogImage ?? "",
    alternates: page.alternates ?? [],
    jsonLd: page.jsonLd ?? [],
    canonical: page.path === "/" ? "/" : page.path,
    canonicalMismatch: false,
    bytes: page.bytes ?? 0,
    source: page.source ?? page.path,
  };
  const inlineSeo = `<script id="ic-seo" type="application/json">${JSON.stringify(inline).replace(/</g, "\\u003c")}</script>`;

  // Prose pages also carry their extracted copy inline, so the browser never
  // needs the full content dataset. Content keys mirror the legacy folder
  // layout ("ja/privacy.html"), so derive the key from the page path directly.
  const fileName = page.path.split("/").pop() ?? "";
  const localeDir = page.path.split("/").slice(1, -1).join("/");
  const prose = content[localeDir ? `${localeDir}/${fileName}` : fileName];
  const inlineContent = prose
    ? `<script id="ic-content" type="application/json">${JSON.stringify(prose).replace(/</g, "\\u003c")}</script>`
    : "";

  // Only the explicitly-known duplicates are noindex. `canonicalMismatch`
  // records the LEGACY markup, where /ru/ and /ko/ pages pointed at their
  // English twins; those canonicals are now self-referencing because the pages
  // carry genuinely translated content, so they must stay indexable.
  const DUPLICATE_SOURCES = new Set([
    "coumpoundinterest.html",
    "moretools/coumpoundinterest.html",
    "cargcalculator.html",
    "deleteaccountverse.html",
    "delete-account.html",
    "delete-account-verse.html",
    "ja/delete-account.html",
    "agecalculator.html",
  ]);
  const robots = opts.noindex
    ? "noindex,follow"
    : DUPLICATE_SOURCES.has(page.source)
      ? "noindex,follow"
      : "index,follow";

  const htmlLang =
    page.locale === "en"
      ? "en-IN"
      : page.locale === "us"
      ? "en-US"
      : page.locale === "ja"
      ? "ja"
      : page.locale === "ko"
      ? "ko"
      : page.locale === "ru"
      ? "ru"
      : page.locale === "es"
      ? "es"
      : page.locale === "ar"
      ? "ar"
      : "en";

  // Arabic is the only right-to-left edition; the direction belongs on <html>
  // so it is in place before any CSS or JavaScript runs.
  const htmlDir = page.locale === "ar" ? ' dir="rtl"' : "";

  // AdSense is disabled; monetization is handled by in-app ad units on non-excluded pages.
  const adsenseTag = "";

  const bingCode = process.env.BING_SITE_VERIFICATION || process.env.MSVALIDATE_01 || verifications.bing;
  const googleCode = process.env.GOOGLE_SITE_VERIFICATION || verifications.google;
  const yandexCode = process.env.YANDEX_SITE_VERIFICATION || verifications.yandex;
  const naverCode = process.env.NAVER_SITE_VERIFICATION || verifications.naver;

  const verificationTags = [
    bingCode ? `<meta name="msvalidate.01" content="${esc(bingCode)}">` : "",
    googleCode ? `<meta name="google-site-verification" content="${esc(googleCode)}">` : "",
    yandexCode ? `<meta name="yandex-verification" content="${esc(yandexCode)}">` : "",
    naverCode ? `<meta name="naver-site-verification" content="${esc(naverCode)}">` : "",
  ].filter(Boolean).join("\n  ");

  return `<!doctype html>
<html lang="${htmlLang}"${htmlDir}${marker}>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  ${page.keywords ? `<meta name="keywords" content="${esc(page.keywords)}">` : ""}
  <meta name="author" content="InstaCalc">
  <meta name="robots" content="${robots}">
  ${verificationTags ? `${verificationTags}` : ""}${adsenseTag}
  <meta name="theme-color" content="${esc(page.themeColor ?? "#0284c7")}">
  <link rel="canonical" href="${esc(canonical)}">
  ${alternates}
  <meta property="og:title" content="${esc(page.ogTitle ?? page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(page.ogImage ?? `${ORIGIN}/instatheme.webp`)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:site_name" content="InstaCalc">
  <meta property="og:locale" content="${esc(page.ogLocale ?? (page.locale === "us" ? "en_US" : page.locale === "ja" ? "ja_JP" : page.locale === "ko" ? "ko_KR" : page.locale === "ru" ? "ru_RU" : page.locale === "es" ? "es_ES" : page.locale === "ar" ? "ar_SA" : "en_IN"))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.ogTitle ?? page.title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${esc(page.ogImage ?? `${ORIGIN}/instatheme.webp`)}">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/webp" href="/favicon.webp">
  <link rel="manifest" href="/manifest.json">
  ${jsonLd}
  <style>${css}</style>
</head>
<body>
  <div id="root">${body}</div>
  ${inlineSeo}
  ${inlineContent}
  <script type="module" src="${entry}"></script>
  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
    import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
    try {
      const firebaseConfig = {
        apiKey: "AIzaSyBoHOL_ZoQOpsrNBIFwEqKzTZtXDOUDrEc",
        authDomain: "instacalc-40640.firebaseapp.com",
        projectId: "instacalc-40640",
        storageBucket: "instacalc-40640.firebasestorage.app",
        messagingSenderId: "720029503645",
        appId: "1:720029503645:web:2e9e1ea8532bc2fe6c4474",
        measurementId: "G-J0ZWXR3T5P"
      };
      const app = initializeApp(firebaseConfig);
      const analytics = getAnalytics(app);
      window.__FIREBASE_APP__ = app;
      window.__FIREBASE_ANALYTICS__ = analytics;
      window.__FIREBASE_LOG_EVENT__ = logEvent;
    } catch (e) {
      /* offline / adblock fallback */
    }
  </script>
</body>
</html>`;
}

const css = readCss();
const entry = findEntryScript();

let written = 0;
let failed = 0;
for (const [source, page] of Object.entries(pages)) {
  // Preserve the legacy file layout exactly: /foo.html stays /foo.html,
  // and a directory index (/ja/) is written as ja/index.html.
  const rel = page.path === "/" ? "index.html" : page.path.endsWith("/") ? `${page.path}index.html` : page.path;
  const out = join(DIST, rel.replace(/^\//, ""));
  mkdirSync(dirname(out), { recursive: true });
  try {
    const body = await render(page.path);
    wf(out, buildHead(page, css, entry, body), "utf8");
    written++;
  } catch (err) {
    failed++;
    console.error(`[build-pages] FAILED ${page.path}: ${err.message}`);
  }
}

console.log(`[build-pages] prerendered ${written} pages -> dist/${failed ? ` (${failed} failed)` : ""}`);
if (failed) process.exitCode = 1;

// --- static assets that must ship for SEO and monetisation -----------------
const ROOT_ASSETS = ["robots.txt", "ads.txt", "app-ads.txt", "CNAME", "favicon.ico", "favicon.webp", "logo.png", "instatheme.webp", "BingSiteAuth.xml"];
for (const f of ROOT_ASSETS) {
  const src = join(LEGACY, f);
  if (existsSync(src)) copyFileSync(src, join(DIST, f));
}
const PUBLIC_DIR = join(ROOT, "public");
if (existsSync(PUBLIC_DIR)) {
  for (const f of readdirSync(PUBLIC_DIR)) {
    copyFileSync(join(PUBLIC_DIR, f), join(DIST, f));
  }
}
if (existsSync(join(LEGACY, "images"))) {
  mkdirSync(join(DIST, "images"), { recursive: true });
  for (const f of readdirSync(join(LEGACY, "images"))) {
    copyFileSync(join(LEGACY, "images", f), join(DIST, "images", f));
  }
}

// --- Arabic edition -------------------------------------------------------
// The Arabic pages are a standalone static edition, not part of the React SEO
// dataset. Copy the whole folder and the root assets it loads into dist so
// GitHub Pages serves /ar/ instead of its 404 document.
function copyDirRecursive(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    const from = join(src, entry);
    const to = join(dest, entry);
    if (statSync(from).isDirectory()) copyDirRecursive(from, to);
    else copyFileSync(from, to);
  }
}

const AR_DIR = join(LEGACY, "ar");
if (!existsSync(AR_DIR)) {
  console.error("[build-pages] ERROR: ../ar is missing. The Arabic edition must be tracked in git so the Pages build can include it.");
  process.exit(1);
}
copyDirRecursive(AR_DIR, join(DIST, "ar"));
console.log("[build-pages] copied Arabic edition -> dist/ar");

const ARABIC_ROOT_ASSETS = [
  "ar-engines.js",
  "ar-tafqeet.js",
  "instacalc-core.css",
  "instacalc-rtl.css",
  "currency-manager.js",
  "language-dialog.js",
  "fullscreen-mode.js",
];
const missingArabicAssets = ARABIC_ROOT_ASSETS.filter((f) => !existsSync(join(LEGACY, f)));
if (missingArabicAssets.length > 0) {
  console.error(`[build-pages] ERROR: missing Arabic assets: ${missingArabicAssets.join(", ")}`);
  process.exit(1);
}
for (const f of ARABIC_ROOT_ASSETS) {
  copyFileSync(join(LEGACY, f), join(DIST, f));
}
console.log(`[build-pages] copied ${ARABIC_ROOT_ASSETS.length} Arabic root assets`);

// 404 for GitHub Pages.
//
// This used to be a byte-for-byte copy of index.html, which shipped the
// HOMEPAGE's prerendered markup. GitHub Pages serves this file for any unmatched
// URL while the address bar still shows the requested path, so the client
// resolved a different route and hydration failed (React error #418) on every
// 404 hit. Prerender the real NotFound page instead and mark the document with
// `data-page="404"` so the client renders the same component regardless of the
// URL that was requested. Marked noindex so it never enters the index.
{
  const notFound = {
    path: "/404.html",
    locale: "en",
    source: "404.html",
    title: "Page not found | InstaCalc",
    description: "The page you are looking for is unavailable.",
    keywords: "",
    h1: "Page not found",
    themeColor: "#0284c7",
    ogTitle: "Page not found | InstaCalc",
    ogImage: "",
    alternates: [],
    jsonLd: [],
    bytes: 0,
    canonicalMismatch: false,
  };
  try {
    const body = await render("/404.html");
    const html = buildHead(notFound, css, entry, body, { noindex: true, marker: "404" });
    wf(join(DIST, "404.html"), html, "utf8");
  } catch (err) {
    console.error(`[build-pages] FAILED 404.html: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("[build-pages] copied robots.txt, ads.txt, app-ads.txt, CNAME, favicons, images");

// --- Legacy Spanish redirect stubs ---
const SPANISH_REDIRECTS = [
  ["es/emicalculator.html", "/es/calculadora-prestamos.html", "Calculadora de Préstamos"],
  ["es/gstcalculator.html", "/es/calculadora-iva.html", "Calculadora de IVA"],
  ["es/fdcalculator.html", "/es/calculadora-deposito-plazo-fijo.html", "Calculadora de Depósito a Plazo Fijo"],
  ["es/rdcalculator.html", "/es/calculadora-ahorro-programado.html", "Calculadora de Ahorro Programado"],
  ["es/sipcalculator.html", "/es/calculadora-inversion-mensual.html", "Calculadora de Inversión Mensual"],
  ["es/sipcalculatorlumpsump.html", "/es/calculadora-inversion-suma-global.html", "Calculadora de Inversión de Suma Global"],
  ["es/swpcalculator.html", "/es/calculadora-retiro-sistematico.html", "Calculadora de Retiro Sistemático (SWP)"],
  ["es/compoundinterest.html", "/es/calculadora-interes-compuesto.html", "Calculadora de Interés Compuesto"],
  ["es/simpleinterestcalculator.html", "/es/calculadora-interes-simple.html", "Calculadora de Interés Simple"],
  ["es/mortgage-calculator.html", "/es/calculadora-hipoteca.html", "Calculadora de Hipoteca y Amortización"],
  ["es/cagrcalculator.html", "/es/calculadora-cagr.html", "Calculadora CAGR de Crecimiento Anual"],
  ["es/mutualfundreturncalculator.html", "/es/calculadora-fondos-inversion.html", "Calculadora de Fondos de Inversión"],
  ["es/retirementcalculator.html", "/es/calculadora-jubilacion.html", "Calculadora de Jubilación y Pensión"],
  ["es/fire-calculator.html", "/es/calculadora-fire.html", "Calculadora FIRE de Independencia Financiera"],
  ["es/duration/agecalculator.html", "/es/calculadora-edad.html", "Calculadora de Edad Exacta"],
  ["es/catagecalculator.html", "/es/calculadora-edad-gatos.html", "Calculadora de Edad de Gatos"],
  ["es/duration/birthdaycalculator.html", "/es/calculadora-cumpleanos.html", "Calculadora de Cumpleaños"],
  ["es/duration/dayscalculator.html", "/es/calculadora-dias-entre-fechas.html", "Calculadora de Días Entre Fechas"],
  ["es/duration/weekcalculator.html", "/es/calculadora-semanas.html", "Calculadora de Semanas"],
  ["es/duration/hourcalculator.html", "/es/calculadora-horas-trabajo.html", "Calculadora de Horas Trabajadas"],
  ["es/duration/minutes-hourscalculator.html", "/es/calculadora-minutos-a-horas.html", "Calculadora de Minutos a Horas"],
  ["es/duration/timezonecalculator.html", "/es/calculadora-zona-horaria.html", "Conversor de Zona Horaria"],
  ["es/moretools/trianglecalculator.html", "/es/calculadora-triangulos.html", "Calculadora de Triángulos"],
  ["es/moretools/diagonalcalculator.html", "/es/calculadora-diagonal.html", "Calculadora de Diagonal"],
  ["es/moretools/trignometrycalculator.html", "/es/calculadora-trigonometria.html", "Calculadora de Trigonometría"],
  ["es/moretools/concretecalculator.html", "/es/calculadora-hormigon-concreto.html", "Calculadora de Hormigón y Concreto"],
  ["es/gallontolitercalculator.html", "/es/calculadora-galon-a-litro.html", "Conversor de Galones a Litros"],
];

for (const [oldRel, newPath, title] of SPANISH_REDIRECTS) {
  const target = join(DIST, oldRel);
  mkdirSync(dirname(target), { recursive: true });
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Redirigiendo a ${title}...</title>
  <meta http-equiv="refresh" content="0; url=${newPath}">
  <link rel="canonical" href="https://instacalc.in${newPath}">
  <meta name="robots" content="noindex, follow">
  <script>window.location.replace("${newPath}");</script>
</head>
<body>
  <p>Redirigiendo a <a href="${newPath}">${title}</a>...</p>
</body>
</html>`;
  wf(target, html, "utf8");
}
console.log(`[build-pages] emitted ${SPANISH_REDIRECTS.length} legacy Spanish redirect stubs`);

const ENGLISH_REDIRECTS = [
  ["duration/datecalculator.html", "/duration/dayscalculator.html", "Days Calculator"],
  ["duration/daycountercalculator.html", "/duration/dayscalculator.html", "Days Calculator"],
  ["duration/timecountercalculator.html", "/duration/hourcalculator.html", "Hours Calculator"],
  ["salarycalculator.html", "/incometaxcalculator.html", "Income Tax Calculator"],
  ["about.html", "/aboutus.html", "About InstaCalc"],
  ["contact.html", "/contactus.html", "Contact InstaCalc"],
  ["privacy-policy.html", "/privacypolicy.html", "Privacy Policy"],
  ["ko/terms.html", "/terms.html", "Terms & Conditions"],
];

for (const [oldRel, newPath, title] of ENGLISH_REDIRECTS) {
  const target = join(DIST, oldRel);
  mkdirSync(dirname(target), { recursive: true });
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Redirecting to ${title}...</title>
  <meta http-equiv="refresh" content="0; url=${newPath}">
  <link rel="canonical" href="https://instacalc.in${newPath}">
  <meta name="robots" content="noindex, follow">
  <script>window.location.replace("${newPath}");</script>
</head>
<body>
  <p>Redirecting to <a href="${newPath}">${title}</a>...</p>
</body>
</html>`;
  wf(target, html, "utf8");
}
console.log(`[build-pages] emitted ${ENGLISH_REDIRECTS.length} legacy English redirect stubs`);
