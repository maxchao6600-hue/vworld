import type { Copy } from "@/content/lobby";

export const liveCards = [
  {
    id: "baccarat",
    kind: "named",
    thumb: "/images/lc-thumb-baccarat.jpg",
    featured: "/images/lc-feat-baccarat.jpg",
    title: { en: "Baccarat", zh: "百家乐" } satisfies Copy,
    blurb: {
      en: "A dealer-hosted card table. The public site groups it with live games when the product lists it.",
      zh: "荷官主持的牌桌。公开网站把它归在真人游戏里，以产品挂出为准。",
    } satisfies Copy,
  },
  {
    id: "roulette",
    kind: "named",
    thumb: "/images/lc-thumb-roulette.jpg",
    featured: "/images/lc-feat-roulette.jpg",
    title: { en: "Roulette", zh: "轮盘" } satisfies Copy,
    blurb: {
      en: "A wheel table. It is named with the live floor, and it is open only when the product lists it.",
      zh: "轮盘桌。它和真人分区一起被提到，只有产品挂出时才开放。",
    } satisfies Copy,
  },
  {
    id: "blackjack",
    kind: "named",
    thumb: "/images/lc-thumb-blackjack.jpg",
    featured: "/images/lc-feat-blackjack.jpg",
    title: { en: "Blackjack", zh: "二十一点" } satisfies Copy,
    blurb: {
      en: "A card table aiming at 21. Named with the live floor, not confirmed table by table here.",
      zh: "以 21 点为目标的牌桌。和真人分区一起被提到，这里不逐桌确认。",
    } satisfies Copy,
  },
  {
    id: "sicbo",
    kind: "guide",
    thumb: "/images/lc-thumb-sicbo.jpg",
    featured: "",
    title: { en: "Sic Bo", zh: "骰宝" } satisfies Copy,
    blurb: {
      en: "A three-dice table. This is a rules guide. It is not listed as an open VWORLD table.",
      zh: "三颗骰子的桌台。这是规则说明，没有被列为正在开放的 VWORLD 桌台。",
    } satisfies Copy,
  },
  {
    id: "dragon",
    kind: "guide",
    thumb: "/images/lc-thumb-dragon.jpg",
    featured: "",
    title: { en: "Dragon Tiger", zh: "龙虎" } satisfies Copy,
    blurb: {
      en: "A two-card table. This is a rules guide. It is not listed as an open VWORLD table.",
      zh: "两张牌的桌台。这是规则说明，没有被列为正在开放的 VWORLD 桌台。",
    } satisfies Copy,
  },
  {
    id: "show",
    kind: "guide",
    thumb: "/images/lc-thumb-show.jpg",
    featured: "",
    title: { en: "Game shows", zh: "游戏秀" } satisfies Copy,
    blurb: {
      en: "A host and a studio wheel. No show title is named, because none is verified here.",
      zh: "主持人和演播室转盘。这里不点名任何节目，因为没有核实到具体名称。",
    } satisfies Copy,
  },
] as const;

export type LiveId = (typeof liveCards)[number]["id"];

export const liveSteps = [
  {
    title: { en: "Browse the table types", zh: "先看桌型" },
    body: { en: "Start with the categories on this page. They describe kinds of tables, not a live floor plan.", zh: "先看这一页的分类。它们描述的是桌台种类，不是实时平面图。" },
  },
  {
    title: { en: "Choose a table the product lists", zh: "选择产品挂出的桌台" },
    body: { en: "An open table is shown inside the product. A photo on this page is not that list.", zh: "正在开放的桌台显示在产品里。这一页的照片不是那份清单。" },
  },
  {
    title: { en: "Read the rules and the limits", zh: "阅读规则和限额" },
    body: { en: "Limits, payouts, and side bets belong on the table you open. They are not printed here.", zh: "限额、派彩和边注属于你打开的那张桌子。这里不印这些数字。" },
  },
  {
    title: { en: "Learn the table layout", zh: "看懂桌面" },
    body: { en: "The felt shows where a bet sits. The dealer works from that layout.", zh: "毡面标明注码放在哪里。荷官按这个布局进行。" },
  },
  {
    title: { en: "Stay inside your own limit", zh: "守住自己的限额" },
    body: { en: "Set a time and a spend before you sit down. Stop when you reach it.", zh: "入座前先定时间和花费。到了就停。" },
  },
] as const;

