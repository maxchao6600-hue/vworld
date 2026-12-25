import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import {
  coverageNotes,
  featuredSports,
  sportsCategories,
  sportsFaq,
  sportsFeatures,
  sportsMarkets,
  sportsSteps,
} from "@/content/sports-page";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    kicker: "Sports betting · Malaysia",
    heroTitle: "Sports betting Malaysia",
    heroLede: "Sports betting terms for readers in Malaysia: football, badminton and other categories, plus result, handicap and total markets. Prices and fixtures stay in the product. This page does not say betting is lawful for every person in Malaysia.",
    heroAlt: "Night football match with two teams contesting the ball under gold lights",
    explore: "Explore sports",
    categoriesTitle: "Sportsbook categories",
    categoriesLede: "Each card opens a sport on the betting floor. The line under the name is the kind of market, not a price. A market exists only when the product lists it.",
    featuredTitle: "Featured boards",
    featuredLede: "Match photography with an illustrative board. Home and Away are roles, not clubs. No price is shown.",
    exploreSport: "Read this sport",
    marketsTitle: "Betting markets",
    marketsLede: "Illustrative boards for the market types. The blank price is intentional. The number lives in the product.",
    marketsAlt: "A blank betting slip and a football on a dark table",
    coverageTitle: "Competition coverage",
    coverageLede: "Competitions are named in the product when they are open. This page does not invent a league, a fixture, or a score.",
    coverageAlt: "A football match in progress, seen from the stands",
    liveTitle: "While the match is on",
    liveLede: "Live markets can move during an event. This page does not show a live board, a score, or a clock.",
    liveAlt: "A live football match under gold stadium lights",
    liveCta: "See how to start",
    mobileTitle: "Sports on your phone",
    mobileBody: "The public platform describes Android and iOS access. The download page will link a build only after the file, version, and date are verified.",
    mobileAlt: "A phone showing abstract gold stadium light",
    mobileCta: "Download page",
    featuresTitle: "On this sports floor",
    stepsTitle: "Before the first stake",
    responsibleTitle: "Keep the limit in front of the market",
    responsibleBody: "You must be 18 or older, and old enough where you are. Set a time limit and a loss limit. Stopping is a complete result. Chasing a loss is how a limit gets broken.",
    responsibleAlt: "A quiet dark bench with a closed notebook",
    responsibleCta: "Responsible gaming",
    faqTitle: "Sports questions",
    closeTitle: "The event list is in the product.",
    closeLede: "Register through the guide on this site, then read the market that is actually open.",
    closeAlt: "Players on the pitch after a passage of play in a night stadium",
  },
  zh: {
    kicker: "体育博彩 · 马来西亚",
    heroTitle: "马来西亚体育博彩",
    heroLede: "给马来西亚读者看的体育投注说明：足球、羽毛球等分类，以及赛果、让分和大小盘。赔率和赛程留在产品里。本页不说每个人都可以在马来西亚合法投注。",
    heroAlt: "夜间足球比赛，两队在金色灯光下争球",
    explore: "浏览体育",
    categoriesTitle: "体育盘口分类",
    categoriesLede: "每张卡片进入该项运动的盘口。名称下面是盘口种类，不是赔率。只有产品挂出时，那个盘口才存在。",
    featuredTitle: "重点盘口",
    featuredLede: "比赛画面配一张示意板。主队和客队只是位置，不是俱乐部。这里不显示价格。",
    exploreSport: "阅读这项运动",
    marketsTitle: "盘口类型",
    marketsLede: "这些是盘口类型的示意板。价格留空是故意的。数字在产品里。",
    marketsAlt: "深色桌面上的空白投注单和一颗足球",
    coverageTitle: "赛事覆盖",
    coverageLede: "赛事开放时，名称写在产品里。这一页不编造联赛、赛程或比分。",
    coverageAlt: "从看台看见正在进行的足球比赛",
    liveTitle: "比赛进行的时候",
    liveLede: "滚球盘口会在比赛中变化。这一页不显示滚球板、比分或时钟。",
    liveAlt: "金色灯光下正在进行的足球比赛",
    liveCta: "查看如何开始",
    mobileTitle: "在手机上看体育",
    mobileBody: "公开平台描述了 Android 与 iOS 入口。下载页只有在文件、版本和日期核实之后才会链出安装包。",
    mobileAlt: "一部屏幕上是金色球场光斑的手机",
    mobileCta: "下载页",
    featuresTitle: "这个体育区里有什么",
    stepsTitle: "第一次下注之前",
    responsibleTitle: "先把限额放在盘口前面",
    responsibleBody: "你必须年满 18 岁，并达到所在地的法定年龄。设定时间限额和亏损限额。停下来本身就是一个结果。追损是限额被打破的方式。",
    responsibleAlt: "安静的暗色长凳和一本合上的笔记本",
    responsibleCta: "责任博彩",
    faqTitle: "体育问题",
    closeTitle: "赛程表在产品里。",
    closeLede: "先按本站的说明注册，再读实际开放的那个盘口。",
    closeAlt: "夜间球场里，一段进攻之后场上的球员",
  },
} as const;

