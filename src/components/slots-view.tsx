import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { SlotsLobby } from "@/components/slots-lobby";
import { studioNames } from "@/content/lobby";
import { slotFaq, slotLessons, slotMechanics, slotReasons } from "@/content/slots-lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    kicker: "Slots",
    title: "Online slots Malaysia",
    lede: "Reel games for readers in Malaysia: paylines, symbols, bonus features and volatility. No return-to-player figure is invented. The covers are studies, not a playable catalogue.",
    heroAlt: "A dark slot machine with gold reels in motion",
    explore: "Explore the studies",
    badge: "Illustrative preview",
    note: "Illustrative preview. Not a released title, and not a launch button.",
    search: "Search studies",
    searchLabel: "Search slot studies",
    popular: "Theme studies",
    featured: "Larger studies",
    empty: "Nothing in this theme matches that search.",
    clear: "Show every study",
    mechanicsTitle: "How reel games differ",
    mechanicsLede: "These are mechanics you may meet. A title on VWORLD uses one only when the product says so.",
    newTitle: "Release dates stay in the product",
    newLede: "A new-release label needs a real date. This page does not print one, and it does not mark these studies as new.",
    providersTitle: "Names from the public games page",
    providersLede: "These studio names appear on the public VWORLD games page. Their logos are not redrawn here, a supply contract is not stated, and none of the studies above is assigned to a studio.",
    jackpotTitle: "Jackpots, without a printed prize",
    jackpotLede: "Some slot games add a pooled prize. This page does not publish an amount, a seed, or a guarantee.",
    jackpotAlt: "A dark gold vault with reel symbols and no prize figure",
    experienceTitle: "What this floor is for",
    experienceLede: "Slots are their own floor. Themes help you look. The product decides what is open.",
    mobileTitle: "Slots on a phone",
    mobileBody: "The public platform describes Android and iOS access. The download page links a build only after the file, version, and date are verified.",
    mobileAlt: "A phone showing abstract gold reel light",
    mobileCta: "Download page",
    lessonsTitle: "How to read a slot",
    reasonsTitle: "Why this floor is separate",
    responsibleTitle: "Before the first spin",
    responsibleBody: "Be 18 or older, and old enough where you are. Set a time limit and a spending limit. Stop when you reach it. Chasing a loss breaks the limit. Take a break.",
    responsibleCta: "Responsible gaming",
    faqTitle: "Slot questions",
    closeTitle: "The open games are in the product.",
    closeLede: "Use these studies to learn the floor. Register through this site when you are ready, and read the paytable of the game you actually open.",
    closeAlt: "A slot cabinet glowing gold in a dark room",
  },
  zh: {
    kicker: "老虎机",
    title: "马来西亚线上老虎机",
    lede: "给马来西亚读者看的转轮说明：赔付线、符号、奖励环节和波动。不编造返还率。下面的封面是示意，不是可玩目录。",
    heroAlt: "一台暗色老虎机，金色转轮正在转动",
    explore: "浏览示意",
    badge: "示意画面",
    note: "示意画面。不是已上线的游戏，也不是启动按钮。",
    search: "搜索示意",
    searchLabel: "搜索老虎机示意",
    popular: "主题示意",
    featured: "大图示意",
    empty: "这个主题里没有符合搜索的示意。",
    clear: "显示全部示意",
    mechanicsTitle: "转轮游戏有什么不同",
    mechanicsLede: "这些是你可能遇到的机制。VWORLD 上的某一款是否使用，以产品说明为准。",
    newTitle: "上线日期留在产品里",
    newLede: "“新上线”需要真实日期。这一页不印日期，也不把这些示意标成新游戏。",
    providersTitle: "公开游戏页上的名称",
    providersLede: "这些工作室名称出现在公开的 VWORLD 游戏页。这里不重绘标志，不声明供应合同，上面的示意也不分配给任何工作室。",
    jackpotTitle: "奖池，但不印奖金",
    jackpotLede: "有些老虎机会加上累计奖金。这一页不公布金额、起始值或保证。",
    jackpotAlt: "暗金色库房和转轮符号，没有奖金额",
    experienceTitle: "这个分区是做什么的",
    experienceLede: "老虎机是独立分区。主题用来查找。是否开放由产品决定。",
    mobileTitle: "在手机上玩老虎机",
    mobileBody: "公开平台描述了 Android 与 iOS 入口。下载页只有在文件、版本和日期核实之后才会链出安装包。",
    mobileAlt: "一部屏幕上是金色转轮光斑的手机",
    mobileCta: "下载页",
    lessonsTitle: "怎样阅读一款老虎机",
    reasonsTitle: "为什么这个分区是分开的",
    responsibleTitle: "第一次旋转之前",
    responsibleBody: "年满 18 岁，并达到所在地的法定年龄。设定时间限额和花费限额。到了就停。追损会打破限额。中间要休息。",
    responsibleCta: "责任博彩",
    faqTitle: "老虎机问题",
    closeTitle: "正在开放的游戏在产品里。",
    closeLede: "用这些示意了解这个分区。准备好了，再按本站的说明注册，并阅读你实际打开的那款赔付表。",
    closeAlt: "暗室里发着金光的老虎机",
  },
} as const;

