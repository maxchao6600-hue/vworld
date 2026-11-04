import type { Locale } from "@/i18n/locales";

type Copy = Record<Locale, string>;

export type SiteFaq = {
  category: Copy;
  question: Copy;
  answer: Copy;
};

const copy = (en: string, zh: string): Copy => ({ en, zh });

export const siteFaq: SiteFaq[] = [
  {
    category: copy("Starting", "开始"),
    question: copy("How do I start with VWORLD?", "怎样开始了解 VWORLD？"),
    answer: copy(
      "This site is written for readers in Malaysia. Read Get Started, then Responsible Gaming. Be 18 or older, pick one casino or betting floor, and use only an entry this website has published. There is no registration form on these pages.",
      "本站写给马来西亚读者。先读开始使用，再读责任博彩。年满 18 岁，只选一个娱乐城或体育博彩分区，并且只使用本站已经公布的入口。这些页面上没有注册表。",
    ),
  },
  {
    category: copy("Starting", "开始"),
    question: copy("Does this website open an account?", "这个网站会开账户吗？"),
    answer: copy(
      "No. Login and Register in the header lead to the start page, which explains the order of reading. Do not send identity documents to an address this site has not published.",
      "不会。页头的登录和注册通向开始页，那一页说明阅读顺序。不要把身份证件发到本站没有公布的地址。",
    ),
  },
  {
    category: copy("Starting", "开始"),
    question: copy("Is casino or betting play legal in Malaysia?", "在马来西亚，赌场或体育博彩合法吗？"),
    answer: copy(
      "This website does not say that it is. It publishes no Malaysian licence and does not tell every reader that play is lawful where they are. Check the rule that applies to you.",
      "本站不这么说。这里不公布马来西亚牌照，也不告诉每一位读者，参与在他所在的地方是允许的。请核对适用于你的规定。",
    ),
  },
  {
    category: copy("Games", "游戏"),
    question: copy("What can I read about on VWORLD?", "在 VWORLD 可以读到哪些内容？"),
    answer: copy(
      "For readers in Malaysia: online slots, live casino, sports betting, fishing games, fast games, and lottery each have a page. What is open at a given moment is shown in the product.",
      "给马来西亚读者：线上老虎机、真人娱乐城、体育博彩、捕鱼、快速游戏和彩票各有一页。某一时刻是否开放，显示在产品里。",
    ),
  },
  {
    category: copy("Games", "游戏"),
    question: copy("Does VWORLD publish RTP or odds?", "VWORLD 公布返还率或赔率吗？"),
    answer: copy(
      "No figure is printed as a promise. A return-to-player number or a price belongs next to the game or the market in the product, where it can stay current.",
      "没有任何数字被当成承诺印出来。返还率或赔率应写在产品里的游戏或盘口旁边，那里才能保持是当前的。",
    ),
  },
  {
    category: copy("Games", "游戏"),
    question: copy("Are the pictures real game titles?", "这些图片是真实的游戏名称吗？"),
    answer: copy(
      "No. Lobby art is labeled as a design sample. It is not a catalogue and it does not launch a title.",
      "不是。大厅画面会标明是设计示意。它不是目录，也不会启动某一款。",
    ),
  },
  {
    category: copy("Promotions and VIP", "优惠与 VIP"),
    question: copy("Where are promotions explained?", "优惠在哪里说明？"),
    answer: copy(
      "On the promotions page. It describes the kinds of campaigns a platform announces. Amounts, wagering rules, and dates are not invented on this website.",
      "在优惠页。它说明一个平台会公布哪一类活动。金额、流水规则和日期不会在本站编造。",
    ),
  },
  {
    category: copy("Promotions and VIP", "优惠与 VIP"),
    question: copy("What is VWORLD VIP?", "VWORLD VIP 是什么？"),
    answer: copy(
      "A loyalty path the public platform describes. This website does not publish tier rates, cashback, or upgrade thresholds. Those would have to be confirmed before they could be printed.",
      "公开平台描述的一条会员路径。本站不公布等级比例、返水或升级门槛。那些内容必须先被确认才能印出来。",
    ),
  },
  {
    category: copy("Promotions and VIP", "优惠与 VIP"),
    question: copy("Does membership change the age rule?", "会员会改变年龄规定吗？"),
    answer: copy("No. VIP language does not lower the age requirement or cancel a loss limit.", "不会。VIP 的说法不会降低年龄要求，也不会取消亏损限额。"),
  },
  {
    category: copy("Mobile", "手机"),
    question: copy("How do I open VWORLD on a phone?", "怎样在手机上打开 VWORLD？"),
    answer: copy(
      "Open this website in the phone’s browser. That is the mobile casino access this version provides for readers in Malaysia. There is no APK and no iOS listing.",
      "用手机浏览器打开本站。这就是这一版给马来西亚读者的手机娱乐城入口。没有安装包，也没有苹果商店页面。",
    ),
  },
  {
    category: copy("Mobile", "手机"),
    question: copy("Is there an official Android or iOS app?", "有正式的安卓或苹果应用吗？"),
    answer: copy(
      "Not in this version. The download page is the only place an official build would be linked, with the system, version, and date. Unofficial APK files and configuration profiles are not endorsed.",
      "这一版没有。下载页是会链出正式版本的唯一位置，并且要写明系统、版本和日期。非官方 APK 和描述文件都不被认可。",
    ),
  },
  {
    category: copy("Mobile", "手机"),
    question: copy("Can I switch between English and Chinese?", "可以在英文和中文之间切换吗？"),
    answer: copy(
      "Yes. The header control is marked EN and 中文. It keeps the same path when a translation exists.",
      "可以。页头控件标着 EN 和中文。有译文时会留在同一路径。",
    ),
  },
  {
    category: copy("Payments", "支付"),
    question: copy("Which payment methods are supported?", "支持哪些支付方式？"),
    answer: copy(
      "None are listed on this website, because none have been confirmed for publication. A method, a fee, or a speed named somewhere else is not a statement by this site.",
      "本站没有列出，因为没有任何方式被确认可以公布。别处写出的方式、手续费或速度，都不是本站的说法。",
    ),
  },
  {
    category: copy("Payments", "支付"),
    question: copy("Does this website take deposits?", "这个网站接受存款吗？"),
    answer: copy("No. These pages do not accept stakes or move money.", "不接受。这些页面不接受注额，也不转移资金。"),
  },
  {
    category: copy("Payments", "支付"),
    question: copy("Which currencies can I use?", "可以使用哪些货币？"),
    answer: copy("A currency list is not published here. Support for a currency would be shown in the product at the time of a payment.", "这里不公布货币清单。对某种货币的支持，会在支付当时显示在产品里。"),
  },
  {
    category: copy("Safer play", "更安全的参与"),
    question: copy("How does responsible gaming work here?", "这里的责任博彩是怎样的？"),
    answer: copy(
      "Be at least 18, and old enough where you are. Set a money limit and a time limit before you play. Do not chase a loss. The responsible gaming page is the reference.",
      "年满 18 岁，并达到所在地的法定年龄。参与前设定金额限额和时间限额。不要追损。责任博彩页是依据。",
    ),
  },
  {
    category: copy("Safer play", "更安全的参与"),
    question: copy("Where is the helpline?", "求助热线在哪里？"),
    answer: copy(
      "Use the service published by the health authority or gambling regulator where you live. This website does not print a number it cannot verify.",
      "使用你所在地卫生部门或博彩监管机构公布的服务。本站不印刷无法核实的号码。",
    ),
  },
  {
    category: copy("Safer play", "更安全的参与"),
    question: copy("Where are the company and licence details?", "公司和牌照信息在哪里？"),
    answer: copy(
      "They are not on this version. A regulator, registration number, or address will be published only when it can be checked.",
      "这一版没有。监管机构、注册号或地址，只有在能够核实时才会公布。",
    ),
  },
];
