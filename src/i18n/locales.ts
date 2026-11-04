export const locales = ["en", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { hreflang: string; htmlLang: string; ogLocale: string; label: string; shortLabel: string }
> = {
  en: {
    hreflang: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    label: "English",
    shortLabel: "EN",
  },
  zh: {
    hreflang: "zh-CN",
    htmlLang: "zh-Hans",
    ogLocale: "zh_CN",
    label: "简体中文",
    shortLabel: "中文",
  },
};

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
