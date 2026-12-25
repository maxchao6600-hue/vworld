import type { Copy } from "@/content/lobby";

export type FastTheme = "dice" | "cards" | "wheel" | "numbers";

export const fastThemes: { id: FastTheme | "all"; label: Copy }[] = [
  { id: "all", label: { en: "All scenes", zh: "全部示意" } },
  { id: "dice", label: { en: "Dice studies", zh: "骰子示意" } },
  { id: "cards", label: { en: "Card studies", zh: "纸牌示意" } },
  { id: "wheel", label: { en: "Wheel studies", zh: "转盘示意" } },
  { id: "numbers", label: { en: "Number studies", zh: "数字示意" } },
];

export const fastScenes = [
  {
    id: "pair",
    theme: "dice" as const,
    image: "/images/neon/green-dice.webp",
    href: "#dice",
    title: { en: "A pair of dice", zh: "一对骰子" } satisfies Copy,
    blurb: { en: "Two dice in motion. A scene study, not a released game.", zh: "两颗骰子在动。这是场景示意，不是已上线的游戏。" } satisfies Copy,
  },
  {
    id: "stack",
    theme: "dice" as const,
    image: "/images/neon/chips.webp",
    href: "#dice",
    title: { en: "Stacked dice", zh: "叠起的骰子" } satisfies Copy,
    blurb: { en: "Several dice piled together. No combination is scored here.", zh: "几颗骰子叠在一起。这里不算任何组合。" } satisfies Copy,
  },
  {
    id: "hand",
    theme: "cards" as const,
    image: "/images/neon/blackjack.webp",
    href: "#cards",
    title: { en: "Face-down hand", zh: "扣着的手牌" } satisfies Copy,
    blurb: { en: "Cards kept face down. The picture does not name a card game.", zh: "牌面朝下。这张图不点名任何纸牌游戏。" } satisfies Copy,
  },
  {
    id: "spin",
    theme: "wheel" as const,
    image: "/images/neon/wheel.webp",
    href: "#wheel",
    title: { en: "A small wheel", zh: "一只小转盘" } satisfies Copy,
    blurb: { en: "A compact wheel with blank segments. No result is marked.", zh: "分段留白的小转盘。没有标出结果。" } satisfies Copy,
  },
  {
    id: "board",
    theme: "dice" as const,
    image: "/images/neon/controller.webp",
    href: "#dice",
    title: { en: "A settled roll", zh: "刚停下的一掷" } satisfies Copy,
    blurb: { en: "One die and a dark panel. Not a payout board.", zh: "一颗骰子和一块暗色面板。不是赔付板。" } satisfies Copy,
  },
  {
    id: "tiles",
    theme: "numbers" as const,
    image: "/images/neon/tiles.webp",
    href: "#numbers",
    title: { en: "Number tiles", zh: "点数牌" } satisfies Copy,
    blurb: { en: "Tiles marked with dots, not printed odds.", zh: "牌面是圆点，不是印出来的赔率。" } satisfies Copy,
  },
] as const;

