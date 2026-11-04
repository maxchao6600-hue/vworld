import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/home-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    ...pageMetadata(locale, "", dict.meta.defaultTitle, dict.meta.description),
    title: { absolute: dict.meta.defaultTitle },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomeView locale={locale} dict={getDictionary(locale)} />;
}
