import type { Metadata } from "next";
import { localeMeta, type Locale } from "@/i18n/locales";
import { languageAlternates, localePath } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const canonical = localePath(locale, path);

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      alternateLocale: locale === "en" ? [localeMeta.zh.ogLocale] : [localeMeta.en.ogLocale],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
