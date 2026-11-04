import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FastView } from "@/components/fast-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

const meta = {
  en: {
    title: "VWORLD Fast Games Malaysia | Dice, Cards and Wheels",
    description:
      "Short-round casino games for readers in Malaysia: dice, cards, wheels and numbers. Scene art is illustrative. No launched title is named. 18+.",
  },
  zh: {
    title: "VWORLD 快速游戏｜马来西亚短局玩法",
    description:
      "给马来西亚读者的短局：骰子、纸牌、转盘和数字。画面是示意。这里不点名已上线的游戏。仅限 18 岁以上。",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.fastGames, meta[locale].title, meta[locale].description);
}

export default async function FastGamesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <FastView locale={locale} dict={getDictionary(locale)} />;
}
