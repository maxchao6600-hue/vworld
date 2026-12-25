import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { articles } from "@/content/articles";
import { HomeGuide } from "@/components/home-guide";
import {
  categories,
  experiencePoints,
  fishingCards,
  liveTables,
  newsCovers,
  promotions,
  reasons,
  recommended,
  sportCards,
  studioNames,
  vipPoints,
} from "@/content/lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { formatDate } from "@/lib/dates";
import { articlePath, localePath, pagePaths } from "@/lib/routes";

const covers = [
  [2, "Duo Fu Slot", "/slots"], [5, "BG Live", "/live"], [7, "V Power", "/slots"],
  [12, "CMD368", "/sports"], [6, "Joker Gaming", "/slots"], [8, "UU Slots", "/slots"],
  [1, "Pragmatic Play", "/slots"], [4, "JDB", "/slots"], [14, "JILI", "/slots"],
  [9, "Playtech", "/slots"], [15, "Pegasus", "/slots"], [11, "Lion King", "/slots"],
] as const;

export function HomeView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const home = dict.home;
  const featuredPromo = promotions[0];
  const supportingPromos = promotions.slice(1);

  return (
    <div>
      <section className="mx-auto w-full max-w-[1240px] px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-x-0 top-0 h-[230px] md:h-full">
            <Image
              src="/images/neon/home.webp"
              alt=""
              fill
              preload
              sizes="(max-width: 767px) 760px, 1440px"
              className="object-cover object-[85%_center] md:object-[65%_center]"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(transparent_130px,#100819_230px)] md:bg-[linear-gradient(90deg,#100519ed_0%,#100519b0_38%,transparent_70%)]" />
          <div className="relative flex min-h-[420px] flex-col justify-end px-5 pt-[204px] pb-6 md:min-h-[420px] md:max-w-[56%] md:justify-center md:p-8 lg:p-10">
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-brass uppercase">
              <span className="h-1 w-10 rounded-full bg-linear-to-r from-cyan-400 via-fuchsia-500 to-yellow-300" />
              {home.kicker}
            </p>
            <h1 className="mt-3 font-display text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[52px]">
              {locale === "zh" ? (
                <>
                  <span className="block">VWORLD</span>
                  <span className="text-[clamp(1.4rem,7.3vw,3rem)]">{home.title.replace(/^VWORLD\s*/, "")}</span>
                </>
              ) : home.title}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">{home.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <GoldLink href={localePath(locale, pagePaths.games)}>{home.playCta}</GoldLink>
              <GhostLink href={localePath(locale, pagePaths.getStarted)}>{dict.nav.register}</GhostLink>
            </div>
            <p className="mt-4 text-xs leading-5 text-white/75">
              {locale === "zh" ? "18+ · 本站仅提供资讯，不接受投注。请先确认当地法律是否允许参与。" : "18+ · Information only. We do not accept bets. Check local laws before playing."}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">{home.categoriesTitle}</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((item) => (
            <Link key={item.id} href={localePath(locale, item.href)} className="group">
              <div className="relative aspect-[4/5] min-h-40 overflow-hidden rounded-2xl ring-1 ring-white/10 transition group-hover:ring-brass">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 190px, (min-width: 768px) 32vw, 48vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="font-display text-sm font-semibold">{item.title[locale]}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <SectionHead title={home.gamesTitle} href={localePath(locale, pagePaths.games)} cta={home.viewAll} />
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {covers.map(([id, name, path]) => (
              <Link key={id} href={localePath(locale, path)} className="relative aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-white/10 hover:ring-brass">
                <Image src={`/images/official/game-${id}.webp`} alt={name} fill sizes="(min-width: 1024px) 190px, 32vw" className="object-cover transition-transform duration-300 hover:scale-105" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeGuide locale={locale} />

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <SectionHead title={home.recommendedTitle} href={localePath(locale, pagePaths.games)} cta={home.explore} />
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{home.recommendedLede}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {recommended.map((item, index) => (
            <Link
              key={item.title.en}
              href={localePath(locale, item.href)}
              className={`group relative overflow-hidden rounded-3xl ${index === 0 ? "min-h-72 md:col-span-2 md:row-span-2 md:min-h-[460px]" : "min-h-52"}`}
            >
              <Image src={item.image} alt={item.title[locale]} fill sizes={index === 0 ? "640px" : "320px"} className="object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-semibold tracking-wide text-brass uppercase">{home.sampleBadge}</p>
                <h3 className="font-display text-xl font-semibold">{item.title[locale]}</h3>
                <p className="mt-1 text-sm text-white/80">{item.body[locale]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#10151d] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <SectionHead title={home.liveTitle} href={localePath(locale, pagePaths.live)} cta={home.liveCta} />
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{home.liveLede}</p>
          <div className="mt-5 grid gap-3 lg:grid-cols-5">
            <div className="relative min-h-[280px] overflow-hidden rounded-3xl lg:col-span-3 lg:min-h-[460px]">
              <Image src="/images/neon/lc.webp" alt={home.liveTitle} fill sizes="800px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="absolute bottom-5 left-5 font-display text-2xl font-semibold">{home.liveTitle}</p>
            </div>
            <div className="grid gap-3 lg:col-span-2">
              {liveTables.map((table) => (
                <Link key={table.title.en} href={localePath(locale, pagePaths.live)} className="grid grid-cols-[112px_1fr] overflow-hidden rounded-2xl bg-[#0c1016]">
                  <div className="relative h-28">
                    <Image src={table.image} alt={table.title[locale]} fill sizes="112px" className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-center px-4">
                    <h3 className="font-display text-lg font-semibold">{table.title[locale]}</h3>
                    <p className="mt-1 text-xs leading-5 text-muted">{table.body[locale]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-12">
        <Image src="/images/neon/sb.webp" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-[#07090d]/75" />
        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <SectionHead title={home.sportsTitle} href={localePath(locale, pagePaths.sports)} cta={home.sportsCta} />
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">{home.sportsLede}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {sportCards.map((sport) => (
              <Link key={sport.image} href={localePath(locale, pagePaths.sports)} className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={sport.image} alt={sport.title[locale]} fill sizes="280px" className="object-cover transition duration-300 group-hover:scale-105" />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold">{sport.title[locale]}</h3>
              </Link>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-xs leading-5 text-muted">{home.sportsNote}</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <SectionHead title={home.fishingTitle} href={localePath(locale, pagePaths.fishing)} cta={home.fishingCta} />
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{home.fishingLede}</p>
        <div className="mt-5 grid gap-3 lg:grid-cols-5">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl lg:col-span-3">
            <Image src="/images/neon/fg.webp" alt={home.fishingTitle} fill sizes="800px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="absolute bottom-5 left-5 text-[11px] font-semibold tracking-wide text-brass uppercase">{home.sampleBadge}</p>
          </div>
          <div className="grid gap-3 lg:col-span-2">
            {fishingCards.map((card) => (
              <Link key={card.image} href={localePath(locale, pagePaths.fishing)} className="relative min-h-40 overflow-hidden rounded-2xl">
                <Image src={card.image} alt={card.title[locale]} fill sizes="400px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-transparent" />
                <div className="absolute inset-y-0 left-0 flex max-w-[70%] flex-col justify-end p-4">
                  <h3 className="font-display text-lg font-semibold">{card.title[locale]}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/80">{card.body[locale]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <SectionHead title={home.promoTitle} href={localePath(locale, pagePaths.promotions)} cta={home.promosAll} />
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{home.promoLede}</p>
          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            <Link href={localePath(locale, featuredPromo.href)} className="group relative min-h-[320px] overflow-hidden rounded-3xl lg:min-h-full">
              <Image src={featuredPromo.image} alt={featuredPromo.title[locale]} fill sizes="640px" className="object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-3xl font-semibold">{featuredPromo.title[locale]}</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/80">{featuredPromo.body[locale]}</p>
                <span className="mt-4 inline-flex text-sm font-semibold text-brass">{home.learnMore}</span>
              </div>
            </Link>
            <div className="grid gap-3">
              {supportingPromos.map((item) => (
                <Link key={item.title.en} href={localePath(locale, item.href)} className="grid overflow-hidden rounded-2xl bg-[#141922] sm:grid-cols-[180px_1fr]">
                  <div className="relative h-36 sm:h-full sm:min-h-32">
                    <Image src={item.image} alt={item.title[locale]} fill sizes="180px" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
                    <span className="mt-3 inline-flex text-sm font-semibold text-brass">{home.learnMore}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/wheel.webp" alt={home.experienceTitle} fill sizes="640px" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">{home.experienceTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{home.experienceLede}</p>
          <div className="mt-6 grid gap-4">
            {experiencePoints.map((point) => (
              <div key={point.title.en} className="border-l-2 border-brass pl-4">
                <h3 className="font-display text-lg font-semibold">{point.title[locale]}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{point.body[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07090d] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <SectionHead title={home.providersTitle} href={localePath(locale, pagePaths.games)} cta={home.providersCta} />
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{home.providersNote}</p>
          <ul className="mt-5 flex gap-3 overflow-x-auto pb-2">
            {studioNames.map((name) => (
              <li key={name} className="flex h-16 min-w-40 shrink-0 items-center justify-center rounded-xl bg-[#141922] px-5 text-sm font-semibold tracking-wide">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[280px_1fr_220px]">
        <div className="relative mx-auto aspect-[3/4] w-56">
          <Image src="/images/neon/phone.webp" alt="" fill sizes="224px" className="object-contain" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">{home.appTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{home.appBody}</p>
          <GoldLink href={localePath(locale, pagePaths.download)} className="mt-6">
            {home.appCta}
          </GoldLink>
        </div>
        <div className="relative hidden min-h-64 overflow-hidden rounded-3xl lg:block">
          <Image src="/images/neon/phone.webp" alt="" fill sizes="220px" className="object-cover" />
        </div>
      </section>

      <section className="bg-[#10140c] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] gap-6 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/crown.webp" alt={home.vipTitle} fill sizes="640px" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-3xl font-semibold">{home.vipTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{home.vipBody}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {vipPoints.map((point) => (
                <div key={point.title.en}>
                  <h3 className="font-display text-base font-semibold text-brass">{point.title[locale]}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{point.body[locale]}</p>
                </div>
              ))}
            </div>
            <GhostLink href={localePath(locale, pagePaths.vip)} className="mt-6 w-fit">
              {home.vipCta}
            </GhostLink>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{home.whyTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{home.whyLede}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {reasons.map((item) => (
            <article key={item.title.en} className="grid overflow-hidden rounded-3xl bg-[#141922] sm:grid-cols-[42%_1fr]">
              <div className="relative h-40 sm:h-full sm:min-h-40">
                <Image src={item.image} alt={item.title[locale]} fill sizes="280px" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <SectionHead title={home.newsTitle} href={localePath(locale, pagePaths.news)} cta={home.newsAll} />
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{home.newsLede}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {articles.map((article, index) => (
              <article key={article.slug} className="overflow-hidden rounded-3xl bg-[#141922]">
                <div className="relative aspect-[16/9]">
                  <Image src={newsCovers[index] ?? newsCovers[0]} alt={article.title[locale]} fill sizes="400px" className="object-cover" />
                </div>
                <div className="p-5">
                  <time dateTime={article.date} className="text-xs text-muted">
                    {formatDate(locale, article.date)}
                  </time>
                  <h3 className="mt-2 font-display text-xl font-semibold">{article.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{article.description[locale]}</p>
                  <Link href={localePath(locale, articlePath(article.slug))} className="mt-4 inline-flex text-sm font-semibold text-brass">
                    {home.readMore}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 pb-14 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/slot.webp" alt="" fill sizes="1200px" className="object-cover object-center" />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative flex min-h-[340px] flex-col items-center justify-center px-6 py-12 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{home.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{home.closeLede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <GoldLink href={localePath(locale, pagePaths.getStarted)}>{dict.nav.register}</GoldLink>
              <GhostLink href={localePath(locale, pagePaths.games)}>{home.playCta}</GhostLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHead({ title, href, cta }: { title: string; href: string; cta: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      <Link href={href} className="shrink-0 text-sm font-semibold text-brass">
        {cta}
      </Link>
    </div>
  );
}

function GoldLink({ href, children, className = "" }: { href: string; children: string; className?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c] ${className}`}>
      {children}
    </Link>
  );
}

function GhostLink({ href, children, className = "" }: { href: string; children: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white ${className}`}
    >
      {children}
    </Link>
  );
}
