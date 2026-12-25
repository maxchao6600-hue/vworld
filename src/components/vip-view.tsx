import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { vipBenefits, vipFaq, vipFloors, vipGuide, vipJourney, vipReasons, vipServices, vipTiers } from "@/content/vip-lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    kicker: "Membership",
    title: "Casino VIP membership",
    lede: "The loyalty programme VWORLD describes for readers in Malaysia, and where membership facts would have to appear. Rates, cashback and exclusive games are not published here.",
    heroAlt: "A private black lounge with one warm gold lamp over an empty chair",
    explore: "Explore the VIP experience",
    join: "Join VWORLD",
    concept: "Conceptual card",
    introTitle: "A more refined gaming experience",
    introLede: "VIP, on this site, means a member experience built around a loyalty path. The idea is that an account can carry membership information separately from a public page. What that information contains is not guessed here. A dedicated experience matters because the conditions, if any, should be readable before someone treats a picture as a privilege.",
    introAlt: "A quiet private gaming room with one gold wall sconce",
    journeyTitle: "How the membership path is read",
    journeyLede: "The sequence below is the practical order. It is not a ladder of points, and it does not say how long any step takes.",
    journeyAlt: "A line of gold light across a dark casino floor",
    tiersTitle: "A conceptual progression",
    tiersLede: "Gold, platinum, diamond, and elite are visual studies. They show how clubs sometimes mark a path. VWORLD has not verified these names, and the cards carry no requirement, rate, or privilege.",
    benefitsTitle: "What is described, and what is not",
    benefitsLede: "Four ideas sit next to each other so a general membership concept is not mistaken for a confirmed perk.",
    loyaltyTitle: "How a loyalty program is usually read",
    loyaltyLede: "Programs often watch member activity, then apply rules the operator publishes. Reward eligibility, campaign entry, and membership conditions are those rules. Official reward information for VWORLD is not printed on this page, so nothing here is a promise of cashback or a gift.",
    loyaltyAlt: "A closed black box with a gold clasp and one gold chip",
    floorsTitle: "Floors a member can open",
    floorsLede: "Membership does not create a second casino. The same floors are open to read about here. No game is marked as exclusive to VIP.",
    moreFloors: "Other floors",
    supportTitle: "Member services",
    supportLede: "Support is for clarification. It does not turn this page into a rate card.",
    supportAlt: "A blank black folder and a gold pen on a private desk",
    supportCta: "Contact support",
    promoTitle: "Campaigns are announced separately",
    promoLede: "A member can look for campaigns the same way anyone else does: in the product, with the terms beside the offer. The promotions page explains that habit. No VIP-only promotion is fabricated here, and the artwork is not a live offer.",
    promoAlt: "Blank black cards with gold edges on a dark table",
    promoCta: "View promotions",
    mobileTitle: "Membership on a phone",
    mobileLede: "The public platform describes browser play and Android and iOS access. On a phone, the useful habit is the same: open the account, read the membership line, and look for campaigns where the product puts them. The handset below is a drawing of that idea. It is not a screenshot, and this version does not publish an installer.",
    mobileAlt: "A phone showing a blurred dark screen with a gold bar",
    mobileCta: "Download page",
    guideTitle: "Five steps before you rely on a membership line",
    guideAlt: "Five blank black cards in a column beside a gold pen",
    reasonsTitle: "Why the wording matters",
    reasonsLede: "A card design is easy to remember. The condition is what actually applies.",
    responsibleTitle: "Membership is not a reason to play more",
    responsibleIntro: "A loyalty path does not change the limits. The points below apply before any tier, real or imagined.",
    responsibleItems: [
      "Be 18 or older, and old enough where you are.",
      "Set a personal spending limit.",
      "Set a loss limit, and stop when you reach it.",
      "Decide how long the session lasts.",
      "Take breaks.",
      "Do not chase a loss because a membership path exists.",
    ],
    responsibleAlt: "One gold chip on a dim table in a private lounge",
    responsibleCta: "Responsible gaming",
    age: "18+",
    faqTitle: "Questions about VIP",
    closeTitle: "Experience the VWORLD VIP Club",
    closeLede: "Explore the floors, read how campaigns are announced, and ask support when a membership line needs a person.",
    closeAlt: "A low view along a dark lounge floor lined with gold light",
    closeGames: "Explore games",
    closePromos: "View promotions",
    closeSupport: "Contact support",
    termsCta: "Website terms",
  },
  zh: {
    kicker: "会员",
    title: "娱乐城 VIP 会员",
    lede: "给马来西亚读者看的会员制度说明，以及会员信息必须出现在哪里。返水、升级门槛和专属游戏不写在这里。",
    heroAlt: "私人黑色会客厅，一把空椅上方有一盏暖金色的灯",
    explore: "了解 VIP 体验",
    join: "加入 VWORLD",
    concept: "概念卡片",
    introTitle: "更从容的一种游戏体验",
    introLede: "在本站，VIP 指围绕忠诚路径建立的会员体验。意思是账户可以单独承载会员信息，而不把它们写在公开页面上。那些信息里有什么，这里不去猜。专门的体验之所以重要，是因为如果存在条件，应当在有人把一幅图当成特权之前就能读到。",
    introAlt: "安静的私人游戏室，墙上有一盏金色壁灯",
    journeyTitle: "会员路径怎么读",
    journeyLede: "下面是实际的顺序。它不是积分阶梯，也不说明每一步要多久。",
    journeyAlt: "一道金色的光穿过暗色赌场地面",
    tiersTitle: "概念上的进展",
    tiersLede: "金、铂、钻石和精英是视觉研究。它们表现俱乐部有时怎样标记一条路径。VWORLD 没有核实这些名称，卡片上也没有门槛、比例或特权。",
    benefitsTitle: "写明了什么，没写什么",
    benefitsLede: "四件事放在一起，是为了不把一般的会员概念误当成已经确认的福利。",
    loyaltyTitle: "忠诚计划通常怎么读",
    loyaltyLede: "计划常常观察会员活动，然后适用运营方公布的规则。奖励资格、能否参加活动、会员条件，都是那些规则。VWORLD 的正式奖励信息不印在这一页，所以这里没有承诺返水或礼品。",
    loyaltyAlt: "一只扣着的黑色盒子，金色搭扣，旁边一枚金色筹码",
    floorsTitle: "会员可以打开的分区",
    floorsLede: "会员身份不会另造一座娱乐场。可以在这里了解的是同一批分区。没有游戏被标成 VIP 专属。",
    moreFloors: "其他分区",
    supportTitle: "会员服务",
    supportLede: "客服用来把话说清楚。它不会把这一页变成比例表。",
    supportAlt: "私人桌上一份留白的黑色文件夹和一支金色笔",
    supportCta: "联系客服",
    promoTitle: "活动是另外公布的",
    promoLede: "会员寻找活动的方式和任何人一样：在产品里，条款就在优惠旁边。优惠页说明这个习惯。这里不编造只给 VIP 的优惠，画面也不是正在进行的活动。",
    promoAlt: "暗色桌面上几张金色边缘的留白黑卡",
    promoCta: "查看优惠",
    mobileTitle: "手机上的会员",
    mobileLede: "公开平台描述了浏览器，以及 Android 和 iOS 入口。在手机上，有用的习惯相同：打开账户，读会员那一行，并到产品放置活动的地方去找。下面的手机是这个概念的图画。它不是截图，这一版也没有公布安装包。",
    mobileAlt: "一部手机，暗色屏幕上有一条模糊的金色条",
    mobileCta: "下载页",
    guideTitle: "依赖会员说明之前的五步",
    guideAlt: "一列五张留白黑卡，旁边一支金色笔",
    reasonsTitle: "为什么措辞重要",
    reasonsLede: "卡片设计容易记住。真正适用的是条件。",
    responsibleTitle: "会员不是玩更多的理由",
    responsibleIntro: "忠诚路径不改变限额。下面这些在任何等级之前都适用，无论那个等级是真的还是想象的。",
    responsibleItems: [
      "年满 18 岁，并达到所在地的法定年龄。",
      "设定个人花费限额。",
      "设定亏损限额，到了就停。",
      "先决定这一次玩多久。",
      "中间要休息。",
      "不要因为存在会员路径就去追损。",
    ],
    responsibleAlt: "私人会客厅里，昏暗桌面上的一枚金色筹码",
    responsibleCta: "责任博彩",
    age: "18+",
    faqTitle: "关于 VIP 的问题",
    closeTitle: "体验 VWORLD VIP 会员俱乐部",
    closeLede: "先看各个分区，了解活动如何公布，会员说明需要人来解释时再问客服。",
    closeAlt: "沿暗色会客厅地面望去，一线金色的光",
    closeGames: "浏览游戏",
    closePromos: "查看优惠",
    closeSupport: "联系客服",
    termsCta: "网站条款",
  },
} as const;

