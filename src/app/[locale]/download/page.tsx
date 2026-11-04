import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DownloadView } from "@/components/download-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

const meta = {
  en: {
    title: "VWORLD Mobile Casino Malaysia | Browser, Not an APK",
    description:
      "Mobile casino access for readers in Malaysia. This version publishes no Android APK and no iOS listing. Use the browser. 18+.",
  },
  zh: {
    title: "VWORLD 手机版｜马来西亚手机娱乐城入口",
    description:
      "给马来西亚读者的手机娱乐城入口。这一版没有安卓安装包，也没有苹果商店页面。请用浏览器打开。仅限 18 岁以上。",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.download, meta[locale].title, meta[locale].description);
}

export default async function DownloadPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DownloadView locale={locale} dict={getDictionary(locale)} />;
}
