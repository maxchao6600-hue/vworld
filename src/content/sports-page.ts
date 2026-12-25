import type { Copy } from "@/content/lobby";

export const sportsMeta = {
  title: { en: "VWORLD Sports Betting Malaysia | How Markets Are Read", zh: "马来西亚体育博彩｜VWORLD 盘口怎么看" } satisfies Copy,
  description: {
    en: "Sports betting for readers in Malaysia: football, badminton and other categories, plus handicaps and totals. No price, score or fixture is printed. 18+.",
    zh: "给马来西亚读者的体育博彩：足球、羽毛球等分类，以及让分和大小盘。不印赔率、比分或赛程。仅限 18 岁以上。",
  } satisfies Copy,
};

export const sportsCategories = [
  { id: "football", image: "/images/neon/football.webp", title: { en: "Football", zh: "足球" } satisfies Copy, markets: { en: "Winner · Handicap · Total", zh: "赛果 · 让分 · 大小" } satisfies Copy },
  { id: "basketball", image: "/images/neon/basketball.webp", title: { en: "Basketball", zh: "篮球" } satisfies Copy, markets: { en: "Winner · Spread · Total", zh: "胜负 · 让分 · 总分" } satisfies Copy },
  { id: "tennis", image: "/images/neon/tennis.webp", title: { en: "Tennis", zh: "网球" } satisfies Copy, markets: { en: "Match · Set · Games", zh: "比赛 · 盘 · 局" } satisfies Copy },
  { id: "badminton", image: "/images/neon/badminton.webp", title: { en: "Badminton", zh: "羽毛球" } satisfies Copy, markets: { en: "Match · Game", zh: "比赛 · 局" } satisfies Copy },
  { id: "volleyball", image: "/images/neon/volleyball.webp", title: { en: "Volleyball", zh: "排球" } satisfies Copy, markets: { en: "Match · Set", zh: "比赛 · 局" } satisfies Copy },
  { id: "table-tennis", image: "/images/neon/tabletennis.webp", title: { en: "Table tennis", zh: "乒乓球" } satisfies Copy, markets: { en: "Match · Game", zh: "比赛 · 局" } satisfies Copy },
  { id: "baseball", image: "/images/neon/baseball.webp", title: { en: "Baseball", zh: "棒球" } satisfies Copy, markets: { en: "Winner · Run line · Total", zh: "胜负 · 让分 · 大小" } satisfies Copy },
  { id: "rugby", image: "/images/neon/rugby.webp", title: { en: "Rugby", zh: "橄榄球" } satisfies Copy, markets: { en: "Winner · Handicap", zh: "赛果 · 让分" } satisfies Copy },
  { id: "esports", image: "/images/neon/controller.webp", title: { en: "Esports", zh: "电子竞技" } satisfies Copy, markets: { en: "Match · Map", zh: "比赛 · 地图" } satisfies Copy },
] as const;

export const featuredSports = [
  {
    id: "football",
    image: "/images/neon/football.webp",
    title: { en: "Football", zh: "足球" } satisfies Copy,
    body: {
      en: "Match result, margin, and total markets, when the product lists a fixture.",
      zh: "赛果、净胜和大小盘，在产品挂出赛事后才看得到。",
    } satisfies Copy,
  },
  {
    id: "basketball",
    image: "/images/neon/basketball.webp",
    title: { en: "Basketball", zh: "篮球" } satisfies Copy,
    body: {
      en: "Point spreads and totals follow the rule written on that market.",
      zh: "让分和总分以该盘口上写明的规则为准。",
    } satisfies Copy,
  },
  {
    id: "tennis",
    image: "/images/neon/tennis.webp",
    title: { en: "Tennis", zh: "网球" } satisfies Copy,
    body: {
      en: "Match and set markets, settled the way the product describes.",
      zh: "比赛和盘数市场，按产品中的说明结算。",
    } satisfies Copy,
  },
  {
    id: "badminton",
    image: "/images/neon/badminton.webp",
    title: { en: "Badminton", zh: "羽毛球" } satisfies Copy,
    body: {
      en: "Game and match markets, only while the product is offering them.",
      zh: "局数和比赛盘口，只在产品提供时开放。",
    } satisfies Copy,
  },
] as const;

