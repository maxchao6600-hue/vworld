import type { Locale } from "@/i18n/locales";
import { pagePaths } from "@/lib/routes";

type Copy = Record<Locale, string>;

export type GuideBlock =
  | { kind: "paragraphs"; items: Copy[] }
  | { kind: "heading"; text: Copy }
  | { kind: "items"; items: { title: Copy; body: Copy }[] };

export type GuideFaq = { question: Copy; answer: Copy };

const copy = (en: string, zh: string): Copy => ({ en, zh });

export const pageGuides: Record<string, { blocks: GuideBlock[]; faqTitle: Copy; faq: GuideFaq[] }> = {
  [pagePaths.about]: {
    faqTitle: copy("Questions about this website", "关于本站的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("What you can actually read", "你在这里真正能读到什么"),
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "VWORLD, on this website, is an online casino and sports betting platform written for readers in Malaysia. Slots, live casino, sports betting, fishing, fast games, lottery, promotions, and VIP each have a page. The pages say what kind of play the floor is for. They do not stand in for the product lobby, and they do not publish a Malaysian licence.",
            "在本站，VWORLD 是写给马来西亚读者的线上娱乐城和体育博彩。老虎机、真人娱乐城、体育博彩、捕鱼、快速游戏、彩票、优惠和 VIP 各有一页。这些页面说明该分区是什么类型的参与，不能代替产品里的大厅，也不公布马来西亚牌照。",
          ),
          copy(
            "English and Simplified Chinese are written as separate pages. The header control keeps the same path when a translation exists. A translation hosted on another domain is not this site’s language switch.",
            "英文和简体中文是各自写成的页面。页头的语言切换在有译文时会留在同一路径。放在另一个域名上的译文，不是本站的语言开关。",
          ),
        ],
      },
      {
        kind: "heading",
        text: copy("What this site will not invent", "本站不会编造的内容"),
      },
      {
        kind: "items",
        items: [
          {
            title: copy("A company file", "公司档案"),
            body: copy(
              "No operator, registration number, or office is printed, because none has been confirmed for this version.",
              "没有印运营方、注册号或办公地址，因为这一版都还没有确认。",
            ),
          },
          {
            title: copy("A licence badge", "牌照徽章"),
            body: copy(
              "A regulator’s name will be added only when it can be checked against a public register. A badge copied from another site is not that check.",
              "监管机构的名称只会在能对照公开登记核对之后才写上。从别的网站抄来的徽章不算核对。",
            ),
          },
          {
            title: copy("A catalogue", "游戏目录"),
            body: copy(
              "Illustrations on the floors are design samples. A picture is not a promise that a title is open.",
              "分区上的插图是设计示意。一张图并不表示某一款已经开放。",
            ),
          },
        ],
      },
    ],
    faq: [
      {
        question: copy("Is this the VWORLD product?", "这是 VWORLD 的产品本身吗？"),
        answer: copy(
          "It is the information site for the platform. Accounts, stakes, and prices, if they exist, are handled in the product, not on these pages.",
          "这是该平台的信息站。账户、注额和价格如果存在，是在产品里处理，不是在这些页面上。",
        ),
      },
      {
        question: copy("Does VWORLD publish a licence here?", "VWORLD 在这里公布牌照吗？"),
        answer: copy(
          "No. A licence number is omitted until it can be verified. The omission is deliberate.",
          "没有。牌照号码在能够核实之前不写。空着是有意的。",
        ),
      },
      {
        question: copy("Which languages does the site speak?", "网站有哪些语言？"),
        answer: copy(
          "English and Simplified Chinese. Both are maintained as their own pages.",
          "英文和简体中文。两种都按各自的页面维护。",
        ),
      },
      {
        question: copy("Where do I start reading?", "从哪里开始读？"),
        answer: copy(
          "Use Get Started for the order of age, limits, and floors. Use the game pages when you want a single category.",
          "想知道年龄、限额和分区的顺序，读开始使用。想看单一分类，打开对应的游戏页。",
        ),
      },
      {
        question: copy("Are the studio names contracts?", "工作室名字等于合作吗？"),
        answer: copy(
          "Names that appear on the public games page are repeated as names only. This site does not state a current supply contract.",
          "公开游戏页上出现的名称，这里只当名称重复。本站不声明当前的供应合同。",
        ),
      },
      {
        question: copy("Can I rely on another site that uses the same name?", "另一个用同样名字的网站能当真吗？"),
        answer: copy(
          "No. Only pages on this website, at the address you opened, are the statements of this version.",
          "不能。只有你打开的这个网站上的页面，才是这一版的说法。",
        ),
      },
      {
        question: copy("Where are payments explained?", "支付在哪里说明？"),
        answer: copy(
          "They are not listed here, because no method has been confirmed for publication. The product is where a method would be named.",
          "这里没有列出，因为没有任何方式被确认可以公布。方式如果要写，会写在产品里。",
        ),
      },
      {
        question: copy("Who is the site for?", "网站给谁看？"),
        answer: copy(
          "Adults who want to understand the lobby before they play. If you are under 18, leave.",
          "给想在参与之前看懂大厅的成年人。未满 18 岁请离开。",
        ),
      },
    ],
  },
  [pagePaths.topLists]: {
    faqTitle: copy("Questions about rankings", "关于排名的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("A list without a method is an advertisement", "没有方法的名单就是广告"),
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "Top Lists is reserved for comparisons that can be tied to a criterion and a source. Popularity, player counts, and “best of” orders are not published, because this version has no recorded basis for them.",
            "榜单只留给能对上标准和来源的比较。人气、玩家人数和“最佳”排序都不公布，因为这一版没有可记录的依据。",
          ),
          copy(
            "Until that basis exists, use the floor pages. Slots, live casino, sports, fishing, and fast games explain the kind of play. They do not rank titles against each other.",
            "在依据出现之前，请读分区页。老虎机、真人娱乐场、体育、捕鱼和快速游戏说明的是参与类型。它们不给游戏互相排名。",
          ),
        ],
      },
    ],
    faq: [
      {
        question: copy("Why is the ranking empty?", "为什么排名是空的？"),
        answer: copy(
          "Because a score without a source would be invented. An empty page is the accurate one.",
          "因为没有来源的分数就是编造。空白才是准确的页面。",
        ),
      },
      {
        question: copy("Will a list appear later?", "以后会有名单吗？"),
        answer: copy(
          "Only if every entry can be checked against the criteria on this page. A date is not promised.",
          "只有每一条都能对照本页的标准核对时才会有。没有承诺日期。",
        ),
      },
      {
        question: copy("Are other casinos ranked here?", "这里给其他娱乐城排名吗？"),
        answer: copy("No. This is not a review site, and it does not score third-party brands.", "不。这不是评测站，也不给第三方品牌打分。"),
      },
      {
        question: copy("Can I treat the order of the menu as a ranking?", "菜单顺序能当成排名吗？"),
        answer: copy("No. Navigation order is a way to move through the site. It is not a popularity chart.", "不能。导航顺序只是浏览网站的方式，不是人气榜。"),
      },
      {
        question: copy("Where should I look instead?", "那我该看哪里？"),
        answer: copy("Open the floor that matches the kind of play you want to understand.", "打开和你想了解的玩法对应的分区。"),
      },
      {
        question: copy("Do design samples count as top games?", "设计示意算热门游戏吗？"),
        answer: copy("No. They are illustrations. They are labeled as samples on the floors that use them.", "不算。它们是插图。使用它们的分区会标明是示意。"),
      },
      {
        question: copy("Are payout rates part of a future list?", "返还率会进入以后的名单吗？"),
        answer: copy(
          "Only if the rate is published by a source this site can name. No RTP figure is invented to fill a column.",
          "只有当这个比率由本站能够点名的来源公布时才会。不会为了填一列而编造返还率。",
        ),
      },
      {
        question: copy("Who decides the criteria?", "标准由谁定？"),
        answer: copy(
          "The criteria are the ones written on this page: range, payments, support, safer-play tools, and readable terms. They are not a secret formula.",
          "标准就是本页写明的那些：范围、支付、支持、更安全的工具，以及可读的条款。没有秘密公式。",
        ),
      },
    ],
  },
  [pagePaths.games]: {
    faqTitle: copy("Questions about the game floors", "关于游戏分区的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("Each floor has one job", "每个分区只做一件事"),
      },
      {
        kind: "items",
        items: [
          {
            title: copy("Online slots", "在线老虎机"),
            body: copy(
              "Reel games. Paylines, symbols, and bonus features are concepts you read on the slots page. A return-to-player figure is not printed unless a source is named.",
              "转轮游戏。赔付线、符号和奖励环节是老虎机页上要理解的概念。没有点名来源时，不印返还率。",
            ),
          },
          {
            title: copy("Live casino", "真人娱乐城"),
            body: copy(
              "Dealer-hosted tables such as baccarat, roulette, and blackjack, when the product offers them. The live page separates table types from rules guides.",
              "荷官主持的桌台，例如百家乐、轮盘和二十一点，以产品实际提供为准。真人页把桌型和规则说明分开。",
            ),
          },
          {
            title: copy("Fishing games", "捕鱼游戏"),
            body: copy(
              "Arcade fish-shooting, not outdoor fishing. Cannons and targets are the mechanic. Open titles stay in the product.",
              "街机捕鱼，不是户外钓鱼。炮台和目标是玩法。正在开放的游戏留在产品里。",
            ),
          },
          {
            title: copy("Fast games", "快速游戏"),
            body: copy(
              "Short rounds built from dice, cards, wheels, or numbers. Speed here means a short round, not a faster internet connection.",
              "用骰子、纸牌、转盘或数字做成的短回合。这里的“快”是回合短，不是网速快。",
            ),
          },
          {
            title: copy("Sports and lottery", "体育和彩票"),
            body: copy(
              "Sports markets and number draws have their own pages because a price and a draw are not casino-style games.",
              "体育盘口和数字开奖各自成页，因为赔率和开奖不是娱乐场式的游戏。",
            ),
          },
        ],
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "The tiles on this page are design samples. They show the kind of art used for a floor. They are not a list of released titles, and they do not open a game.",
            "本页的图块是设计示意。它们展示的是分区使用的画面类型，不是已上线游戏的名单，也不会打开一款游戏。",
          ),
        ],
      },
    ],
    faq: [
      {
        question: copy("How many games does VWORLD have?", "VWORLD 有多少游戏？"),
        answer: copy("This site does not publish a count. A count would go stale, and an invented count would be worse.", "本站不公布数量。数量会过时，编造的数量更糟。"),
      },
      {
        question: copy("Where do I read about slots?", "老虎机在哪里读？"),
        answer: copy("On the slots page. It covers reels, paylines, symbols, volatility, and why RTP is not printed as a promise.", "在老虎机页。那里说明转轮、赔付线、符号、波动，以及为什么返还率不当成承诺来印。"),
      },
      {
        question: copy("Is fishing the same as slots?", "捕鱼和老虎机一样吗？"),
        answer: copy("No. Fishing on this site means arcade shooting at targets. Slots are reel games.", "不一样。本站的捕鱼是对着目标的街机射击。老虎机是转轮游戏。"),
      },
      {
        question: copy("What is a fast game?", "快速游戏是什么？"),
        answer: copy("A short-round format, such as dice, cards, a wheel, or numbers. It is not a performance claim.", "一种短回合形式，例如骰子、纸牌、转盘或数字。它不是对网速的承诺。"),
      },
      {
        question: copy("Do these pages launch a game?", "这些页面会启动游戏吗？"),
        answer: copy("No. There is no play button that opens a title. Availability is shown in the product.", "不会。没有打开某一款的开始按钮。是否开放显示在产品里。"),
      },
      {
        question: copy("Are providers listed?", "列出供应商了吗？"),
        answer: copy("Only as names already used on the public games page, and without a claim of a current contract.", "只重复公开游戏页已经使用的名称，并且不声称当前合同。"),
      },
      {
        question: copy("Where do sports fit?", "体育放在哪里？"),
        answer: copy("On the sports page. Match markets are not mixed into the slot lobby.", "在体育页。赛事盘口不混进老虎机大厅。"),
      },
      {
        question: copy("What should I read before I play?", "参与之前该读什么？"),
        answer: copy("Responsible Gaming, then the one floor you intend to use. Set a money limit and a time limit first.", "先读责任博彩，再读你打算使用的那一个分区。先设金额限额和时间限额。"),
      },
    ],
  },
  [pagePaths.lottery]: {
    faqTitle: copy("Questions about lottery play", "关于彩票的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("A draw is four facts kept together", "一次开奖是四件要放在一起的事"),
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "Lottery play, where a product offers it, means choosing numbers against a later draw. A useful description names the format, the schedule, the stake, and where the official result is published. This page explains those ideas. It does not invent a jackpot, a draw time, or a past result.",
            "如果产品提供彩票，它的意思是先选号码，再等一次开奖。有用的说明会写出格式、时间、注额，以及官方结果公布在哪里。本页解释这些概念。它不编造奖池、开奖时刻或历史结果。",
          ),
        ],
      },
      {
        kind: "items",
        items: [
          {
            title: copy("Number selection", "选号"),
            body: copy(
              "You choose a set of digits or numbers in the format the draw uses. Order may matter. The product is where that rule is stated for a specific draw.",
              "你按该次开奖使用的格式选择一组数字。顺序可能重要。某一期的规则写在产品里。",
            ),
          },
          {
            title: copy("4D-style format", "四位数字这类格式"),
            body: copy(
              "A four-digit draw is one format people ask about. It is not a promise that every VWORLD draw uses four digits, and it is not a prize table.",
              "四位数字是人们会问到的一种格式。它不表示 VWORLD 的每一次开奖都是四位，也不是奖金表。",
            ),
          },
          {
            title: copy("The result", "结果"),
            body: copy(
              "Read the official result beside the draw. A number repeated on a marketing page can be detached from the draw that produced it.",
              "在开奖旁边阅读官方结果。营销页上重复的一个号码，可能已经和产生它的那一期脱开。",
            ),
          },
        ],
      },
    ],
    faq: [
      {
        question: copy("Does this page list today’s draw?", "这一页列出今天的开奖吗？"),
        answer: copy("No. A schedule copied here would not be a reliable clock. Read the time in the product.", "没有。抄到这里的时间不是可靠的钟。请在产品里看时间。"),
      },
      {
        question: copy("Are prize amounts published?", "公布奖金金额吗？"),
        answer: copy("No. A prize without the rules of that draw would be misleading, so none is printed.", "不公布。没有该期规则的奖金会误导，所以这里一个都不印。"),
      },
      {
        question: copy("What does 4D mean here?", "这里的四位数字指什么？"),
        answer: copy("A number format some draws use. It is an example of how to read a format, not a product list.", "某些开奖使用的号码格式。它是阅读格式的例子，不是产品清单。"),
      },
      {
        question: copy("Can I use a past result as a prediction?", "可以用历史结果预测吗？"),
        answer: copy("This site does not reprint results and does not offer a prediction. A past draw does not set the next one.", "本站不转载结果，也不提供预测。过去的一期并不决定下一期。"),
      },
      {
        question: copy("Is lottery the same as slots?", "彩票和老虎机一样吗？"),
        answer: copy("No. A draw has a schedule and a published result. A slot resolves on a spin.", "不一样。开奖有时间和公布的结果。老虎机在一次转动时结算。"),
      },
      {
        question: copy("Where do I see the stake?", "注额在哪里看？"),
        answer: copy("In the product, next to the draw you are reading. This page does not set a minimum.", "在产品里，你正在看的那一期旁边。本页不设定最低注额。"),
      },
      {
        question: copy("Are results official if a chat group posts them?", "聊天群发出的结果算官方吗？"),
        answer: copy("No. Use the result shown with the draw in the product.", "不算。请使用产品里和该期开奖放在一起的结果。"),
      },
      {
        question: copy("What limit applies?", "适用什么限额？"),
        answer: copy("The same responsible-gaming limits as any other floor: age, money, and time. A draw is still gambling.", "和其他分区一样的责任博彩限额：年龄、金额和时间。开奖仍然是博彩。"),
      },
    ],
  },
  [pagePaths.getStarted]: {
    faqTitle: copy("Questions before you start", "开始之前的问题"),
    blocks: [
      {
        kind: "paragraphs",
        items: [
          copy(
            "This start guide is written for readers in Malaysia. It does not say that online casino or sports betting is lawful for every person there, and it does not publish a Malaysian licence. Check the rule that applies to you before you go further.",
            "这份开始说明写给马来西亚读者。它不说每个人都可以在马来西亚合法参与线上娱乐城或体育博彩，也不公布马来西亚牌照。继续之前，请先核对适用于你的规定。",
          ),
        ],
      },
      {
        kind: "heading",
        text: copy("Payments are not listed on this website", "本站不列出支付方式"),
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "No card, wallet, or transfer method has been confirmed for publication. A page that names a method, a fee, or a speed is not this guide. If the product offers a method, the name and the conditions belong next to the payment in the product.",
            "没有任何银行卡、钱包或转账方式被确认可以公布。一个写出方式、手续费或速度的页面，不是这份说明。如果产品提供某种方式，名称和条件应写在产品里的支付旁边。",
          ),
          copy(
            "Login and Register in the header open this page. They do not create an account. Do not send identity documents or payment details to an address this site has not published.",
            "页头的登录和注册打开的是这一页。它们不会创建账户。不要把身份证件或支付资料发到本站没有公布的地址。",
          ),
        ],
      },
    ],
    faq: [
      {
        question: copy("Can I register on this page?", "可以在这一页注册吗？"),
        answer: copy("No. There is no form. An account is not created by reading the guide.", "不能。这里没有表格。阅读说明不会创建账户。"),
      },
      {
        question: copy("Which payment methods does VWORLD accept?", "VWORLD 接受哪些支付方式？"),
        answer: copy("This website does not publish a list. An unconfirmed method will not be added to fill the page.", "本站不公布清单。不会为了填页面而加上未确认的方式。"),
      },
      {
        question: copy("How fast is a withdrawal?", "提款有多快？"),
        answer: copy("No speed is stated. Timing depends on a method this site has not listed.", "没有写速度。时间取决于本站没有列出的方式。"),
      },
      {
        question: copy("Which currency can I use?", "可以用哪种货币？"),
        answer: copy("Currency support is not published here. Look in the product at the time of a payment.", "这里不公布货币支持。请在支付当时看产品。"),
      },
      {
        question: copy("What should I read first?", "应该先读什么？"),
        answer: copy("Your local age rule, then Responsible Gaming, then one floor.", "先看你所在地的年龄规定，再读责任博彩，然后只读一个分区。"),
      },
      {
        question: copy("Is play legal where I am?", "在我所在地合法吗？"),
        answer: copy("This site does not tell you that. Local law is yours to check.", "本站不会这样告诉你。当地法律需要你自己核对。"),
      },
      {
        question: copy("Where is the app?", "应用在哪里？"),
        answer: copy("The download page. No installer is published in this version.", "在下载页。这一版没有公布安装包。"),
      },
      {
        question: copy("Who do I contact if I am stuck?", "卡住了联系谁？"),
        answer: copy("Read the FAQ first. The contact page explains that no public inbox has been confirmed.", "先读常见问题。联系页说明公开信箱还没有确认。"),
      },
    ],
  },
  [pagePaths.contact]: {
    faqTitle: copy("Questions about reaching someone", "关于联系人的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("What to do while no inbox is published", "还没有信箱时可以做什么"),
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "Use the FAQ for starting, downloads, games, and limits. Use the floor pages for how a category works. Use Responsible Gaming if play is no longer entertainment. Those pages are the support this version actually provides.",
            "开始、下载、游戏和限额，看常见问题。某一类怎么玩，看分区页。如果参与已经不是娱乐，看责任博彩。这些页面就是这一版实际提供的支持。",
          ),
          copy(
            "A reply time is not promised, because a channel that could reply has not been confirmed. Do not treat a social profile that uses the name as this website’s desk.",
            "没有承诺回复时间，因为能够回复的渠道还没有确认。不要把一个用了这个名字的社交账号当成本站的柜台。",
          ),
        ],
      },
    ],
    faq: [
      {
        question: copy("What is the support email?", "客服邮箱是什么？"),
        answer: copy("None is published. An address you found elsewhere is not confirmed by this page.", "没有公布。你在别处看到的地址，这一页没有确认。"),
      },
      {
        question: copy("Is there live chat?", "有在线聊天吗？"),
        answer: copy("Not on this website. A chat widget that asks for a password is not this contact page.", "本站没有。一个索要密码的聊天窗口不是这个联系页。"),
      },
      {
        question: copy("Can I send my identity card?", "可以发送身份证吗？"),
        answer: copy("No. Do not send identity documents to an address this site has not published.", "不要。不要把身份证件发到本站没有公布的地址。"),
      },
      {
        question: copy("Can support ask for a one-time code?", "客服可以要一次性验证码吗？"),
        answer: copy("This website does not ask for one. Do not read a code aloud to someone who claims to be support.", "本站不会要。不要把验证码念给自称客服的人。"),
      },
      {
        question: copy("Where are download questions answered?", "下载问题在哪里回答？"),
        answer: copy("On the download page and in the FAQ. No installer is published in this version.", "在下载页和常见问题里。这一版没有公布安装包。"),
      },
      {
        question: copy("Does the site hold my player account?", "网站保管我的玩家账户吗？"),
        answer: copy("No. There is no account system on these pages, so there is nothing here to recover.", "没有。这些页面上没有账户系统，因此这里也没有可以找回的东西。"),
      },
      {
        question: copy("Which language can I write in?", "可以用哪种语言写？"),
        answer: copy("The site itself is published in English and Simplified Chinese. A correspondence language is not promised until a channel exists.", "网站本身用英文和简体中文发布。在渠道存在之前，不承诺通信语言。"),
      },
      {
        question: copy("What if a page pretends to be support?", "如果有页面假装是客服呢？"),
        answer: copy("Leave it. Compare the address with this website. Do not send money or codes to close a fake case.", "离开。把地址和本站对照。不要为了了结一个假案例而汇款或交出验证码。"),
      },
    ],
  },
  [pagePaths.responsible]: {
    faqTitle: copy("Questions about limits", "关于限额的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("Losses, breaks, and chasing", "亏损、休息和追损"),
      },
      {
        kind: "items",
        items: [
          {
            title: copy("A loss limit", "亏损限额"),
            body: copy(
              "Decide the amount you can lose before the session starts. When you reach it, stop. Raising it to get back to even is chasing.",
              "开局前决定你能输掉的金额。到了就停。为了扳平而提高限额，就是追损。",
            ),
          },
          {
            title: copy("A break", "休息"),
            body: copy(
              "Leave the screen. A phone makes the next round easy to start. A break only counts if you actually stop.",
              "离开屏幕。手机让下一局很容易开始。只有真正停下来，才算休息。",
            ),
          },
          {
            title: copy("Help", "求助"),
            body: copy(
              "Use the health or gambling-help service published where you live. This website does not print a telephone number it cannot verify.",
              "使用你所在地公布的卫生或博彩求助服务。本站不印刷无法核实的电话号码。",
            ),
          },
        ],
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "Mobile access does not change the limit. A smaller screen is not a reason to play longer. VIP language, if you see it in the product, does not cancel the age rule or the loss limit.",
            "换成手机并不会改变限额。屏幕小不是玩更久的理由。如果你在产品里看到 VIP 的说法，它也不会取消年龄规定或亏损限额。",
          ),
        ],
      },
    ],
    faq: [
      {
        question: copy("What age is required?", "需要多大年龄？"),
        answer: copy(
          "At least 18. A page written for readers in Malaysia does not mean play is lawful for you, and a higher age may still apply.",
          "至少 18 岁。写给马来西亚读者，并不表示你本人可以合法参与，更高的年龄要求仍然可能适用。",
        ),
      },
      {
        question: copy("How do I set a spending limit?", "怎样设定花费限额？"),
        answer: copy("Write the amount down before you start, and do not raise it during the session.", "开始前把金额写下来，进行中不要提高。"),
      },
      {
        question: copy("What is chasing a loss?", "什么是追损？"),
        answer: copy("Continuing, or raising the stake, in order to recover money already lost.", "为了挽回已经输掉的钱而继续，或加大注额。"),
      },
      {
        question: copy("Should I play to change my mood?", "可以用参与来改变心情吗？"),
        answer: copy("No. Do not play when you are intoxicated, exhausted, or trying to fix how you feel.", "不要。醉酒、极度疲劳，或想靠注额改变情绪时，不要参与。"),
      },
      {
        question: copy("Does the site offer a helpline?", "网站提供求助热线吗？"),
        answer: copy("It does not print a number it has not verified. Use the service published in your own country.", "它不印刷未核实的号码。请使用你自己国家公布的服务。"),
      },
      {
        question: copy("Are limits different on a phone?", "手机上的限额不同吗？"),
        answer: copy("No. The same age, money, and time limits apply.", "相同。年龄、金额和时间限额都一样。"),
      },
      {
        question: copy("Can I play for someone younger?", "可以替更年轻的人玩吗？"),
        answer: copy("No. Do not play on behalf of anyone who is underage.", "不要。不要代替任何未成年人参与。"),
      },
      {
        question: copy("Where else is this explained?", "还有哪里说明这些？"),
        answer: copy("The note “Set a limit before you play” on the news page walks through the same order.", "新闻页的《参与之前先设限额》按同样的顺序写了一遍。"),
      },
    ],
  },
  [pagePaths.privacy]: {
    faqTitle: copy("Questions about privacy", "关于隐私的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("Plain-language summary", "用白话概括"),
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "This version of the site does not ask who you are. Choosing English or 中文 only changes the URL. There is no account to export and no marketing profile built from these pages.",
            "这一版网站不问你是谁。选择英文或中文只改变网址。没有可以导出的账户，这些页面也不会做成营销档案。",
          ),
        ],
      },
    ],
    faq: [
      {
        question: copy("Do you sell personal data?", "你们出售个人数据吗？"),
        answer: copy("There is no customer list on this website to sell. No account is created here.", "本站没有可以出售的客户名单。这里不创建账户。"),
      },
      {
        question: copy("Do you use advertising cookies?", "你们使用广告 Cookie 吗？"),
        answer: copy("This version does not set analytics or advertising cookies.", "这一版不设置分析或广告 Cookie。"),
      },
      {
        question: copy("What might the host still store?", "托管方仍可能保存什么？"),
        answer: copy("Ordinary connection logs, such as IP address and the URL requested, for security and operations.", "普通的连接日志，例如 IP 地址和请求的网址，用于安全和运行。"),
      },
      {
        question: copy("How do I request deletion?", "怎样要求删除？"),
        answer: copy("A privacy contact will be added when one is confirmed. Until then, do not send identity documents in the hope they arrive.", "隐私联系人确认后才会加上。在那之前，不要指望把证件寄出去就能送达。"),
      },
      {
        question: copy("Are children covered?", "包括儿童吗？"),
        answer: copy("The site is not for anyone under 18. Do not send a child’s information to an address that claims to be this site.", "本站不面向 18 岁以下的人。不要把儿童的信息发到自称本站的地址。"),
      },
      {
        question: copy("Does the policy cover an app?", "政策覆盖应用吗？"),
        answer: copy("It covers this website. An app is not operated from these pages, and no installer is published.", "它覆盖这个网站。应用不是由这些页面运营的，也没有公布安装包。"),
      },
      {
        question: copy("Will this policy change?", "政策会变吗？"),
        answer: copy("If the site starts collecting something new, this page has to name it first.", "如果网站开始收集新的内容，必须先在这一页写明。"),
      },
      {
        question: copy("Is language choice a profile?", "语言选择是档案吗？"),
        answer: copy("No. It is carried in the address of the page you are reading.", "不是。它写在你正在阅读的页面地址里。"),
      },
    ],
  },
  [pagePaths.terms]: {
    faqTitle: copy("Questions about these terms", "关于这些条款的问题"),
    blocks: [
      {
        kind: "heading",
        text: copy("What these terms are not", "这些条款不是什么"),
      },
      {
        kind: "paragraphs",
        items: [
          copy(
            "They are the rules for reading this information site. They are not a wagering contract, a bonus offer, or a promise that a game is available. If you play, you do so under the product’s own rules, which are not reprinted here.",
            "它们是阅读这个信息站的规则。它们不是投注合同、优惠要约，也不是某一款游戏开放的承诺。如果你参与，适用的是产品自己的规则，那些规则不在这里转载。",
          ),
        ],
      },
    ],
    faq: [
      {
        question: copy("Do these terms accept a bet?", "这些条款接受投注吗？"),
        answer: copy("No. Nothing on this website is an offer to take a stake.", "不。本站没有任何内容是接受注额的要约。"),
      },
      {
        question: copy("Which page wins if two pages disagree?", "两页说法不一致时以哪一页为准？"),
        answer: copy("The more specific page. Responsible Gaming controls safer-play questions. Privacy controls personal information.", "更具体的那一页。责任博彩管更安全的参与。隐私政策管个人信息。"),
      },
      {
        question: copy("Can I copy the text into an advertisement?", "可以把文字抄进广告吗？"),
        answer: copy("Do not present this site’s writing as your own gambling promotion.", "不要把本站的文字当成你自己的博彩推广。"),
      },
      {
        question: copy("Is a missing bonus still offered?", "没写出来的奖金仍然有效吗？"),
        answer: copy("No. If an amount is not on the page, it has not been offered by this website.", "没有。页面上没有的金额，就不是本站提供的。"),
      },
      {
        question: copy("Which law governs a dispute?", "争议适用哪国法律？"),
        answer: copy("This version does not name a court or a country. That sentence waits for a confirmed operator.", "这一版不指定法院或国家。那一句要等已确认的运营方。"),
      },
      {
        question: copy("Who may use the site?", "谁可以使用网站？"),
        answer: copy("Adults. Not anyone under 18, and not anyone under a higher local age.", "成年人。不包括未满 18 岁的人，也不包括未达当地更高年龄的人。"),
      },
      {
        question: copy("Do product rules change these terms?", "产品规则会改变这些条款吗？"),
        answer: copy("Product availability can change without this page updating at the same moment. These terms still only govern the website.", "产品供应可以变化，而本页不会在同一刻更新。这些条款仍然只约束这个网站。"),
      },
      {
        question: copy("Where is safer play described?", "更安全的参与写在哪里？"),
        answer: copy("On the responsible gaming page, which is the specific page for limits and stopping.", "在责任博彩页。那是关于限额和停止的专门页面。"),
      },
    ],
  },
  [pagePaths.security]: {
    faqTitle: copy("Questions about verification", "关于核对的问题"),
    blocks: [],
    faq: [
      {
        question: copy("How do I know this is the official site?", "怎样知道这是正式网站？"),
        answer: copy("You opened this website’s own address. A similar name on another domain is not confirmed here.", "你打开的是本站自己的地址。另一个域名上的相似名字，这里没有确认。"),
      },
      {
        question: copy("What does a secure connection mean?", "安全连接是什么意思？"),
        answer: copy("The browser shows a secure connection for the official address. A warning means stop, not continue.", "浏览器在正式地址上显示安全连接。警告的意思是停下，不是继续。"),
      },
      {
        question: copy("Is there an official APK?", "有正式 APK 吗？"),
        answer: copy("Not in this version. The download page would link it, with system, version, and date. That line is empty.", "这一版没有。下载页会链出它，并写明系统、版本和日期。那一行是空的。"),
      },
      {
        question: copy("Should I install a profile on iPhone?", "应该在 iPhone 上安装描述文件吗？"),
        answer: copy("No. This site does not offer a configuration profile.", "不要。本站不提供描述文件。"),
      },
      {
        question: copy("Can I trust a seal on another page?", "另一页上的徽章可信吗？"),
        answer: copy("Only if this website prints the same fact and it can be checked. No seal is printed here.", "只有当本站印出同样的事实并且能够核实时才可以。这里没有印徽章。"),
      },
      {
        question: copy("What should I do with a one-time code?", "一次性验证码该怎么处理？"),
        answer: copy("Keep it. This website does not ask you to share one.", "自己留着。本站不会让你交出去。"),
      },
      {
        question: copy("Does HTTPS prove a licence?", "HTTPS 能证明牌照吗？"),
        answer: copy("No. It shows a secure connection to the address you opened. It is not a gambling licence.", "不能。它表示你打开的地址有安全连接。它不是博彩牌照。"),
      },
      {
        question: copy("Where do I read the download checks?", "下载核对写在哪里？"),
        answer: copy("On the download page, which is the only place this site will link an official build.", "在下载页。那是本站会链出正式安装包的唯一位置。"),
      },
    ],
  },
};
