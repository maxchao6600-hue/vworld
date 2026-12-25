import type { Copy } from "@/content/lobby";

export type SlotTheme = "classic" | "adventure" | "fantasy" | "mythology" | "video";

export const slotThemes: { id: SlotTheme | "all"; label: Copy }[] = [
  { id: "all", label: { en: "All studies", zh: "全部示意" } },
  { id: "classic", label: { en: "Classic reels", zh: "经典转轮" } },
  { id: "adventure", label: { en: "Adventure", zh: "冒险" } },
  { id: "fantasy", label: { en: "Fantasy", zh: "奇幻" } },
  { id: "mythology", label: { en: "Mythology", zh: "神话" } },
  { id: "video", label: { en: "Video slots", zh: "视频老虎机" } },
];

export const slotPreviews = [
  { id: "pearl", image: "/images/neon/pearl.webp", theme: "adventure", featured: false, title: { en: "Pearl tide", zh: "珠潮" }, blurb: { en: "An underwater reel study.", zh: "水下转轮示意。" } },
  { id: "neon", image: "/images/neon/orb.webp", theme: "video", featured: false, title: { en: "Neon mile", zh: "霓虹里程" }, blurb: { en: "A night-city reel study.", zh: "夜城转轮示意。" } },
  { id: "desert", image: "/images/neon/desert.webp", theme: "adventure", featured: false, title: { en: "Dune gate", zh: "沙门" }, blurb: { en: "A desert reel study.", zh: "沙漠转轮示意。" } },
  { id: "classic", image: "/images/neon/reels.webp", theme: "classic", featured: false, title: { en: "Three fruits", zh: "三果" }, blurb: { en: "A classic three-reel study.", zh: "经典三轮示意。" } },
  { id: "wolf", image: "/images/neon/wolf.webp", theme: "fantasy", featured: false, title: { en: "Moon wolf", zh: "月狼" }, blurb: { en: "A night-animal reel study.", zh: "夜行动物转轮示意。" } },
  { id: "candy", image: "/images/neon/candy.webp", theme: "video", featured: false, title: { en: "Sugar vault", zh: "糖库" }, blurb: { en: "A bright video-slot study.", zh: "明亮视频老虎机示意。" } },
  { id: "orbit", image: "/images/neon/orbit.webp", theme: "video", featured: false, title: { en: "Quiet orbit", zh: "静轨" }, blurb: { en: "A space reel study.", zh: "太空转轮示意。" } },
  { id: "jade", image: "/images/neon/tiles.webp", theme: "mythology", featured: false, title: { en: "Jade gate", zh: "玉门" }, blurb: { en: "A temple reel study.", zh: "庙宇转轮示意。" } },
  { id: "dragon", image: "/images/neon/dragon.webp", theme: "fantasy", featured: true, title: { en: "Dragon reels", zh: "龙纹转轮" }, blurb: { en: "A larger fantasy reel study.", zh: "更大的奇幻转轮示意。" } },
  { id: "phoenix", image: "/images/neon/phoenix.webp", theme: "fantasy", featured: true, title: { en: "Red phoenix", zh: "赤凤" }, blurb: { en: "A fire-bird reel study.", zh: "火鸟转轮示意。" } },
  { id: "egypt", image: "/images/neon/egypt.webp", theme: "mythology", featured: true, title: { en: "River eye", zh: "河之眼" }, blurb: { en: "A mythology reel study.", zh: "神话转轮示意。" } },
  { id: "vault", image: "/images/neon/vault.webp", theme: "mythology", featured: true, title: { en: "Open vault", zh: "开库" }, blurb: { en: "A vault reel study. No prize figure.", zh: "金库转轮示意。没有奖金额。" } },
] as const;

export const slotMechanics = [
  { title: { en: "Classic reels", zh: "经典转轮" }, body: { en: "A small set of reels and a simple payline. The paytable is on the game, not here.", zh: "转轮少、赔付线简单。赔付表在游戏里，不在这里。" } },
  { title: { en: "Video slots", zh: "视频老虎机" }, body: { en: "More reels, themed art, and extra features. What a title includes is shown when it opens.", zh: "更多转轮、主题画面和额外功能。一款包含什么，打开时才会显示。" } },
  { title: { en: "Jackpot slots", zh: "奖池老虎机" }, body: { en: "Some games add a pooled prize. This page does not print an amount or call a prize guaranteed.", zh: "有些游戏带累计奖池。这一页不印金额，也不把奖金写成保证。" } },
  { title: { en: "Free spins", zh: "免费旋转" }, body: { en: "A feature that awards extra spins under that game's rules. The trigger is in the paytable.", zh: "按该游戏规则赠送额外旋转。触发条件在赔付表里。" } },
  { title: { en: "Ways and clusters", zh: "Ways 与聚集" }, body: { en: "Some games pay on ways or clusters instead of fixed lines. Only the open game can say which.", zh: "有些游戏按 ways 或聚集赔付，而不是固定线。只有打开的那一款能说明。" } },
  { title: { en: "Buy a feature", zh: "购买功能" }, body: { en: "Some games sell entry to a bonus. That price, if it exists, is on the game. It is not listed here.", zh: "有些游戏可以付费进入奖励。价格如果存在，在游戏上，不列在这里。" } },
] as const;

