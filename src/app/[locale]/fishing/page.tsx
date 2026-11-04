import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FishingView } from "@/components/fishing-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

const meta = {
  en: {
    title: "VWORLD Fishing Games Malaysia | Arcade Shooting Guide",
    description:
      "Arcade fishing games for readers in Malaysia: cannons, targets and underwater scenes. Not outdoor fishing. No title list is invented. 18+.",
  },
  zh: {
    title: "马来西亚捕鱼游戏｜VWORLD 街机捕鱼",
    description:
      "给马来西亚读者的线上捕鱼：炮台、目标和水下场景。这不是户外钓鱼。不编造游戏清单。仅限 18 岁以上。",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.fishing, meta[locale].title, meta[locale].description);
}

export default async function FishingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <FishingView locale={locale} dict={getDictionary(locale)} />;
}
