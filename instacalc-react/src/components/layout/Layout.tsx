import type { ReactNode } from "react";
import { SiteHeader, type NavLink } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ui } from "@/i18n/ui";
import { useScrolled } from "@/hooks/useScrolled";
import type { Locale } from "@/config/site";
import { pageExists, localeOrRoot } from "@/data/pageExists";

/**
 * Builds the locale's primary navigation.
 *
 * Each link is resolved through `localeOrRoot`: the locale's own page when it
 * exists, otherwise the English original, otherwise dropped. The locales are
 * lopsided — /us/ has no translated About/Contact/Privacy, /ko/ has no
 * homepage of its own — so a nav built from `/${locale}/<file>` alone shipped
 * links to pages that were never built. Those were the hard 404s the crawl
 * reported on every localised page.
 *
 * Serving the English page is the existing convention for root-only content
 * (the footer already sends every locale's visitor to the English Terms and
 * Delete Account), so the chrome now follows one rule rather than two.
 */
export function buildNav(locale: Locale): NavLink[] {
  const t = ui(locale);
  const home = localeHome(locale);

  // Category links tailored per regional edition for clear AdSense category navigation
  const categoryLinks: Record<Locale, NavLink[]> = {
    en: [
      { href: "/#financial", label: "Financial" },
      { href: "/#date-time", label: "Date & Time" },
      { href: "/#more-tools", label: "Math & Tools" },
      { href: "/#digital", label: "Digital Tools" },
    ],
    us: [
      { href: "/us/#retirement", label: "Retirement" },
      { href: "/us/#investing", label: "Investing" },
      { href: "/us/#money", label: "Loans & Tax" },
    ],
    ja: [
      { href: "/ja/#japan-tax", label: "税金・給与" },
      { href: "/ja/#japan-invest", label: "NISA・投資" },
      { href: "/ja/#japan-life", label: "生活・日付" },
    ],
    ru: [
      { href: "/ru/#ru-finance", label: "Финансы" },
      { href: "/ru/#ru-construction", label: "Строительство" },
      { href: "/ru/#ru-time", label: "Время" },
    ],
    ko: [
      { href: "/ko/#salary-tax", label: "급여·세금" },
      { href: "/ko/#real-estate-loan", label: "부동산·대출" },
      { href: "/ko/#finance-invest", label: "재테크" },
    ],
    es: [
      { href: "/es/#es-finance", label: "Finanzas" },
      { href: "/es/#es-time", label: "Fecha y hora" },
      { href: "/es/#es-geometry", label: "Geometría y obra" },
    ],
    // The Arabic homepage is the legacy RTL edition, whose tools section is #tools.
    ar: [{ href: "/ar/#tools", label: "الأدوات" }],
  };

  const pages: Array<[string, string]> = [
    ["aboutus.html", t.about],
    ["contactus.html", t.contact],
    ["privacypolicy.html", t.privacy],
  ];

  const links: NavLink[] = [{ href: home, label: t.home }];

  // Append functional category links in the header
  if (categoryLinks[locale]) {
    links.push(...categoryLinks[locale]);
  }

  // Append essential trust & policy pages
  for (const [file, label] of pages) {
    const href = localeOrRoot(locale, file);
    if (href) links.push({ href, label });
  }

  return links;
}

/**
 * Home URL for a locale.
 *
 * Locales without a homepage of their own — /ko/ ships three tool pages and no
 * index — fall back to `/`, which always exists. That matches the legacy
 * behaviour, where the Korean pages linked out to the site root rather than to
 * a non-existent `/ko/index.html`.
 */
export function localeHome(locale: Locale): string {
  const home = locale === "en" ? "/" : `/${locale}/`;
  return pageExists(locale, home) ? home : "/";
}

import { CookieBanner } from "@/components/layout/CookieBanner";
import { AdBanner } from "@/components/ads/AdUnits";
import { usePageContext } from "@/app/PageContext";
import { isAdAllowedPath } from "@/config/ads";

export function Layout({
  locale,
  children,
  nav,
}: {
  locale: Locale;
  children: ReactNode;
  nav?: NavLink[];
}) {
  const t = ui(locale);
  const links = nav ?? buildNav(locale);
  const pageCtx = usePageContext();
  const showAds = isAdAllowedPath(pageCtx?.path);
  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <SiteHeader
        locale={locale}
        nav={links}
        homeHref={localeHome(locale)}
        badge={t.regionBadge[locale]}
      />
      <div className={showAds ? "page-ad-shell" : undefined}>
        <main id="main-content" className={showAds ? "page-ad-main" : undefined}>
          {children}
        </main>
        {showAds && (
          <aside className="ad-rail-desktop" aria-label="Advertisement">
            <AdBanner unit="banner160x600" minWidth={1200} />
          </aside>
        )}
      </div>
      <SiteFooter locale={locale} nav={links} />
      <BackToTop label={t.backToTop} />
      <CookieBanner locale={locale} />

    </>
  );
}

/**
 * Appears only after the user scrolls, so it never occupies layout space at the
 * top of the page (avoids an unnecessary CLS source).
 */
function BackToTop({ label }: { label: string }) {
  const visible = useScrolled(320);
  return (
    <button
      type="button"
      className={`back-to-top${visible ? " is-visible" : ""}`}
      aria-label={label}
      // Kept in the DOM but out of the tab order until it is actually shown.
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
