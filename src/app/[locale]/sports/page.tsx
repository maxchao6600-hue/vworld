import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SportsView } from "@/components/sports-view";
import { sportsMeta } from "@/content/sports-page";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { pagePaths } from "@/lib/routes";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, pagePaths.sports, sportsMeta.title[locale], sportsMeta.description[locale]);
}

export default async function SportsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SportsView locale={locale} dict={getDictionary(locale)} />;
}
