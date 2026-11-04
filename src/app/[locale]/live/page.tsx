import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveView } from "@/components/live-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

const meta = {
  en: {
    title: "VWORLD Live Casino Malaysia | Baccarat, Roulette, Cards",
    description:
      "Live dealer games for readers in Malaysia: baccarat, roulette and blackjack as table types. Open tables, limits and hours stay in the product. 18+.",
  },
  zh: {
    title: "马来西亚真人娱乐城｜百家乐、轮盘、二十一点",
    description:
      "给马来西亚读者的真人荷官说明：百家乐、轮盘和二十一点是桌型。正在开放的桌、限额和时间留在产品里。仅限 18 岁以上。",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.live, meta[locale].title, meta[locale].description);
}

export default async function LivePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LiveView locale={locale} dict={getDictionary(locale)} />;
}