export const liveReasons = [
  {
    title: { en: "A dealer at the table", zh: "荷官在桌上" },
    body: { en: "Live games are hosted by a person you can see, rather than by a reel.", zh: "真人游戏由你看得到的荷官主持，而不是转轮。" },
  },
  {
    title: { en: "The table in front of you", zh: "眼前的桌台" },
    body: { en: "The public platform describes dealer-hosted tables on their own floor.", zh: "公开平台把荷官桌台放在独立分区。" },
  },
  {
    title: { en: "Classic felt games", zh: "经典毡面游戏" },
    body: { en: "Baccarat, roulette, and blackjack are the table types named with that floor.", zh: "百家乐、轮盘和二十一点是和这个分区一起被提到的桌型。" },
  },
  {
    title: { en: "More than one format", zh: "不止一种形式" },
    body: { en: "Dice tables, two-card tables, and studio shows exist in live gaming. This site explains them without listing them as open.", zh: "骰子桌、两张牌的桌台和演播室节目存在于真人游戏里。本站会说明，但不把它们列为已开放。" },
  },
  {
    title: { en: "Phone and desktop", zh: "手机与桌面" },
    body: { en: "The public platform describes browser play and Android and iOS access. It does not say every table is on every device.", zh: "公开平台描述了浏览器，以及 Android 与 iOS 入口。它没有说每张桌子都在每台设备上。" },
  },
  {
    title: { en: "A studio, not a catalogue", zh: "演播室，不是目录" },
    body: { en: "The photographs show the kind of room. They are not a schedule and not a table count.", zh: "照片表现的是这类房间。它们不是时间表，也不是桌台数量。" },
  },
] as const;

export const liveLessons = [
  {
    title: { en: "What live casino means", zh: "真人娱乐场是什么" },
    body: { en: "A live casino game is dealt by a person at a table, and you follow that table on a screen. It is a different floor from slots.", zh: "真人游戏由荷官在桌台上发牌或主持，你在屏幕上跟随那张桌子。它和老虎机不是同一个分区。" },
  },
  {
    title: { en: "What a live dealer does", zh: "真人荷官做什么" },
    body: { en: "The dealer runs the round: shuffling, dealing, spinning, or revealing a result, and the table shows where bets sit.", zh: "荷官主持一局：洗牌、发牌、转动或揭晓结果。桌面标明注码的位置。" },
  },
  {
    title: { en: "How live baccarat works", zh: "真人百家乐怎么进行" },
    body: { en: "Two hands are dealt, Player and Banker. The hand closer to nine wins. A tie is a third result. The third-card rule and the payouts are on that table.", zh: "发两手牌，闲家和庄家。更接近 9 点的一方赢。和局是第三种结果。第三张牌的规则和派彩写在那张桌子上。" },
  },
  {
    title: { en: "How live roulette works", zh: "真人轮盘怎么进行" },
    body: { en: "A dealer spins a wheel and a ball lands in one pocket. A European wheel has a single zero. An American wheel adds a double zero. This page does not say both are open.", zh: "荷官转动轮盘，小球落入一个格子。欧式轮盘有一个零。美式轮盘再加一个双零。这一页不说两种都已开放。" },
  },
  {
    title: { en: "How blackjack works", zh: "二十一点怎么进行" },
    body: { en: "You want a hand closer to 21 than the dealer without going over. Hit takes another card. Stand keeps the hand. The dealer then follows the rules posted on that table.", zh: "你要比荷官更接近 21 点，又不能超过。要牌是再拿一张。停牌是保留这一手。随后荷官按那张桌子公布的规则行动。" },
  },
  {
    title: { en: "What Sic Bo is", zh: "骰宝是什么" },
    body: { en: "Three dice are shaken under a cover. Bets name a total or a combination. The return is on that table’s paytable. Sic Bo is explained here and is not listed as open.", zh: "三颗骰子在盖子下摇动。注码指向点数总和或组合。派彩看那张桌子的赔付表。这里说明骰宝，但没有把它列为已开放。" },
  },
  {
    title: { en: "What Dragon Tiger is", zh: "龙虎是什么" },
    body: { en: "One card goes to Dragon and one to Tiger. The higher card wins. A tie follows that table’s own rule. Dragon Tiger is explained here and is not listed as open.", zh: "龙和虎各发一张牌。点数高的一方赢。和局按那张桌子自己的规则处理。这里说明龙虎，但没有把它列为已开放。" },
  },
  {
    title: { en: "Where the rules are shown", zh: "规则显示在哪里" },
    body: { en: "Limits, payouts, and extra bets are shown on the table you open in the product. This website does not publish them.", zh: "限额、派彩和附加投注显示在你于产品里打开的那张桌子上。本站不公布这些数字。" },
  },
] as const;

