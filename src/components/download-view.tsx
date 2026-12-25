import { StaticImage as Image } from "@/components/static-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import {
  androidChecks,
  downloadDevices,
  downloadFaq,
  downloadFeatures,
  downloadFixes,
  downloadFloors,
  downloadMethods,
  downloadSteps,
  iosNotes,
  securityPoints,
} from "@/content/download-lobby";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    kicker: "Mobile access",
    title: "VWORLD mobile casino",
    lede: "Mobile access for readers in Malaysia: use this website in a phone browser. No Android APK and no iOS listing is published. An official file would be named here with system, version and date.",
    heroAlt: "A black phone on a dark table, its screen a blurred gold casino interface",
    explore: "Explore Mobile Experience",
    guide: "View Installation Guide",
    openPage: "Open the page",
    experienceTitle: "Your Gaming Experience, On the Go",
    experienceLede: "On a phone, VWORLD currently means this website. The browser shows the same floors, the language control, and the start page. Account links in the header go to the start page, which does not contain a registration form. A responsive page is not a claim that a native app is installed.",
    experienceAlt: "A black phone leaning on a dark surface, the screen softly lit in gold",
    methodsTitle: "Three ways people look for access",
    methodsLede: "Two of them are application files. Neither file is published. The third is the browser, and that one is the site you are on.",
    devicesTitle: "What can open these pages",
    devicesLede: "The notes below are general. They are not a supported-device list and they do not name an operating-system version.",
    devicesAlt: "A phone, a tablet, and a laptop on a black desk with faint gold light",
    stepsTitle: "How to open VWORLD",
    androidTitle: "How an Android package would be recognized",
    androidLede: "Official application download is not currently available. The checks below are how a later file should be judged. They are not a link.",
    androidAlt: "A closed black booklet, a gold pen, and a phone face-down on a dark desk",
    androidHelp: "Questions already answered",
    iosTitle: "How iOS access should be judged",
    iosLede: "Official application download is not currently available. No store badge is shown, because no listing has been verified.",
    securityTitle: "Check the source before you trust a file",
    securityLede: "A familiar name on a download button is not a check. The checks are the address, the connection, and whether this page itself publishes the file.",
    securityAlt: "A dark phone beside a simple gold padlock",
    floorsTitle: "Floors you can open in the browser",
    floorsLede: "These categories are pages on this website. Opening one does not install an app.",
    featuresTitle: "What the mobile site actually does",
    featuresLede: "Only the behavior of this website is listed. Nothing here describes a button inside an unreleased app.",
    featuresAlt: "A phone screen of soft gold panels with no readable words",
    fixesTitle: "When something does not open",
    responsibleTitle: "A phone does not change the limits",
    responsibleIntro: "Mobile access is still gambling if money is involved. The screen size is not a reason to play longer.",
    responsibleItems: [
      "Be 18 or older, and old enough where you are.",
      "Set a spending limit before you start.",
      "Decide how long the session lasts.",
      "Take breaks. A phone in your pocket makes another session easy to start.",
      "Do not chase a loss from the same chair.",
      "Stop if play is no longer entertainment.",
    ],
    responsibleAlt: "A dark phone with the screen off, and one gold chip beside it",
    responsibleCta: "Responsible gaming",
    age: "18+",
    faqTitle: "Questions about mobile access",
    closeTitle: "Experience VWORLD Anywhere",
    closeLede: "Explore the VWORLD platform through a mobile-friendly experience and discover the available gaming categories. A file is official only when this page publishes it.",
    closeAlt: "Two black phones on a dark table under gold light",
    closeGames: "Explore Games",
    closeStart: "Get Started",
    closeSupport: "Contact Support",
    moreTitle: "Elsewhere on this site",
  },
  zh: {
    kicker: "手机入口",
    title: "VWORLD 手机版娱乐城",
    lede: "给马来西亚读者的手机入口：用手机浏览器打开本站。没有安卓安装包，也没有苹果商店页面。正式文件要在这里写明系统、版本和日期。",
    heroAlt: "暗色桌上的一部黑手机，屏幕是模糊的金色赌场界面",
    explore: "了解手机体验",
    guide: "查看安装说明",
    openPage: "打开页面",
    experienceTitle: "你的游戏体验，随时随地",
    experienceLede: "在手机上，VWORLD 目前指的是这个网站。浏览器里是同一批分区、语言切换和开始页。页头的账户入口通向开始页，那里没有注册表。页面能自适应，不等于已经安装了原生应用。",
    experienceAlt: "一部黑手机靠在暗色表面上，屏幕是柔和的金色",
    methodsTitle: "人们寻找入口的三种方式",
    methodsLede: "其中两种是应用文件。两个文件都没有公布。第三种是浏览器，也就是你现在所在的网站。",
    devicesTitle: "哪些设备能打开这些页面",
    devicesLede: "下面是一般说明。它们不是支持设备清单，也不点名操作系统版本。",
    devicesAlt: "黑桌上的一部手机、一台平板和一台笔记本电脑，屏幕上有淡淡的金光",
    stepsTitle: "怎样打开 VWORLD",
    androidTitle: "怎样认出一个安卓安装包",
    androidLede: "官方应用下载目前不提供。下面的核对方法，是用来判断以后的文件。它们不是链接。",
    androidAlt: "暗色桌上一本合上的黑册子、一支金色笔和一部扣着的手机",
    androidHelp: "已经回答的问题",
    iosTitle: "苹果入口应当怎样判断",
    iosLede: "官方应用下载目前不提供。没有画商店徽章，因为没有核实任何上架页面。",
    securityTitle: "相信文件之前先核对来源",
    securityLede: "下载按钮上一个眼熟的名字不算核对。要核对的是地址、连接，以及这一页自己有没有公布文件。",
    securityAlt: "一部暗色手机旁边，一只简单的金色挂锁",
    floorsTitle: "可以在浏览器里打开的分区",
    floorsLede: "这些分区是本站的页面。打开一页并不会安装应用。",
    featuresTitle: "手机上的网站实际能做什么",
    featuresLede: "这里只列本站的行为。没有一件事是在描述未发布应用里的按钮。",
    featuresAlt: "手机屏幕上是柔和的金色色块，没有可读的文字",
    fixesTitle: "打不开的时候",
    responsibleTitle: "换了手机，限额不变",
    responsibleIntro: "一旦涉及金钱，手机入口仍然是博彩。屏幕小，不是玩更久的理由。",
    responsibleItems: [
      "年满 18 岁，并达到所在地的法定年龄。",
      "开始前设定花费限额。",
      "先决定这一次玩多久。",
      "中间要休息。手机在口袋里，下一局很容易开始。",
      "不要坐在原地追损。",
      "如果已经不是娱乐，就停。",
    ],
    responsibleAlt: "屏幕关闭的暗色手机，旁边一枚金色筹码",
    responsibleCta: "责任博彩",
    age: "18+",
    faqTitle: "关于手机入口的问题",
    closeTitle: "随时随地体验 VWORLD",
    closeLede: "通过适合手机的体验探索 VWORLD，并查看现有的游戏分区。只有这一页公布了文件，才把它当成正式发布。",
    closeAlt: "暗色桌上两部黑手机，金色的光",
    closeGames: "浏览游戏",
    closeStart: "开始使用",
    closeSupport: "联系支持",
    moreTitle: "本站其他页面",
  },
} as const;

