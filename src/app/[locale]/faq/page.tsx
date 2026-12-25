import type { Metadata } from "next";
import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { siteFaq } from "@/content/site-faq";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getDictionary(locale).faq;
  return pageMetadata(locale, pagePaths.faq, copy.seoTitle, copy.description);
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.faq.title, path: pagePaths.faq },
  ];

  return (
    <section className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6">
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(siteFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] })))} />
      <header className="relative overflow-hidden rounded-3xl border border-line">
        <Image src="/images/neon/dice.webp" alt={locale === "zh" ? "常见问题页上的快速游戏画面" : "Fast-game art used on the questions page"} fill priority sizes="1200px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/20" />
        <div className="relative flex min-h-[260px] flex-col justify-end p-6 sm:p-10">
          <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
          <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-brass uppercase">{dict.faq.eyebrow}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{dict.faq.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">{dict.faq.lede}</p>
        </div>
      </header>
      <div className="mt-8 grid gap-10">
        {[...new Set(siteFaq.map((item) => item.category[locale]))].map((category) => (
          <section key={category}>
            <h2 className="font-display text-2xl font-semibold">{category}</h2>
            <div className="mt-4">
              <FaqList idPrefix={category.replace(/\s+/g, "-")} items={siteFaq.filter((item) => item.category[locale] === category).map((item) => ({ question: item.question[locale], answer: item.answer[locale] }))} />
            </div>
          </section>
        ))}
      </div>
      <nav className="mt-10 flex flex-wrap gap-2">
        {[
          [dict.nav.getStarted, pagePaths.getStarted],
          [dict.nav.games, pagePaths.games],
          [dict.nav.promotions, pagePaths.promotions],
          [dict.nav.download, pagePaths.download],
          [dict.nav.responsible, pagePaths.responsible],
          [dict.nav.security, pagePaths.security],
        ].map(([label, path]) => (
          <Link key={path} href={localePath(locale, path)} className="rounded-full border border-line px-4 py-2 text-sm hover:border-brass">
            {label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
