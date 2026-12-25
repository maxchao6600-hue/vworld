import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { FastLobby } from "@/components/fast-lobby";
import { JsonLd } from "@/components/json-ld";
import {
  fastDice,
  fastExperiences,
  fastFaq,
  fastFormats,
  fastLessons,
  fastMechanics,
  fastReasons,
  fastSteps,
  fastThemes,
} from "@/content/fast-lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    kicker: "Fast Games",
    title: "Fast casino games",
    lede: "Short-round casino games for readers in Malaysia: dice, cards, wheels and numbers. “Fast” means a short round. The pictures are studies, not a list of open titles.",
    heroAlt: "Gold dice and face-down cards on a black table under crimson and gold light",
    explore: "Explore games",
    cardExplore: "Explore",
    badge: "Illustrative scene",
    categoryTitle: "Scene groups",
    categoryLede: "These groups sort the drawings on this page: dice, cards, wheels, and numbers. They are not product categories. No verified fast-game title is attached to them.",
    search: "Search scenes",
    searchLabel: "Search fast-game scenes",
    featured: "Scene studies",
    featuredLede: "Six original studies. Each name is a picture label. None of them is a released game, and none of them has a provider or a launch link.",
    empty: "No scene matches that search.",
    viewAll: "View all scenes",
    quickTitle: "A short round is a different session",
    quickLede: "Slots and live shoes can run for a long sitting. A quick-round casino game is built to finish: you start, you see a result, and the round resets. The speed describes the format. It does not describe a better chance, and it has nothing to do with a faster connection.",
    quickAlt: "An overhead view of two gold dice and a dark digital panel on a casino table",
    diceTitle: "Dice, without a paytable",
    diceLede: "Online dice games can show a classic pair, a larger set, or a screen. A combination exists only when the game says it does. No multiplier and no odds are stated here.",
    formatsTitle: "Formats this page can show",
    formatsLede: "Cards, a wheel, and number tiles are drawn below. Dice are in the section above. These are studies of formats the genre uses. They do not confirm that each format is in the VWORLD catalogue.",
    mechanicsTitle: "What a round is made of",
    mechanicsLede: "The pieces below are common to quick-round games. The exact mechanic still depends on the individual game. Nothing here is a way to force a result.",
    mechanicsAlt: "A gold die, a face-down card, and a small blank wheel arranged on a dark table",
    experiencesTitle: "Four ways a short round can look",
    experiencesLede: "These are larger notes, in a different layout from the scene grid. Explore moves you to the matching explanation on this page.",
    providersTitle: "No fast-games supplier is named",
    providersLede: "This website has not verified a studio that supplies Fast Games. Names used for sports, fishing, or live casino are not repeated here, because those are different floors and no fast-games partnership is stated. No logo is shown.",
    providersAlt: "Unbranded dark cabinets with abstract gold dice on the screens",
    stepsTitle: "Five steps before you play",
    stepsAlt: "Dice, a face-down card, and a blank wheel lined up on a dark casino table",
    mobileTitle: "Fast Games on a phone",
    mobileBody: "The public platform describes browser play and Android and iOS access. The download page is the only place this site will link an official build, and this version does not publish an installer. The phone picture is drawn. It is not a screenshot, and not every game is claimed for every screen.",
    mobileAlt: "A phone showing a blurred pair of gold dice on a dark casino screen",
    mobileCta: "Download page",
    whyTitle: "What this floor is for",
    lessonsTitle: "A guide to quick-round games",
    relatedTitle: "Elsewhere on VWORLD",
    responsibleTitle: "Before you play",
    responsibleIntro: "A short round is still gambling when money is involved. The limits below apply before the first one.",
    responsibleItems: [
      "Be 18 or older.",
      "Also meet the legal age where you are.",
      "Set a time limit before you start.",
      "Set a spending limit before you start.",
      "Take regular breaks. A short round is not a reason to skip one.",
      "Do not chase a loss with another round.",
    ],
    responsibleAlt: "Dice and cards resting on a dim table with the lights lowered",
    responsibleCta: "Responsible gaming",
    faqTitle: "Questions about Fast Games",
    closeTitle: "The open games are in the product.",
    closeLede: "Use these scenes to learn quick-round formats. Register through this site when you are ready, and read the rules of the game you actually open.",
    closeAlt: "A small gold wheel in crimson light, with cards blurred behind it",
  },
  zh: {
    kicker: "快速游戏",
    title: "短局娱乐城游戏",
    lede: "给马来西亚读者看的短局：骰子、纸牌、转盘和数字。“快”是指一局很短。这些图是示意，不是正在开放的清单。",
    heroAlt: "黑桌上的金色骰子和扣着的纸牌，暗红与金色的光线",
    explore: "浏览游戏",
    cardExplore: "查看说明",
    badge: "示意画面",
    categoryTitle: "场景分组",
    categoryLede: "这些分组只整理本页的图画：骰子、纸牌、转盘和数字。它们不是产品分类。没有已核实的快速游戏挂在这些分组上。",
    search: "搜索场景",
    searchLabel: "搜索快速游戏场景",
    featured: "场景示意",
    featuredLede: "六张原创示意。每个名字都是画面标签。没有一张是已上线的游戏，也没有供应商或启动链接。",
    empty: "没有符合搜索的场景。",
    viewAll: "查看全部示意",
    quickTitle: "短局和长时间的一坐不一样",
    quickLede: "老虎机和真人牌靴都可以坐很久。快速回合的赌场游戏则做成很快结束：你开始，看到结果，这一局就重置。快，说的是形式，不是更好的机会，也和网速无关。",
    quickAlt: "从上方看赌场桌面，两颗金色骰子和一块暗色数字面板",
    diceTitle: "骰子，不附赔付表",
    diceLede: "在线骰子游戏可以是一对传统骰子、更多骰子，或一块屏幕。组合只有在游戏写明时才算数。这里不写倍数，也不写赔率。",
    formatsTitle: "这一页能展示的形式",
    formatsLede: "下面画的是纸牌、转盘和点数牌。骰子在上一节。它们研究的是这一类游戏常用的形式，不确认 VWORLD 目录里每种都有。",
    mechanicsTitle: "一局由什么组成",
    mechanicsLede: "下面这些部分在快速回合游戏里很常见。具体机制仍然取决于单独的那一款。这里没有迫使结果发生的方法。",
    mechanicsAlt: "暗色桌面上分开摆着一颗金骰子、一张扣着的牌和一只留白的小转盘",
    experiencesTitle: "短局可以长成四种样子",
    experiencesLede: "下面是更大的说明，版式和上面的方图网格不同。查看说明会回到本页对应的段落。",
    providersTitle: "这里没有点名快速游戏供应商",
    providersLede: "本站没有核实哪家工作室供应快速游戏。体育、捕鱼或真人娱乐场用过的名称不在这里重复，因为那是不同的分区，也没有快速游戏的合作声明。标志不展示。",
    providersAlt: "没有品牌的暗色机台，屏幕上是抽象的金色骰子",
    stepsTitle: "参与之前的五步",
    stepsAlt: "暗色赌场桌上一字排开的骰子、扣着的牌和留白转盘",
    mobileTitle: "手机上的快速游戏",
    mobileBody: "公开平台描述了浏览器，以及 Android 和 iOS 入口。下载页是本站唯一会链出官方安装包的位置，这一版没有公布安装包。手机图是画出来的，不是截图，也没有说每款游戏都在每块屏幕上。",
    mobileAlt: "一部手机，暗色赌场画面里是一对模糊的金色骰子",
    mobileCta: "下载页",
    whyTitle: "这个分区用来做什么",
    lessonsTitle: "快速回合游戏指南",
    relatedTitle: "站内其他页面",
    responsibleTitle: "开始之前",
    responsibleIntro: "一旦涉及金钱，短局仍然是博彩。下面的限额在第一局之前就适用。",
    responsibleItems: [
      "年满 18 岁。",
      "同时达到所在地的法定年龄。",
      "开始前设定时间限额。",
      "开始前设定花费限额。",
      "定时休息。回合短，不是跳过休息的理由。",
      "不要用下一局去追上一局的损失。",
    ],
    responsibleAlt: "灯光压低的桌面上，骰子和纸牌静静放着",
    responsibleCta: "责任博彩",
    faqTitle: "关于快速游戏的问题",
    closeTitle: "正在开放的游戏在产品里。",
    closeLede: "用这些场景认识快速回合的形式。准备好了，再通过本站注册，并阅读你实际打开的那一款的规则。",
    closeAlt: "暗红光线里的一只小金转盘，后面的纸牌是虚的",
  },
} as const;

