import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PromoView } from "@/components/promo-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

const meta = {
  en: {
    title: "VWORLD Casino Promotions Malaysia | Read the Terms",
    description:
      "How readers in Malaysia read a VWORLD campaign: eligibility, participation and terms. No welcome amount or wagering rule is invented. 18+.",
  },
  zh: {
    title: "线上博彩优惠｜VWORLD 活动怎么核对",
    description:
      "马来西亚读者怎样核对一项活动：资格、参加方式和条款。不编造新人优惠金额或流水倍数。仅限 18 岁以上。",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.promotions, meta[locale].title, meta[locale].description);
}

export default async function PromotionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PromoView locale={locale} dict={getDictionary(locale)} />;
}
