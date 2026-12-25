import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { pageGuides } from "@/content/page-guides";
import type { Locale } from "@/i18n/locales";
import type { PageCopy } from "@/i18n/types";
import { getDictionary } from "@/i18n/get-dictionary";
import { categories, showcaseGames } from "@/content/lobby";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/structured-data";

const bannerAlt: Record<string, { en: string; zh: string }> = {
  [pagePaths.about]: {
    en: "Dark casino floor used as the about-page banner",
    zh: "关于页横幅上的暗色娱乐场大厅",
  },
  [pagePaths.topLists]: {
    en: "Gold slot reels used as the rankings-page banner",
    zh: "榜单页横幅上的金色转轮",
  },
  [pagePaths.games]: {
    en: "Slot cabinets used as the games-hub banner",
    zh: "游戏总览页横幅上的老虎机柜",
  },
  [pagePaths.lottery]: {
    en: "Number cards used as the lottery-page banner",
    zh: "彩票页横幅上的数字卡片",
  },
  [pagePaths.getStarted]: {
    en: "A dark gold casino interior used as the start-page banner",
    zh: "开始页横幅上的暗金娱乐场内景",
  },
  [pagePaths.contact]: {
    en: "A quiet lounge used as the contact-page banner",
    zh: "联系页横幅上的安静休息区",
  },
  [pagePaths.responsible]: {
    en: "A live-table scene used as the responsible-gaming banner",
    zh: "责任博彩页横幅上的真人桌台",
  },
  [pagePaths.privacy]: {
    en: "A dark welcome scene used as the privacy-policy banner",
    zh: "隐私政策页横幅上的暗色迎宾场景",
  },
  [pagePaths.terms]: {
    en: "Gold reels used as the terms-page banner",
    zh: "条款页横幅上的金色转轮",
  },
  [pagePaths.security]: {
    en: "A dark gold interior used as the security-guide banner",
    zh: "安全说明页横幅上的暗金内景",
  },
};

const banners: Record<string, string> = {
  [pagePaths.about]: "/images/neon/gift.webp",
  [pagePaths.topLists]: "/images/neon/reels.webp",
  [pagePaths.sports]: "/images/neon/football.webp",
  [pagePaths.games]: "/images/neon/reels.webp",
  [pagePaths.lottery]: "/images/neon/lottery.webp",
  [pagePaths.getStarted]: "/images/neon/home.webp",
  [pagePaths.download]: "/images/neon/phone.webp",
  [pagePaths.contact]: "/images/neon/vip.webp",
  [pagePaths.responsible]: "/images/neon/dealer.webp",
  [pagePaths.privacy]: "/images/neon/gift.webp",
  [pagePaths.terms]: "/images/neon/reels.webp",
  [pagePaths.security]: "/images/neon/shield.webp",
  [pagePaths.news]: "/images/neon/home.webp",
  [pagePaths.faq]: "/images/neon/dice.webp",
};

