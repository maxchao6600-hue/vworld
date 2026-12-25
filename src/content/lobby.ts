import type { Locale } from "@/i18n/locales";

export type Copy = Record<Locale, string>;

export const categories = [
  {
    id: "slots",
    href: "/slots",
    image: "/images/neon/dragon.webp",
    title: { en: "Online Slots", zh: "老虎机" } satisfies Copy,
    body: { en: "Reel games, grouped on their own floor.", zh: "转轮游戏，单独成区。" } satisfies Copy,
  },
  {
    id: "live",
    href: "/live",
    image: "/images/neon/dealer.webp",
    title: { en: "Live Casino", zh: "真人娱乐场" } satisfies Copy,
    body: { en: "Tables hosted by a dealer.", zh: "荷官主持的桌台。" } satisfies Copy,
  },
  {
    id: "sports",
    href: "/sports",
    image: "/images/neon/football.webp",
    title: { en: "Sports", zh: "体育" } satisfies Copy,
    body: { en: "Match and outright markets.", zh: "赛事与冠军盘口。" } satisfies Copy,
  },
  {
    id: "fishing",
    href: "/fishing",
    image: "/images/neon/koi.webp",
    title: { en: "Fishing Games", zh: "捕鱼" } satisfies Copy,
    body: { en: "Arcade fishing, title by title.", zh: "街机捕鱼，逐款查看。" } satisfies Copy,
  },
  {
    id: "fast",
    href: "/fast-games",
    image: "/images/neon/dice.webp",
    title: { en: "Fast Games", zh: "快速游戏" } satisfies Copy,
    body: { en: "Short rounds for a quick session.", zh: "短局，适合快速开一局。" } satisfies Copy,
  },
  {
    id: "lottery",
    href: "/lottery",
    image: "/images/neon/lottery.webp",
    title: { en: "Lottery", zh: "彩票" } satisfies Copy,
    body: { en: "Number draws, including 4D-style play.", zh: "数字开奖，包括四位数字玩法。" } satisfies Copy,
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export const showcaseGames = [
  { name: { en: "Dragon Reels", zh: "龙纹转轮" }, category: "slots", image: "/images/neon/dragon.webp", href: "/slots" },
  { name: { en: "Jade Vault", zh: "翠玉宝库" }, category: "slots", image: "/images/neon/tiles.webp", href: "/slots" },
  { name: { en: "High Card Room", zh: "高牌厅" }, category: "live", image: "/images/neon/dealer.webp", href: "/live" },
  { name: { en: "Night Wheel", zh: "夜色轮盘" }, category: "live", image: "/images/neon/wheel.webp", href: "/live" },
  { name: { en: "Koi Tide", zh: "锦鲤潮" }, category: "fishing", image: "/images/neon/koi.webp", href: "/fishing" },
  { name: { en: "Floodlight", zh: "球场灯光" }, category: "sports", image: "/images/neon/football.webp", href: "/sports" },
  { name: { en: "Two Dice", zh: "双骰" }, category: "fast", image: "/images/neon/dice.webp", href: "/fast-games" },
  { name: { en: "Four Balls", zh: "四球" }, category: "lottery", image: "/images/neon/lottery.webp", href: "/lottery" },
] as const;

export const studioNames = [
  "Playtech",
  "Asia Gaming",
  "DreamGaming",
  "AE Sexy",
  "SBOBET",
  "V-Power",
  "Mega888",
  "918Kiss",
] as const;

export const promotions = [
  {
    image: "/images/neon/gift.webp",
    href: "/promotions",
    title: { en: "Welcome path", zh: "欢迎路径" } satisfies Copy,
    body: {
      en: "A new-player offer is shown inside the product, with the terms beside it. Amounts are not printed here.",
      zh: "新玩家优惠显示在产品内，条款就在旁边。这里不印金额。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/lion.webp",
    href: "/slots",
    title: { en: "Slot floor", zh: "老虎机区" } satisfies Copy,
    body: {
      en: "Slot campaigns stay with the games they belong to. This page does not quote a prize.",
      zh: "老虎机活动留在对应游戏旁边。本页不引用奖金。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/crown.webp",
    href: "/vip",
    title: { en: "Member desk", zh: "会员席" } satisfies Copy,
    body: {
      en: "The public platform describes a loyalty path. Tier rates are not listed on this site.",
      zh: "公开平台提到会员路径。等级比例不列在本站。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/shield.webp",
    href: "/responsible-gaming",
    title: { en: "Read the limit first", zh: "先读限额" } satisfies Copy,
    body: {
      en: "A campaign is not a reason to skip a loss limit. The responsible gaming page is the reference.",
      zh: "活动不是跳过亏损限额的理由。责任博彩页是依据。",
    } satisfies Copy,
  },
] as const;

export const reasons = [
  {
    image: "/images/neon/tiles.webp",
    title: { en: "Separate floors", zh: "分区清楚" } satisfies Copy,
    body: {
      en: "Slots, live tables, sports, fishing, fast games, and lottery are separate areas.",
      zh: "老虎机、真人桌台、体育、捕鱼、快速游戏和彩票是分开的区域。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/phone.webp",
    title: { en: "Wide screen and phone", zh: "宽屏和手机" } satisfies Copy,
    body: {
      en: "The public platform describes access from a browser and from Android and iOS.",
      zh: "公开平台描述了浏览器，以及 Android 与 iOS 入口。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/wheel.webp",
    title: { en: "More than one kind of play", zh: "不止一种玩法" } satisfies Copy,
    body: {
      en: "Reels, dealer tables, markets, arcade fishing, short rounds, and number draws sit in one lobby.",
      zh: "转轮、荷官桌台、盘口、街机捕鱼、短局和数字开奖放在同一个大厅。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/shield.webp",
    title: { en: "A limit before the first stake", zh: "下注前先设限额" } satisfies Copy,
    body: {
      en: "This is gambling. Confirm your age and set a loss limit before a session starts.",
      zh: "这是博彩。开局之前先确认年龄，并设定亏损限额。",
    } satisfies Copy,
  },
] as const;

export const recommended = [
  {
    image: "/images/neon/dragon.webp",
    href: "/slots",
    title: { en: "Reel study", zh: "转轮示意" } satisfies Copy,
    body: { en: "A larger look at the slots floor.", zh: "老虎机分区的大图。" } satisfies Copy,
  },
  {
    image: "/images/neon/dealer.webp",
    href: "/live",
    title: { en: "Table study", zh: "桌台示意" } satisfies Copy,
    body: { en: "Felt and gold light for live tables.", zh: "真人桌台的毡面与金光。" } satisfies Copy,
  },
  {
    image: "/images/neon/basketball.webp",
    href: "/sports",
    title: { en: "Court study", zh: "球场示意" } satisfies Copy,
    body: { en: "A sports floor, without a fixture.", zh: "体育分区，不是某一场比赛。" } satisfies Copy,
  },
  {
    image: "/images/neon/shark.webp",
    href: "/fishing",
    title: { en: "Reef study", zh: "浅礁示意" } satisfies Copy,
    body: { en: "Color for the fishing floor.", zh: "捕鱼分区的色彩。" } satisfies Copy,
  },
] as const;

export const liveTables = [
  {
    image: "/images/neon/baccarat.webp",
    title: { en: "Baccarat", zh: "百家乐" } satisfies Copy,
    body: { en: "A dealer-hosted card table, when the product lists it.", zh: "荷官主持的牌桌，以产品挂出为准。" } satisfies Copy,
  },
  {
    image: "/images/neon/blackjack.webp",
    title: { en: "Blackjack", zh: "二十一点" } satisfies Copy,
    body: { en: "A card table of this type, when it is offered.", zh: "这类牌桌，在产品提供时才开放。" } satisfies Copy,
  },
  {
    image: "/images/neon/wheel.webp",
    title: { en: "Roulette", zh: "轮盘" } satisfies Copy,
    body: { en: "A wheel table, when the live floor includes it.", zh: "轮盘桌，在真人区包含它时才开放。" } satisfies Copy,
  },
] as const;

export const sportCards = [
  {
    image: "/images/neon/football.webp",
    title: { en: "Football", zh: "足球" } satisfies Copy,
  },
  {
    image: "/images/neon/basketball.webp",
    title: { en: "Basketball", zh: "篮球" } satisfies Copy,
  },
  {
    image: "/images/neon/tennis.webp",
    title: { en: "Tennis", zh: "网球" } satisfies Copy,
  },
  {
    image: "/images/neon/badminton.webp",
    title: { en: "Badminton", zh: "羽毛球" } satisfies Copy,
  },
] as const;

export const fishingCards = [
  {
    image: "/images/neon/koi.webp",
    title: { en: "Shallow reef", zh: "浅礁" } satisfies Copy,
    body: { en: "Design sample for the fishing floor.", zh: "捕鱼分区的设计示意。" } satisfies Copy,
  },
  {
    image: "/images/neon/shark.webp",
    title: { en: "Deep water", zh: "深水" } satisfies Copy,
    body: { en: "Design sample, not a released title.", zh: "设计示意，不是已上线的游戏名。" } satisfies Copy,
  },
] as const;

export const experiencePoints = [
  {
    title: { en: "Six floors in the lobby", zh: "大厅里的六个分区" } satisfies Copy,
    body: {
      en: "Slots, live casino, sports, fishing, fast games, and lottery each have a page.",
      zh: "老虎机、真人娱乐场、体育、捕鱼、快速游戏和彩票各自有页面。",
    } satisfies Copy,
  },
  {
    title: { en: "Desktop and mobile", zh: "桌面与手机" } satisfies Copy,
    body: {
      en: "The public platform describes browser play and phone access. An installer is linked only after the file is verified.",
      zh: "公开平台描述了浏览器和手机入口。安装包只有在文件核实之后才会链出。",
    } satisfies Copy,
  },
  {
    title: { en: "The product stays the source", zh: "以产品为准" } satisfies Copy,
    body: {
      en: "Prices, availability, and payment status are shown in the product. This website does not freeze them.",
      zh: "价格、是否开放和支付状态显示在产品里。本站不把它们写死。",
    } satisfies Copy,
  },
] as const;

export const vipPoints = [
  {
    title: { en: "A loyalty path", zh: "一条会员路径" } satisfies Copy,
    body: { en: "The public platform mentions membership. The detail sits in the product.", zh: "公开平台提到会员。细节在产品里。" } satisfies Copy,
  },
  {
    title: { en: "No printed rates", zh: "不印比例" } satisfies Copy,
    body: { en: "Cashback, tiers, and gift amounts are not promised on this page.", zh: "返水、等级和礼金金额不在本页承诺。" } satisfies Copy,
  },
  {
    title: { en: "Limits still apply", zh: "限额仍然适用" } satisfies Copy,
    body: { en: "Membership does not change the age rule or the need for a loss limit.", zh: "会员身份不改变年龄要求，也不取消亏损限额。" } satisfies Copy,
  },
] as const;

export const newsCovers = ["/images/neon/chest.webp", "/images/neon/phone.webp", "/images/neon/shield.webp"] as const;

export function categoryById(id: string) {
  return categories.find((item) => item.id === id);
}
