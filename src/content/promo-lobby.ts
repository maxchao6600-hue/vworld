import type { Copy } from "@/content/lobby";
import { pagePaths } from "@/lib/routes";

export type PromoTopic = "welcome" | "slots" | "live" | "sports" | "fishing" | "fast" | "vip" | "season";

export const promoTopics: { id: PromoTopic | "all"; label: Copy }[] = [
  { id: "all", label: { en: "All topics", zh: "全部主题" } },
  { id: "welcome", label: { en: "Welcome", zh: "欢迎" } },
  { id: "slots", label: { en: "Slots", zh: "老虎机" } },
  { id: "live", label: { en: "Live casino", zh: "真人娱乐场" } },
  { id: "sports", label: { en: "Sports", zh: "体育" } },
  { id: "fishing", label: { en: "Fishing", zh: "捕鱼" } },
  { id: "fast", label: { en: "Fast games", zh: "快速游戏" } },
  { id: "vip", label: { en: "VIP", zh: "VIP" } },
  { id: "season", label: { en: "Seasonal", zh: "季节活动" } },
];

export const promoGuides = [
  {
    id: "welcome",
    theme: "welcome" as const,
    href: "#welcome",
    title: { en: "Where a welcome offer is shown", zh: "欢迎优惠出现在哪里" } satisfies Copy,
    blurb: {
      en: "A new-player offer, if the product has one, is shown with its terms. This page does not print an amount.",
      zh: "如果产品里有新玩家优惠，会和条款一起显示。这一页不印金额。",
    } satisfies Copy,
  },
  {
    id: "slots",
    theme: "slots" as const,
    href: "#slots",
    title: { en: "Slot campaigns stay with the games", zh: "老虎机活动留在游戏旁边" } satisfies Copy,
    blurb: {
      en: "A slot promotion belongs beside the games it covers. No prize is quoted here.",
      zh: "老虎机优惠属于它所覆盖的游戏。这里不引用奖金。",
    } satisfies Copy,
  },
  {
    id: "live",
    theme: "live" as const,
    href: "#live",
    title: { en: "Live-table campaigns", zh: "真人桌台活动" } satisfies Copy,
    blurb: {
      en: "A live casino promotion, when one is announced, sits with the tables. This site does not confirm that one is open.",
      zh: "真人娱乐场优惠如果公布，会在桌台旁边。本站不确认目前有一场在进行。",
    } satisfies Copy,
  },
  {
    id: "sports",
    theme: "sports" as const,
    href: "#sports",
    title: { en: "Sports campaigns", zh: "体育活动" } satisfies Copy,
    blurb: {
      en: "A sports offer would name the market it covers. None is listed on this page.",
      zh: "体育优惠会写明它覆盖的盘口。这一页没有列出。",
    } satisfies Copy,
  },
  {
    id: "fishing",
    theme: "fishing" as const,
    href: "#arcade",
    title: { en: "Fishing campaigns", zh: "捕鱼活动" } satisfies Copy,
    blurb: {
      en: "No fish-shooting campaign is verified on this website.",
      zh: "本站没有核实任何街机捕鱼活动。",
    } satisfies Copy,
  },
  {
    id: "fast",
    theme: "fast" as const,
    href: "#arcade",
    title: { en: "Fast-game campaigns", zh: "快速游戏活动" } satisfies Copy,
    blurb: {
      en: "No quick-round campaign is verified on this website.",
      zh: "本站没有核实任何快速回合活动。",
    } satisfies Copy,
  },
  {
    id: "vip",
    theme: "vip" as const,
    href: "#vip",
    title: { en: "Membership rewards", zh: "会员奖励" } satisfies Copy,
    blurb: {
      en: "The public platform describes a loyalty path. Rates are not published here.",
      zh: "公开平台提到会员路径。比例不公布在这里。",
    } satisfies Copy,
  },
  {
    id: "season",
    theme: "season" as const,
    href: "#season",
    title: { en: "Seasonal concepts", zh: "季节概念" } satisfies Copy,
    blurb: {
      en: "The seasonal pictures are concepts. No dated campaign is verified.",
      zh: "季节画面是概念。没有核实带日期的活动。",
    } satisfies Copy,
  },
] as const;

