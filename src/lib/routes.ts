import { localeMeta, locales, type Locale } from "@/i18n/locales";
import type { EditorialKey } from "@/i18n/types";
import { absoluteUrl } from "@/lib/site";

export const pagePaths = {
  home: "",
  about: "/about",
  topLists: "/top-lists",
  sports: "/sports",
  games: "/games",
  slots: "/slots",
  live: "/live",
  fishing: "/fishing",
  fastGames: "/fast-games",
  promotions: "/promotions",
  vip: "/vip",
  lottery: "/lottery",
  getStarted: "/get-started",
  download: "/download",
  news: "/news",
  faq: "/faq",
  contact: "/contact",
  responsible: "/responsible-gaming",
  privacy: "/privacy",
  terms: "/terms",
  security: "/security",
} as const;

export const editorialPaths: Record<EditorialKey, string> = {
  about: pagePaths.about,
  topLists: pagePaths.topLists,
  sports: pagePaths.sports,
  games: pagePaths.games,
  lottery: pagePaths.lottery,
  getStarted: pagePaths.getStarted,
  download: pagePaths.download,
  contact: pagePaths.contact,
  responsible: pagePaths.responsible,
  privacy: pagePaths.privacy,
  terms: pagePaths.terms,
  security: pagePaths.security,
};

export function localePath(locale: Locale, path: string): string {
  return path ? `/${locale}${path}` : `/${locale}`;
}

export function articlePath(slug: string): string {
  return `${pagePaths.news}/${slug}`;
}

export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};

  for (const locale of locales) {
    languages[localeMeta[locale].hreflang] = absoluteUrl(localePath(locale, path));
  }

  languages["x-default"] = absoluteUrl(localePath("en", path));
  return languages;
}

export const sitemapEntries: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: pagePaths.home, priority: 1, changeFrequency: "weekly" },
  { path: pagePaths.about, priority: 0.8, changeFrequency: "monthly" },
  { path: pagePaths.topLists, priority: 0.7, changeFrequency: "weekly" },
  { path: pagePaths.sports, priority: 0.8, changeFrequency: "weekly" },
  { path: pagePaths.games, priority: 0.8, changeFrequency: "weekly" },
  { path: pagePaths.slots, priority: 0.8, changeFrequency: "weekly" },
  { path: pagePaths.live, priority: 0.8, changeFrequency: "weekly" },
  { path: pagePaths.fishing, priority: 0.7, changeFrequency: "weekly" },
  { path: pagePaths.fastGames, priority: 0.7, changeFrequency: "weekly" },
  { path: pagePaths.promotions, priority: 0.7, changeFrequency: "weekly" },
  { path: pagePaths.vip, priority: 0.6, changeFrequency: "monthly" },
  { path: pagePaths.lottery, priority: 0.8, changeFrequency: "weekly" },
  { path: pagePaths.getStarted, priority: 0.9, changeFrequency: "monthly" },
  { path: pagePaths.download, priority: 0.8, changeFrequency: "weekly" },
  { path: pagePaths.news, priority: 0.7, changeFrequency: "weekly" },
  { path: pagePaths.faq, priority: 0.6, changeFrequency: "monthly" },
  { path: pagePaths.contact, priority: 0.5, changeFrequency: "monthly" },
  { path: pagePaths.responsible, priority: 0.6, changeFrequency: "monthly" },
  { path: pagePaths.privacy, priority: 0.3, changeFrequency: "monthly" },
  { path: pagePaths.terms, priority: 0.3, changeFrequency: "monthly" },
  { path: pagePaths.security, priority: 0.5, changeFrequency: "monthly" },
];
