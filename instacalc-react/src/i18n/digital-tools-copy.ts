import type { Locale } from "@/config/site";
import { en } from "./digital/en";
import { ja } from "./digital/ja";
import { ru } from "./digital/ru";
import { ko } from "./digital/ko";
import { es } from "./digital/es";
import { ar } from "./digital/ar";
import type { DigitalCopy } from "./digital/types";

export { numberFormat } from "./digital/format";
export type * from "./digital/types";

const ALL: Record<Locale, DigitalCopy> = { en, us: en, ja, ru, ko, es, ar };

export function digitalCopy(locale: Locale): DigitalCopy {
  return ALL[locale] ?? en;
}