export function VipView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.vip, path: pagePaths.vip },
  ];
  const faqItems = vipFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  const extraFloors = [
    { href: pagePaths.fishing, label: dict.nav.fishing },
    { href: pagePaths.fastGames, label: dict.nav.fastGames },
    { href: pagePaths.home, label: dict.nav.home },
  ];

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(faqItems)} />

      <section className="mx-auto w-full max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/vp.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070605] from-20% via-[#070605]/80 via-48% to-transparent" />
          <div className="relative flex min-h-[500px] flex-col justify-end p-6 sm:min-h-[580px] sm:p-10 lg:max-w-2xl">
            <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#experience" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">{text.join}</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="relative min-h-[340px] overflow-hidden rounded-3xl lg:order-2">
          <Image src="/images/neon/crown.webp" alt={text.introAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.introTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{text.introLede}</p>
        </div>
      </section>

      <section id="journey" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <div className="relative mb-6 min-h-[220px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/vip.webp" alt={text.journeyAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          </div>
          <h2 className="font-display text-3xl font-semibold">{text.journeyTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.journeyLede}</p>
          <ol className="mt-6 flex snap-x gap-3 overflow-x-auto pb-2">
            {vipJourney.map((step, index) => (
              <li key={step.title.en} className="w-64 shrink-0 snap-start rounded-2xl border border-[#4a3d28] bg-[#120f0c] p-4">
                <p className="font-display text-2xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{step.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="tiers" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.tiersTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{text.tiersLede}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {vipTiers.map((tier) => (
            <article key={tier.title.en} className="overflow-hidden rounded-3xl bg-[#120f0c]">
              <div className="relative aspect-[3/4]">
                <Image src={tier.image} alt={tier.title[locale]} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.concept}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{tier.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{tier.body[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="benefits" className="bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.benefitsTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.benefitsLede}</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-[#4a3d28] bg-[#4a3d28] md:grid-cols-2">
            {vipBenefits.map((item, index) => (
              <article key={item.title.en} className="bg-[#0c0a08] p-6">
                <p className="font-display text-3xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{item.mark[locale]}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="loyalty" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/chest.webp" alt={text.loyaltyAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.loyaltyTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{text.loyaltyLede}</p>
        </div>
      </section>

      <section id="floors" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.floorsTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.floorsLede}</p>
          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {vipFloors.map((floor) => (
              <article key={floor.href} className="overflow-hidden rounded-3xl bg-[#120f0c]">
                <div className="relative aspect-video">
                  <Image src={floor.image} alt={floor.title[locale]} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{floor.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{floor.body[locale]}</p>
                  <Link href={localePath(locale, floor.href)} className="mt-4 inline-flex text-sm font-semibold text-brass">{floor.title[locale]}</Link>
                </div>
              </article>
            ))}
          </div>
          <h3 className="mt-8 font-display text-lg font-semibold">{text.moreFloors}</h3>
          <ul className="mt-3 flex flex-wrap gap-3">
            {extraFloors.map((item) => (
              <li key={item.href}>
                <Link href={localePath(locale, item.href)} className="inline-flex rounded-full border border-[#4a3d28] px-4 py-2 text-sm font-semibold hover:border-brass hover:text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="support" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/shield.webp" alt={text.supportAlt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{text.supportTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{text.supportLede}</p>
            <ul className="mt-5 grid gap-3">
              {vipServices.map((item) => (
                <li key={item.title.en} className="border-t border-[#4a3d28] pt-3">
                  <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.body[locale]}</p>
                </li>
              ))}
            </ul>
            <Link href={localePath(locale, pagePaths.contact)} className="mt-6 inline-flex rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-[#14120c]">{text.supportCta}</Link>
          </div>
        </div>
      </section>

      <section id="campaigns" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="lg:order-2">
            <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
              <Image src="/images/neon/gift.webp" alt={text.promoAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.promoTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.promoLede}</p>
            <Link href={localePath(locale, pagePaths.promotions)} className="mt-5 inline-flex rounded-full border border-brass px-5 py-2.5 text-sm font-semibold text-brass">{text.promoCta}</Link>
          </div>
        </div>
      </section>

      <section id="mobile" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[220px_1fr]">
        <div className="relative mx-auto aspect-[3/4] w-48 overflow-hidden rounded-[2rem] border border-[#4a3d28]">
          <Image src="/images/neon/phone.webp" alt={text.mobileAlt} fill sizes="192px" className="object-cover" />
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{text.concept}</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">{text.mobileTitle}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{text.mobileLede}</p>
          <Link href={localePath(locale, pagePaths.download)} className="mt-6 inline-flex rounded-full border border-brass px-5 py-2.5 text-sm font-semibold text-brass">{text.mobileCta}</Link>
        </div>
      </section>

      <section id="guide" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/trophy.webp" alt={text.guideAlt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{text.guideTitle}</h2>
            <ol className="mt-5 grid gap-0">
              {vipGuide.map((step, index) => (
                <li key={step.title.en} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-[#4a3d28] py-4">
                  <p className="font-display text-xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{step.title[locale]}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{step.body[locale]}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href={localePath(locale, pagePaths.terms)} className="mt-2 inline-flex text-sm font-semibold text-brass">{text.termsCta}</Link>
          </div>
        </div>
      </section>

      <section id="reasons" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.reasonsTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.reasonsLede}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {vipReasons.map((item) => (
            <article key={item.title.en} className="rounded-2xl border border-[#4a3d28] p-5">
              <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="responsible" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 pb-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/shield.webp" alt={text.responsibleAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#0c0a08]/86" />
          <div className="relative grid gap-6 p-6 sm:p-10 lg:grid-cols-[auto_1fr]">
            <p className="flex h-16 w-16 items-center justify-center rounded-full border border-brass font-display text-lg font-semibold text-brass">{text.age}</p>
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold">{text.responsibleTitle}</h2>
              <p className="mt-3 text-sm leading-7 text-white/85">{text.responsibleIntro}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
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
          <Image src="/images/neon/vp.webp" alt={text.closeAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#1a1408]/78 to-[#070605]/35" />
          <div className="relative flex min-h-[400px] flex-col items-center justify-center px-6 py-14 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href={localePath(locale, pagePaths.games)} className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.closeGames}</Link>
              <Link href={localePath(locale, pagePaths.promotions)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{text.closePromos}</Link>
              <Link href={localePath(locale, pagePaths.contact)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{text.closeSupport}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