export const promoSteps = [
  {
    title: { en: "Explore the topics", zh: "先看主题" } satisfies Copy,
    body: {
      en: "The groups on this page sort explanations: welcome, slots, live tables, sports, fishing, fast games, VIP, and seasonal art. They are not a list of open offers.",
      zh: "这一页的分组整理的是说明：欢迎、老虎机、真人桌台、体育、捕鱼、快速游戏、VIP 和季节画面。它们不是正在开放的优惠清单。",
    } satisfies Copy,
  },
  {
    title: { en: "Open the campaign in the product", zh: "在产品里打开活动" } satisfies Copy,
    body: {
      en: "A real campaign is the one published in the product, with a name and a terms link of its own. A heading on this page is not that campaign.",
      zh: "真正的活动是产品里公布的那一个，有自己的名称和条款链接。这一页的标题不是那个活动。",
    } satisfies Copy,
  },
  {
    title: { en: "Read the full official terms", zh: "读完正式条款" } satisfies Copy,
    body: {
      en: "Read the text published with that campaign. The website terms describe this site. They are not a substitute for an offer.",
      zh: "读和那场活动一起公布的文字。网站条款说明的是本站，不能代替某一场优惠。",
    } satisfies Copy,
  },
  {
    title: { en: "Check who it is for", zh: "核对它给谁" } satisfies Copy,
    body: {
      en: "Look for eligibility, the games or markets it covers, and any condition that would leave you out. If those lines are missing, the offer is not ready to join.",
      zh: "看资格、它覆盖的游戏或盘口，以及会把你排除在外的条件。如果这些行缺失，这场优惠还不能参加。",
    } satisfies Copy,
  },
  {
    title: { en: "Join only after the rules are clear", zh: "规则清楚了再参加" } satisfies Copy,
    body: {
      en: "Take part only when you can say what the campaign asks and what it does not give. A picture on this page is not that confirmation.",
      zh: "只有当你能说清活动要求什么、不给什么时再参加。这一页的图画不是那个确认。",
    } satisfies Copy,
  },
] as const;

export const promoClauses = [
  {
    title: { en: "Eligibility", zh: "资格" } satisfies Copy,
    body: {
      en: "An offer says who it is for: new players, existing players, a region, or a game. You also need to be 18 or older, and old enough where you are. This page does not add a condition the offer itself does not print.",
      zh: "优惠会写明给谁：新玩家、现有玩家、某个地区或某类游戏。你还需要年满 18 岁，并达到所在地的年龄。这一页不会替优惠添加它自己没印的条件。",
    } satisfies Copy,
  },
  {
    title: { en: "Validity", zh: "有效期" } satisfies Copy,
    body: {
      en: "A campaign can name a start and an end. Those dates belong on the offer. This website does not show a calendar, a countdown, or an expiry badge.",
      zh: "活动可以写开始和结束。日期属于那场优惠。本站不显示日历、倒计时或过期标记。",
    } satisfies Copy,
  },
  {
    title: { en: "A minimum that may apply", zh: "可能存在的最低要求" } satisfies Copy,
    body: {
      en: "Some offers require a deposit size or a stake size before they apply. The figure, if there is one, is on the offer. It is not filled in here.",
      zh: "有些优惠要求先达到某个存款额或投注额。如果有这个数字，在优惠上，不在这里补写。",
    } satisfies Copy,
  },
  {
    title: { en: "Wagering, when an offer has it", zh: "流水，在优惠写明时" } satisfies Copy,
    body: {
      en: "Some campaigns ask you to stake a multiple of a bonus before a withdrawal. That multiple is a term of that campaign. This page does not state one for VWORLD.",
      zh: "有些活动要求在提款前把奖金投注若干倍。这个倍数是那场活动的条款。这一页不为 VWORLD 写一个倍数。",
    } satisfies Copy,
  },
  {
    title: { en: "How games count", zh: "游戏如何计入" } satisfies Copy,
    body: {
      en: "An offer may count some games in full, some in part, and some not at all. The contribution table is part of that offer. It is not printed on this page.",
      zh: "一场优惠可能让某些游戏全额计入，某些部分计入，某些完全不计入。计入表是那场优惠的一部分，不印在这一页。",
    } satisfies Copy,
  },
  {
    title: { en: "Withdrawal limits on an offer", zh: "优惠上的提款限制" } satisfies Copy,
    body: {
      en: "A campaign can limit when winnings from it may be withdrawn, or cap them. Read that line on the offer. This site does not publish a cap.",
      zh: "活动可以限制相关彩金何时能提，或设定上限。请读优惠上的那一行。本站不公布上限。",
    } satisfies Copy,
  },
  {
    title: { en: "Exclusions", zh: "排除项" } satisfies Copy,
    body: {
      en: "Payment methods, games, markets, or places can be left out. The exclusion list is part of the terms. If you cannot find it, ask before you join.",
      zh: "支付方式、游戏、盘口或地区可以被排除。排除清单是条款的一部分。如果找不到，参加前先问。",
    } satisfies Copy,
  },
  {
    title: { en: "The terms that bind", zh: "真正约束你的条款" } satisfies Copy,
    body: {
      en: "The text published with the campaign is the one that applies to it. This website's own terms describe the site. They do not replace an offer, and they do not invent one.",
      zh: "和活动一起公布的文字才适用于那场活动。本站自己的条款说明的是网站。它们不代替优惠，也不编造优惠。",
    } satisfies Copy,
  },
] as const;

