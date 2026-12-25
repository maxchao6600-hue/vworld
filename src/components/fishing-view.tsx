import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { FishingLobby } from "@/components/fishing-lobby";
import { JsonLd } from "@/components/json-ld";
import { fishCreatures, fishFaq, fishFeatures, fishLessons, fishSteps } from "@/content/fishing-lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    kicker: "Arcade fishing",
    title: "Fishing games Malaysia",
    lede: "Arcade fishing games for readers in Malaysia: cannons, targets and underwater scenes. This is not outdoor fishing, and these pictures are not a list of open titles.",
    heroAlt: "A gold arcade cannon firing a cyan beam through colorful stylized fish",
    explore: "Explore the scenes",
    note: "Illustrative arcade art. Not a released title, and not a launch button.",
    badge: "Illustrative scene",
    search: "Search scenes",
    searchLabel: "Search fishing scenes",
    featured: "Scene studies",
    empty: "No scene matches that search.",
    clear: "Show every scene",
    worldTitle: "An underwater game world",
    worldLede: "Fish-shooting games build a painted ocean: coral, ruins, creatures, and treasure effects. You are looking at a game set, not a reef you visit.",
    worldAlt: "Stylized sunken ruins, coral, and colorful fish in navy water",
    creaturesTitle: "Creature studies",
    creaturesLede: "Games sort targets by how they look and by the rule attached to them. A brighter creature is not a promised reward.",
    cannonTitle: "Cannons and other weapons",
    cannonLede: "The weapon is how you play. Games may offer more than one cannon, a lock, or a different shot. Cost, range, and any upgrade stay inside the game. This page has no damage chart.",
    cannonAlt: "Three stylized gold fish-shooter cannons, one firing a cyan beam",
    bossTitle: "Large creatures and boss-style targets",
    bossLede: "Some fish-shooting games bring in a much larger creature with its own moment in the round. The pictures show that idea. They name no boss, no timetable, and no prize.",
    bossAlt: "A huge stylized gold-scaled sea creature in dark navy water",
    featuresTitle: "What these games are built from",
    providersTitle: "No fishing supplier is named here",
    providersLede: "This website does not identify a studio that supplies the fishing floor. Names used elsewhere for the wider games page are not repeated, because a fishing partnership is not stated. Logos are not drawn.",
    providersAlt: "Unbranded arcade cabinets with abstract fish shapes on the screens",
    stepsTitle: "How a round is approached",
    stepsAlt: "A gold cannon muzzle and cyan shots in a dark arcade scene",
    mobileTitle: "Fish-shooting on a phone",
    mobileBody: "The public platform describes browser play and Android and iOS access. A download is linked only after the file, version, and date are verified. Not every scene is claimed to fit every screen.",
    mobileAlt: "A phone showing a blurred arcade cannon and colorful fish",
    mobileCta: "Download page",
    experienceTitle: "A different floor from slots and live tables",
    experienceLede: "Slots spin reels. Live casino is hosted by a dealer. Arcade fishing is a shooting scene: you aim, you fire, and the targets move. The result is still that game’s rule, not a skill guarantee.",
    experienceAlt: "A gold cannon and a sweep of colorful stylized fish",
    lessonsTitle: "How fish-shooting games work",
    relatedTitle: "Other floors",
    responsibleTitle: "Before the first shot",
    responsibleBody: "Be 18 or older, and old enough where you are. Set a time limit and a spending limit. Stop when you reach it. Chasing a loss breaks the limit. Take a break.",
    responsibleAlt: "A powered-down arcade cannon in dim underwater light",
    responsibleCta: "Responsible gaming",
    faqTitle: "Fishing-game questions",
    closeTitle: "The open games are in the product.",
    closeLede: "Use these scenes to learn the floor. Register through this site when you are ready, and read the rules of the game you actually open.",
    closeAlt: "A stylized sea serpent over a gold treasure chest",
  },
  zh: {
    kicker: "街机捕鱼",
    title: "马来西亚线上捕鱼",
    lede: "给马来西亚读者看的街机捕鱼：炮台、目标和水下场景。这不是户外钓鱼，这些图也不是正在开放的游戏清单。",
    heroAlt: "一门金色街机炮台射出青色光束，穿过色彩鲜明的风格化鱼群",
    explore: "浏览场景",
    note: "街机示意画。不是已上线的游戏，也不是启动按钮。",
    badge: "示意画面",
    search: "搜索场景",
    searchLabel: "搜索捕鱼场景",
    featured: "场景示意",
    empty: "没有符合搜索的场景。",
    clear: "显示全部场景",
    worldTitle: "水下的游戏世界",
    worldLede: "街机捕鱼搭的是一幅画出来的海洋：珊瑚、遗迹、生物和宝藏效果。你看到的是游戏布景，不是可以去的礁石。",
    worldAlt: "深蓝色海水里，风格化的沉船遗迹、珊瑚和彩色鱼群",
    creaturesTitle: "生物示意",
    creaturesLede: "游戏按外观和附带规则区分目标。更亮的生物不是承诺的奖励。",
    cannonTitle: "炮台和其他武器",
    cannonLede: "武器就是玩法。游戏可能提供不止一门炮、锁定，或不同的射击方式。费用、范围和升级都留在游戏里。这一页没有伤害表。",
    cannonAlt: "三门风格化的金色捕鱼炮，其中一门射出青色光束",
    bossTitle: "大型生物和首领式目标",
    bossLede: "有些街机捕鱼会让一只大得多的生物在一局里单独出场。这些图表现的是这个概念。它们不点名首领，不排时间，也不写奖金。",
    bossAlt: "深蓝色海水中，一只巨大的金色鳞片风格化海兽",
    featuresTitle: "这类游戏由什么组成",
    providersTitle: "这里没有点名捕鱼供应商",
    providersLede: "本站没有指出哪家工作室供应捕鱼分区。其他页面为整个游戏页列出的名称不在这里重复，因为没有声明捕鱼合作。标志也不绘制。",
    providersAlt: "没有品牌的街机机台，屏幕上是抽象的鱼形",
    stepsTitle: "怎样开始一局",
    stepsAlt: "暗色街机场景里的金色炮口和青色射击",
    mobileTitle: "在手机上玩街机捕鱼",
    mobileBody: "公开平台描述了浏览器，以及 Android 与 iOS 入口。下载只有在文件、版本和日期核实之后才会链出。这一页也不声称每个场景都适合每块屏幕。",
    mobileAlt: "一部手机，画面里是模糊的街机炮台和彩色鱼群",
    mobileCta: "下载页",
    experienceTitle: "和老虎机、真人桌台不是同一类",
    experienceLede: "老虎机转的是滚轮。真人娱乐场由荷官主持。街机捕鱼是射击场景：你瞄准，你发射，目标在动。结果仍然是那款游戏的规则，不是技术保证。",
    experienceAlt: "一门金色炮台和一排彩色的风格化鱼",
    lessonsTitle: "街机捕鱼怎么进行",
    relatedTitle: "其他分区",
    responsibleTitle: "第一发之前",
    responsibleBody: "年满 18 岁，并达到所在地的法定年龄。设定时间限额和花费限额。到了就停。追损会打破限额。中间要休息。",
    responsibleAlt: "昏暗的水下光线里，一门关闭的街机炮",
    responsibleCta: "责任博彩",
    faqTitle: "捕鱼游戏问题",
    closeTitle: "正在开放的游戏在产品里。",
    closeLede: "用这些场景了解这个分区。准备好了，再按本站的说明注册，并阅读你实际打开的那款规则。",
    closeAlt: "一条风格化海蛇盘在金色宝箱上方",
  },
} as const;

