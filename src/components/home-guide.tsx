import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/i18n/locales";
import { localePath, pagePaths } from "@/lib/routes";
import { faqJsonLd, webPageJsonLd } from "@/lib/structured-data";

const copy = {
  en: {
    name: "VWORLD Malaysia | Online Casino and Sports Betting",
    description:
      "Written for readers in Malaysia, VWORLD explains online casino games and sports betting: slots, live dealers, fishing and fast games. No Malaysian licence is published here. 18+.",
    introTitle: "An online casino for Malaysia, one floor at a time",
    intro: [
      "VWORLD is written here for readers in Malaysia as an online casino and sports betting platform. The public pages explain online slots, live dealer games, sports betting, fishing games, fast games, and lottery. Offers and prices stay inside the product, where they can stay current.",
      "These pages do not take a stake and they do not open an account. They also do not say that casino or betting play is lawful for every person in Malaysia, and they do not publish a Malaysian licence. Login and Register lead to a start guide. A picture in the lobby is a design sample, not a released title.",
    ],
    floorsTitle: "What each part of the lobby is for",
    floors: [
      { href: pagePaths.slots, title: "Online slots", body: "Reel games. The slots page explains paylines, symbols, bonus features, and volatility without inventing a return-to-player figure." },
      { href: pagePaths.live, title: "Live casino", body: "Dealer-hosted tables. Baccarat, roulette, and blackjack are described as table types, and only when the product offers them." },
      { href: pagePaths.sports, title: "Sports betting", body: "Sports betting for readers in Malaysia. The sports page names market ideas such as a result, a handicap, and a total. It does not quote a price or a fixture." },
      { href: pagePaths.fishing, title: "Fishing games", body: "Arcade fish-shooting. Cannons and targets are the mechanic. It is not a page about outdoor fishing." },
      { href: pagePaths.fastGames, title: "Fast games", body: "Short rounds of dice, cards, wheels, or numbers. “Fast” describes the round, not the speed of a connection." },
      { href: pagePaths.lottery, title: "Lottery", body: "Number draws. The lottery page explains format, schedule, stake, and result as a set. It does not reprint a prize." },
    ],
    promoTitle: "Promotions and VIP, without invented numbers",
    promoBody: "The promotions page describes the kinds of campaigns a platform announces: new-member information, deposit-related information, and loyalty information. It does not print a bonus amount, a percentage, or a wagering multiple. VIP is described as a loyalty path. Tier rates and cashback are not published here.",
    promoCta: "Read promotions",
    vipCta: "Read VIP",
    trustTitle: "What this website will and will not claim",
    trust: [
      { title: "The address is the check", body: "Statements on this domain are the statements of this version. A similar name elsewhere is not confirmed." },
      { title: "No Malaysian licence", body: "This site does not print a Malaysian operating licence, a regulator, a registration number, or an office." },
      { title: "No installer yet", body: "Android and iOS are discussed on the download page. No APK and no App Store listing is published." },
      { title: "No payment list", body: "Cards, wallets, and transfer speeds are not named, because none have been confirmed for this website." },
    ],
    trustCta: "Security guide",
    safeTitle: "Responsible gaming comes before the lobby",
    safeBody: "Be 18 or older. A page written for Malaysia does not mean play is lawful for you. Set a spending limit and a time limit before the first session. Take breaks. Do not chase a loss. This site does not print a helpline number it cannot verify.",
    safeCta: "Responsible gaming",
    faqTitle: "Questions about the platform",
    faq: [
      { question: "What is VWORLD Malaysia?", answer: "An online casino and sports betting site explained for readers in Malaysia: slots, live dealers, sports betting, fishing, fast games, and lottery." },
      { question: "Is gambling legal in Malaysia?", answer: "This website does not say that it is. It publishes no Malaysian licence, and it does not tell every reader that play is lawful where they are." },
      { question: "Where do I find online slots?", answer: "On the slots page, which covers reel games, paylines, and how to read volatility without a made-up RTP." },
      { question: "Does VWORLD have a mobile app?", answer: "Not in this version. Use the website in a phone browser. The download page says when an official file would be listed." },
      { question: "Are bonuses listed on the homepage?", answer: "No amounts are listed. The promotions page explains how to read a campaign and where the terms have to appear." },
      { question: "What is the VIP page for?", answer: "It explains a loyalty path and the facts this website refuses to invent, including rates and exclusive games." },
      { question: "Can I register here?", answer: "No. The start page has no form. Do not send identity or payment details to an unpublished address." },
      { question: "Who should not use the site?", answer: "Anyone under 18, anyone under a higher local age, and anyone who cannot set a loss limit and keep it." },
    ],
  },
  zh: {
    name: "马来西亚线上娱乐城｜VWORLD 赌场与体育博彩",
    description: "写给马来西亚读者的 VWORLD 说明：线上娱乐城、老虎机、真人百家乐、体育博彩、捕鱼和快速游戏。这里不公布马来西亚牌照。仅限 18 岁以上。",
    introTitle: "给马来西亚读者的线上娱乐城说明",
    intro: [
      "VWORLD 在这里写成给马来西亚读者看的线上娱乐城和体育博彩。公开页面说明老虎机、真人百家乐、体育投注、捕鱼、快速游戏和彩票。优惠和价格留在产品里，那里才能保持是当前的。",
      "这些页面不接受投注，也不开账户。它们不说每个人在马来西亚都可以合法参与，也不公布马来西亚牌照。登录和注册通向一份开始说明。大厅里的图片是设计示意，不是已上线的游戏。",
    ],
    floorsTitle: "大厅的每一部分用来做什么",
    floors: [
      { href: pagePaths.slots, title: "在线老虎机", body: "转轮游戏。老虎机页说明赔付线、符号、奖励环节和波动，不编造返还率。" },
      { href: pagePaths.live, title: "真人娱乐城", body: "荷官主持的桌台。百家乐、轮盘和二十一点作为桌型来说明，并且以产品实际提供为准。" },
      { href: pagePaths.sports, title: "体育博彩", body: "给马来西亚读者看的体育投注。体育页说明赛果、让分、大小这类概念，不报赔率，也不指定赛程。" },
      { href: pagePaths.fishing, title: "捕鱼游戏", body: "街机捕鱼。炮台和目标是玩法。这一页不是户外钓鱼。" },
      { href: pagePaths.fastGames, title: "快速游戏", body: "骰子、纸牌、转盘或数字的短回合。“快”说的是回合短，不是网络更快。" },
      { href: pagePaths.lottery, title: "彩票", body: "数字开奖。彩票页把格式、时间、注额和结果放在一起说明，不转载奖金。" },
    ],
    promoTitle: "优惠和 VIP，不编造数字",
    promoBody: "优惠页说明一个平台会公布的活动类型：新会员信息、与存款相关的信息，以及会员信息。它不印奖金金额、百分比或流水倍数。VIP 被写成一条会员路径。等级比例和返水不发布在这里。",
    promoCta: "阅读优惠",
    vipCta: "阅读 VIP",
    trustTitle: "本站会说什么，也不会说什么",
    trust: [
      { title: "地址本身就是核对", body: "这个域名上的说法，才是这一版的说法。别处的相似名字没有被确认。" },
      { title: "没有马来西亚牌照", body: "本站不印马来西亚经营牌照、监管机构、注册号或办公地址。" },
      { title: "还没有安装包", body: "安卓和苹果在下载页讨论。没有公布 APK，也没有公布 App Store 页面。" },
      { title: "没有支付清单", body: "银行卡、钱包和到账速度都不点名，因为本站还没有确认任何一种。" },
    ],
    trustCta: "安全说明",
    safeTitle: "先看责任博彩，再进大厅",
    safeBody: "年满 18 岁。写给马来西亚读者，并不表示你本人可以合法参与。第一次开局前设定花费限额和时间限额。中间要休息。不要追损。本站不印无法核实的求助电话。",
    safeCta: "责任博彩",
    faqTitle: "关于这个平台的问题",
    faq: [
      { question: "VWORLD 马来西亚是什么？", answer: "给马来西亚读者看的线上娱乐城和体育博彩说明：老虎机、真人百家乐、体育投注、捕鱼、快速游戏和彩票。" },
      { question: "在马来西亚博彩合法吗？", answer: "本站不回答“合法”。这里不公布马来西亚牌照，也不告诉每一位读者，参与在他所在的地方是允许的。" },
      { question: "在线老虎机在哪里看？", answer: "在老虎机页。那里说明转轮、赔付线和如何理解波动，不编造返还率。" },
      { question: "VWORLD 有手机应用吗？", answer: "这一版没有。请用手机浏览器打开网站。正式文件会在何时列出，写在下载页。" },
      { question: "首页列出奖金了吗？", answer: "没有金额。优惠页说明怎样阅读一项活动，以及条款必须出现在哪里。" },
      { question: "VIP 页是做什么的？", answer: "它说明一条会员路径，以及本站拒绝编造的内容，包括比例和专属游戏。" },
      { question: "可以在这里注册吗？", answer: "不能。开始页没有表格。不要把身份或支付资料发到未公布的地址。" },
      { question: "谁不应当使用本站？", answer: "未满 18 岁的人、未达当地更高年龄的人，以及无法设定并遵守亏损限额的人。" },
    ],
  },
} as const;

