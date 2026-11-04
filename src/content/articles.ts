import type { Locale } from "@/i18n/locales";
import { pagePaths } from "@/lib/routes";

export type Article = {
  slug: string;
  date: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
  related: { href: string; label: Record<Locale, string> }[];
};

export const articles: readonly Article[] = [
  {
    slug: "how-this-site-is-organized",
    date: "2026-11-01",
    title: { en: "How the VWORLD Malaysia casino lobby is organised", zh: "VWORLD 马来西亚娱乐城大厅如何编排" },
    description: {
      en: "A map of the VWORLD casino and betting lobby for readers in Malaysia: slots, live tables, sports betting, fishing, fast games and lottery.",
      zh: "给马来西亚读者的大厅地图：老虎机、真人桌、体育博彩、捕鱼、快速游戏和彩票。",
    },
    paragraphs: {
      en: [
        "VWORLD is written here for readers in Malaysia as an online casino and sports betting lobby. The primary navigation follows the floors: sports betting, slots, live casino, fishing, fast games, promotions, VIP, and mobile access. Around those sit the pages a person needs before playing: how to start, and what this site will not claim, including a Malaysian licence.",
        "Top Lists is reserved for comparisons that have a recorded source. An empty listing is intentional. It is not a hidden ranking.",
        "News carries short notes about how to use the lobby. It is not a feed of offers. Guides stay in Get Started, rules stay in Responsible Gaming, and policies stay in Privacy, Terms, and the security guide.",
        "English and Simplified Chinese are separate pages. The language control keeps you on the same path when a translation exists. Each page states its own canonical URL and points to the other language with hreflang.",
      ],
      zh: [
        "VWORLD 在这里写成给马来西亚读者看的线上娱乐城和体育博彩大厅。主导航按分区划分：体育博彩、老虎机、真人娱乐城、捕鱼、快速游戏、优惠、VIP 和手机版。旁边是参与之前需要阅读的页面：如何开始，以及本站不会声明什么，包括马来西亚牌照。",
        "榜单只留给有来源的比较。目前没有榜单是有意为之，不是藏起来的排名。",
        "新闻只刊登如何使用大厅的短文，不是优惠信息流。操作说明留在开始使用，规则留在责任博彩，政策留在隐私、条款和安全说明。",
        "英文与简体中文是各自写成的页面。语言切换在有译文时留在同一路径。每个页面都有自己的规范网址，并用 hreflang 指向另一种语言。",
      ],
    },
    related: [
      { href: pagePaths.games, label: { en: "Game floors", zh: "游戏分区" } },
      { href: pagePaths.about, label: { en: "About VWORLD", zh: "关于 VWORLD" } },
      { href: pagePaths.faq, label: { en: "FAQ", zh: "常见问题" } },
    ],
  },
  {
    slug: "how-to-read-a-game-category",
    date: "2026-11-01",
    title: { en: "How to read a VWORLD casino category", zh: "怎样阅读 VWORLD 的娱乐城分类" },
    description: {
      en: "What a VWORLD casino category is for, for readers in Malaysia, and why provider names and prize figures stay off the page until they are verified.",
      zh: "给马来西亚读者：娱乐城分类页用来做什么，以及为什么供应商名称和奖金数字在核实之前不会出现。",
    },
    paragraphs: {
      en: [
        "A category page describes a kind of casino or betting play for readers in Malaysia. It tells you what the section is for, how it differs from the sections beside it, and which page to read next. It does not stand in for the product lobby.",
        "Slots, live casino, fishing, and fast games each have a floor. Sports and lottery have their own pages because a market price and a draw are not the same kind of product as a reel game.",
        "Supplier names, game counts, and prize figures are easy to copy and hard to keep true. This site leaves them out until a relationship or a number can be checked. If a figure is not on the page, it is not a promise.",
        "When you move from a category into the product, treat the product as the source of what is actually available. Availability changes. The category page will not freeze an old catalogue and call it current.",
      ],
      zh: [
        "分类页给马来西亚读者说明一种娱乐城或体育博彩的参与方式。它告诉你这一区是做什么的、和旁边的分区有什么不同，以及接下来该读哪一页。它不能代替产品里的大厅。",
        "老虎机、真人娱乐城、捕鱼和快速游戏各自成区。体育和彩票单独成页，因为盘口价格和开奖与转轮游戏不是同一类产品。",
        "供应商名称、游戏数量和奖金数字很容易被照抄，也很难一直保持正确。在合作关系或数字可以被核对之前，本站不写这些。页面上没有的数字，就不是承诺。",
        "从分类页进入产品之后，以产品里实际开放的内容为准。供应会变化。分类页不会把一份过期目录写成当前目录。",
      ],
    },
    related: [
      { href: pagePaths.slots, label: { en: "Slots", zh: "老虎机" } },
      { href: pagePaths.live, label: { en: "Live casino", zh: "真人娱乐场" } },
      { href: pagePaths.fishing, label: { en: "Fishing", zh: "捕鱼" } },
      { href: pagePaths.fastGames, label: { en: "Fast games", zh: "快速游戏" } },
    ],
  },
  {
    slug: "set-a-limit-before-you-play",
    date: "2026-11-01",
    title: { en: "Set a limit before casino or betting play", zh: "参与赌场或体育博彩之前先设限额" },
    description: {
      en: "Age, time and money limits for readers in Malaysia before a VWORLD casino game, a sports bet, or a number draw. Play is not income.",
      zh: "马来西亚读者在打开赌场游戏、体育投注或开奖之前，先处理年龄、时间和金额。参与不是收入。",
    },
    paragraphs: {
      en: [
        "Casino and betting play is entertainment. It is not a plan for income. This note is written for readers in Malaysia and does not say play is lawful for every person there. Decide your age, your time, and how much you can lose before the first stake.",
        "Write the money limit down before you open a wallet. Raising it during a session defeats the point of setting it. A loss is not a signal to continue. Stopping is a complete outcome.",
        "Time limits matter as much as money. Decide when you will leave, including when a session is going well. Fatigue and frustration both make the next decision worse.",
        "If play stops being something you can pause, use the responsible gaming page. It describes limits, breaks, and where to look for help in your own country. This website does not publish a helpline number it cannot verify.",
      ],
      zh: [
        "赌场和体育博彩是娱乐，不是收入计划。这篇说明写给马来西亚读者，并不表示每个人都可以合法参与。第一次下注之前，先决定年龄、时间和可以输掉的金额。",
        "打开钱包之前先把金额限额写下来。进行中再提高限额，就失去了设限的意义。输掉不是继续的信号。停下来本身就是一个完整的结果。",
        "时间限额和金额一样重要。事先决定何时离开，包括手感很好的时候。疲劳和烦躁都会让下一个决定变差。",
        "如果参与已经很难暂停，请阅读责任博彩页面。那里说明限额、休息，以及如何在你自己的国家寻找帮助。本站不公布无法核实的求助电话。",
      ],
    },
    related: [
      { href: pagePaths.responsible, label: { en: "Responsible gaming", zh: "责任博彩" } },
      { href: pagePaths.getStarted, label: { en: "Get started", zh: "开始使用" } },
      { href: pagePaths.faq, label: { en: "FAQ", zh: "常见问题" } },
    ],
  },
  {
    slug: "how-a-promotion-is-published",
    date: "2026-11-03",
    title: { en: "How a VWORLD casino promotion is published", zh: "一项线上博彩优惠怎样才算公布" },
    description: {
      en: "What readers in Malaysia should see beside a VWORLD campaign before an amount, a date, or a wagering rule can be treated as real.",
      zh: "马来西亚读者在把金额、日期或流水当成真的之前，应当在活动旁边看到什么。",
    },
    paragraphs: {
      en: [
        "A promotion is a campaign with conditions, not a headline. Before an amount means anything, the page that announces it has to say who qualifies, what action is required, and which terms govern the offer.",
        "This website does not print bonus amounts, deposit percentages, free credits, wagering multiples, or end dates. Those figures change, and an invented figure would be an offer this site is not making.",
        "New-member information, deposit-related information, and loyalty information are categories of campaign, not live deals. If the product shows an offer, read the terms next to that offer. Do not reconstruct them from a summary.",
        "VIP wording does not create a private promotion. A rate or an exclusive game is unpublished here until it can be checked. Responsible gaming still applies to any campaign that involves money.",
      ],
      zh: [
        "优惠是带条件的活动，不是一句标题。金额要有意义，公布它的页面必须同时写明谁有资格、需要做什么，以及哪一份条款约束这次活动。",
        "本站不印奖金金额、存款百分比、免费分数、流水倍数或结束日期。这些数字会变，编造出来的数字就成了本站并没有发出的要约。",
        "新会员信息、与存款相关的信息、会员信息，是活动的类别，不是正在进行的交易。如果产品里出现一项活动，请阅读活动旁边的条款，不要根据摘要把它还原出来。",
        "VIP 的措辞不会自动变成一项私人优惠。比例或专属游戏在能够核对之前，都不写在这里。任何涉及金钱的活动，责任博彩仍然适用。",
      ],
    },
    related: [
      { href: pagePaths.promotions, label: { en: "Promotions", zh: "优惠" } },
      { href: pagePaths.vip, label: { en: "VIP", zh: "VIP" } },
      { href: pagePaths.responsible, label: { en: "Responsible gaming", zh: "责任博彩" } },
    ],
  },
  {
    slug: "mobile-access-without-an-installer",
    date: "2026-11-03",
    title: { en: "VWORLD mobile casino without an installer", zh: "不用安装包也能用 VWORLD 手机版" },
    description: {
      en: "Why mobile casino access for readers in Malaysia is the browser in this version, and how an official Android or iOS file would be recognised.",
      zh: "为什么这一版给马来西亚读者的手机娱乐城入口是浏览器，以及正式文件应当怎样辨认。",
    },
    paragraphs: {
      en: [
        "This website opens in a phone browser. Language, floors, and the start page are the mobile experience that exists today. A responsive page is not a native app, and it does not require a file to be saved to the phone.",
        "An official Android package would be linked from the download page with the system, version, and date. An official iOS route would be a store listing this page actually links. Neither is published. A search result is not a substitute.",
        "Do not install an APK from a third-party site, and do not install a configuration profile to “enable” VWORLD. If the download page has no file, there is no official file.",
        "A page that will not load is a reason to check the address and try a current browser. It is not a reason to download a helper from another domain.",
      ],
      zh: [
        "本站可以在手机浏览器里打开。语言、分区和开始页，就是今天存在的手机体验。页面能自适应，并不等于原生应用，也不要求先把文件存进手机。",
        "正式的安卓安装包会从下载页链出，并写明系统、版本和日期。正式的苹果路径，是这一页真正链出的商店页面。两者都还没有公布。搜索结果不能代替。",
        "不要从第三方网站安装 APK，也不要为了“启用”VWORLD 去安装描述文件。如果下载页没有文件，就没有正式文件。",
        "页面打不开，应当核对地址并换一个较新的浏览器。这不是从另一个域名下载助手的理由。",
      ],
    },
    related: [
      { href: pagePaths.download, label: { en: "Download", zh: "下载" } },
      { href: pagePaths.security, label: { en: "Security", zh: "安全说明" } },
      { href: pagePaths.faq, label: { en: "FAQ", zh: "常见问题" } },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
