import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { LiveLobby } from "@/components/live-lobby";
import { studioNames } from "@/content/lobby";
import { liveFaq, liveLessons, liveReasons, liveSteps } from "@/content/live-lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    kicker: "Live casino",
    title: "Live casino Malaysia",
    lede: "Live dealer games for readers in Malaysia. Baccarat, roulette and blackjack are table types, described only when the product offers them. Open tables, limits and hours stay in the product.",
    heroAlt: "A dealer in a black suit dealing cards at a gold-lit casino table",
    explore: "Explore the tables",
    note: "Table photography is illustrative. It is not an open-table list, and it is not a launch button.",
    search: "Search table types",
    searchLabel: "Search live table types",
    named: "Named table type",
    guide: "Rules guide",
    featured: "Featured table types",
    empty: "No table type matches that search.",
    clear: "Show every table type",
    all: "All table types",
    baccaratTitle: "Discover the classic baccarat experience",
    baccaratLede: "Live baccarat is a dealt card game. Two hands compete, and the felt shows where a wager sits.",
    baccaratAlt: "A baccarat dealer drawing a card from a shoe onto green felt",
    playerTitle: "Player and Banker",
    playerBody: "The two hands are called Player and Banker. The hand closer to nine wins the round. A tie is a third result, not a hand that plays on.",
    ruleTitle: "Where the rules sit",
    ruleBody: "Card values, a third card, and payouts are printed on the table you open. This page does not invent a limit or a price.",
    rouletteTitle: "Live roulette, wheel and dealer",
    rouletteLede: "A dealer spins the wheel. The ball decides the pocket. Bets follow the spots marked on that table.",
    rouletteAlt: "A roulette wheel with a ball in motion and a dealer behind it",
    wheelTitle: "One zero, or two",
    wheelBody: "A European wheel has a single zero. An American wheel adds a double zero. This page explains both ideas. It does not say that both wheels are open.",
    betTitle: "Number and colour",
    betBody: "A bet can name a pocket or a colour, among the other spots on the layout. The return for each spot is on the table, not here.",
    blackjackTitle: "Blackjack at a dealt table",
    blackjackLede: "The aim is a hand closer to 21 than the dealer, without going over. The dealer works to the rule posted at that table.",
    blackjackAlt: "A blackjack dealer at a full table with face-down cards",
    hitTitle: "Hit and stand",
    hitBody: "Hit asks for another card. Stand keeps the hand you have. Other choices, if that table offers them, are marked on the layout.",
    dealerTitle: "The dealer’s role",
    dealerBody: "The dealer deals both sides and then draws or stands by that table’s fixed rule. The rule is not guessed on this page.",
    sicboTitle: "Sic Bo",
    sicboLede: "Three dice are shaken under a cover. You bet on a total or a combination. Sic Bo is explained here and is not listed as an open table.",
    sicboAlt: "Three dice under a clear dome on a red casino table, with a dealer beside them",
    dragonTitle: "Dragon Tiger",
    dragonLede: "One card is dealt to Dragon and one to Tiger. The higher card wins. A tie follows that table’s own rule. Dragon Tiger is not listed as open here.",
    dragonAlt: "A dealer behind a red and green dragon tiger table with two face-down cards",
    showTitle: "Studio game shows",
    showLede: "Some live floors replace the felt with a host and a wheel or another studio prop. No show is named on this page, because no title is verified.",
    showAlt: "A host at a desk beside a large unlettered studio wheel",
    pokerTitle: "Poker with a dealer",
    pokerLede: "A dealer can host a poker table. This website does not list poker as an open live table, so there is no poker destination to open.",
    pokerAlt: "A dealer at a poker table in a dark casino",
    providersTitle: "Names from the public games page",
    providersLede: "These studio names appear on the public VWORLD games page. This page does not say which of them host a live table, it does not state a contract, and it does not redraw logos.",
    providersAlt: "Out-of-focus gold casino lights over a distant table",
    reasonsTitle: "What a live floor is for",
    stepsTitle: "How a live table is approached",
    stepsAlt: "A row of live dealer tables in a gold-lit studio",
    mobileTitle: "Live tables on a phone",
    mobileBody: "The public platform describes browser play and Android and iOS access. An installer is linked only after the file is verified, and this page does not claim every table fits every screen.",
    mobileAlt: "A phone on a casino table, its screen a blurred live dealer",
    mobileCta: "Download page",
    lessonsTitle: "How the table games work",
    relatedTitle: "Other floors",
    responsibleTitle: "Before you sit down",
    responsibleBody: "Be 18 or older, and old enough where you are. Set a time limit and a spending limit. Stop when you reach it. Chasing a loss breaks the limit. Take a break.",
    responsibleAlt: "An empty chair beside a dim casino table",
    responsibleCta: "Responsible gaming",
    faqTitle: "Live casino questions",
    closeTitle: "Open tables are shown in the product.",
    closeLede: "Use this page to learn the table types. Register through this site when you are ready, and read the limits on the table you actually open.",
    closeAlt: "A dealer at a blackjack table in warm gold light",
  },
  zh: {
    kicker: "真人娱乐场",
    title: "马来西亚真人娱乐城",
    lede: "给马来西亚读者看的真人荷官说明。百家乐、轮盘和二十一点是桌型，以产品有没有为准。正在开放的桌、限额和时间留在产品里。",
    heroAlt: "金色灯光下，一位黑西装荷官正在赌场桌台上发牌",
    explore: "浏览桌型",
    note: "桌台照片是示意。不是开放桌台清单，也不是启动按钮。",
    search: "搜索桌型",
    searchLabel: "搜索真人桌型",
    named: "已提及的桌型",
    guide: "规则说明",
    featured: "重点桌型",
    empty: "没有符合搜索的桌型。",
    clear: "显示全部桌型",
    all: "全部桌型",
    baccaratTitle: "看看经典百家乐",
    baccaratLede: "真人百家乐是荷官发牌的游戏。两手牌比较点数，毡面标明注码放在哪里。",
    baccaratAlt: "百家乐荷官从牌靴抽出一张牌，放到绿色毡面上",
    playerTitle: "闲家和庄家",
    playerBody: "两手牌称为闲家和庄家。更接近 9 点的一方赢下这一局。和局是第三种结果，不是继续打的第三手牌。",
    ruleTitle: "规则写在桌上",
    ruleBody: "牌点、第三张牌和派彩印在你打开的那张桌子上。这一页不编造限额或价格。",
    rouletteTitle: "真人轮盘，轮盘与荷官",
    rouletteLede: "荷官转动轮盘。小球决定格子。注码跟随着那张桌子标出的位置。",
    rouletteAlt: "轮盘正在转动，小球在盘上，荷官在后方",
    wheelTitle: "一个零，或两个零",
    wheelBody: "欧式轮盘有一个零。美式轮盘再加一个双零。这一页说明两种概念，不说两种轮盘都已开放。",
    betTitle: "数字和颜色",
    betBody: "注码可以押一个格子或一种颜色，也可以押布局上的其他位置。每个位置的派彩在桌子上，不在这里。",
    blackjackTitle: "在发牌桌上玩二十一点",
    blackjackLede: "目标是比荷官更接近 21 点，又不能超过。荷官按那张桌子公布的规则行动。",
    blackjackAlt: "二十一点荷官坐在整张桌子后，牌面朝下",
    hitTitle: "要牌和停牌",
    hitBody: "要牌是再拿一张。停牌是保留现有的牌。如果那张桌子还有其他选择，会标在布局上。",
    dealerTitle: "荷官的角色",
    dealerBody: "荷官给双方发牌，然后按那张桌子的固定规则抽牌或停牌。这一页不猜测那条规则。",
    sicboTitle: "骰宝",
    sicboLede: "三颗骰子在盖子下摇动。注码押在总和或组合上。这里说明骰宝，但没有把它列为正在开放的桌台。",
    sicboAlt: "红色桌面上，透明罩里有三颗骰子，荷官坐在旁边",
    dragonTitle: "龙虎",
    dragonLede: "龙和虎各发一张牌。点数高的一方赢。和局按那张桌子自己的规则。这里没有把龙虎列为已开放。",
    dragonAlt: "荷官站在红绿分明的龙虎桌后，桌上两张牌面朝下",
    showTitle: "演播室游戏秀",
    showLede: "有些真人分区用主持人和转盘或其他演播室道具代替毡面。这一页不点名任何节目，因为没有核实到具体名称。",
    showAlt: "主持人坐在桌后，旁边是一个没有文字的大型转盘",
    pokerTitle: "荷官主持的扑克",
    pokerLede: "荷官可以主持一张扑克桌。本站没有把扑克列为正在开放的真人桌台，因此也没有可以打开的扑克页面。",
    pokerAlt: "暗色赌场里，荷官坐在扑克桌后",
    providersTitle: "公开游戏页上的名称",
    providersLede: "这些工作室名称出现在公开的 VWORLD 游戏页。这一页不说明其中谁主持真人桌台，不声明合同，也不重绘标志。",
    providersAlt: "远处桌台上方，金色赌场灯光虚化",
    reasonsTitle: "真人分区是做什么的",
    stepsTitle: "怎样接近一张真人桌",
    stepsAlt: "金色灯光的演播室里，一排真人荷官桌台",
    mobileTitle: "在手机上看真人桌台",
    mobileBody: "公开平台描述了浏览器，以及 Android 与 iOS 入口。安装包只有在文件核实之后才会链出。这一页也不声称每张桌子都适合每块屏幕。",
    mobileAlt: "赌场桌上的一部手机，屏幕里是模糊的荷官",
    mobileCta: "下载页",
    lessonsTitle: "这些桌台游戏怎么进行",
    relatedTitle: "其他分区",
    responsibleTitle: "入座之前",
    responsibleBody: "年满 18 岁，并达到所在地的法定年龄。设定时间限额和花费限额。到了就停。追损会打破限额。中间要休息。",
    responsibleAlt: "昏暗的赌场桌旁，一张空椅子",
    responsibleCta: "责任博彩",
    faqTitle: "真人娱乐场问题",
    closeTitle: "正在开放的桌台显示在产品里。",
    closeLede: "用这一页了解桌型。准备好了，再按本站的说明注册，并阅读你实际打开的那张桌子上的限额。",
    closeAlt: "暖金色灯光下，荷官站在二十一点桌旁",
  },
} as const;