export function SportsView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.sports, path: pagePaths.sports },
  ];
  const faqItems = sportsFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(faqItems)} />
      <section className="mx-auto w-full max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/sb.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/45" />
          <div className="relative grid min-h-[520px] items-end gap-6 p-6 sm:min-h-[580px] sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
              <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
              <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.heroTitle}</h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.heroLede}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#sports-categories" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">
                  {text.explore}
                </a>
                <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">
                  {dict.nav.register}
                </Link>
              </div>
            </div>
            <MatchSlip locale={locale} />
          </div>
        </div>
      </section>

      <section id="sports-categories" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.categoriesTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.categoriesLede}</p>
        <div className="mt-5 flex snap-x gap-3 overflow-x-auto pb-3">
          {sportsCategories.map((sport) => (
            <a key={sport.id} href={`#cover-${sport.id}`} className="group w-[210px] shrink-0 snap-start sm:w-[230px]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-white/10 transition group-hover:ring-brass">
                <Image src={sport.image} alt={sport.title[locale]} fill sizes="230px" className="object-cover transition duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />
                <span className="absolute top-3 left-3 h-px w-10 bg-brass" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-brass uppercase">{text.kicker}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{sport.title[locale]}</h3>
                  <p className="mt-2 text-xs leading-5 text-white/80">{sport.markets[locale]}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.featuredTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.featuredLede}</p>
          <div className="mt-5 grid gap-3 lg:grid-cols-5">
            <a href={`#cover-${featuredSports[0].id}`} className="group relative min-h-[320px] overflow-hidden rounded-3xl lg:col-span-3 lg:min-h-[520px]">
              <Image src={featuredSports[0].image} alt={featuredSports[0].title[locale]} fill sizes="760px" className="object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />
              <div className="absolute top-4 right-4 left-4 hidden sm:block">
                <MatchSlip locale={locale} compact />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-3xl font-semibold">{featuredSports[0].title[locale]}</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/80">{featuredSports[0].body[locale]}</p>
                <span className="mt-3 inline-flex text-sm font-semibold text-brass">{text.exploreSport}</span>
              </div>
            </a>
            <div className="grid gap-3 lg:col-span-2">
              {featuredSports.slice(1).map((sport) => (
                <a key={sport.id} href={`#cover-${sport.id}`} className="group relative min-h-40 overflow-hidden rounded-2xl">
                  <Image src={sport.image} alt={sport.title[locale]} fill sizes="420px" className="object-cover transition duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
                  <div className="absolute inset-y-0 left-0 flex max-w-[80%] flex-col justify-end p-4">
                    <h3 className="font-display text-xl font-semibold">{sport.title[locale]}</h3>
                    <p className="mt-1 text-xs leading-5 text-white/80">{sport.body[locale]}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.marketsTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.marketsLede}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sportsMarkets.map((market, index) => (
            <article key={market.title.en} className="rounded-2xl bg-[#141922] p-4">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-brass uppercase">{locale === "zh" ? "示意" : "Illustrative"}</p>
              <h3 className="mt-2 font-display text-lg font-semibold">{market.title[locale]}</h3>
              <MarketBoard locale={locale} index={index} />
              <p className="mt-3 text-sm leading-6 text-muted">{market.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#10151d] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] gap-6 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl bg-[#0c1016] p-5">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-brass uppercase">{locale === "zh" ? "示意赛程" : "Illustrative list"}</p>
            <div className="mt-4 grid gap-2">
              {["A", "B", "C"].map((row) => (
                <div key={row} className="flex items-center justify-between rounded-xl bg-black/40 px-3 py-3 text-sm">
                  <span>{locale === "zh" ? "主队" : "Home"}</span>
                  <span className="text-xs text-brass">{locale === "zh" ? "对阵" : "vs"}</span>
                  <span>{locale === "zh" ? "客队" : "Away"}</span>
                  <span className="text-[11px] text-muted">{locale === "zh" ? "产品内" : "In product"}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-muted">{locale === "zh" ? "没有队名、比分或开赛时间。" : "No club names, scores, or kickoff times."}</p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{text.coverageTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{text.coverageLede}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {coverageNotes.map((note) => (
                <li key={note.id} id={`cover-${note.id}`} className="scroll-mt-24 border-l-2 border-brass pl-3">
                  <h3 className="font-display text-base font-semibold">{note.title[locale]}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted">{note.body[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/football.webp" alt={text.liveAlt} fill sizes="1200px" className="object-cover object-[center_40%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/30" />
          <div className="relative grid min-h-[420px] items-end gap-6 p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.liveTitle}</h2>
              <p className="mt-3 text-sm leading-7 text-white/85">{text.liveLede}</p>
              <Link href={localePath(locale, pagePaths.getStarted)} className="mt-6 inline-flex w-fit rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">
                {text.liveCta}
              </Link>
            </div>
            <MatchSlip locale={locale} />
          </div>
        </div>
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[280px_1fr]">
          <div className="mx-auto w-full max-w-xs rounded-[2rem] border border-white/15 bg-[#07090d] p-3">
            <MatchSlip locale={locale} compact />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{text.mobileTitle}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{text.mobileBody}</p>
            <Link href={localePath(locale, pagePaths.download)} className="mt-6 inline-flex rounded-full border border-brass px-6 py-3 text-sm font-semibold text-brass">
              {text.mobileCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.featuresTitle}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sportsFeatures.map((feature, index) => (
            <article key={feature.title.en} className="rounded-2xl bg-[#141922] p-5">
              <p className="font-display text-2xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-lg font-semibold">{feature.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{feature.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#10151d] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.stepsTitle}</h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-5">
            {sportsSteps.map((step, index) => (
              <li key={step.title.en} className="rounded-2xl bg-[#0c1016] p-4">
                <p className="font-display text-3xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-base font-semibold">{step.title[locale]}</h3>
                <p className="mt-2 text-xs leading-5 text-muted">{step.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/whistle.webp" alt={text.responsibleAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-black/75" />
          <div className="relative max-w-xl p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold">{text.responsibleTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.responsibleBody}</p>
            <Link href={localePath(locale, pagePaths.responsible)} className="mt-6 inline-flex rounded-full border border-white/40 px-6 py-3 text-sm font-semibold">
              {text.responsibleCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[860px] px-4 pb-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.faqTitle}</h2>
        <div className="mt-5">
          <FaqList items={faqItems} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/sb.webp" alt={text.closeAlt} fill sizes="1200px" className="object-cover object-[center_40%]" />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">
                {dict.nav.register}
              </Link>
              <a href="#sports-categories" className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">
                {text.explore}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MatchSlip({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const zh = locale === "zh";
  const cells = zh ? ["主队", "平局", "客队"] : ["Home", "Draw", "Away"];
  return (
    <div className={`rounded-2xl border border-white/15 bg-black/75 p-4 backdrop-blur ${compact ? "" : ""}`}>
      <p className="text-[10px] font-semibold tracking-[0.18em] text-brass uppercase">{zh ? "示意盘口" : "Illustrative board"}</p>
      <div className="mt-3 flex items-center justify-between text-sm font-semibold">
        <span>{zh ? "主队" : "Home"}</span>
        <span className="text-xs text-brass">{zh ? "对阵" : "VS"}</span>
        <span>{zh ? "客队" : "Away"}</span>
      </div>
      <p className="mt-1 text-[11px] text-white/60">{zh ? "不是真实比赛" : "Not a real fixture"}</p>
      <div className={`mt-3 grid grid-cols-3 gap-2 ${compact ? "" : ""}`}>
        {cells.map((cell) => (
          <div key={cell} className="rounded-lg bg-white/5 px-2 py-2 text-center">
            <p className="text-xs">{cell}</p>
            <p className="mt-1 text-[10px] text-brass">{zh ? "价格在产品内" : "Price in product"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarketBoard({ locale, index }: { locale: Locale; index: number }) {
  const zh = locale === "zh";
  const blank = zh ? "产品内" : "In product";
  const rows =
    index === 0
      ? zh
        ? ["主队", "平局", "客队"]
        : ["Home", "Draw", "Away"]
      : index === 1
        ? zh
          ? ["主队让分", "客队让分"]
          : ["Home line", "Away line"]
        : index === 2
          ? zh
            ? ["大", "小"]
            : ["Over", "Under"]
          : index === 3
            ? zh
              ? ["是", "否"]
              : ["Yes", "No"]
            : index === 4
              ? zh
                ? ["赛事冠军"]
                : ["Competition winner"]
              : zh
                ? ["赛事盘"]
                : ["Tournament market"];

  return (
    <div className={`mt-3 grid gap-2 ${rows.length === 3 ? "grid-cols-3" : rows.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
      {rows.map((row) => (
        <div key={row} className="rounded-lg border border-white/10 px-2 py-2 text-center">
          <p className="text-xs">{row}</p>
          <p className="mt-1 text-[10px] text-brass">{blank}</p>
        </div>
      ))}
    </div>
  );
}