export const slotLessons = [
  { title: { en: "Browse by theme", zh: "按主题浏览" }, body: { en: "The chips above filter these studies. They are not a live catalogue.", zh: "上面的标签用来筛选这些示意。它们不是实时目录。" } },
  { title: { en: "Providers", zh: "供应商" }, body: { en: "A studio name on a public page is not the same as a logo, and it is not printed on these studies.", zh: "公开页面上的工作室名称不等于标志，也不会印在这些示意上。" } },
  { title: { en: "Paylines", zh: "赔付线" }, body: { en: "A payline is a path across the reels that can form a win. The count is specific to each game.", zh: "赔付线是转轮上可能构成赢奖的一条路径。线数因游戏而异。" } },
  { title: { en: "Volatility", zh: "波动" }, body: { en: "Volatility describes how uneven results tend to be. It does not promise a win.", zh: "波动描述结果通常有多不均匀。它不保证会赢。" } },
  { title: { en: "RTP", zh: "返还率" }, body: { en: "RTP is a long-run return figure for a game, not a promise for one session.", zh: "返还率是一款游戏长期的返还数字，不是对单次游戏的承诺。" } },
  { title: { en: "Bonus features", zh: "奖励功能" }, body: { en: "Free spins, wilds, and bonuses follow that game's rules. Read them before you stake.", zh: "免费旋转、百搭和奖励遵循该游戏的规则。下注前先读。" } },
] as const;

export const slotReasons = [
  { title: { en: "A floor of its own", zh: "独立分区" }, body: { en: "Slots sit apart from live tables, sports, fishing, and lottery.", zh: "老虎机与真人桌台、体育、捕鱼和彩票分开。" } },
  { title: { en: "Themes, not a count", zh: "主题，而不是数量" }, body: { en: "This page shows themes. It does not claim how many titles are open.", zh: "这一页展示主题。它不声称开放了多少款。" } },
  { title: { en: "Names, not contracts", zh: "名称，而不是合同" }, body: { en: "Studio names from the public games page are listed without logos or a supply claim.", zh: "公开游戏页上的工作室名称会列出，但没有标志，也不声明供应关系。" } },
  { title: { en: "Phone and desktop", zh: "手机与桌面" }, body: { en: "The public platform describes browser play and Android and iOS access.", zh: "公开平台描述了浏览器，以及 Android 与 iOS 入口。" } },
  { title: { en: "Search these studies", zh: "搜索这些示意" }, body: { en: "Search and the theme chips work on the previews on this page.", zh: "搜索和主题标签作用于本页的示意。" } },
  { title: { en: "A limit first", zh: "先设限额" }, body: { en: "Slots are gambling. Age and a loss limit come before the first spin.", zh: "老虎机是博彩。第一次旋转前先看年龄和亏损限额。" } },
] as const;

export const slotFaq = [
  { question: { en: "What are online slots?", zh: "在线老虎机是什么？" }, answer: { en: "They are reel games played on a screen. A spin follows the rules and paytable of that game.", zh: "它们是在屏幕上玩的转轮游戏。一次旋转遵循该游戏的规则和赔付表。" } },
  { question: { en: "How do the categories on this page work?", zh: "这一页的分类怎么用？" }, answer: { en: "The chips filter illustrative studies by theme. They do not open a live game list.", zh: "标签按主题筛选示意画面。它们不会打开实时游戏列表。" } },
  { question: { en: "What is RTP?", zh: "返还率是什么？" }, answer: { en: "Return to player is a long-run percentage for a game. It is not a promise that a session will win.", zh: "返还率是一款游戏的长期百分比。它不保证一次游戏会赢。" } },
  { question: { en: "What does volatility mean?", zh: "波动是什么意思？" }, answer: { en: "It describes how bumpy results tend to be. Higher volatility does not mean a better chance of profit.", zh: "它描述结果通常有多起伏。更高的波动不代表更容易盈利。" } },
  { question: { en: "What are free spins?", zh: "免费旋转是什么？" }, answer: { en: "Extra spins awarded under a game's own rules. The trigger and any cap are on that game.", zh: "按一款游戏自己的规则赠送的额外旋转。触发条件和上限在那款游戏上。" } },
  { question: { en: "What are jackpot slots?", zh: "奖池老虎机是什么？" }, answer: { en: "Games that can add a pooled prize. This website does not publish a jackpot amount.", zh: "可以带累计奖金的游戏。本站不公布奖池金额。" } },
  { question: { en: "Can I play slots on a phone?", zh: "可以用手机玩老虎机吗？" }, answer: { en: "The public platform describes Android and iOS access. An installer is linked only after the file is verified.", zh: "公开平台描述了 Android 与 iOS 入口。安装包只有在文件核实之后才会链出。" } },
  { question: { en: "Where do I see which slots are actually open?", zh: "在哪里看实际开放的老虎机？" }, answer: { en: "In the product. The covers on this page are original studies, not a list of playable titles.", zh: "在产品里。这一页的封面是原创示意，不是可玩标题清单。" } },
] as const;
