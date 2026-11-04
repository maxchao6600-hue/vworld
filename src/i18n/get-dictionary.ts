import { en } from "@/i18n/en";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { zh } from "@/i18n/zh";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  zh,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