export const promoShows = [
  {
    image: "/images/pr-show-welcome.jpg",
    href: "#welcome",
    title: { en: "What to look for first", zh: "先看什么" } satisfies Copy,
    body: {
      en: "A new player should look for the terms sitting next to an offer, not for a percentage on this website. If the product shows nothing, there is no welcome amount to assume.",
      zh: "新玩家要找的是贴在优惠旁边的条款，不是本站上的百分比。如果产品里什么都没显示，就没有可以假定的欢迎金额。",
    } satisfies Copy,
  },
  {
    image: "/images/pr-show-discover.jpg",
    href: pagePaths.games,
    title: { en: "Match the floor before the offer", zh: "先对上分区，再看优惠" } satisfies Copy,
    body: {
      en: "Slots, live tables, sports, fishing, and fast games are different floors. A campaign for one of them does not automatically cover the others. Open the floor, then look for an offer that names it.",
      zh: "老虎机、真人桌台、体育、捕鱼和快速游戏是不同的分区。一场活动不会自动覆盖其他分区。先打开那个分区，再找点名它的优惠。",
    } satisfies Copy,
  },
  {
    image: "/images/pr-show-loyalty.jpg",
    href: pagePaths.vip,
    title: { en: "A path, not a rate card", zh: "一条路径，不是比例表" } satisfies Copy,
    body: {
      en: "Membership is described as a loyalty path. Tier names, cashback, and gift amounts are not on this site. The VIP page says the same, and support can confirm what the product shows.",
      zh: "会员被描述为一条忠诚路径。等级名称、返水和礼金不在本站。VIP 页说的是同一件事，客服可以确认产品里显示了什么。",
    } satisfies Copy,
  },
  {
    image: "/images/pr-show-season.jpg",
    href: "#season",
    title: { en: "A date makes it a campaign", zh: "有日期才算一场活动" } satisfies Copy,
    body: {
      en: "Festive art is not a limited-time offer. A seasonal campaign needs a period and terms you can read. Until those exist in the product, the picture stays a concept.",
      zh: "节日画面不是限时优惠。季节活动需要一段你可以读到的时间和条款。在产品里出现之前，图画仍然只是概念。",
    } satisfies Copy,
  },
] as const;