export function LiveView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.live, path: pagePaths.live },
  ];
  const faqItems = liveFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  const related = [
    { href: pagePaths.slots, label: dict.nav.slots },
    { href: pagePaths.sports, label: dict.nav.sports },
    { href: pagePaths.fishing, label: dict.nav.fishing },
    { href: pagePaths.promotions, label: dict.nav.promotions },
    { href: pagePaths.responsible, label: dict.nav.responsible },
  ];

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(faqItems)} />

      <section className="mx-auto w-full max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/lc.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
          <div className="relative flex min-h-[480px] flex-col justify-end p-6 sm:min-h-[560px] sm:p-10 lg:max-w-2xl">
            <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#live-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="live-lobby" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-10 sm:px-6">
        <p className="mb-4 max-w-3xl text-sm leading-6 text-muted">{text.note}</p>
        <LiveLobby
          locale={locale}
          labels={{
            search: text.search,
            searchLabel: text.searchLabel,
            named: text.named,
            guide: text.guide,
            featured: text.featured,
            empty: text.empty,
            clear: text.clear,
            explore: text.explore,
            all: text.all,
          }}
        />
      </section>

      <section id="baccarat" className="scroll-mt-24 bg-[#0c1016] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/baccarat.webp" alt={text.baccaratAlt} fill sizes="640px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.baccaratTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.baccaratLede}</p>
            <h3 className="mt-6 font-display text-xl font-semibold">{text.playerTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text.playerBody}</p>
            <h3 className="mt-5 font-display text-xl font-semibold">{text.ruleTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text.ruleBody}</p>
          </div>
        </div>
      </section>

      <section id="roulette" className="scroll-mt-24 py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="lg:order-2 relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/wheel.webp" alt={text.rouletteAlt} fill sizes="640px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.rouletteTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.rouletteLede}</p>
            <h3 className="mt-6 font-display text-xl font-semibold">{text.wheelTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text.wheelBody}</p>
            <h3 className="mt-5 font-display text-xl font-semibold">{text.betTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text.betBody}</p>
          </div>
        </div>
      </section>

      <section id="blackjack" className="scroll-mt-24 bg-[#0c1016] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/blackjack.webp" alt={text.blackjackAlt} fill sizes="640px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.blackjackTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.blackjackLede}</p>
            <h3 className="mt-6 font-display text-xl font-semibold">{text.hitTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text.hitBody}</p>
            <h3 className="mt-5 font-display text-xl font-semibold">{text.dealerTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text.dealerBody}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1240px] gap-4 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <article id="sicbo" className="scroll-mt-24 overflow-hidden rounded-3xl bg-[#141922]">
          <div className="relative aspect-[16/10]">
            <Image src="/images/neon/dice.webp" alt={text.sicboAlt} fill sizes="640px" className="object-cover" />
          </div>
          <div className="p-6">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.guide}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">{text.sicboTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.sicboLede}</p>
          </div>
        </article>
        <article id="dragon" className="scroll-mt-24 overflow-hidden rounded-3xl bg-[#141922]">
          <div className="relative aspect-[16/10]">
            <Image src="/images/neon/dragon.webp" alt={text.dragonAlt} fill sizes="640px" className="object-cover" />
          </div>
          <div className="p-6">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.guide}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">{text.dragonTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.dragonLede}</p>
          </div>
        </article>
      </section>

      <section id="show" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 sm:px-6">
        <div className="relative min-h-[360px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/dealer.webp" alt={text.showAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="relative max-w-xl p-6 sm:p-10">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.guide}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{text.showTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.showLede}</p>
          </div>
        </div>
      </section>

      <section id="poker" className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl lg:order-2">
          <Image src="/images/neon/chips.webp" alt={text.pokerAlt} fill sizes="640px" className="object-cover" />
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.guide}</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">{text.pokerTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{text.pokerLede}</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0c1016] py-12">
        <Image src="/images/neon/controller.webp" alt={text.providersAlt} fill sizes="1400px" className="object-cover opacity-40" />
        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.providersTitle}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{text.providersLede}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            {studioNames.map((name) => (
              <li key={name} className="text-ink">{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.reasonsTitle}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {liveReasons.map((item, index) => (
            <article key={item.title.en} className="rounded-2xl bg-[#141922] p-5">
              <p className="font-display text-2xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#10151d] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/chips.webp" alt={text.stepsAlt} fill sizes="720px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{text.stepsTitle}</h2>
            <ol className="mt-5 grid gap-3">
              {liveSteps.map((step, index) => (
                <li key={step.title.en} className="rounded-2xl bg-[#0c1016] p-4">
                  <p className="text-xs font-semibold tracking-[0.16em] text-brass">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{step.title[locale]}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.body[locale]}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[220px_1fr]">
        <div className="relative mx-auto aspect-[3/4] w-48 overflow-hidden rounded-[2rem]">
          <Image src="/images/neon/phone.webp" alt={text.mobileAlt} fill sizes="192px" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">{text.mobileTitle}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{text.mobileBody}</p>
          <Link href={localePath(locale, pagePaths.download)} className="mt-6 inline-flex rounded-full border border-brass px-6 py-3 text-sm font-semibold text-brass">{text.mobileCta}</Link>
        </div>
      </section>

      <section className="bg-[#0c1016] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.lessonsTitle}</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {liveLessons.map((item) => (
              <article key={item.title.en} className="rounded-2xl bg-[#141922] p-5">
                <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
          <h3 className="mt-8 font-display text-xl font-semibold">{text.relatedTitle}</h3>
          <ul className="mt-3 flex flex-wrap gap-3">
            {related.map((item) => (
              <li key={item.href}>
                <Link href={localePath(locale, item.href)} className="inline-flex rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-brass hover:text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/shield.webp" alt={text.responsibleAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-[#1a140c]/80" />
          <div className="relative max-w-2xl p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold">{text.responsibleTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.responsibleBody}</p>
            <Link href={localePath(locale, pagePaths.responsible)} className="mt-6 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.responsibleCta}</Link>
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
          <Image src="/images/neon/lc.webp" alt={text.closeAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative flex min-h-[340px] flex-col items-center justify-center px-6 py-12 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#live-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