export const sportsMarkets = [
  {
    image: "/images/neon/trophy.webp",
    title: { en: "Match winner", zh: "赛果" } satisfies Copy,
    body: {
      en: "The side that wins the match, or the draw where that selection exists. The price is read in the product.",
      zh: "赢下比赛的一方，或在有平局选项时选择平局。赔率在产品里查看。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/whistle.webp",
    title: { en: "Handicap", zh: "让分" } satisfies Copy,
    body: {
      en: "One side starts with a virtual lead or deficit. Settlement follows the rule on that market.",
      zh: "一方带着虚拟的领先或落后开赛。结算按该盘口的规则。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/basketball.webp",
    title: { en: "Over / under", zh: "大 / 小" } satisfies Copy,
    body: {
      en: "A total, such as goals or points, is set in the product. You choose over or under that number. The number is not printed here.",
      zh: "进球或得分等总数在产品里设定。你选择大于或小于那个数字。数字不印在这里。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/football.webp",
    title: { en: "Both teams to score", zh: "双方都进球" } satisfies Copy,
    body: {
      en: "Whether each team scores at least once. It appears only when the product lists it.",
      zh: "两队是否都至少进一球。只有产品挂出这个盘时才有。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/trophy.webp",
    title: { en: "Outright winner", zh: "冠军" } satisfies Copy,
    body: {
      en: "A winner of a competition, rather than the result of one match. Settlement rules stay in the product.",
      zh: "一项赛事的冠军，而不是单场胜负。结算规则留在产品里。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/trophy.webp",
    title: { en: "Tournament markets", zh: "赛事盘口" } satisfies Copy,
    body: {
      en: "Markets tied to a competition as a whole. The competition name is shown in the product, not on this page.",
      zh: "挂在整项赛事上的盘口。赛事名称显示在产品里，不写在这一页。",
    } satisfies Copy,
  },
] as const;

export const coverageNotes = [
  {
    id: "football",
    title: { en: "Football competitions", zh: "足球赛事" } satisfies Copy,
    body: { en: "League and cup markets, named in the product when they are open.", zh: "联赛和杯赛盘口，开放时在产品里写出名称。" } satisfies Copy,
  },
  {
    id: "basketball",
    title: { en: "Basketball competitions", zh: "篮球赛事" } satisfies Copy,
    body: { en: "Domestic and international events, listed only while they are offered.", zh: "国内和国际赛事，只在提供时列出。" } satisfies Copy,
  },
  {
    id: "tennis",
    title: { en: "Tennis tournaments", zh: "网球赛事" } satisfies Copy,
    body: { en: "Tournament names and draws stay with the market.", zh: "赛事名称和对阵留在盘口旁边。" } satisfies Copy,
  },
  {
    id: "badminton",
    title: { en: "Badminton tournaments", zh: "羽毛球赛事" } satisfies Copy,
    body: { en: "Match markets for events the product chooses to list.", zh: "产品选择挂出的比赛盘口。" } satisfies Copy,
  },
  {
    id: "volleyball",
    title: { en: "Volleyball", zh: "排球" } satisfies Copy,
    body: { en: "Set and match markets, when a fixture is actually listed.", zh: "局数和比赛盘，在确实有赛程时才有。" } satisfies Copy,
  },
  {
    id: "table-tennis",
    title: { en: "Table tennis", zh: "乒乓球" } satisfies Copy,
    body: { en: "Short-format matches, with rules on the market itself.", zh: "短局比赛，规则写在盘口上。" } satisfies Copy,
  },
  {
    id: "baseball",
    title: { en: "Baseball", zh: "棒球" } satisfies Copy,
    body: { en: "Run lines and totals follow the product's settlement note.", zh: "让分和大小按产品中的结算说明。" } satisfies Copy,
  },
  {
    id: "rugby",
    title: { en: "Rugby", zh: "橄榄球" } satisfies Copy,
    body: { en: "Match and handicap markets, without a printed fixture list here.", zh: "赛果和让分盘，这一页不印赛程表。" } satisfies Copy,
  },
  {
    id: "esports",
    title: { en: "Esports", zh: "电子竞技" } satisfies Copy,
    body: {
      en: "Markets on competitive video-game events. Treat the settlement rules as their own.",
      zh: "电子竞技赛事盘口。结算规则按该项自己的说明。",
    } satisfies Copy,
  },
] as const;

export const sportsFeatures = [
  {
    title: { en: "Several sports, one floor", zh: "多项运动，一个分区" } satisfies Copy,
    body: { en: "The sports area is separate from slots, live tables, and lottery.", zh: "体育区和老虎机、真人桌台、彩票是分开的。" } satisfies Copy,
  },
  {
    title: { en: "Market types, not prices", zh: "盘口类型，不是赔率" } satisfies Copy,
    body: { en: "This page names the kind of market. It does not quote a price.", zh: "这一页说明盘口种类，不报赔率。" } satisfies Copy,
  },
  {
    title: { en: "A wide-screen lobby", zh: "宽屏也能看" } satisfies Copy,
    body: { en: "Categories, markets, and the start guide are laid out for a desktop page.", zh: "分类、盘口和开始说明按桌面页面排布。" } satisfies Copy,
  },
  {
    title: { en: "Phone access", zh: "手机入口" } satisfies Copy,
    body: { en: "The public platform describes Android and iOS access. No installer is linked until the file is verified.", zh: "公开平台描述了 Android 与 iOS 入口。文件核实之前不链安装包。" } satisfies Copy,
  },
  {
    title: { en: "Category navigation", zh: "分类导航" } satisfies Copy,
    body: { en: "Each sport card on this page jumps to the note for that sport.", zh: "这一页的每张运动卡片都会跳到该项的说明。" } satisfies Copy,
  },
  {
    title: { en: "A limit still comes first", zh: "限额仍然在先" } satisfies Copy,
    body: { en: "A sports market is gambling. Age and a loss limit apply before the first stake.", zh: "体育盘口也是博彩。第一次下注前先看年龄和亏损限额。" } satisfies Copy,
  },
] as const;

export const sportsSteps = [
  {
    title: { en: "Confirm you are allowed to play", zh: "确认你可以参与" } satisfies Copy,
    body: { en: "Be 18 or older. This page is written for readers in Malaysia and does not say sports betting is lawful for every person there.", zh: "年满 18 岁。这一页写给马来西亚读者，并不表示每个人都可以在马来西亚合法投注。" } satisfies Copy,
  },
  {
    title: { en: "Register through this site", zh: "从本站注册" } satisfies Copy,
    body: { en: "Use Get Started. The header buttons lead there, not to an unverified mirror.", zh: "使用开始使用页面。页眉按钮会到那里，而不是未经核实的镜像。" } satisfies Copy,
  },
  {
    title: { en: "Choose a sport", zh: "选择一项运动" } satisfies Copy,
    body: { en: "Open a category, then read which markets the product is actually listing.", zh: "打开一个分类，再看产品实际挂出了哪些盘口。" } satisfies Copy,
  },
  {
    title: { en: "Read the market rule", zh: "先读盘口规则" } satisfies Copy,
    body: { en: "Handicap, total, and settlement notes belong to that market.", zh: "让分、总数和结算说明属于那个盘口。" } satisfies Copy,
  },
  {
    title: { en: "Set a limit first", zh: "先设限额" } satisfies Copy,
    body: { en: "Decide the time and the money you can lose before the session starts.", zh: "开局前决定时间和可以输掉的金额。" } satisfies Copy,
  },
] as const;

export const sportsFaq = [
  {
    question: { en: "What sports are available?", zh: "有哪些运动？" } satisfies Copy,
    answer: {
      en: "For readers in Malaysia, this page groups football, badminton, basketball, tennis and other sports. A market exists only when the product lists it. No league is named here.",
      zh: "给马来西亚读者，这一页把足球、羽毛球、篮球、网球和其他运动放在一起。只有产品挂出盘口时，那个盘口才存在。这里不点名联赛。",
    } satisfies Copy,
  },
  {
    question: { en: "What is a match winner market?", zh: "赛果盘是什么？" } satisfies Copy,
    answer: {
      en: "It is a bet on which side wins the match, or on the draw when that choice is offered. The price is shown in the product.",
      zh: "它是对哪一方赢得比赛的选择，在提供平局时也可以选平局。赔率显示在产品里。",
    } satisfies Copy,
  },
  {
    question: { en: "What is handicap betting?", zh: "让分是什么？" } satisfies Copy,
    answer: {
      en: "One side is given a virtual head start or a deficit before the result is settled. The line and the rule are on the market, not on this page.",
      zh: "结算前，一方被加上虚拟的领先或落后。让分线和规则在盘口上，不在这一页。",
    } satisfies Copy,
  },
  {
    question: { en: "What is over/under?", zh: "大/小是什么？" } satisfies Copy,
    answer: {
      en: "You choose whether a total, such as goals or points, finishes over or under a number set in the product. This page does not print that number.",
      zh: "你选择进球或得分等总数会高于还是低于产品里设定的数字。这一页不印那个数字。",
    } satisfies Copy,
  },
  {
    question: { en: "Can I follow sports on a phone?", zh: "可以用手机看体育吗？" } satisfies Copy,
    answer: {
      en: "The public platform describes Android and iOS access. This website links an installer only after the file, version, and date are verified.",
      zh: "公开平台描述了 Android 与 iOS 入口。本站只有在文件、版本和日期核实之后才会链出安装包。",
    } satisfies Copy,
  },
  {
    question: { en: "Where do I see which events are open?", zh: "在哪里看正在开放的赛事？" } satisfies Copy,
    answer: {
      en: "In the product. This page does not publish fixtures, scores, or kickoff times, because those change.",
      zh: "在产品里。这一页不公布赛程、比分或开赛时间，因为它们会变。",
    } satisfies Copy,
  },
  {
    question: { en: "How do I get started?", zh: "怎样开始？" } satisfies Copy,
    answer: {
      en: "Read Get Started, confirm your age, choose a sport, and use only an entry this site has published.",
      zh: "先读开始使用，确认年龄，选定一项运动，并且只用本站已经发布的入口。",
    } satisfies Copy,
  },
  {
    question: { en: "Where is the responsible gaming guidance?", zh: "责任博彩说明在哪里？" } satisfies Copy,
    answer: {
      en: "On the responsible gaming page: age, time limits, loss limits, and the decision to stop. This site does not publish a helpline it cannot verify.",
      zh: "在责任博彩页：年龄、时间限额、亏损限额，以及停下来的决定。本站不公布无法核实的求助电话。",
    } satisfies Copy,
  },
] as const;
