import type { Locale } from "@/config/site";

const TAGS: Record<Locale, string> = {
  en: "en-IN",
  us: "en-US",
  ja: "ja-JP",
  ru: "ru-RU",
  ko: "ko-KR",
  es: "es-ES",
  // Force Western digits: the tools mix Arabic prose with Latin counts.
  ar: "ar-u-nu-latn",
};

/** Locale-aware integer formatting, so 1,234 in English is 1 234 in Russian. */
export function numberFormat(locale: Locale, digits = 0): Intl.NumberFormat {
  return new Intl.NumberFormat(TAGS[locale] ?? TAGS.en, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Russian needs three forms: 1 слово, 2 слова, 5 слов. */
export function ruPlural(n: number, forms: [string, string, string]): string {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (last === 1) return forms[0];
  if (last > 1 && last < 5) return forms[1];
  return forms[2];
}
