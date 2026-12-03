/**
 * digital-tools-seo.mjs
 *
 * Keyword-researched SEO records (14 FAQs each) for all /digitaltools/ pages
 * across every supported language (en, ja, ru, ko, es, ar).
 */

import { EN_TOOLS } from "./digital-seo/en.mjs";
import { JA_TOOLS } from "./digital-seo/ja.mjs";
import { RU_TOOLS } from "./digital-seo/ru.mjs";
import { KO_TOOLS } from "./digital-seo/ko.mjs";
import { ES_TOOLS } from "./digital-seo/es.mjs";
import { AR_TOOLS } from "./digital-seo/ar.mjs";

const ORIGIN = "https://instacalc.in";

/** hreflang value per locale, matching the legacy pages. */
const HREFLANG = { en: "en-IN", us: "en-US", ja: "ja", ru: "ru", ko: "ko", es: "es", ar: "ar" };

const HOME_LABEL = {
  en: "Home",
  ja: "ホーム",
  ru: "Главная",
  ko: "홈",
  es: "Inicio",
  ar: "الرئيسية",
};

const CURRENCY = {
  en: "INR",
  ja: "JPY",
  ru: "RUB",
  ko: "KRW",
  es: "EUR",
  ar: "SAR",
};

/**
 * The URL of each tool in every language. Alternates are built from this map,
 * so every page in a family emits the exact same reciprocal hreflang cluster.
 */
const FAMILIES = {
  wordcounter: {
    en: "digitaltools/wordcounter.html",
    ja: "ja/digitaltools/wordcounter.html",
    ru: "ru/digitaltools/wordcounter.html",
    ko: "ko/digitaltools/wordcounter.html",
    es: "es/digitaltools/contador-de-palabras.html",
    ar: "ar/digitaltools/wordcounter.html",
  },
  charactercounter: {
    en: "digitaltools/charactercounter.html",
    ja: "ja/digitaltools/charactercounter.html",
    ru: "ru/digitaltools/charactercounter.html",
    ko: "ko/digitaltools/charactercounter.html",
    es: "es/digitaltools/contador-de-caracteres.html",
    ar: "ar/digitaltools/charactercounter.html",
  },
  caseconverter: {
    en: "digitaltools/caseconverter.html",
    ja: "ja/digitaltools/caseconverter.html",
    ru: "ru/digitaltools/caseconverter.html",
    ko: "ko/digitaltools/caseconverter.html",
    es: "es/digitaltools/convertidor-mayusculas-minusculas.html",
    ar: "ar/digitaltools/caseconverter.html",
  },
  removeduplicatelines: {
    en: "digitaltools/removeduplicatelines.html",
    ja: "ja/digitaltools/removeduplicatelines.html",
    ru: "ru/digitaltools/removeduplicatelines.html",
    ko: "ko/digitaltools/removeduplicatelines.html",
    es: "es/digitaltools/eliminar-lineas-duplicadas.html",
    ar: "ar/digitaltools/removeduplicatelines.html",
  },
  sentencecounter: {
    en: "digitaltools/sentencecounter.html",
    ja: "ja/digitaltools/sentencecounter.html",
    ru: "ru/digitaltools/sentencecounter.html",
    ko: "ko/digitaltools/sentencecounter.html",
    es: "es/digitaltools/contador-de-oraciones.html",
    ar: "ar/digitaltools/sentencecounter.html",
  },
  passwordgenerator: {
    en: "digitaltools/passwordgenerator.html",
    ja: "ja/digitaltools/passwordgenerator.html",
    ru: "ru/digitaltools/passwordgenerator.html",
    ko: "ko/digitaltools/passwordgenerator.html",
    es: "es/digitaltools/generador-de-contrasenas.html",
    ar: "ar/digitaltools/passwordgenerator.html",
  },
  loremipsumgenerator: {
    en: "digitaltools/loremipsumgenerator.html",
    ja: "ja/digitaltools/loremipsumgenerator.html",
    ru: "ru/digitaltools/loremipsumgenerator.html",
    ko: "ko/digitaltools/loremipsumgenerator.html",
    es: "es/digitaltools/generador-lorem-ipsum.html",
    ar: "ar/digitaltools/loremipsumgenerator.html",
  },
};

function alternatesFor(tool) {
  const family = tool.family ? FAMILIES[tool.family] : null;
  if (!family) {
    const url = `${ORIGIN}/${tool.slug}`;
    return [
      { hreflang: "en-IN", href: url },
      { hreflang: "x-default", href: url },
    ];
  }
  const alternates = Object.entries(family).map(([locale, slug]) => ({
    hreflang: HREFLANG[locale],
    href: `${ORIGIN}/${slug}`,
  }));
  alternates.push({ hreflang: "x-default", href: `${ORIGIN}/${family.en}` });
  return alternates;
}

/**
 * Writes the authored digital-tool records into the page map. Every record here
 * is generated from this module — none is extracted from legacy HTML — so a run
 * replaces them outright and pairs all 7 tools across all 6 languages.
 */
export function applyDigitalTools(pages) {
  const allTools = [
    ...EN_TOOLS,
    ...JA_TOOLS,
    ...RU_TOOLS,
    ...KO_TOOLS,
    ...ES_TOOLS,
    ...AR_TOOLS,
  ];

  for (const tool of allTools) {
    const locale = tool.locale ?? "en";
    const url = `${ORIGIN}/${tool.slug}`;
    const name = tool.title.split(/\s+[—｜]\s+|\s+—\s+|\s+｜\s+|｜/)[0].trim();
    const homeUrl = locale === "en" ? `${ORIGIN}/` : `${ORIGIN}/${locale}/`;

    pages[tool.slug] = {
      path: `/${tool.slug}`,
      locale,
      canonical: tool.slug,
      canonicalMismatch: false,
      title: tool.title,
      description: tool.description,
      keywords: tool.keywords,
      h1: tool.h1,
      themeColor: "#0284c7",
      ogTitle: tool.title,
      ogImage: `${ORIGIN}/instatheme.webp`,
      alternates: alternatesFor(tool),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name,
          url,
          description: tool.description,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "All",
          browserRequirements: "Requires JavaScript. Requires HTML5.",
          inLanguage: HREFLANG[locale] ?? "en-IN",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: CURRENCY[locale] ?? "INR",
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: HOME_LABEL[locale] ?? "Home", item: homeUrl },
            { "@type": "ListItem", position: 2, name, item: url },
          ],
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tool.faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        },
      ],
      bytes: 24000,
      source: tool.slug,
    };
  }
}
