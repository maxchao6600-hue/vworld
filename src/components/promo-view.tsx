import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PromoLobby } from "@/components/promo-lobby";
import { promoClauses, promoFaq, promoShows, promoSteps } from "@/content/promo-lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

function destination(locale: Locale, href: string) {
  return href.startsWith("#") ? href : localePath(locale, href);
}

const copy = {
  en: {
    kicker: "Promotions",
    title: "Casino promotions Malaysia",
    lede: "How readers in Malaysia should read a VWORLD campaign: eligibility, participation and terms. Amounts, wagering rules and welcome figures are not printed on this page.",
    heroAlt: "A dark casino hall with a gold-lit slot cabinet and gold chips",
    explore: "Explore promotions",
    badge: "Topic guide",
    concept: "Illustrative concept",
    editorial: "Editorial note",
    categoryTitle: "Campaign topics",
    categoryLede: "These groups are a guide to the kinds of promotions a casino platform may publish. No category is marked active, because no current VWORLD campaign is verified on this site.",
    search: "Search topics",
    searchLabel: "Search promotion topics",
    listTitle: "What each topic covers",
    empty: "No topic matches that search.",
    viewAll: "Show every topic",
    more: "Learn more",
    featuredTitle: "No current campaign is verified",
    featuredLede: "The public pages describe how offers are announced. They do not name a live welcome bonus, a cashback rate, a prize, or an end date. When a campaign exists, it is published in the product with its own terms. The picture is an illustration of that idea.",
    featuredAlt: "A closed black folder with a gold edge and one gold chip",
    featuredCta: "How terms work",
    welcomeTitle: "Welcome offers",
    welcomeLede: "A welcome offer is the campaign a platform may show to a new player. On VWORLD, that offer is not given a percentage or a cash amount here. Look inside the product. If an offer is there, the eligibility line is beside it. Read that line before you take part. If nothing is shown, do not invent a figure from this page.",
    welcomeAlt: "A dark doorway opening onto a gold-lit casino floor",
    welcomeCta: "Read before you join",
    slotsTitle: "Slot promotions",
    slotsLede: "Slot campaigns, when a platform runs them, name the games they cover. They can sit next to a reel game. They are not the same thing as a jackpot displayed on a cabinet. This page quotes no jackpot and confirms no slot campaign. The slots floor is where the games themselves are explained.",
    slotsAlt: "Three dark slot cabinets with gold reels in a black room",
    slotsCta: "Explore slots",
    liveTitle: "Live casino promotions",
    liveLede: "A live casino campaign would name the tables it covers, such as baccarat, roulette, or blackjack. Dealer games and a promotion attached to them are announced together. This website does not confirm a live-table offer. The live casino page explains the tables.",
    liveAlt: "A dark baccarat table with face-down cards and a blurred roulette wheel",
    liveCta: "Explore live casino",
    sportsTitle: "Sports promotions",
    sportsLede: "A sports campaign would name an event, a market, or a period. This page does not invent a match offer, a price boost, or a score. The sports page explains the sportsbook. Any offer stays in the product.",
    sportsAlt: "A night stadium with gold light and a dark glass panel in front",
    sportsCta: "Explore sports",
    arcadeTitle: "Fishing and fast games",
    fishingTitle: "Fishing campaigns",
    fishingBody: "Fish-shooting is its own floor. A campaign for it would say so. None is verified here, so the picture is not an active offer. The fishing page explains the arcade.",
    fishingAlt: "A stylized arcade cannon beam among colorful fish",
    fishingCta: "Explore fishing",
    fastTitle: "Fast-game campaigns",
    fastBody: "Quick-round games are a separate floor from slots and from fishing. No fast-game campaign is verified on this site. The fast games page explains the formats.",
    fastAlt: "Gold dice and a face-down card on black felt",
    fastCta: "Explore fast games",
    vipTitle: "VIP rewards and membership",
    vipLede: "The public platform describes a loyalty path: a membership that can change as play continues. It does not publish tier names, cashback percentages, or gift amounts on this website. Official tier information, if your account has it, is in the product. If a line is unclear, ask support rather than guessing from the artwork.",
    vipAlt: "A blank black membership card with a gold edge on dark velvet",
    vipCta: "Discover VIP",
    vipSupport: "Contact support",
    seasonTitle: "Seasonal campaign concepts",
    seasonLede: "Festive lighting is a way to picture a limited period. It is not a campaign. A real seasonal offer needs dates and terms you can read. Those are not verified, so there is no countdown and no expired badge. Treat the artwork as a concept.",
    seasonAlt: "A dark casino hall with warm festive lights and unbranded cabinets",
    seasonCta: "What a dated offer includes",
    stepsTitle: "How a promotion is approached",
    stepsAlt: "A gold pen, a closed black booklet, and one chip on a dark desk",
    termsTitle: "What campaign terms usually contain",
    termsLede: "The notes below are general. They are not a statement that every VWORLD campaign uses each rule. The text that applies is the one published with that campaign.",
    termsAlt: "Blank gold-edged pages and a magnifying glass on a black desk",
    termsCta: "Website terms",
    showTitle: "Four things worth separating",
    showLede: "A welcome moment, a floor you can open, a membership path, and a dated event are different. Mixing them is how a picture gets mistaken for an offer.",
    responsibleTitle: "Before you join anything",
    responsibleIntro: "A promotion is still gambling when money is involved. The offer does not change the limits below.",
    responsibleItems: [
      "Do not use an offer as a reason to chase a loss.",
      "Read the conditions before you take part.",
      "Set a personal spending limit first.",
      "Do not stake money needed for essential expenses.",
      "Take breaks. A campaign period is not a reason to skip one.",
      "Confirm you are allowed to play where you are.",
    ],
    responsibleAlt: "A single gold chip on a dim table with the casino lights lowered",
    responsibleCta: "Responsible gaming",
    age: "18+",
    faqTitle: "Questions about promotions",
    closeTitle: "Discover the VWORLD experience",
    closeLede: "Explore the gaming floors, learn where a campaign would be announced, and read the VIP page before you treat membership as a rate card.",
    closeAlt: "A low view of a dark casino hall with gold light along the floor",
    closeGames: "Explore games",
    closeVip: "View VIP",
  },
  zh: {
    kicker: "优惠",
    title: "线上博彩优惠",
    lede: "马来西亚读者怎样核对一项 VWORLD 活动：资格、参加方式和条款。金额、流水和新人优惠数字不印在这一页。",
    heroAlt: "暗色赌场大厅，金色灯光下的老虎机和筹码",
    explore: "浏览优惠",
    badge: "主题说明",
    concept: "示意概念",
    editorial: "说明",
    categoryTitle: "活动主题",
    categoryLede: "这些分组说明赌场平台可能公布的优惠种类。没有一组被标成进行中，因为本站没有核实任何当前的 VWORLD 活动。",
    search: "搜索主题",
    searchLabel: "搜索优惠主题",
    listTitle: "每个主题在说什么",
    empty: "没有符合搜索的主题。",
    viewAll: "显示全部主题",
    more: "了解更多",
    featuredTitle: "没有核实进行中的活动",
    featuredLede: "公开页面说明优惠如何公布。它们不点名一场欢迎奖金、返水比例、奖品或结束日期。活动如果存在，会在产品里连同条款一起公布。这张图说明的是这个概念。",
    featuredAlt: "一份金色边缘的黑色文件夹和一枚金色筹码",
    featuredCta: "条款通常有什么",
    welcomeTitle: "欢迎优惠",
    welcomeLede: "欢迎优惠是平台可能给新玩家看的一类活动。在 VWORLD，这一页不写百分比，也不写现金金额。请到产品里看。如果那里有一场，资格说明就在旁边。参加前先读那一行。如果什么都没显示，不要从这一页编一个数字。",
    welcomeAlt: "一扇暗色门通向金色灯光下的赌场地面",
    welcomeCta: "参加前先读",
    slotsTitle: "老虎机优惠",
    slotsLede: "平台如果做老虎机活动，会写明覆盖哪些游戏。活动可以放在转轮游戏旁边。它和机台上的奖池不是一回事。这一页不引用奖池，也不确认任何老虎机活动。老虎机分区用来说明游戏本身。",
    slotsAlt: "三台暗色老虎机，滚轮发出金色的光",
    slotsCta: "浏览老虎机",
    liveTitle: "真人娱乐场优惠",
    liveLede: "真人娱乐场活动会写明它覆盖的桌台，例如百家乐、轮盘或二十一点。荷官游戏和附在上面的优惠是一起公布的。本站不确认有真人桌台优惠。真人娱乐场页面说明桌台。",
    liveAlt: "暗色百家乐桌，扣着的纸牌，背景里一只虚化的轮盘",
    liveCta: "浏览真人娱乐场",
    sportsTitle: "体育优惠",
    sportsLede: "体育活动会点名一场赛事、一个盘口或一段时期。这一页不编造赛事优惠、赔率提升或比分。体育页说明体育博彩。优惠仍在产品里。",
    sportsAlt: "夜场体育场，金色灯光，前景是一块暗色玻璃面板",
    sportsCta: "浏览体育",
    arcadeTitle: "捕鱼和快速游戏",
    fishingTitle: "捕鱼活动",
    fishingBody: "街机捕鱼是独立分区。如果有活动，会写明这一点。这里没有核实，所以这张图不是进行中的优惠。捕鱼页说明这个街机分区。",
    fishingAlt: "风格化的街机光束和彩色鱼群",
    fishingCta: "浏览捕鱼",
    fastTitle: "快速游戏活动",
    fastBody: "快速回合游戏和老虎机、捕鱼不是同一个分区。本站没有核实快速游戏活动。快速游戏页说明这些形式。",
    fastAlt: "黑毡上的金色骰子和一张扣着的牌",
    fastCta: "浏览快速游戏",
    vipTitle: "VIP 奖励与会员",
    vipLede: "公开平台描述一条忠诚路径：会员身份可以随着游玩变化。本站不公布等级名称、返水比例或礼金金额。如果你的账户里有正式等级说明，它在产品里。某一行看不清，就问客服，不要凭画面猜测。",
    vipAlt: "暗色丝绒上，一张留白的黑色会员卡，边缘是金色",
    vipCta: "了解 VIP",
    vipSupport: "联系客服",
    seasonTitle: "季节活动的概念",
    seasonLede: "节日灯光是在表现一段有限的时间。它本身不是活动。真正的季节优惠需要你可以读到的日期和条款。这些没有被核实，所以没有倒计时，也没有过期标记。请把画面当成概念。",
    seasonAlt: "暗色赌场大厅，温暖的节日灯光和没有品牌的机台",
    seasonCta: "带日期的优惠包含什么",
    stepsTitle: "怎样对待一场优惠",
    stepsAlt: "暗色桌面上的金色笔、合上的黑色册子和一枚筹码",
    termsTitle: "活动条款通常包含什么",
    termsLede: "下面是一般说明。它们不是在说每一场 VWORLD 活动都使用每一条规则。适用的文字是和那场活动一起公布的文字。",
    termsAlt: "黑色桌面上，留白的金色边缘纸页和一只放大镜",
    termsCta: "网站条款",
    showTitle: "四件要分开看的事",
    showLede: "欢迎的一刻、你可以打开的分区、会员路径，以及带日期的活动，是不同的东西。混在一起，图画就会被误当成优惠。",
    responsibleTitle: "参加任何活动之前",
    responsibleIntro: "一旦涉及金钱，优惠仍然是博彩。优惠不改变下面的限额。",
    responsibleItems: [
      "不要把优惠当成追损的理由。",
      "参加之前先读条件。",
      "先设定个人花费限额。",
      "不要用生活必需的钱去投注。",
      "中间要休息。活动期限不是跳过休息的理由。",
      "确认你所在的地方允许你参与。",
    ],
    responsibleAlt: "灯光压低的桌面上，单独放着一枚金色筹码",
    responsibleCta: "责任博彩",
    age: "18+",
    faqTitle: "关于优惠的问题",
    closeTitle: "了解 VWORLD",
    closeLede: "先看各个游戏分区，了解活动会在哪里公布，并在把会员当成比例表之前阅读 VIP 页。",
    closeAlt: "从低处看暗色赌场大厅，地面铺着金色的光",
    closeGames: "浏览游戏",
    closeVip: "查看 VIP",
  },
} as const;