export const promoFaq = [
  {
    question: { en: "What promotions are available on VWORLD?", zh: "VWORLD 有哪些优惠活动？" },
    answer: {
      en: "This website does not list a verified active campaign. It explains the kinds of promotions a casino platform may announce: welcome offers, floor campaigns, membership rewards, and seasonal events. An open offer is the one published in the product, with its terms.",
      zh: "本站没有列出已核实的进行中活动。它说明赌场平台可能公布的种类：欢迎优惠、分区活动、会员奖励和季节活动。正在开放的优惠是产品里公布、并附有条款的那一个。",
    },
  },
  {
    question: { en: "Where can I find the latest promotions?", zh: "最新优惠在哪里看？" },
    answer: {
      en: "In the product, beside the games or the account area that the campaign names. This page is a guide to that habit. It is not a feed of live offers, and it does not carry dates.",
      zh: "在产品里，位于活动点名的游戏或账户区域旁边。这一页是在说明这个习惯。它不是进行中优惠的信息流，也不带日期。",
    },
  },
  {
    question: { en: "Are welcome offers available for new players?", zh: "新玩家有欢迎优惠吗？" },
    answer: {
      en: "A welcome offer is a kind of campaign some platforms show to new players. VWORLD does not print one on this site. If the product shows one, its amount and its terms are there, not here.",
      zh: "欢迎优惠是一些平台给新玩家展示的一类活动。VWORLD 不在本站印出一场。如果产品里有，金额和条款在那里，不在这里。",
    },
  },
  {
    question: { en: "How do I check promotion eligibility?", zh: "怎样核对优惠资格？" },
    answer: {
      en: "Read who the offer says it is for, which games or markets it covers, and which places or payment methods it leaves out. Also confirm you are 18 or older and old enough where you live. This page cannot check a personal account.",
      zh: "读优惠写明的对象、它覆盖的游戏或盘口，以及它排除的地区或支付方式。同时确认你年满 18 岁并达到居住地的年龄。这一页不能查询个人账户。",
    },
  },
  {
    question: { en: "Where can I read campaign terms?", zh: "活动条款在哪里读？" },
    answer: {
      en: "On the campaign itself, in the product. The terms page of this website explains the site. It is not a bonus contract, and it does not list wagering multiples.",
      zh: "在产品里的那场活动上。本站的条款页说明的是网站。它不是奖金合同，也不列出流水倍数。",
    },
  },
  {
    question: { en: "Do slot games have separate promotions?", zh: "老虎机有单独的优惠吗？" },
    answer: {
      en: "They can. A slot campaign should name the games it covers. None is verified here, so the slots page is the place to learn the floor, and the product is the place to see an offer.",
      zh: "可以有。老虎机活动应当写明它覆盖的游戏。这里没有核实任何一场，所以老虎机页用来了解这个分区，产品里才看得到优惠。",
    },
  },
  {
    question: { en: "Are VIP rewards available?", zh: "有 VIP 会员奖励吗？" },
    answer: {
      en: "The public platform describes a loyalty path. This website does not publish tier names, cashback percentages, or gift amounts. The VIP page repeats that limit. Support can explain what your account actually shows.",
      zh: "公开平台描述了一条会员路径。本站不公布等级名称、返水比例或礼金金额。VIP 页重复的是同一条界限。客服可以说明你的账户实际显示了什么。",
    },
  },
  {
    question: { en: "How long do promotions remain valid?", zh: "优惠有效多久？" },
    answer: {
      en: "Only as long as that campaign's own terms say. This page has no start date, end date, or countdown, because no current campaign is verified.",
      zh: "只以那场活动自己的条款为准。这一页没有开始日期、结束日期或倒计时，因为没有核实进行中的活动。",
    },
  },
  {
    question: { en: "Can promotion terms differ between campaigns?", zh: "不同活动的条款会不一样吗？" },
    answer: {
      en: "Yes. Eligibility, games that count, wagering, and withdrawal rules are set per campaign. One offer's terms do not transfer to the next. Read each one.",
      zh: "会。资格、计入的游戏、流水和提款规则按活动分别规定。一场的条款不会自动用到下一场。每一场都要读。",
    },
  },
  {
    question: { en: "What should I check before joining a campaign?", zh: "参加之前要核对什么？" },
    answer: {
      en: "Who it is for, how long it lasts, what you must do, which games count, and what happens to a withdrawal. Then decide against your own time and spending limit. Do not join to recover a loss.",
      zh: "它给谁、持续多久、你必须做什么、哪些游戏计入，以及提款会怎样。然后对照你自己的时间和花费限额做决定。不要为了追损而参加。",
    },
  },
  {
    question: { en: "Are the pictures active campaigns?", zh: "这些图片是正在进行的活动吗？" },
    answer: {
      en: "No. They are original illustrations of a promotions hall, games, and membership. Each one is labeled as a guide or a concept. There is no claim button and no prize figure.",
      zh: "不是。它们是优惠大厅、游戏和会员的原创插画。每一张都标成说明或概念。没有领取按钮，也没有奖金数字。",
    },
  },
] as const;