export const liveFaq = [
  {
    question: { en: "What is live casino?", zh: "真人娱乐场是什么？" },
    answer: { en: "It is dealer-hosted table play that you follow on a screen. VWORLD keeps that floor separate from slots, sports, fishing, and lottery.", zh: "它是由荷官主持、你在屏幕上跟随的桌台游戏。VWORLD 把这个分区和老虎机、体育、捕鱼、彩票分开。" },
  },
  {
    question: { en: "How is live casino different from online slots?", zh: "真人娱乐场和在线老虎机有什么不同？" },
    answer: { en: "Slots are reel games. Live casino games are run by a dealer at a table. The photographs on this page are table scenes, not a list of open tables.", zh: "老虎机是转轮游戏。真人游戏由荷官在桌台上主持。这一页的照片是桌台场景，不是正在开放的桌台清单。" },
  },
  {
    question: { en: "How does live baccarat work?", zh: "真人百家乐怎么玩？" },
    answer: { en: "Player and Banker each receive a hand. The hand closer to nine wins, and a tie is possible. Card values, the third card, and payouts are on the table, not on this page.", zh: "闲家和庄家各有一手牌。更接近 9 点的一方赢，也可能和局。牌点、第三张牌和派彩在桌子上，不在这一页。" },
  },
  {
    question: { en: "How do live roulette games work?", zh: "真人轮盘怎么玩？" },
    answer: { en: "The dealer spins a wheel and the ball settles in one pocket. You can bet a number or a colour, among the spots marked on that table. A European wheel has one zero. An American wheel also has a double zero. This page does not claim both are offered.", zh: "荷官转动轮盘，小球停在一个格子里。你可以押一个数字或一种颜色，以及其他标在那张桌子上的位置。欧式轮盘有一个零，美式轮盘还有一个双零。这一页不声称两种都提供。" },
  },
  {
    question: { en: "What is the objective of blackjack?", zh: "二十一点的目标是什么？" },
    answer: { en: "Finish closer to 21 than the dealer without going over. Hit draws a card. Stand ends your turn. The dealer’s drawing rule is the one posted at that table.", zh: "在不超过 21 点的前提下，比荷官更接近 21 点。要牌是再抽一张。停牌是结束你这一手。荷官抽牌规则以那张桌子公布的为准。" },
  },
  {
    question: { en: "What is Sic Bo?", zh: "骰宝是什么？" },
    answer: { en: "Sic Bo uses three dice under a cover. Bets are on totals or combinations, and the paytable is on the game. This website explains the game and does not list it as an open table.", zh: "骰宝用盖子下的三颗骰子。注码押在总和或组合上，赔付表在游戏里。本站说明这个游戏，但没有把它列为正在开放的桌台。" },
  },
  {
    question: { en: "Can I open live casino on a phone?", zh: "可以用手机打开真人娱乐场吗？" },
    answer: { en: "The public platform describes Android and iOS access, and play in a browser. It does not say that every table is available on every phone.", zh: "公开平台描述了 Android 与 iOS 入口，以及浏览器游玩。它没有说每张桌子都能在每部手机上打开。" },
  },
  {
    question: { en: "Where do I see which live tables are actually open?", zh: "在哪里看哪些真人桌台实际开放？" },
    answer: { en: "In the product. The scenes here are original photographs of table types, not a lobby of launched tables.", zh: "在产品里。这里的画面是桌型的原创照片，不是已上线桌台的大厅。" },
  },
  {
    question: { en: "Are live dealer games available around the clock?", zh: "真人荷官游戏是否全天开放？" },
    answer: { en: "This website does not publish operating hours. The product shows what is open when you are there.", zh: "本站不公布营业时间。你进入产品时，产品会显示当时开放的内容。" },
  },
  {
    question: { en: "Where are the rules and table limits?", zh: "规则和桌台限额在哪里？" },
    answer: { en: "On the table you open. This page explains how the games are played and does not print a minimum, a maximum, or a payout.", zh: "在你打开的那张桌子上。这一页说明玩法，不印最低限额、最高限额或派彩。" },
  },
] as const;