export function FishingView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.fishing, path: pagePaths.fishing },
  ];
  const faqItems = fishFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  const related = [
    { href: pagePaths.slots, label: dict.nav.slots },
    { href: pagePaths.live, label: dict.nav.live },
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
          <Image src="/images/neon/fg.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031018] via-[#031018]/80 to-transparent" />
          <div className="relative flex min-h-[480px] flex-col justify-end p-6 sm:min-h-[560px] sm:p-10 lg:max-w-2xl">
            <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#fish-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="fish-lobby" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-10 sm:px-6">
        <p className="mb-4 max-w-3xl text-sm leading-6 text-muted">{text.note}</p>
        <FishingLobby
          locale={locale}
          labels={{
            search: text.search,
            searchLabel: text.searchLabel,
            badge: text.badge,
            featured: text.featured,
            empty: text.empty,
            clear: text.clear,
            explore: text.explore,
          }}
        />
      </section>

      <section id="world" className="scroll-mt-24 bg-[#071018] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/ship.webp" alt={text.worldAlt} fill sizes="640px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.worldTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.worldLede}</p>
          </div>
        </div>
      </section>

      <section id="creatures" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.creaturesTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.creaturesLede}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {fishCreatures.map((item) => (
            <article key={item.title.en} className="overflow-hidden rounded-2xl bg-[#0c1822]">
              <div className="relative aspect-square">
                <Image src={item.image} alt={item.title[locale]} fill sizes="280px" className="object-cover" />
              </div>
              <div className="p-3">
                <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-xs leading-5 text-muted">{item.body[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="cannon" className="scroll-mt-24 bg-[#071018] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl lg:order-2">
            <Image src="/images/neon/cannon.webp" alt={text.cannonAlt} fill sizes="640px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.cannonTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.cannonLede}</p>
          </div>
        </div>
      </section>

      <section id="boss" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <div className="relative min-h-[380px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/octopus.webp" alt={text.bossAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031018] via-[#031018]/75 to-transparent" />
          <div className="relative max-w-xl p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.bossTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.bossLede}</p>
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#0b1520] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.featuresTitle}</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {fishFeatures.map((item, index) => (
              <article key={item.title.en} className="rounded-2xl border border-[#1e3a4c] bg-[#071018] p-5">
                <p className="font-display text-2xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-12">
        <Image src="/images/neon/controller.webp" alt={text.providersAlt} fill sizes="1400px" className="object-cover opacity-50" />
        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.providersTitle}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/85">{text.providersLede}</p>
        </div>
      </section>

      <section className="bg-[#071018] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/cannon.webp" alt={text.stepsAlt} fill sizes="680px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{text.stepsTitle}</h2>
            <ol className="mt-5 grid gap-3">
              {fishSteps.map((step, index) => (
                <li key={step.title.en} className="rounded-2xl bg-[#0c1822] p-4">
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

      <section className="bg-[#071018] py-12">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.experienceTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text.experienceLede}</p>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
            <Image src="/images/neon/reef.webp" alt={text.experienceAlt} fill sizes="640px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.lessonsTitle}</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {fishLessons.map((item) => (
            <article key={item.title.en} className="rounded-2xl bg-[#0c1822] p-5">
              <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
        <h3 className="mt-8 font-display text-xl font-semibold">{text.relatedTitle}</h3>
        <ul className="mt-3 flex flex-wrap gap-3">
          {related.map((item) => (
            <li key={item.href}>
              <Link href={localePath(locale, item.href)} className="inline-flex rounded-full border border-[#1e3a4c] px-4 py-2 text-sm font-semibold hover:border-brass hover:text-brass">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 pb-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/shield.webp" alt={text.responsibleAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-[#071018]/80" />
          <div className="relative max-w-2xl p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold">{text.responsibleTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">{text.responsibleBody}</p>
            <Link href={localePath(locale, pagePaths.responsible)} className="mt-6 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.responsibleCta}</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[860px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.faqTitle}</h2>
        <div className="mt-5">
          <FaqList items={faqItems} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 pb-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/fg.webp" alt={text.closeAlt} fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-[#031018]/72" />
          <div className="relative flex min-h-[340px] flex-col items-center justify-center px-6 py-12 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#fish-lobby" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{dict.nav.register}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
