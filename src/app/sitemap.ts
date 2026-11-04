import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { locales } from "@/i18n/locales";
import { articlePath, languageAlternates, localePath, sitemapEntries } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

const updated = new Date("2026-11-03T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...sitemapEntries.map((entry) => entry.path), ...articles.map((article) => articlePath(article.slug))];

  return locales.flatMap((locale) =>
    paths.map((path) => {
      const entry = sitemapEntries.find((item) => item.path === path);
      return {
        url: absoluteUrl(localePath(locale, path)),
        lastModified: updated,
        changeFrequency: entry?.changeFrequency ?? "monthly",
        priority: entry?.priority ?? 0.6,
        alternates: { languages: languageAlternates(path) },
      };
    }),
  );
}
