import type { Copy } from "@/content/lobby";

export type FishTheme = "classic" | "ocean" | "boss" | "weapon";

export const fishThemes: { id: FishTheme | "all"; label: Copy }[] = [
  { id: "all", label: { en: "All scenes", zh: "全部示意" } },
  { id: "classic", label: { en: "Classic cannon", zh: "经典炮台" } },
  { id: "ocean", label: { en: "Ocean scenes", zh: "海底场景" } },
  { id: "boss", label: { en: "Boss studies", zh: "大型目标" } },
  { id: "weapon", label: { en: "Weapon studies", zh: "武器示意" } },
];

export const fishScenes = [
  {
    id: "reef",
    theme: "classic" as const,
    image: "/images/fg-feat-reef.jpg",
    href: "#cannon",
    title: { en: "Reef beam", zh: "礁石光束" } satisfies Copy,
    blurb: { en: "A cannon-and-reef scene. Not a released title.", zh: "炮台与礁石的示意。不是已上线的游戏名。" } satisfies Copy,
  },
  {
    id: "glow",
    theme: "ocean" as const,
    image: "/images/fg-feat-glow.jpg",
    href: "#world",
    title: { en: "Glow ring", zh: "光环" } satisfies Copy,
    blurb: { en: "An ocean-creature scene. Not a released title.", zh: "海底生物示意。不是已上线的游戏名。" } satisfies Copy,
  },
  {
    id: "ship",
    theme: "ocean" as const,
    image: "/images/fg-feat-ship.jpg",
    href: "#world",
    title: { en: "Sunken gate", zh: "沉船门" } satisfies Copy,
    blurb: { en: "A ruins scene. Not a released title.", zh: "遗迹示意。不是已上线的游戏名。" } satisfies Copy,
  },
  {
    id: "coins",
    theme: "classic" as const,
    image: "/images/fg-feat-coins.jpg",
    href: "#features",
    title: { en: "Coin wake", zh: "金币尾迹" } satisfies Copy,
    blurb: { en: "A treasure-effect scene. No prize is shown.", zh: "宝藏效果示意。没有标出奖金。" } satisfies Copy,
  },
  {
    id: "crab",
    theme: "boss" as const,
    image: "/images/fg-feat-crab.jpg",
    href: "#boss",
    title: { en: "Shell guardian", zh: "甲壳守卫" } satisfies Copy,
    blurb: { en: "A large-target scene. Not a confirmed boss mode.", zh: "大型目标示意。不是已确认的首领模式。" } satisfies Copy,
  },
  {
    id: "beam",
    theme: "weapon" as const,
    image: "/images/fg-feat-beam.jpg",
    href: "#cannon",
    title: { en: "Cross beams", zh: "交叉光束" } satisfies Copy,
    blurb: { en: "A weapon scene. No power level is stated.", zh: "武器示意。没有写威力等级。" } satisfies Copy,
  },
] as const;

export const fishCreatures = [
  {
    image: "/images/fg-small.jpg",
    title: { en: "Small targets", zh: "小型目标" } satisfies Copy,
    body: { en: "Many fish-shooting games fill the screen with small targets. What each one returns is on that game’s paytable.", zh: "很多街机捕鱼会让屏幕上布满小型目标。每个目标回报多少，写在那款游戏的赔付表上。" } satisfies Copy,
  },
  {
    image: "/images/fg-tropical.jpg",
    title: { en: "Brighter targets", zh: "更显眼的目标" } satisfies Copy,
    body: { en: "Some targets are drawn larger or brighter so they stand out. Brightness is not a promise of a prize.", zh: "有些目标画得更大或更亮，方便辨认。更亮并不等于一定有奖。" } satisfies Copy,
  },
  {
    image: "/images/fg-rare.jpg",
    title: { en: "Rare-looking targets", zh: "看起来稀有的目标" } satisfies Copy,
    body: { en: "A glowing creature is a common art choice. This page does not assign it a value.", zh: "发光的生物是常见的画法。这一页不给它标价值。" } satisfies Copy,
  },
  {
    image: "/images/fg-large.jpg",
    title: { en: "Large creatures", zh: "大型生物" } satisfies Copy,
    body: { en: "Larger creatures take more of the screen. Any extra rule for them belongs to the game you open.", zh: "更大的生物占更多画面。额外规则属于你打开的那一款。" } satisfies Copy,
  },
] as const;