export function FastView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.fastGames, path: pagePaths.fastGames },
  ];
  const faqItems = fastFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  const related = [
    { href: pagePaths.slots, label: dict.nav.slots },
    { href: pagePaths.live, label: dict.nav.live },
    { href: pagePaths.fishing, label: dict.nav.fishing },
    { href: pagePaths.sports, label: dict.nav.sports },
    { href: pagePaths.promotions, label: dict.nav.promotions },
    { href: pagePaths.responsible, label: dict.nav.responsible },
  ];

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(faqItems)} />

      <section className="mx-auto w-full max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/qg.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07060a] via-[#2a0c14]/80 to-transparent" />
          <div className="relative flex min-h-[480px] flex-col justify-end p-6 sm:min-h-[560px] sm:p-10 lg:max-w-2xl">
            <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#fast-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>

      <FastLobby
        locale={locale}
        labels={{
          categoryTitle: text.categoryTitle,
          categoryLede: text.categoryLede,
          search: text.search,
          searchLabel: text.searchLabel,
          badge: text.badge,
          featured: text.featured,
          featuredLede: text.featuredLede,
          empty: text.empty,
          viewAll: text.viewAll,
          explore: text.cardExplore,
        }}
      />

      <section id="quick" className="scroll-mt-24 bg-[#12080c] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/dice.webp" alt={text.quickAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{text.quickTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.quickLede}</p>
          </div>
        </div>
      </section>

      <section id="dice" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.diceTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.diceLede}</p>
        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          {fastDice.map((item) => (
            <article key={item.title.en} className={`overflow-hidden rounded-2xl bg-[#1c1014] ${item.wide ? "lg:col-span-2 lg:grid lg:grid-cols-2" : ""}`}>
              <div className={`relative ${item.wide ? "min-h-[240px] sm:min-h-[320px]" : "aspect-square"}`}>
                <Image src={item.image} alt={item.title[locale]} fill sizes={item.wide ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 480px, 100vw"} className="object-cover" />
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="formats" className="scroll-mt-24 bg-[#12080c] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.formatsTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.formatsLede}</p>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {fastFormats.map((item) => (
              <article key={item.id} id={item.id} className="scroll-mt-24 overflow-hidden rounded-2xl bg-[#1c1014]">
                <div className="relative aspect-video">
                  <Image src={item.image} alt={item.title[locale]} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{item.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="mechanics" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/controller.webp" alt={text.mechanicsAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold">{text.mechanicsTitle}</h2>
          <p className="mt-2 text-sm leading-7 text-muted">{text.mechanicsLede}</p>
        </div>
        <ol className="grid gap-3">
          {fastMechanics.map((item, index) => (
            <li key={item.title.en} className="rounded-2xl border border-[#4a2430] bg-[#12080c] p-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-brass">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="experiences" className="scroll-mt-24 bg-[#0c0608] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.experiencesTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.experiencesLede}</p>
          <div className="mt-8 grid gap-10">
            {fastExperiences.map((item, index) => (
              <article key={item.title.en} className="grid items-center gap-6 lg:grid-cols-2">
                <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image src={item.image} alt={item.title[locale]} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{item.title[locale]}</h3>
                  <p className="mt-1 text-xs text-muted">{fastThemes.find((theme) => theme.id === item.theme)?.label[locale]}</p>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.body[locale]}</p>
                  <a href={item.href} className="mt-4 inline-flex text-sm font-semibold text-brass">{text.cardExplore}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="providers" className="relative overflow-hidden py-16">
        <Image src="/images/neon/controller.webp" alt={text.providersAlt} fill sizes="1400px" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-[#07060a]/55" />
        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.providersTitle}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/85">{text.providersLede}</p>
        </div>
      </section>

      <section id="steps" className="scroll-mt-24 bg-[#12080c] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/controller.webp" alt={text.stepsAlt} fill sizes="(min-width: 1024px) 680px, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{text.stepsTitle}</h2>
            <ol className="mt-5 grid gap-3">
              {fastSteps.map((step, index) => (
                <li key={step.title.en} className="rounded-2xl bg-[#1c1014] p-4">
                  <p className="text-xs font-semibold tracking-[0.16em] text-brass">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{step.title[locale]}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.body[locale]}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="mobile" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[220px_1fr]">
        <div className="relative mx-auto aspect-[3/4] w-48 overflow-hidden rounded-[2rem] border border-[#4a2430]">
          <Image src="/images/neon/phone.webp" alt={text.mobileAlt} fill sizes="192px" className="object-cover" />
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">{text.mobileTitle}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{text.mobileBody}</p>
          <Link href={localePath(locale, pagePaths.download)} className="mt-6 inline-flex rounded-full border border-brass px-6 py-3 text-sm font-semibold text-brass">{text.mobileCta}</Link>
        </div>
      </section>

      <section id="why" className="bg-[#12080c] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.whyTitle}</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {fastReasons.map((item, index) => (
              <article key={item.title.en} className="rounded-2xl border-l-2 border-brass bg-[#0c0608] p-5">
                <p className="font-display text-2xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="guide" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.lessonsTitle}</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {fastLessons.map((item) => (
            <article key={item.title.en} className="rounded-2xl bg-[#1c1014] p-5">
              <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
        <h3 className="mt-8 font-display text-xl font-semibold">{text.relatedTitle}</h3>
        <ul className="mt-3 flex flex-wrap gap-3">
          {related.map((item) => (
            <li key={item.href}>
              <Link href={localePath(locale, item.href)} className="inline-flex rounded-full border border-[#4a2430] px-4 py-2 text-sm font-semibold hover:border-brass hover:text-brass">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="responsible" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 pb-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/shield.webp" alt={text.responsibleAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#1a0a10]/82" />
          <div className="relative max-w-2xl p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold">{text.responsibleTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.responsibleIntro}</p>
            <ul className="mt-4 grid gap-2">
              {text.responsibleItems.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-white/90">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href={localePath(locale, pagePaths.responsible)} className="mt-6 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.responsibleCta}</Link>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-[860px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.faqTitle}</h2>
        <div className="mt-5">
          <FaqList items={faqItems} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 pb-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/qg.webp" alt={text.closeAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07060a] via-[#2a0c14]/78 to-[#07060a]/35" />
          <div className="relative flex min-h-[380px] flex-col items-center justify-center px-6 py-14 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="#fast-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