export function EditorialPage({ locale, copy, path }: { locale: Locale; copy: PageCopy; path: string }) {
  const dict = getDictionary(locale);
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: copy.title, path },
  ];
  const image = banners[path] ?? "/images/neon/home.webp";
  const alt = bannerAlt[path]?.[locale] ?? copy.title;
  const guide = pageGuides[path];
  const guideFaq = guide?.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] })) ?? [];

  return (
    <article className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6">
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={webPageJsonLd({ locale, path, name: copy.seoTitle, description: copy.description })} />
      {guideFaq.length > 0 ? <JsonLd data={faqJsonLd(guideFaq)} /> : null}
      <header className="relative overflow-hidden rounded-3xl border border-line">
        <Image src={image} alt={alt} fill priority sizes="1200px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
        <div id={path === pagePaths.getStarted ? "register" : undefined} className="relative flex min-h-[280px] flex-col justify-end p-6 sm:min-h-[340px] sm:p-10">
          {path === pagePaths.getStarted ? <span id="login" /> : null}
          <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
          <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-brass uppercase">{copy.eyebrow}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold sm:text-5xl">{copy.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">{copy.lede}</p>
        </div>
      </header>
      {path === pagePaths.games || path === pagePaths.sports || path === pagePaths.lottery ? (
        <GameFloor locale={locale} path={path} />
      ) : null}
      <div className="mt-8 max-w-3xl">
        {copy.blocks.map((block, index) => {
          if (block.kind === "paragraphs") {
            return (
              <div key={index} className="space-y-4">
                {block.items.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-8 text-ink/90">
                    {paragraph}
                  </p>
                ))}
              </div>
            );
          }

          if (block.kind === "heading") {
            return (
              <h2 key={block.text} className="mt-10 font-display text-2xl font-semibold">
                {block.text}
              </h2>
            );
          }

          if (block.kind === "items") {
            return (
              <div key={index} className="mt-4 grid gap-3">
                {block.items.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-line bg-paper-raised p-5">
                    <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{item.body}</p>
                  </div>
                ))}
              </div>
            );
          }

          if (block.kind === "steps") {
            return (
              <ol key={index} className="mt-4 grid gap-3">
                {block.items.map((item, stepIndex) => (
                  <li key={item.title} className="flex gap-4 rounded-2xl border border-line bg-paper-raised p-5">
                    <span className="font-display text-2xl font-semibold text-brass">{String(stepIndex + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          }

          return (
            <aside key={block.title} className="mt-6 rounded-2xl border border-brass/40 bg-[#1a160e] p-5">
              <h2 className="font-display text-lg font-semibold text-brass">{block.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{block.body}</p>
            </aside>
          );
        })}
        {guide?.blocks.map((block, index) => {
          if (block.kind === "paragraphs") {
            return (
              <div key={`guide-${index}`} className="mt-4 space-y-4">
                {block.items.map((paragraph) => (
                  <p key={paragraph[locale]} className="text-base leading-8 text-ink/90">
                    {paragraph[locale]}
                  </p>
                ))}
              </div>
            );
          }
          if (block.kind === "heading") {
            return (
              <h2 key={block.text[locale]} className="mt-10 font-display text-2xl font-semibold">
                {block.text[locale]}
              </h2>
            );
          }
          return (
            <div key={`guide-items-${index}`} className="mt-4 grid gap-3">
              {block.items.map((item) => (
                <div key={item.title[locale]} className="rounded-2xl border border-line bg-paper-raised p-5">
                  <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.body[locale]}</p>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {guideFaq.length > 0 ? (
        <section className="mt-10 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold">{guide.faqTitle[locale]}</h2>
          <div className="mt-4">
            <FaqList items={guideFaq} />
          </div>
        </section>
      ) : null}
      <nav aria-label={dict.ui.related} className="mt-10 flex flex-wrap gap-2">
        {copy.related.map((link) => (
          <Link key={link.href} href={localePath(locale, link.href)} className="rounded-full border border-line px-4 py-2 text-sm hover:border-brass">
            {link.label}
          </Link>
        ))}
      </nav>
    </article>
  );
}

function GameFloor({ locale, path }: { locale: Locale; path: string }) {
  const games =
    path === pagePaths.sports
      ? showcaseGames.filter((game) => game.category === "sports")
      : path === pagePaths.lottery
        ? showcaseGames.filter((game) => game.category === "lottery")
        : showcaseGames;

  return (
    <div className="mt-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {games.map((game) => (
          <Link key={game.image} href={localePath(locale, game.href)} className="overflow-hidden rounded-2xl border border-line bg-paper-raised">
            <div className="relative aspect-square">
              <Image src={game.image} alt={game.name[locale]} fill sizes="280px" className="object-cover" />
            </div>
            <p className="p-3 text-sm font-semibold">{game.name[locale]}</p>
          </Link>
        ))}
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
        {locale === "zh" ? "上面的画面是设计示意，不是已上线游戏的目录，也不会启动游戏。" : "The pictures above are design samples. They are not a catalogue of released titles, and they do not launch a game."}
      </p>
      {path === pagePaths.games ? (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
          {categories.map((item) => (
            <Link key={item.id} href={localePath(locale, item.href)} className="relative overflow-hidden rounded-2xl border border-line">
              <Image src={item.image} alt={item.title[locale]} width={480} height={270} className="h-28 w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-black/60 px-3 py-2 text-sm font-semibold">{item.title[locale]}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
