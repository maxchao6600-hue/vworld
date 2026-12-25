import type { Copy } from "@/content/lobby";
import { pagePaths } from "@/lib/routes";

export const vipTiers = [
  {
    image: "/images/neon/ingots.webp",
    title: { en: "Gold, as a picture", zh: "金色，作为一幅图" } satisfies Copy,
    body: {
      en: "A warm metal edge is a common way to draw a first card. It is not a VWORLD tier, and it has no requirement attached.",
      zh: "暖色金属边是常见的第一张卡片画法。它不是 VWORLD 的等级，也没有附带门槛。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/vip.webp",
    title: { en: "Platinum, as a picture", zh: "铂色，作为一幅图" } satisfies Copy,
    body: {
      en: "A cooler edge suggests another step. This website has not published a platinum name, a threshold, or a rate.",
      zh: "更冷的边缘用来表示另一步。本站没有公布铂金名称、门槛或比例。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/gems.webp",
    title: { en: "Diamond, as a picture", zh: "钻石，作为一幅图" } satisfies Copy,
    body: {
      en: "A bright edge is only a design. No diamond benefit, cashback, or withdrawal rule is stated here.",
      zh: "亮边只是设计。这里没有写钻石福利、返水或提款规则。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/crown.webp",
    title: { en: "Elite, as a picture", zh: "精英，作为一幅图" } satisfies Copy,
    body: {
      en: "A darker card is the last study in the row. “Elite” is not confirmed as a VWORLD level.",
      zh: "更深的一张是这一列的最后一幅研究。“精英”没有被确认为 VWORLD 的等级。",
    } satisfies Copy,
  },
] as const;

export const vipJourney = [
  {
    title: { en: "Join the platform", zh: "加入平台" } satisfies Copy,
    body: {
      en: "An account is the start. This page does not list what an application asks for.",
      zh: "账户是起点。这一页不列出申请要填什么。",
    } satisfies Copy,
  },
  {
    title: { en: "Open the member area", zh: "打开会员区" } satisfies Copy,
    body: {
      en: "Membership information, if the product shows any, sits in the account rather than on this website.",
      zh: "如果产品显示会员信息，它在账户里，不在本站。",
    } satisfies Copy,
  },
  {
    title: { en: "Read what is written", zh: "读已经写明的内容" } satisfies Copy,
    body: {
      en: "Look for the loyalty note the account actually displays. Do not fill a blank with a guess.",
      zh: "看账户实际显示的忠诚说明。空白处不要用猜测去填。",
    } satisfies Copy,
  },
  {
    title: { en: "Review the conditions", zh: "核对条件" } satisfies Copy,
    body: {
      en: "Any condition that applies is the one printed with that information. This site adds none.",
      zh: "适用的条件是和那段信息一起印出的条件。本站不另加。",
    } satisfies Copy,
  },
  {
    title: { en: "Ask when a line is unclear", zh: "看不清就问" } satisfies Copy,
    body: {
      en: "Support is the place to clarify a membership line. The contact page is the route on this site.",
      zh: "会员说明看不清时，找客服。本站的路径是联系页。",
    } satisfies Copy,
  },
] as const;

export const vipBenefits = [
  {
    mark: { en: "Described", zh: "已描述" } satisfies Copy,
    title: { en: "A loyalty path", zh: "一条忠诚路径" } satisfies Copy,
    body: {
      en: "The public platform describes a loyalty path. That is the membership fact this website repeats. It does not describe a private room, a host, or a gift.",
      zh: "公开平台描述了一条忠诚路径。这是本站重复的会员事实。它没有描述私人房间、专属主持或礼品。",
    } satisfies Copy,
  },
  {
    mark: { en: "Not itemized", zh: "未列明细" } satisfies Copy,
    title: { en: "Rewards stay unpublished", zh: "奖励没有公布" } satisfies Copy,
    body: {
      en: "Cashback, points, and gift amounts are not on this site. A reward exists only when the product states it.",
      zh: "返水、积分和礼金不在本站。只有产品写明时，奖励才存在。",
    } satisfies Copy,
  },
  {
    mark: { en: "On this site", zh: "本站有入口" } satisfies Copy,
    title: { en: "A support route", zh: "一条客服路径" } satisfies Copy,
    body: {
      en: "Membership questions can be sent through the contact page. That route is real. A promised reply time is not.",
      zh: "会员问题可以通过联系页发送。这条路径是真的。回复时限没有被承诺。",
    } satisfies Copy,
  },
  {
    mark: { en: "Described", zh: "已描述" } satisfies Copy,
    title: { en: "The same platform", zh: "同一个平台" } satisfies Copy,
    body: {
      en: "The public platform describes browser play and Android and iOS access. Membership is not described as a separate floor, and no game is marked VIP-only here.",
      zh: "公开平台描述了浏览器，以及 Android 和 iOS 入口。会员没有被写成另一个分区，这里也没有把任何游戏标成 VIP 专属。",
    } satisfies Copy,
  },
] as const;

export const vipFloors = [
  {
    image: "/images/neon/reels.webp",
    href: pagePaths.slots,
    title: { en: "Slots", zh: "老虎机" } satisfies Copy,
    body: {
      en: "Reel games sit on their own floor. Nothing on this page says a slot is reserved for members.",
      zh: "转轮游戏在自己的分区。这一页没有说哪台老虎机只给会员。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/dealer.webp",
    href: pagePaths.live,
    title: { en: "Live casino", zh: "真人娱乐场" } satisfies Copy,
    body: {
      en: "Dealer tables are explained on the live casino page. A table limit for members is not published here.",
      zh: "荷官桌台在真人娱乐场页说明。会员桌台限额不公布在这里。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/football.webp",
    href: pagePaths.sports,
    title: { en: "Sports", zh: "体育" } satisfies Copy,
    body: {
      en: "The sportsbook is a separate floor. No member price, boost, or market is listed on the VIP page.",
      zh: "体育博彩是另一个分区。VIP 页没有列出会员价格、提升或盘口。",
    } satisfies Copy,
  },
] as const;

export const vipServices = [
  {
    title: { en: "Account assistance", zh: "账户协助" } satisfies Copy,
    body: {
      en: "Questions about signing in or about what an account shows can go to support. This page cannot open an account for you.",
      zh: "关于登录，或账户显示了什么，可以问客服。这一页不能替你打开账户。",
    } satisfies Copy,
  },
  {
    title: { en: "Membership enquiries", zh: "会员咨询" } satisfies Copy,
    body: {
      en: "If a loyalty line is unclear, ask what the product is showing. Do not treat the cards on this page as the answer.",
      zh: "如果某一行忠诚说明看不清，就问产品里显示的是什么。不要把这一页的卡片当成答案。",
    } satisfies Copy,
  },
  {
    title: { en: "Promotion enquiries", zh: "优惠咨询" } satisfies Copy,
    body: {
      en: "Campaign questions belong with the offer, or with support if the offer is hard to find. No VIP-only promotion is listed here.",
      zh: "活动问题属于那场优惠；找不到时再问客服。这里没有列出 VIP 专属优惠。",
    } satisfies Copy,
  },
  {
    title: { en: "Platform support", zh: "平台支持" } satisfies Copy,
    body: {
      en: "General questions about the floors, the download page, and this website go through the same contact route.",
      zh: "关于分区、下载页和本站的一般问题，走同一条联系路径。",
    } satisfies Copy,
  },
  {
    title: { en: "Terms assistance", zh: "条款协助" } satisfies Copy,
    body: {
      en: "The website terms describe this site. Membership terms, if any, are the ones in the product. Support can point to the line that applies.",
      zh: "网站条款说明的是本站。会员条款如果有，是产品里的那些。客服可以指出适用的那一行。",
    } satisfies Copy,
  },
] as const;

export const vipGuide = [
  {
    title: { en: "Create an account", zh: "创建账户" } satisfies Copy,
    body: {
      en: "Join through this site’s start page. The form, if one is shown, is the product’s form.",
      zh: "通过本站的开始页加入。如果出现表格，那是产品的表格。",
    } satisfies Copy,
  },
  {
    title: { en: "Access the member area", zh: "进入会员区" } satisfies Copy,
    body: {
      en: "After an account exists, membership notes are read inside it. This website is the guide, not the account.",
      zh: "有了账户之后，会员说明在账户里面读。本站是指南，不是账户本身。",
    } satisfies Copy,
  },
  {
    title: { en: "Explore the information that is there", zh: "看那里已有的信息" } satisfies Copy,
    body: {
      en: "Read the loyalty path as it is written. If a tier name is absent, it has not been given on this site.",
      zh: "按写明的忠诚路径来读。如果没有等级名称，本站就没有给出。",
    } satisfies Copy,
  },
  {
    title: { en: "Review the membership terms", zh: "阅读会员条款" } satisfies Copy,
    body: {
      en: "Conditions, if the product prints them, sit with that information. The website terms are not a substitute.",
      zh: "如果产品印了条件，它们和那段信息在一起。网站条款不能代替。",
    } satisfies Copy,
  },
  {
    title: { en: "Contact support when you need a line explained", zh: "需要解释某一行时联系客服" } satisfies Copy,
    body: {
      en: "Use the contact page. Bring the question. Do not expect this page to invent the missing figure.",
      zh: "使用联系页。把问题带过去。不要指望这一页编出缺失的数字。",
    } satisfies Copy,
  },
] as const;

export const vipReasons = [
  {
    title: { en: "Transparent terms", zh: "条款要透明" } satisfies Copy,
    body: {
      en: "A membership condition you cannot read is not a condition you can accept. Look for the text before you rely on a card design.",
      zh: "读不到的会员条件，就不能当成已经接受。先找文字，再依赖卡片设计。",
    } satisfies Copy,
  },
  {
    title: { en: "Clear eligibility", zh: "资格要清楚" } satisfies Copy,
    body: {
      en: "Who a path is for, and what it asks, belongs in the product. A blank on this page means the detail is not published here.",
      zh: "路径给谁、要求什么，属于产品。这一页的空白表示细节没有公布在这里。",
    } satisfies Copy,
  },
  {
    title: { en: "Responsible participation", zh: "参与要有节制" } satisfies Copy,
    body: {
      en: "A loyalty path is not a reason to play longer or to stake more. Age rules and loss limits stay the same.",
      zh: "忠诚路径不是玩更久或投更多的理由。年龄规则和亏损限额保持不变。",
    } satisfies Copy,
  },
  {
    title: { en: "Member support", zh: "会员支持" } satisfies Copy,
    body: {
      en: "When the account and this page disagree, ask support. The contact route is there so the guess does not win.",
      zh: "当账户和这一页不一致时，问客服。联系路径在那里，是为了不让猜测占上风。",
    } satisfies Copy,
  },
] as const;

export const vipFaq = [
  {
    question: { en: "What is VWORLD VIP?", zh: "VWORLD VIP 是什么？" },
    answer: {
      en: "VWORLD VIP is this website’s name for the membership area. The public platform describes a loyalty path. The page explains how to read that path. It does not publish tier rates, cashback, or a list of gifts.",
      zh: "VWORLD VIP 是本站对会员区域的称呼。公开平台描述了一条忠诚路径。这一页说明怎样阅读那条路径。它不公布等级比例、返水或礼品清单。",
    },
  },
  {
    question: { en: "How can I access VIP membership information?", zh: "怎样看到 VIP 会员信息？" },
    answer: {
      en: "In the member area of the product, after an account exists. This page tells you to look there. It does not display a personal tier, because it cannot see an account.",
      zh: "有账户之后，在产品的会员区里。这一页让你去那里看。它显示不了个人等级，因为它看不到账户。",
    },
  },
  {
    question: { en: "Does VWORLD have different membership levels?", zh: "VWORLD 有不同的会员等级吗？" },
    answer: {
      en: "The public platform describes a loyalty path, which can imply progression. The names Gold, Platinum, Diamond, and Elite on this page are drawings. They are not confirmed VWORLD levels, and no upgrade threshold is printed.",
      zh: "公开平台描述了一条忠诚路径，这可能意味着会有进展。这一页上的金、铂、钻石和精英是图画。它们不是已确认的 VWORLD 等级，也没有印出升级门槛。",
    },
  },
  {
    question: { en: "How does the membership journey work?", zh: "会员历程怎么走？" },
    answer: {
      en: "Join, open the member area, read what the account shows, review any conditions printed there, and ask support if a line is unclear. The journey on this page is that sequence. It is not a points ladder.",
      zh: "加入，打开会员区，读账户显示的内容，核对那里印出的条件，某一行看不清就问客服。这一页的历程就是这个顺序。它不是积分阶梯。",
    },
  },
  {
    question: { en: "Are VIP rewards available?", zh: "有 VIP 会员奖励吗？" },
    answer: {
      en: "A reward is available only when the product states it. Cashback percentages, points, and gift amounts are not published on this website, so none is promised here.",
      zh: "只有产品写明时，奖励才算提供。返水比例、积分和礼金不在本站公布，所以这里没有承诺任何一项。",
    },
  },
  {
    question: { en: "Where can I find official membership terms?", zh: "正式的会员条款在哪里？" },
    answer: {
      en: "With the membership information in the product. The terms page of this website explains the site itself. It is not a loyalty contract and it does not set a cashback rate.",
      zh: "在产品里的会员信息旁边。本站的条款页说明的是网站本身。它不是忠诚合同，也不设定返水比例。",
    },
  },
  {
    question: { en: "Can I contact support about VIP membership?", zh: "可以就 VIP 会员联系客服吗？" },
    answer: {
      en: "Yes. The contact page is the route for membership questions, promotion questions, and questions about what an account shows. This page does not promise how quickly someone replies.",
      zh: "可以。联系页用于会员问题、优惠问题，以及账户显示了什么。这一页不承诺回复有多快。",
    },
  },
  {
    question: { en: "Are there VIP-related promotions?", zh: "有和 VIP 相关的优惠吗？" },
    answer: {
      en: "No VIP-only campaign is verified on this website. The promotions page explains where a campaign would be announced. An offer that names members would say so in the product, with its own terms.",
      zh: "本站没有核实任何只给 VIP 的活动。优惠页说明活动会在哪里公布。如果一场优惠点名会员，会在产品里写明，并附上自己的条款。",
    },
  },
  {
    question: { en: "Can I access VWORLD on mobile?", zh: "可以在手机上使用 VWORLD 吗？" },
    answer: {
      en: "The public platform describes browser play and Android and iOS access. The download page is where an official build would be linked, and this version does not publish an installer. The phone picture is a concept, not a screenshot.",
      zh: "公开平台描述了浏览器，以及 Android 和 iOS 入口。官方安装包只会放在下载页，这一版没有公布安装包。手机图是概念，不是截图。",
    },
  },
  {
    question: { en: "Does VIP membership change responsible gaming requirements?", zh: "VIP 会员会改变责任博彩要求吗？" },
    answer: {
      en: "No. You still need to be 18 or older, and old enough where you are. Spending limits, loss limits, and breaks still apply. A loyalty path is not a reason to chase a loss or to play longer.",
      zh: "不会。你仍然需要年满 18 岁，并达到所在地的年龄。花费限额、亏损限额和休息仍然适用。忠诚路径不是追损或玩更久的理由。",
    },
  },
  {
    question: { en: "Are the membership cards on this page official?", zh: "这一页的会员卡是正式的吗？" },
    answer: {
      en: "No. They are original illustrations used to show how a progression can look. Each card is labeled as a picture. None of them is an offer, a tier, or a benefit.",
      zh: "不是。它们是原创插画，用来表现进展可以长成什么样子。每张卡都标成图画。没有一张是优惠、等级或福利。",
    },
  },
] as const;