export function HomeGuide({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const faqItems = text.faq.map((item) => ({ question: item.question, answer: item.answer }));

  return (
    <>
      <JsonLd data={webPageJsonLd({ locale, path: pagePaths.home, name: text.name, description: text.description })} />
      <JsonLd data={faqJsonLd(faqItems)} />
      <section className="mx-auto w-full max-w-[860px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.introTitle}</h2>
        <div className="mt-4 space-y-4">
          {text.intro.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-ink/90">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
      <section className="bg-[#0c0a08] py-12">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.floorsTitle}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {text.floors.map((floor) => (
              <article key={floor.href} className="rounded-2xl border border-[#4a3d28] p-5">
                <h3 className="font-display text-xl font-semibold">{floor.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{floor.body}</p>
                <Link href={localePath(locale, floor.href)} className="mt-3 inline-flex text-sm font-semibold text-brass">
                  {floor.title}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid w-full max-w-[1240px] gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold">{text.promoTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{text.promoBody}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={localePath(locale, pagePaths.promotions)} className="text-sm font-semibold text-brass">
              {text.promoCta}
            </Link>
            <Link href={localePath(locale, pagePaths.vip)} className="text-sm font-semibold text-brass">
              {text.vipCta}
            </Link>
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">{text.trustTitle}</h2>
          <div className="mt-4 grid gap-3">
            {text.trust.map((item) => (
              <article key={item.title}>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <Link href={localePath(locale, pagePaths.security)} className="mt-4 inline-flex text-sm font-semibold text-brass">
            {text.trustCta}
          </Link>
        </div>
      </section>
      <section className="bg-[#10140c] py-12">
        <div className="mx-auto w-full max-w-[860px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{text.safeTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-white/80">{text.safeBody}</p>
          <Link href={localePath(locale, pagePaths.responsible)} className="mt-5 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#14120c]">
            {text.safeCta}
          </Link>
        </div>
      </section>
      <section className="mx-auto w-full max-w-[860px] px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{text.faqTitle}</h2>
        <div className="mt-5">
          <FaqList items={faqItems} />
        </div>
      </section>
    </>
  );
}
