import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VipView } from "@/components/vip-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

const meta = {
  en: {
    title: "VWORLD Casino VIP Malaysia | Loyalty Programme Guide",
    description:
      "The loyalty programme VWORLD describes for readers in Malaysia. Membership rates, cashback and exclusive games are not published. 18+.",
  },
  zh: {
    title: "娱乐城 VIP｜VWORLD 会员制度说明",
    description:
      "给马来西亚读者的会员制度说明。返水、升级门槛和专属游戏不写在这里。仅限 18 岁以上。",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.vip, meta[locale].title, meta[locale].description);
}

export default async function VipPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <VipView locale={locale} dict={getDictionary(locale)} />;
}
