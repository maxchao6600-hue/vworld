import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlotsView } from "@/components/slots-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

const meta = {
  en: {
    title: "VWORLD Online Slots Malaysia | Reels, Paylines, Features",
    description: "Online slots for readers in Malaysia: reels, paylines, bonus features and volatility. No RTP figure is invented. Covers are studies, not a catalogue. 18+.",
  },
  zh: {
    title: "马来西亚线上老虎机｜VWORLD 转轮与赔付线",
    description: "给马来西亚读者的线上老虎机：转轮、赔付线、奖励环节和波动。不编造返还率。封面是示意，不是目录。仅限 18 岁以上。",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.slots, meta[locale].title, meta[locale].description);
}

export default async function SlotsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SlotsView locale={locale} dict={getDictionary(locale)} />;
}