export const fishFeatures = [
  {
    title: { en: "Targets, not a catch", zh: "目标，不是渔获" },
    body: { en: "The fish are game targets. Hitting one follows that game’s rules. It is not outdoor fishing.", zh: "这些鱼是游戏目标。打中之后按那款游戏的规则结算。这不是户外钓鱼。" },
  },
  {
    title: { en: "A cannon, not a rod", zh: "炮台，不是鱼竿" },
    body: { en: "You aim a cannon and fire. The cost of a shot, if the game charges one, is shown in the game.", zh: "你瞄准炮台并发射。如果游戏对每发收费，费用显示在游戏里。" },
  },
  {
    title: { en: "Rooms, when a game has them", zh: "房间，在游戏提供时" },
    body: { en: "Some fish-shooting games put several people in one room. This site does not say that mode is open.", zh: "有些街机捕鱼让几个人进同一个房间。本站不说这个模式已经开放。" },
  },
  {
    title: { en: "Special targets", zh: "特殊目标" },
    body: { en: "A game may mark a creature as special. The effect is in its rules, not in a guaranteed reward here.", zh: "游戏可能把某种生物标成特殊目标。效果在它的规则里，这里没有保证奖励。" },
  },
  {
    title: { en: "Weapons differ by title", zh: "武器因游戏而异" },
    body: { en: "Cannons, beams, and locks change from game to game. No damage number is published on this page.", zh: "炮台、光束和锁定因游戏而异。这一页不公布伤害数字。" },
  },
  {
    title: { en: "Its own floor", zh: "独立分区" },
    body: { en: "Arcade fishing sits apart from slots and from live dealer tables.", zh: "街机捕鱼和老虎机、真人荷官桌台是分开的。" },
  },
] as const;

export const fishSteps = [
  {
    title: { en: "Browse the scenes", zh: "先看场景" },
    body: { en: "The pictures on this page show the kind of art a fish-shooting lobby uses. They are not the open list.", zh: "这一页的图画表现街机捕鱼大厅常见的画面。它们不是正在开放的清单。" },
  },
  {
    title: { en: "Open a game the product lists", zh: "打开产品挂出的游戏" },
    body: { en: "A playable title appears inside the product. A scene name on this page is not that title.", zh: "可玩的游戏出现在产品里。这一页的场景名不是那个游戏名。" },
  },
  {
    title: { en: "Learn the cannon", zh: "先看懂炮台" },
    body: { en: "See how to aim, how to fire, and whether a shot has a cost. Those controls belong to that game.", zh: "看清怎么瞄准、怎么发射，以及每一发是否收费。这些操作属于那一款游戏。" },
  },
  {
    title: { en: "Read the targets", zh: "看清目标" },
    body: { en: "Small fish, larger creatures, and any special target follow the paytable, not a guess.", zh: "小鱼、大型生物和特殊目标都按赔付表，而不是凭猜测。" },
  },
  {
    title: { en: "Check the rules and your limit", zh: "核对规则和自己的限额" },
    body: { en: "Read the rules before you play, and stop when your time or spend limit is reached.", zh: "开始前先读规则。时间或花费到了限额就停。" },
  },
] as const;

export const fishLessons = [
  {
    title: { en: "What online fishing games are", zh: "在线捕鱼游戏是什么" },
    body: { en: "On VWORLD, fishing means arcade fish-shooting games. You play on a screen, underwater, with targets that look like sea creatures. It is not a sport and not a tackle shop.", zh: "在 VWORLD，捕鱼指的是街机捕鱼游戏。你在屏幕上的水下场景里玩，目标看起来像海洋生物。它不是运动，也不是渔具店。" },
  },
  {
    title: { en: "What a fish-shooting game is", zh: "捕鱼射击是什么" },
    body: { en: "A cannon or similar weapon fires at creatures moving through the scene. A hit is settled by that game’s rules. Nothing on this page is a strategy for winning.", zh: "炮台或类似武器向场景里游动的生物射击。命中后按那款游戏的规则结算。这一页不是赢钱攻略。" },
  },
  {
    title: { en: "How cannons work", zh: "炮台怎么工作" },
    body: { en: "You aim and fire. Games may offer more than one weapon, a lock, or a change in shot cost. The exact control and any cost are shown in the game, not as a level chart here.", zh: "你瞄准并发射。游戏可能提供不止一种武器、锁定，或改变每一发的费用。具体操作和费用显示在游戏里，这里没有等级表。" },
  },
  {
    title: { en: "What a boss fish is", zh: "首领鱼是什么" },
    body: { en: "Some games add a much larger creature with its own entrance and rule. This website explains the idea. It does not confirm that a boss mode is open, and it states no reward.", zh: "有些游戏会加入体型大得多的生物，并给它单独的出场和规则。本站说明这个概念，不确认首领模式已开放，也不写奖励。" },
  },
  {
    title: { en: "What a special target is", zh: "特殊目标是什么" },
    body: { en: "A special target is one the game marks apart from the ordinary school. Its effect can be a feature, a different return, or something else written in that game. It is not a guaranteed prize.", zh: "特殊目标是游戏从普通鱼群里单独标出的目标。效果可能是一个功能、不同的回报，或其他写在那款游戏里的规则。它不是保证奖。" },
  },
  {
    title: { en: "How shared rooms work", zh: "同房游玩怎么进行" },
    body: { en: "In some fish-shooting games, more than one person shares the same scene and fires independently. Whether VWORLD offers that is shown in the product, not decided on this page.", zh: "在有些街机捕鱼里，多人共享同一个场景，各自发射。VWORLD 是否提供，以产品显示为准，不由这一页决定。" },
  },
  {
    title: { en: "What to understand first", zh: "开始前要明白什么" },
    body: { en: "It is a gambling-style arcade game when stakes are involved. Read the rules, the shot cost, and your own limit before the first shot. The art on this page is not the game.", zh: "一旦涉及投注，它就是带博彩性质的街机游戏。第一发之前先读规则、每一发的费用和你自己的限额。这一页的画不是游戏本身。" },
  },
] as const;