export function DownloadView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const text = copy[locale];
  const crumbs = [
    { name: dict.nav.home, path: pagePaths.home },
    { name: dict.nav.download, path: pagePaths.download },
  ];
  const faqItems = downloadFaq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  const more = [
    { href: pagePaths.promotions, label: dict.nav.promotions },
    { href: pagePaths.vip, label: dict.nav.vip },
    { href: pagePaths.faq, label: dict.nav.faq },
    { href: pagePaths.contact, label: dict.nav.contact },
    { href: pagePaths.responsible, label: dict.nav.responsible },
  ];

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <JsonLd data={faqJsonLd(faqItems)} />

      <section className="mx-auto w-full max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/dl.webp" alt="" fill preload sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover object-[72%_center] lg:object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070605] from-8% via-[#070605]/72 via-40% to-transparent" />
          <div className="relative flex min-h-[500px] flex-col justify-end p-6 sm:min-h-[580px] sm:p-10 lg:max-w-2xl">
            <Breadcrumbs locale={locale} label={dict.ui.breadcrumb} items={crumbs} />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-brass uppercase">{text.kicker}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-6xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{text.lede}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#experience" className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.explore}</a>
              <a href="#android" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white">{text.guide}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{text.experienceTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{text.experienceLede}</p>
        </div>
        <div className="relative min-h-[340px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/controller.webp" alt={text.experienceAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        </div>
      </section>

      <section id="methods" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.methodsTitle}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{text.methodsLede}</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {downloadMethods.map((item) => (
              <article key={item.title.en} className="overflow-hidden rounded-3xl bg-[#120f0c]">
                <div className="relative mx-auto aspect-[3/4] max-w-[240px]">
                  <Image src={item.image} alt={item.title[locale]} fill sizes="240px" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{item.title[locale]}</h3>
                  <p className="mt-2 text-sm font-semibold text-brass">{item.status[locale]}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="devices" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <div className="relative mb-6 min-h-[240px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/phone.webp" alt={text.devicesAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
        </div>
        <h2 className="font-display text-3xl font-semibold">{text.devicesTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.devicesLede}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {downloadDevices.map((item) => (
            <article key={item.title.en} className="rounded-2xl border-t-2 border-brass bg-[#120f0c] p-4">
              <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="steps" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[860px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.stepsTitle}</h2>
          <ol className="mt-6 grid gap-0">
            {downloadSteps.map((step, index) => (
              <li key={step.title.en} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-[#4a3d28] py-4">
                <p className="font-display text-xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="font-display text-lg font-semibold">{step.title[locale]}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.body[locale]}</p>
                  <Link href={localePath(locale, step.href)} className="mt-2 inline-flex text-sm font-semibold text-brass">{text.openPage}</Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="android" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
          <Image src="/images/neon/controller.webp" alt={text.androidAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">{text.androidTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-brass">{text.androidLede}</p>
          <ul className="mt-5 grid gap-3">
            {androidChecks.map((item) => (
              <li key={item.title.en}>
                <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </li>
            ))}
          </ul>
          <Link href={localePath(locale, pagePaths.faq)} className="mt-5 inline-flex text-sm font-semibold text-brass">{text.androidHelp}</Link>
        </div>
      </section>

      <section id="ios" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.iosTitle}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-brass">{text.iosLede}</p>
          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {iosNotes.map((item, index) => (
              <article key={item.title.en} className="rounded-3xl border border-[#4a3d28] p-5">
                <p className="font-display text-2xl font-semibold text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/shield.webp" alt={text.securityAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#070605]/82" />
          <div className="relative p-6 sm:p-10">
            <h2 className="max-w-2xl font-display text-3xl font-semibold">{text.securityTitle}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">{text.securityLede}</p>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {securityPoints.map((item) => (
                <article key={item.title.en} className="rounded-2xl bg-black/45 p-4">
                  <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{item.body[locale]}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="floors" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.floorsTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{text.floorsLede}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
            {downloadFloors.map((floor) => (
              <Link key={floor.href} href={localePath(locale, floor.href)} className="group overflow-hidden rounded-2xl bg-[#120f0c]">
                <article>
                  <div className="relative aspect-square">
                    <Image src={floor.image} alt={floor.title[locale]} fill sizes="(min-width: 1024px) 220px, 50vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-3">
                    <h3 className="font-display text-base font-semibold">{floor.title[locale]}</h3>
                    <p className="mt-1 text-xs leading-5 text-muted">{floor.body[locale]}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto grid w-full max-w-[1240px] scroll-mt-24 items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1fr]">
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl lg:sticky lg:top-24">
          <Image src="/images/neon/controller.webp" alt={text.featuresAlt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">{text.featuresTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{text.featuresLede}</p>
          <div className="mt-5 grid gap-3">
            {downloadFeatures.map((item) => (
              <article key={item.title.en} className="border-l-2 border-brass pl-4">
                <h3 className="font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="fixes" className="scroll-mt-24 bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.fixesTitle}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {downloadFixes.map((item, index) => (
              <article key={item.title.en} className="rounded-2xl bg-[#120f0c] p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-[860px] scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.faqTitle}</h2>
        <div className="mt-5">
          <FaqList items={faqItems} />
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

      <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-xl font-semibold">{text.moreTitle}</h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {more.map((item) => (
            <li key={item.href}>
              <Link href={localePath(locale, item.href)} className="inline-flex rounded-full border border-[#4a3d28] px-4 py-2 text-sm font-semibold hover:border-brass hover:text-brass">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-4 pb-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <Image src="/images/neon/dl.webp" alt={text.closeAlt} fill sizes="(min-width: 1240px) 1200px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#1a1408]/78 to-[#070605]/40" />
          <div className="relative flex min-h-[400px] flex-col items-center justify-center px-6 py-14 text-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-5xl">{text.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{text.closeLede}</p>
            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href={localePath(locale, pagePaths.games)} className="inline-flex items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">{text.closeGames}</Link>
              <Link href={localePath(locale, pagePaths.getStarted)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{text.closeStart}</Link>
              <Link href={localePath(locale, pagePaths.contact)} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">{text.closeSupport}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
