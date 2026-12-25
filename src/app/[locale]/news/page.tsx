import type { Metadata } from "next";
import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { articles } from "@/content/articles";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import { articlePath, localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/structured-data";

const covers = ["/images/neon/home.webp", "/images/neon/reels.webp", "/images/neon/dealer.webp", "/images/neon/football.webp", "/images/neon/koi.webp"];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getDictionary(locale).news;
  return pageMetadata(locale, pagePaths.news, copy.seoTitle, copy.description);
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.news.title, path: pagePaths.news },
  ];

  return (
    <section className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6">
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <header className="relative overflow-hidden rounded-3xl border border-line">
        <Image src="/images/neon/gift.webp" alt={locale === "zh" ? "新闻页上的暗金迎宾画面" : "A dark gold welcome scene on the news page"} fill priority sizes="1200px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/20" />
        <div className="relative flex min-h-[280px] flex-col justify-end p-6 sm:p-10">
          <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
          <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-brass uppercase">{dict.news.eyebrow}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{dict.news.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">{dict.news.lede}</p>
        </div>
      </header>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {articles.map((article, index) => (
          <li key={article.slug}>
            <Link href={localePath(locale, articlePath(article.slug))} className="block overflow-hidden rounded-2xl border border-line bg-paper-raised">
              <div className="relative aspect-[16/9]">
                <Image src={covers[index % covers.length] ?? covers[0]} alt={article.title[locale]} fill sizes="400px" className="object-cover" />
              </div>
              <div className="p-4">
                <time dateTime={article.date} className="text-xs text-muted">
                  {formatDate(locale, article.date)}
                </time>
                <h2 className="mt-2 font-display text-xl font-semibold">{article.title[locale]}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{article.description[locale]}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
