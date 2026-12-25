import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { categories, showcaseGames, type CategoryId } from "@/content/lobby";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function CategoryView({ locale, id }: { locale: Locale; id: CategoryId }) {
  const dict = getDictionary(locale);
  const category = categories.find((item) => item.id === id);
  if (!category) return null;
  const games = showcaseGames.filter((game) => game.category === id);
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: category.title[locale], path: category.href },
  ];

  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6">
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <header className="relative overflow-hidden rounded-3xl border border-line">
        <Image src={category.image} alt={category.title[locale]} fill priority sizes="1200px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
        <div className="relative flex min-h-[300px] flex-col justify-end p-6 sm:p-10">
          <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
          <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{category.title[locale]}</h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">{category.body[locale]}</p>
        </div>
      </header>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {(games.length > 0 ? games : showcaseGames.slice(0, 4)).map((game) => (
          <article key={game.image} className="overflow-hidden rounded-2xl border border-line bg-paper-raised">
            <div className="relative aspect-square">
              <Image src={game.image} alt={game.name[locale]} fill sizes="280px" className="object-cover" />
            </div>
            <div className="p-3">
              <h2 className="text-sm font-semibold">{game.name[locale]}</h2>
              <p className="text-xs text-muted">{category.title[locale]}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">{dict.home.showcaseNote}</p>
      <Link href={localePath(locale, pagePaths.games)} className="mt-4 inline-flex text-sm font-semibold text-brass">
        {dict.home.viewAll}
      </Link>
    </div>
  );
}