export const fishFaq = [
  {
    question: { en: "What are online fishing games?", zh: "在线捕鱼游戏是什么？" },
    answer: { en: "They are screen games set underwater, usually played by shooting at moving sea-creature targets. VWORLD uses the name for that arcade floor, not for outdoor fishing.", zh: "它们是以水下为场景的屏幕游戏，通常通过射击游动的海洋生物目标来进行。VWORLD 用这个名字指街机分区，不是户外钓鱼。" },
  },
  {
    question: { en: "What is a fish-shooting game?", zh: "捕鱼射击游戏是什么？" },
    answer: { en: "You aim a cannon or similar weapon and fire at targets in the scene. The result of a hit is defined by that game. This page does not teach a way to guarantee a win.", zh: "你用炮台或类似武器瞄准，并向场景中的目标发射。命中的结果由那款游戏规定。这一页不教如何保证赢。" },
  },
  {
    question: { en: "How do fishing-game cannons work?", zh: "捕鱼游戏的炮台怎么用？" },
    answer: { en: "You point the cannon and fire. A game may let you change weapon or shot cost. Those choices, and any numbers attached to them, appear in the game rather than here.", zh: "你把炮台指向目标并发射。游戏可能允许更换武器或改变每一发的费用。这些选择以及附带的数字出现在游戏里，而不是这里。" },
  },
  {
    question: { en: "What are boss fish?", zh: "首领鱼是什么？" },
    answer: { en: "They are large featured creatures in some fish-shooting games, often with a rule of their own. This website does not list a boss title, a schedule, or a reward.", zh: "它们是某些街机捕鱼里被着重画出的大型生物，往往有自己的规则。本站不列出首领名称、时间表或奖励。" },
  },
  {
    question: { en: "Are there different kinds of fishing games?", zh: "捕鱼游戏有不同种类吗？" },
    answer: { en: "The scenes here group classic cannon art, ocean backdrops, large targets, and weapon studies. They are illustration groups. The product decides which games are open.", zh: "这里的场景分成经典炮台、海底背景、大型目标和武器示意。它们是插画分组。哪些游戏开放，由产品决定。" },
  },
  {
    question: { en: "Can fishing games be played on a phone?", zh: "捕鱼游戏能在手机上玩吗？" },
    answer: { en: "The public platform describes browser play and Android and iOS access. It does not say every fishing game is on every device. An installer is linked only after the file is verified.", zh: "公开平台描述了浏览器，以及 Android 与 iOS 入口。它没有说每款捕鱼都在每台设备上。安装包只有在文件核实之后才会链出。" },
  },
  {
    question: { en: "How do I find the fishing games that are actually open?", zh: "怎样找到实际开放的捕鱼游戏？" },
    answer: { en: "In the product. The artwork here is original arcade illustration. It is not a catalogue, and the names are scene labels, not launched games.", zh: "在产品里。这里的画面是原创街机插画，不是目录。名称是场景标签，不是已上线的游戏。" },
  },
  {
    question: { en: "Where are the fishing-game rules?", zh: "捕鱼游戏的规则在哪里？" },
    answer: { en: "Inside the game you open: targets, shot cost, features, and limits. This page explains the genre and does not print those figures.", zh: "在你打开的那款游戏里：目标、每一发的费用、功能和限额。这一页说明这种游戏，不印那些数字。" },
  },
] as const;