export function SlotsView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.slots, path: pagePaths.slots },
  ];
  const faqItems = slotFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(faqItems)} />
      <section className="mx-auto w-full max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/slot.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/25" />
          <div className="relative flex min-h-[480px] flex-col justify-end p-6 sm:min-h-[540px] sm:p-10 lg:max-w-2xl">
            <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#slot-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">
                {text.explore}
              </a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">
                {dict.nav.register}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="slot-lobby" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-10 sm:px-6">
        <p className="mb-4 max-w-3xl text-sm leading-6 text-muted">{text.note}</p>
        <SlotsLobby
          locale={locale}
          labels={{
            search: text.search,
            searchLabel: text.searchLabel,
            badge: text.badge,
            popular: text.popular,
            featured: text.featured,
            empty: text.empty,
            clear: text.clear,
            explore: text.explore,
          }}
        />
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.mechanicsTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.mechanicsLede}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {slotMechanics.map((item) => (
              <article key={item.title.en} className="rounded-2xl bg-[#141922] p-5">
                <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.providersTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{text.providersLede}</p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink">
          {studioNames.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 pb-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-[#141922] p-6 sm:p-8">
          <h2 className="font-display text-3xl font-semibold">{text.newTitle}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{text.newLede}</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/chest.webp" alt={text.jackpotAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-black/65" />
          <div className="relative max-w-xl p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold">{text.jackpotTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.jackpotLede}</p>
            <a href="#slot-vault" className="mt-6 inline-flex rounded-full border border-brass px-5 py-3 text-sm font-semibold text-brass">
              {text.explore}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1240px] gap-6 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold">{text.experienceTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{text.experienceLede}</p>
        </div>
        <div className="grid gap-3">
          {slotReasons.slice(0, 3).map((item) => (
            <article key={item.title.en} className="border-l-2 border-brass pl-4">
              <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[220px_1fr]">
          <div className="relative mx-auto aspect-[3/4] w-48">
            <Image src="/images/neon/phone.webp" alt={text.mobileAlt} fill sizes="192px" className="object-cover" />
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
        <h2 className="font-display text-3xl font-semibold">{text.lessonsTitle}</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {slotLessons.map((item) => (
            <article key={item.title.en} className="rounded-2xl bg-[#141922] p-5">
              <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#10151d] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.reasonsTitle}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {slotReasons.map((item, index) => (
              <article key={item.title.en} className="rounded-2xl bg-[#0c1016] p-5">
                <p className="font-display text-2xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <div className="rounded-3xl bg-[#1a140c] p-6 sm:p-10">
          <h2 className="font-display text-3xl font-semibold">{text.responsibleTitle}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{text.responsibleBody}</p>
          <Link href={localePath(locale, pagePaths.responsible)} className="mt-6 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">
            {text.responsibleCta}
          </Link>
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
          <Image src="/images/neon/slot.webp" alt={text.closeAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#slot-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">
                {text.explore}
              </a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">
                {dict.nav.register}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
