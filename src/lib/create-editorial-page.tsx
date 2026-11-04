import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/editorial-page";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import type { EditorialKey } from "@/i18n/types";
import { pageMetadata } from "@/lib/metadata";
import { editorialPaths } from "@/lib/routes";

export function createEditorialPage(key: EditorialKey) {
  async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const copy = getDictionary(locale).pages[key];
    return pageMetadata(locale, editorialPaths[key], copy.seoTitle, copy.description);
  }

  async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const copy = getDictionary(locale).pages[key];
    return <EditorialPage locale={locale} copy={copy} path={editorialPaths[key]} />;
  }

  return { generateMetadata, Page };
}