export function PromoView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.promotions, path: pagePaths.promotions },
  ];
  const faqItems = promoFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(faqItems)} />

      <section className="mx-auto w-full max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/pr.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070605] via-[#070605]/82 to-transparent" />
          <div className="relative flex min-h-[480px] flex-col justify-end p-6 sm:min-h-[560px] sm:p-10 lg:max-w-2xl">
            <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#topics" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>

      <PromoLobby
        locale={locale}
        labels={{
          categoryTitle: text.categoryTitle,
          categoryLede: text.categoryLede,
          search: text.search,
          searchLabel: text.searchLabel,
          badge: text.badge,
          listTitle: text.listTitle,
          empty: text.empty,
          viewAll: text.viewAll,
          more: text.more,
        }}
      />

      <section id="featured" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 pb-12 sm:px-6">
        <div className="relative min-h-[420px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/chest.webp" alt={text.featuredAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070605] via-[#070605]/80 to-transparent" />
          <div className="relative flex min-h-[420px] max-w-xl flex-col justify-end p-6 sm:p-10">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.editorial}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{text.featuredTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.featuredLede}</p>
            <a href="#terms" className="mt-5 inline-flex w-fit rounded-full border border-brass px-5 py-2.5 text-sm font-semibold text-brass">{text.featuredCta}</a>
          </div>
        </div>
      </section>

      <section id="welcome" className="scroll-mt-24 bg-[#100e09] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="lg:order-2">
            <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
              <Image src="/images/neon/chest.webp" alt={text.welcomeAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{text.welcomeTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.welcomeLede}</p>
            <a href="#terms" className="mt-5 inline-flex text-sm font-semibold text-brass">{text.welcomeCta}</a>
          </div>
        </div>
      </section>

      <section id="slots" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-[#1a160f]">
          <div className="relative aspect-video">
            <Image src="/images/neon/dragon.webp" alt={text.slotsAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold">{text.slotsTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{text.slotsLede}</p>
            <Link href={localePath(locale, pagePaths.slots)} className="mt-5 inline-flex rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-[#14120c]">{text.slotsCta}</Link>
          </div>
        </div>
      </section>

      <section id="live" className="scroll-mt-24 bg-[#100e09] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.liveTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.liveLede}</p>
            <Link href={localePath(locale, pagePaths.live)} className="mt-5 inline-flex rounded-full border border-brass px-5 py-2.5 text-sm font-semibold text-brass">{text.liveCta}</Link>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/baccarat.webp" alt={text.liveAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="sports" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <div className="relative min-h-[380px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/trophy.webp" alt={text.sportsAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#070605]/55 to-transparent" />
          <div className="relative flex min-h-[380px] max-w-xl flex-col justify-end p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.sportsTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.sportsLede}</p>
            <Link href={localePath(locale, pagePaths.sports)} className="mt-5 inline-flex w-fit rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-[#14120c]">{text.sportsCta}</Link>
          </div>
        </div>
      </section>

      <section id="arcade" className="scroll-mt-24 bg-[#100e09] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.arcadeTitle}</h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <article className="overflow-hidden rounded-3xl bg-[#1a160f]">
              <div className="relative aspect-[4/3]">
                <Image src="/images/neon/shark.webp" alt={text.fishingAlt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{text.fishingTitle}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text.fishingBody}</p>
                <Link href={localePath(locale, pagePaths.fishing)} className="mt-4 inline-flex text-sm font-semibold text-brass">{text.fishingCta}</Link>
              </div>
            </article>
            <article className="overflow-hidden rounded-3xl bg-[#1a160f]">
              <div className="relative aspect-[4/3]">
                <Image src="/images/neon/green-dice.webp" alt={text.fastAlt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.badge}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{text.fastTitle}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text.fastBody}</p>
                <Link href={localePath(locale, pagePaths.fastGames)} className="mt-4 inline-flex text-sm font-semibold text-brass">{text.fastCta}</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="vip" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#3d3424]">
          <Image src="/images/neon/crown.webp" alt={text.vipAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-[#070605]/62" />
          <div className="relative max-w-2xl p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.vipTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.vipLede}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href={localePath(locale, pagePaths.vip)} className="inline-flex items-center justify-center rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-[#14120c]">{text.vipCta}</Link>
              <Link href={localePath(locale, pagePaths.contact)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold">{text.vipSupport}</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="season" className="scroll-mt-24 bg-[#100e09] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/ingots.webp" alt={text.seasonAlt} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.concept}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">{text.seasonTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.seasonLede}</p>
            <a href="#terms" className="mt-5 inline-flex text-sm font-semibold text-brass">{text.seasonCta}</a>
          </div>
        </div>
      </section>

      <section id="steps" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl lg:sticky lg:top-24">
          <Image src="/images/neon/ingots.webp" alt={text.stepsAlt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">{text.stepsTitle}</h2>
          <ol className="mt-5 grid gap-0">
            {promoSteps.map((step, index) => (
              <li key={step.title.en} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-[#3d3424] py-4">
                <p className="font-display text-xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="font-display text-lg font-semibold">{step.title[locale]}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.body[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="terms" className="scroll-mt-24 bg-[#100e09] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <div className="relative mb-6 min-h-[220px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/shield.webp" alt={text.termsAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          </div>
          <h2 className="font-display text-3xl font-semibold">{text.termsTitle}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{text.termsLede}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {promoClauses.map((item) => (
              <article key={item.title.en} className="rounded-2xl bg-[#1a160f] p-5">
                <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
          <Link href={localePath(locale, pagePaths.terms)} className="mt-5 inline-flex text-sm font-semibold text-brass">{text.termsCta}</Link>
        </div>
      </section>

      <section id="showcase" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.showTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.showLede}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {promoShows.map((item) => (
            <article key={item.title.en} className="overflow-hidden rounded-3xl bg-[#1a160f]">
              <div className="relative aspect-[4/3]">
                <Image src={item.image} alt={item.title[locale]} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
                <Link href={destination(locale, item.href)} className="mt-4 inline-flex text-sm font-semibold text-brass">{text.more}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="responsible" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 pb-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/shield.webp" alt={text.responsibleAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#100e09]/84" />
          <div className="relative grid gap-6 p-6 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-start">
            <p className="flex h-16 w-16 items-center justify-center rounded-full border border-brass font-display text-lg font-semibold text-brass">{text.age}</p>
            <div className="max-w-2xl">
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
          <Image src="/images/neon/pr.webp" alt={text.closeAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#1a140c]/75 to-[#070605]/40" />
          <div className="relative flex min-h-[400px] flex-col items-center justify-center px-6 py-14 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href={localePath(locale, pagePaths.games)} className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.closeGames}</Link>
              <Link href={localePath(locale, pagePaths.vip)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{text.closeVip}</Link>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
