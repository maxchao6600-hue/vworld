import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { articles, getArticle } from "@/content/articles";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/locales";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import { articlePath, localePath, pagePaths } from "@/lib/routes";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = getArticle(slug);
  if (!article) return {};
  const title = article.title[locale].includes("VWORLD") ? article.title[locale] : `${article.title[locale]} | VWORLD`;
  return {
    ...pageMetadata(locale, articlePath(slug), title, article.description[locale]),
    openGraph: {
      title,
      description: article.description[locale],
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = getArticle(slug);
  if (!article) notFound();
  const dict = getDictionary(locale);
  const path = articlePath(slug);
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.news, path: pagePaths.news },
    { name: article.title[locale], path },
  ];

  return (
    <article className="mx-auto w-full max-w-[800px] px-4 py-8 sm:px-6">
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd
        data={articleJsonLd({
          locale,
          path,
          title: article.title[locale],
          description: article.description[locale],
          date: article.date,
        })}
      />
      <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
      <header className="mt-6 rounded-3xl border border-line bg-paper-raised p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
          {dict.ui.published} <time dateTime={article.date}>{formatDate(locale, article.date)}</time>
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{article.title[locale]}</h1>
        <p className="mt-4 text-base leading-7 text-muted">{article.description[locale]}</p>
      </header>
      <div className="max-w-2xl space-y-6 pt-8">
        {article.paragraphs[locale].map((paragraph) => (
          <p key={paragraph} className="text-base leading-8">
            {paragraph}
          </p>
        ))}
      </div>
      <nav className="mt-10 flex flex-wrap gap-2">
        {article.related.map((link) => (
          <Link key={link.href} href={localePath(locale, link.href)} className="rounded-full border border-line px-4 py-2 text-sm hover:border-brass">
            {link.label[locale]}
          </Link>
        ))}
      </nav>
      <p className="mt-8">
        <Link href={localePath(locale, pagePaths.news)} className="text-sm underline decoration-brass underline-offset-4">
          {dict.ui.allNews}
        </Link>
      </p>
    </article>
  );
}