export const fastDice = [
  {
    image: "/images/neon/dice.webp",
    wide: true,
    title: { en: "A classic pair", zh: "一对传统骰子" } satisfies Copy,
    body: {
      en: "A roll is one action: the dice leave the hand, or the button, and stop. Which faces matter is written in that game. This picture does not score them.",
      zh: "一掷就是一个动作：骰子离开手，或离开按钮，然后停下。哪些面算数，写在那一款游戏里。这张图不计分。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/green-dice.webp",
    wide: false,
    title: { en: "More than a pair", zh: "不止两颗" } satisfies Copy,
    body: {
      en: "Some dice games use more than two. The count, and the combinations that count, belong to the title you open.",
      zh: "有些骰子游戏不止两颗。颗数，以及哪些组合算数，属于你打开的那一款。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/dice.webp",
    wide: false,
    title: { en: "The same idea on a screen", zh: "屏幕上的同一种东西" } satisfies Copy,
    body: {
      en: "A digital face still shows dice and a result. This panel is drawn. It is not a screenshot, and it has no odds on it.",
      zh: "数字界面仍然是骰子和结果。这块面板是画的，不是截图，上面也没有赔率。",
    } satisfies Copy,
  },
] as const;

export const fastFormats = [
  {
    id: "cards",
    image: "/images/neon/blackjack.webp",
    title: { en: "A short card round", zh: "短局纸牌" } satisfies Copy,
    body: {
      en: "Some quick games deal a short hand and stop. Cards in this picture stay face down because no card title is confirmed.",
      zh: "有些快速游戏发一手短牌就停。图中的牌扣着，因为没有确认任何纸牌游戏名。",
    } satisfies Copy,
  },
  {
    id: "wheel",
    image: "/images/neon/wheel.webp",
    title: { en: "A wheel with blank segments", zh: "分段留白的转盘" } satisfies Copy,
    body: {
      en: "A wheel stops on a segment. The segments here are blank on purpose. A result table is not published on this page.",
      zh: "转盘停在某一格。这里的分段故意留白。这一页不公布结果表。",
    } satisfies Copy,
  },
  {
    id: "numbers",
    image: "/images/neon/lottery.webp",
    title: { en: "Numbers without a chart", zh: "没有对照表的数字" } satisfies Copy,
    body: {
      en: "Number games put tiles or digits in front of you. The dots show the idea. They do not list a number game or a payout.",
      zh: "数字游戏把点数牌或数字放在你面前。圆点只说明这个概念，不列出游戏名，也不写赔付。",
    } satisfies Copy,
  },
] as const;

export const fastMechanics = [
  {
    title: { en: "A round", zh: "一局" } satisfies Copy,
    body: {
      en: "A quick-round game is built as a short cycle: a start, a result, then the choice to begin again. How long that takes depends on the title.",
      zh: "快速回合游戏按短循环来做：开始，出结果，然后你可以选择再来一局。具体多久，看那一款。",
    } satisfies Copy,
  },
  {
    title: { en: "Rules and instructions", zh: "规则和说明" } satisfies Copy,
    body: {
      en: "The instructions inside the game say what you choose, what happens next, and what the result means. This page is only the overview.",
      zh: "游戏里的说明会写你选择什么、接下来发生什么、结果代表什么。这一页只是概览。",
    } satisfies Copy,
  },
  {
    title: { en: "A random outcome", zh: "随机结果" } satisfies Copy,
    body: {
      en: "The result comes from that game’s own process. Nothing here changes it, and a previous round does not set the next one.",
      zh: "结果来自那款游戏自己的过程。这一页改变不了它，上一局也不决定下一局。",
    } satisfies Copy,
  },
  {
    title: { en: "The interface", zh: "界面" } satisfies Copy,
    body: {
      en: "Dice, cards, a wheel, or a row of buttons are ways to show the round. Follow the labels on the game you open, not the marks in these drawings.",
      zh: "骰子、纸牌、转盘或一排按钮，都是用来呈现一局的方式。请看你打开的那款上的文字，不要看这些画里的记号。",
    } satisfies Copy,
  },
  {
    title: { en: "The format", zh: "形式" } satisfies Copy,
    body: {
      en: "Dice, cards, wheels, and numbers can all run a short round. A title uses the format it was built with. This site does not say each format is open.",
      zh: "骰子、纸牌、转盘和数字都可以做成短局。一款游戏用它被设计成的那种形式。本站不说每种形式都已开放。",
    } satisfies Copy,
  },
] as const;

export const fastExperiences = [
  {
    image: "/images/neon/wheel.webp",
    theme: "dice" as const,
    href: "#dice",
    title: { en: "A round that ends quickly", zh: "很快结束的一局" } satisfies Copy,
    body: {
      en: "A slot sitting or a live shoe can run for a long stretch. A quick-round game is meant to resolve and reset. That is a description of the length. It is not a reason to play more rounds than you planned.",
      zh: "坐在老虎机前，或跟一靴真人牌，都可以持续很久。快速回合游戏则是结算之后就重置。这说的是一局的长短，不是让你打过自己计划的理由。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/baccarat.webp",
    theme: "cards" as const,
    href: "#cards",
    title: { en: "Cards without a long shoe", zh: "不用长牌靴的牌" } satisfies Copy,
    body: {
      en: "Some card games deal a short hand and stop. Others keep dealing from a shoe. Fast Games on this site means the short kind. The cards stay face down because no title is confirmed.",
      zh: "有些纸牌游戏发一手短牌就停，有些则从牌靴里一直发。本站说的快速游戏指前一种。牌面扣着，是因为没有确认游戏名。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/wheel.webp",
    theme: "wheel" as const,
    href: "#wheel",
    title: { en: "A wheel, not a full table", zh: "一只转盘，不是整张桌子" } satisfies Copy,
    body: {
      en: "A small wheel is one way to show a single result. It is not the same as a live roulette table with a dealer and a full layout. Any segment values stay inside the game.",
      zh: "小转盘是呈现单个结果的一种方式。它和有荷官、有完整布局的真人轮盘桌不是一回事。格子上的数值留在游戏里。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/tiles.webp",
    theme: "numbers" as const,
    href: "#numbers",
    title: { en: "Numbers you can see at a glance", zh: "一眼能看见的数字" } satisfies Copy,
    body: {
      en: "Number games put the choice on tiles or digits. Easy to see is not the same as easy to win. Read what each number does before you use it.",
      zh: "数字游戏把选择放在点数牌或数字上。看得清，不等于容易赢。使用之前先读每个数字代表什么。",
    } satisfies Copy,
  },
] as const;

export const fastSteps = [
  {
    title: { en: "Browse the scene groups", zh: "先看场景分组" } satisfies Copy,
    body: {
      en: "The filters sort the illustrations on this page: dice, cards, wheels, and numbers. They are not a menu of open games.",
      zh: "筛选只整理这一页的插画：骰子、纸牌、转盘和数字。它们不是正在开放的游戏菜单。",
    } satisfies Copy,
  },
  {
    title: { en: "Open a game the product lists", zh: "打开产品列出的游戏" } satisfies Copy,
    body: {
      en: "A playable title appears in the product. A name on this page is a scene label, not that title.",
      zh: "可玩的游戏出现在产品里。这一页上的名字是场景标签，不是那个游戏名。",
    } satisfies Copy,
  },
  {
    title: { en: "Read the rules and the instructions", zh: "阅读规则和说明" } satisfies Copy,
    body: {
      en: "Before you take part, read what that game says you are choosing and how a round ends.",
      zh: "参与之前，先读那款游戏写明的选择，以及一局如何结束。",
    } satisfies Copy,
  },
  {
    title: { en: "Understand the format", zh: "弄清游戏形式" } satisfies Copy,
    body: {
      en: "See whether the round uses dice, cards, a wheel, numbers, or another layout. The format is part of the rule.",
      zh: "看清这一局用的是骰子、纸牌、转盘、数字，还是别的布局。形式本身就是规则的一部分。",
    } satisfies Copy,
  },
  {
    title: { en: "Review your limits", zh: "先核对自己的限额" } satisfies Copy,
    body: {
      en: "Set a time limit and a spending limit. A short round makes the next one easy to start. The limit still applies.",
      zh: "先设定时间限额和花费限额。回合短，下一局很容易开始。限额仍然有效。",
    } satisfies Copy,
  },
] as const;

export const fastReasons = [
  {
    title: { en: "Short rounds", zh: "回合短" } satisfies Copy,
    body: {
      en: "The round is built to finish quickly. That describes the format. It does not make the game safer, and it does not improve the result.",
      zh: "一局被设计成很快结束。这是在描述形式。它不会让游戏更安全，也不会让结果更好。",
    } satisfies Copy,
  },
  {
    title: { en: "Different experiences", zh: "体验并不相同" } satisfies Copy,
    body: {
      en: "Dice, cards, a wheel, and numbers do not feel the same. The pictures show that difference. The product decides what you can open.",
      zh: "骰子、纸牌、转盘和数字的感觉不一样。图画表现的是这个差别。你能打开什么，由产品决定。",
    } satisfies Copy,
  },
  {
    title: { en: "An interface you can read", zh: "看得懂的界面" } satisfies Copy,
    body: {
      en: "A quick game usually puts the choice and the result on one screen. Follow the wording in the game you open.",
      zh: "快速游戏通常把选择和结果放在同一屏。请按你打开的那款里的文字来。",
    } satisfies Copy,
  },
  {
    title: { en: "Formats placed side by side", zh: "形式放在一起看" } satisfies Copy,
    body: {
      en: "This page groups illustrations so you can compare formats before you look for a real title.",
      zh: "这一页把插画分组，方便你在寻找真正的游戏之前先比较形式。",
    } satisfies Copy,
  },
  {
    title: { en: "Desktop and mobile, where supported", zh: "电脑和手机，在支持的时候" } satisfies Copy,
    body: {
      en: "The public platform describes browser play and Android and iOS access. It does not put every game on every device.",
      zh: "公开平台描述了浏览器，以及 Android 和 iOS 入口。它没有把每款游戏放到每台设备上。",
    } satisfies Copy,
  },
  {
    title: { en: "Instructions before play", zh: "先看说明" } satisfies Copy,
    body: {
      en: "The useful step is reading the rules of one game. Guessing from the artwork is not that step.",
      zh: "有用的一步是阅读某一款的规则。凭画面猜测不是这一步。",
    } satisfies Copy,
  },
] as const;

export const fastLessons = [
  {
    title: { en: "What fast games are", zh: "快速游戏是什么" } satisfies Copy,
    body: {
      en: "VWORLD Fast Games means quick-round online casino games: a short cycle, a result, then the option to start again. It does not mean a faster connection, a phone performance test, or a generic arcade. Slots, live tables, and fish-shooting games sit on other floors.",
      zh: "VWORLD 快速游戏指的是在线赌场里的快速回合：一个短循环，一个结果，然后可以选择再来。它不是更快的网络，不是手机性能测试，也不是普通街机。老虎机、真人桌台和街机捕鱼在别的分区。",
    } satisfies Copy,
  },
  {
    title: { en: "What a quick-round casino game is", zh: "快速回合的赌场游戏是什么" } satisfies Copy,
    body: {
      en: "A quick-round game resolves in one short cycle. A longer session, such as a reel game you sit with or a live shoe, can run much longer. The difference is the length of the round, not a better chance. Any return the game states stays in that game.",
      zh: "快速赌场游戏在一个短循环里结算。你坐着玩的转轮，或一靴真人牌，都可以久得多。差别在于一局的长度，不在于机会更好。游戏写明的回报留在那一款里。",
    } satisfies Copy,
  },
  {
    title: { en: "How dice games work", zh: "骰子游戏怎么进行" } satisfies Copy,
    body: {
      en: "Online dice games ask you to roll one or more dice. The faces make a combination, and that game’s rules say which combinations matter. This page does not print odds, multipliers, or a paytable. A pair of dice in a picture is an illustration. It is not a launched title.",
      zh: "在线骰子游戏让你掷一颗或多颗骰子。骰面组成一个组合，哪些组合算数由那款游戏的规则规定。这一页不印赔率、倍数或赔付表。图里的一对骰子是插画，不是已上线的游戏。",
    } satisfies Copy,
  },
  {
    title: { en: "What an instant-result game is", zh: "即时结果的游戏是什么" } satisfies Copy,
    body: {
      en: "Instant games, sometimes called instant play, show the outcome of that round without a long wait inside the game. The outcome is still produced by the title, and it is not guaranteed. Instant describes the wait, not the result.",
      zh: "即时游戏，有时也叫即时开玩，会在游戏内部很快给出这一局的结果，而不让你等很久。结果仍然由那一款产生，也没有保证。即时说的是等待，不是结果。",
    } satisfies Copy,
  },
  {
    title: { en: "How the formats compare", zh: "不同形式怎么比较" } satisfies Copy,
    body: {
      en: "Dice show a roll. Cards show a short hand. A wheel stops on a segment. Number games show tiles or digits. Each can be a quick-round game, and they are not interchangeable. This website does not confirm that each format is in the catalogue.",
      zh: "骰子呈现的是一掷。纸牌呈现的是一手短牌。转盘停在某一格。数字游戏呈现点数牌或数字。它们都可以是快速回合游戏，也不能互相替换。本站不确认目录里每种形式都有。",
    } satisfies Copy,
  },
  {
    title: { en: "What a beginner should understand", zh: "初学者要明白什么" } satisfies Copy,
    body: {
      en: "Start with the rules of one game, not with a scene on this page. Check the format, whether a round has a cost, and your own limit. The artwork is labeled as illustration so it is not mistaken for an open list.",
      zh: "从某一款的规则开始，而不是从这一页的场景开始。看清形式、一局是否收费，以及你自己的限额。画面标成示意，以免被当成正在开放的清单。",
    } satisfies Copy,
  },
  {
    title: { en: "How to read the rules", zh: "怎样读规则" } satisfies Copy,
    body: {
      en: "Look for what you choose, how the round starts, how the result is produced, and what happens after it. If a figure is missing, this page will not invent it. If the instructions are unclear, leave that game.",
      zh: "找你要选择什么、一局如何开始、结果如何产生、之后发生什么。如果缺一个数字，这一页不会编一个。如果说明看不清，就离开那款游戏。",
    } satisfies Copy,
  },
  {
    title: { en: "Responsible quick-round play", zh: "有节制的快速回合" } satisfies Copy,
    body: {
      en: "Short rounds can stack up. Decide the time and the amount before you start, and stop when you reach either limit. Do not start another round to recover a loss. You need to be 18 or older, and old enough under the law where you are.",
      zh: "短局会一轮接一轮。开始前先决定时间和金额，到了任一限额就停。不要为了捞回损失再开一局。你需要年满 18 岁，并达到所在地法律要求的年龄。",
    } satisfies Copy,
  },
] as const;

export const fastFaq = [
  {
    question: { en: "What are Fast Games?", zh: "快速游戏是什么？" },
    answer: {
      en: "On VWORLD, Fast Games are quick-round online casino games. A round is short, it produces a result, and it can be started again. The name does not mean fast internet, a performance game, or a general arcade.",
      zh: "在 VWORLD，快速游戏是在线赌场里的快速回合游戏。一局很短，会产生一个结果，并且可以再开始。这个名字不是指网速、性能测试或普通街机。",
    },
  },
  {
    question: { en: "What are quick-round casino games?", zh: "快速回合的赌场游戏是什么？" },
    answer: {
      en: "They resolve in one short cycle, unlike a long reel session or a live shoe. The shorter round is a format. It is not a better chance, and this page states no return.",
      zh: "它们在一个短循环里结算，不同于长时间的转轮，也不同于一靴真人牌。更短只是形式，不是更好的机会。这一页也不写回报。",
    },
  },
  {
    question: { en: "What types of Fast Games are available?", zh: "有哪些类型的快速游戏？" },
    answer: {
      en: "This page studies four formats with original art: dice, cards, wheels, and numbers. Those groups sort the illustrations. They are not a confirmed catalogue, and no playable title is listed here.",
      zh: "这一页用原创图画研究四种形式：骰子、纸牌、转盘和数字。这些分组只给插画分类。它们不是已确认的目录，这里也没有列出可玩的游戏。",
    },
  },
  {
    question: { en: "What are dice games?", zh: "骰子游戏是什么？" },
    answer: {
      en: "A dice game uses one or more dice. The faces make a combination, and the game’s rules say what that combination means. Odds, multipliers, and paytables are not printed here.",
      zh: "骰子游戏使用一颗或多颗骰子。骰面组成组合，这个组合代表什么由那款游戏的规则说明。赔率、倍数和赔付表不印在这里。",
    },
  },
  {
    question: { en: "Are Fast Games available on mobile?", zh: "快速游戏能在手机上玩吗？" },
    answer: {
      en: "The public platform describes browser play and Android and iOS access. It does not say every quick-round game is on every device. The download page is where an official build would be linked, and this version does not publish an installer.",
      zh: "公开平台描述了浏览器，以及 Android 和 iOS 入口。它没有说每款快速回合游戏都在每台设备上。官方安装包只会放在下载页，这一版没有公布安装包。",
    },
  },
  {
    question: { en: "How do I find the rules of a game?", zh: "怎样找到一款游戏的规则？" },
    answer: {
      en: "Inside the game you open. Look for the choices, the start of the round, how the result is produced, and any limit. This page explains the genre and does not replace those instructions.",
      zh: "在你打开的那款游戏里。看选择、一局如何开始、结果如何产生，以及限额。这一页说明的是这一类游戏，不能代替那些说明。",
    },
  },
  {
    question: { en: "Are game outcomes guaranteed?", zh: "游戏结果有保证吗？" },
    answer: {
      en: "No. A quick round still has a random outcome defined by that game. A past result does not set the next one, and this website offers no method for a guaranteed result.",
      zh: "没有。快速回合的结果仍然是那款游戏定义的随机结果。上一次的结果不决定下一次。本站也不提供任何保证结果的方法。",
    },
  },
  {
    question: { en: "How can I play responsibly?", zh: "怎样有节制地参与？" },
    answer: {
      en: "Be 18 or older, and old enough where you are. Set a time limit and a spending limit before you start, take breaks, and do not chase a loss. The responsible gaming page states the same limits in more detail.",
      zh: "年满 18 岁，并达到所在地的法定年龄。开始前设定时间限额和花费限额，中间休息，不要追损。责任博彩页面把同样的限额写得更具体。",
    },
  },
  {
    question: { en: "Are the pictures on this page playable games?", zh: "这一页的图片是可玩的游戏吗？" },
    answer: {
      en: "No. They are original illustrations of dice, cards, wheels, and number tiles. Each one is labeled as a scene. There is no play button, because a launch link is not verified.",
      zh: "不是。它们是骰子、纸牌、转盘和点数牌的原创插画。每一张都标成场景。没有开始按钮，因为启动链接没有核实。",
    },
  },
] as const;
