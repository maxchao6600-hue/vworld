import type { Copy } from "@/content/lobby";
import { pagePaths } from "@/lib/routes";

export const downloadMethods = [
  {
    image: "/images/neon/phone.webp",
    title: { en: "Android access", zh: "安卓入口" } satisfies Copy,
    status: { en: "Official application download is not currently available.", zh: "官方应用下载目前不提供。" } satisfies Copy,
    body: {
      en: "An Android build would be a file linked from this page, with the system, version, and date written beside it. None of those is published. A package found in a search result or a message is not a substitute.",
      zh: "安卓安装包如果发布，会从这一页链出，并写明系统、版本和日期。这些都还没有公布。搜索结果或消息里的安装包不能代替。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/phone.webp",
    title: { en: "iOS access", zh: "苹果入口" } satisfies Copy,
    status: { en: "Official application download is not currently available.", zh: "官方应用下载目前不提供。" } satisfies Copy,
    body: {
      en: "No App Store listing and no configuration profile are published for VWORLD. This page will not send you to a store page it cannot verify.",
      zh: "没有公布 VWORLD 的 App Store 页面，也没有描述文件。这一页不会把你送到无法核实的商店链接。",
    } satisfies Copy,
  },
  {
    image: "/images/neon/phone.webp",
    title: { en: "Mobile browser", zh: "手机浏览器" } satisfies Copy,
    status: { en: "This website opens in a phone browser.", zh: "本站可以在手机浏览器中打开。" } satisfies Copy,
    body: {
      en: "The pages you are reading are the verified mobile access. Language, floors, and the start page work in the browser. That is not the same as a native app.",
      zh: "你正在读的这些页面就是已核实的手机入口。语言、分区和开始页可以在浏览器里使用。这和原生应用不是一回事。",
    } satisfies Copy,
  },
] as const;

export const downloadDevices = [
  {
    title: { en: "Android phones", zh: "安卓手机" } satisfies Copy,
    body: {
      en: "A current mobile browser can open this website. No minimum Android version is published, because no app is offered.",
      zh: "较新的手机浏览器可以打开本站。没有公布最低安卓版本，因为没有提供应用。",
    } satisfies Copy,
  },
  {
    title: { en: "iPhone", zh: "iPhone" } satisfies Copy,
    body: {
      en: "A current iPhone browser can open this website. No iOS version and no App Store requirement are published.",
      zh: "较新的 iPhone 浏览器可以打开本站。没有公布 iOS 版本，也没有 App Store 要求。",
    } satisfies Copy,
  },
  {
    title: { en: "Tablets", zh: "平板" } satisfies Copy,
    body: {
      en: "A tablet browser uses the same pages. The layout adjusts. A separate tablet app is not listed.",
      zh: "平板浏览器用的是同一批页面。版式会调整。没有单独的平板应用。",
    } satisfies Copy,
  },
  {
    title: { en: "Desktop browsers", zh: "电脑浏览器" } satisfies Copy,
    body: {
      en: "The same site opens on a computer. Desktop is not a different product, and it is not a download.",
      zh: "同一网站可以在电脑上打开。电脑版不是另一个产品，也不是一个下载。",
    } satisfies Copy,
  },
] as const;

export const downloadSteps = [
  {
    href: pagePaths.home,
    title: { en: "Open this website", zh: "打开本站" } satisfies Copy,
    body: {
      en: "Use the address of this VWORLD site. A shortened link or another domain is not the official page.",
      zh: "使用本 VWORLD 网站的地址。短链接或其他域名不是正式页面。",
    } satisfies Copy,
  },
  {
    href: pagePaths.home,
    title: { en: "Choose a language", zh: "选择语言" } satisfies Copy,
    body: {
      en: "The header offers English and 中文. The switch keeps you on the same path when a translation exists.",
      zh: "页头提供 English 和中文。有译文时，切换会留在同一路径。",
    } satisfies Copy,
  },
  {
    href: pagePaths.getStarted,
    title: { en: "Read how an account starts", zh: "阅读账户如何开始" } satisfies Copy,
    body: {
      en: "Login and Register in the header lead to the start page. This version does not contain a registration form.",
      zh: "页头的登录和注册通向开始页。这一版没有注册表。",
    } satisfies Copy,
  },
  {
    href: pagePaths.games,
    title: { en: "Open a gaming category", zh: "打开一个游戏分区" } satisfies Copy,
    body: {
      en: "Slots, live casino, sports, fishing, and fast games each have a page. Those pages explain the floors.",
      zh: "老虎机、真人娱乐场、体育、捕鱼和快速游戏各有一页。那些页面说明分区。",
    } satisfies Copy,
  },
  {
    href: pagePaths.games,
    title: { en: "Use the same navigation on a phone", zh: "在手机上用同一套导航" } satisfies Copy,
    body: {
      en: "On a narrow screen the header menu holds the floors. It is the site’s own menu, not an installed app.",
      zh: "窄屏幕上，页头菜单收着各个分区。那是本站自己的菜单，不是装好的应用。",
    } satisfies Copy,
  },
] as const;

export const androidChecks = [
  {
    title: { en: "Name the system", zh: "写明系统" } satisfies Copy,
    body: {
      en: "A legitimate listing says it is for Android. A file that does not name a system is not ready.",
      zh: "正当的列表会写明它用于安卓。没有写系统的文件还不能用。",
    } satisfies Copy,
  },
  {
    title: { en: "Name the version and the date", zh: "写明版本和日期" } satisfies Copy,
    body: {
      en: "Version and date are how an older file is recognized as older. This page currently prints neither, because there is no file.",
      zh: "版本和日期用来认出旧文件。这一页现在两者都不印，因为没有文件。",
    } satisfies Copy,
  },
  {
    title: { en: "Take the link from this page only", zh: "只从这一页取链接" } satisfies Copy,
    body: {
      en: "The official source is a link published here. A mirror, a short link, or a file sent in chat is not that source.",
      zh: "正式来源是公布在这里的链接。镜像、短链接或聊天里发来的文件都不是。",
    } satisfies Copy,
  },
  {
    title: { en: "Leave unknown packages alone", zh: "来历不明的安装包不要装" } satisfies Copy,
    body: {
      en: "An APK from a third-party site can be altered. Do not install one because it uses the VWORLD name.",
      zh: "第三方网站上的 APK 可能被改过。不要因为用了 VWORLD 的名字就安装。",
    } satisfies Copy,
  },
  {
    title: { en: "Read permissions before you accept them", zh: "接受权限之前先读" } satisfies Copy,
    body: {
      en: "If a future build asks for permissions, read them on the device. There is nothing to grant today.",
      zh: "如果将来的安装包请求权限，在设备上读完再决定。今天没有需要授予的东西。",
    } satisfies Copy,
  },
] as const;

export const iosNotes = [
  {
    title: { en: "No store listing is published", zh: "没有公布商店页面" } satisfies Copy,
    body: {
      en: "Search results that show a VWORLD app are not confirmed by this website. Do not install from a listing this page does not link.",
      zh: "搜索结果里的 VWORLD 应用没有得到本站确认。这一页没有链出的商店页面，不要安装。",
    } satisfies Copy,
  },
  {
    title: { en: "The browser is the current route", zh: "浏览器是当前的路径" } satisfies Copy,
    body: {
      en: "Open this website in the phone’s browser. That is the access this version actually provides.",
      zh: "用手机浏览器打开本站。这是这一版实际提供的入口。",
    } satisfies Copy,
  },
  {
    title: { en: "Ignore unofficial profiles", zh: "不要安装非官方描述文件" } satisfies Copy,
    body: {
      en: "A configuration profile from an unknown page is not an app, and it is not offered here. Remove nothing you did not choose to install, and do not install a profile to “enable” VWORLD.",
      zh: "来历不明的描述文件不是应用，这里也不提供。不要为了“启用”VWORLD 去安装描述文件。",
    } satisfies Copy,
  },
] as const;

export const securityPoints = [
  {
    title: { en: "Use this website’s address", zh: "使用本站地址" } satisfies Copy,
    body: {
      en: "Type or follow the address of this site. A lookalike domain is not verified by a familiar logo.",
      zh: "输入或跟随本站的地址。域名相似、标志眼熟，并不等于已核实。",
    } satisfies Copy,
  },
  {
    title: { en: "Look for a secure connection", zh: "看安全连接" } satisfies Copy,
    body: {
      en: "The browser should show a secure connection for the official address. A warning is a reason to stop, not a reason to tap through.",
      zh: "正式地址上，浏览器应显示安全连接。警告是停下的理由，不是继续点的理由。",
    } satisfies Copy,
  },
  {
    title: { en: "Verify the source of a file", zh: "核对文件来源" } satisfies Copy,
    body: {
      en: "A file is official only when this page links it and prints the system, version, and date. That line is empty in this version.",
      zh: "只有这一页链出文件，并写明系统、版本和日期时，文件才是正式的。这一版那一行是空的。",
    } satisfies Copy,
  },
  {
    title: { en: "Skip unofficial APK files", zh: "跳过非官方 APK" } satisfies Copy,
    body: {
      en: "Third-party APK sites are not a backup of this page. Do not use them when the official file is missing.",
      zh: "第三方 APK 网站不是这一页的备份。正式文件缺失时，不要去那里找。",
    } satisfies Copy,
  },
  {
    title: { en: "Keep login details to yourself", zh: "登录信息只留给自己" } satisfies Copy,
    body: {
      en: "Do not send a password to a page this site has not published. The start page does not ask you to email a password.",
      zh: "不要把密码发到本站没有公布的页面。开始页不会让你用邮件发送密码。",
    } satisfies Copy,
  },
  {
    title: { en: "Never share a one-time code", zh: "不要交出一次性验证码" } satisfies Copy,
    body: {
      en: "A one-time code is not something support should ask you to read aloud or forward. This website does not ask for one.",
      zh: "一次性验证码不是客服该让你念出来或转发的东西。本站不会向你要。",
    } satisfies Copy,
  },
  {
    title: { en: "Review permissions", zh: "核对权限" } satisfies Copy,
    body: {
      en: "An installer that requests broad access needs to be read before it is accepted. No installer is offered here to accept.",
      zh: "请求大量权限的安装包，接受前必须读完。这里没有可以接受的安装包。",
    } satisfies Copy,
  },
] as const;

export const downloadFloors = [
  {
    image: "/images/neon/reels.webp",
    href: pagePaths.slots,
    title: { en: "Slots", zh: "老虎机" } satisfies Copy,
    body: { en: "Reel games, on their own floor.", zh: "转轮游戏，单独一个分区。" } satisfies Copy,
  },
  {
    image: "/images/neon/dealer.webp",
    href: pagePaths.live,
    title: { en: "Live casino", zh: "真人娱乐场" } satisfies Copy,
    body: { en: "Dealer tables, explained on the live page.", zh: "荷官桌台，在真人页说明。" } satisfies Copy,
  },
  {
    image: "/images/neon/football.webp",
    href: pagePaths.sports,
    title: { en: "Sports", zh: "体育" } satisfies Copy,
    body: { en: "The sportsbook, separate from the casino floors.", zh: "体育博彩，和赌场分区分开。" } satisfies Copy,
  },
  {
    image: "/images/neon/koi.webp",
    href: pagePaths.fishing,
    title: { en: "Fishing", zh: "捕鱼" } satisfies Copy,
    body: { en: "Arcade fish-shooting, not outdoor fishing.", zh: "街机捕鱼，不是户外钓鱼。" } satisfies Copy,
  },
  {
    image: "/images/neon/dice.webp",
    href: pagePaths.fastGames,
    title: { en: "Fast games", zh: "快速游戏" } satisfies Copy,
    body: { en: "Quick-round formats, on their own page.", zh: "快速回合，单独一页。" } satisfies Copy,
  },
] as const;

export const downloadFeatures = [
  {
    title: { en: "A layout that fits the screen", zh: "随屏幕调整的版式" } satisfies Copy,
    body: {
      en: "These pages reflow on a phone. That is the responsive interface. It is not a separate app screen.",
      zh: "这些页面会在手机上重排。这就是响应式界面。它不是另一套应用画面。",
    } satisfies Copy,
  },
  {
    title: { en: "A language control", zh: "语言切换" } satisfies Copy,
    body: {
      en: "English and Simplified Chinese are in the header. Both are part of this website.",
      zh: "页头有英文和简体中文。两种都是本站的一部分。",
    } satisfies Copy,
  },
  {
    title: { en: "Start and login links", zh: "开始和登录入口" } satisfies Copy,
    body: {
      en: "The header links Login and Register to the start page. That page explains that this version has no registration form.",
      zh: "页头把登录和注册连到开始页。那一页说明这一版没有注册表。",
    } satisfies Copy,
  },
  {
    title: { en: "Floors you can open", zh: "可以打开的分区" } satisfies Copy,
    body: {
      en: "The menu lists the gaming categories. Each one is a page on this site.",
      zh: "菜单列出游戏分区。每一个都是本站的一页。",
    } satisfies Copy,
  },
  {
    title: { en: "Reading without an install", zh: "不安装也能阅读" } satisfies Copy,
    body: {
      en: "You can move through the site in the browser. Nothing on this page has to be saved to the phone first.",
      zh: "你可以在浏览器里浏览本站。这一页没有要求先把东西存进手机。",
    } satisfies Copy,
  },
  {
    title: { en: "The same pages on a computer", zh: "电脑上是同一批页面" } satisfies Copy,
    body: {
      en: "A wide screen shows more of the navigation at once. It is still this website.",
      zh: "宽屏幕会一次显示更多导航。它仍然是这个网站。",
    } satisfies Copy,
  },
] as const;

export const downloadFixes = [
  {
    title: { en: "The website does not load", zh: "网站打不开" } satisfies Copy,
    body: {
      en: "Check the address, then try a current browser. If a page offers a “fixed” copy on another domain, leave it. Do not install a helper from that page.",
      zh: "先核对地址，再换一个较新的浏览器。如果有页面在另一个域名上提供“修复版”，离开它。不要从那里安装助手。",
    } satisfies Copy,
  },
  {
    title: { en: "Login does not proceed", zh: "登录没有继续" } satisfies Copy,
    body: {
      en: "This website does not host a player login form. The start page says so. Do not type a password into a form that arrived by message.",
      zh: "本站没有玩家登录表。开始页写了这一点。不要把密码填进消息里发来的表格。",
    } satisfies Copy,
  },
  {
    title: { en: "The browser looks wrong", zh: "浏览器显示不正常" } satisfies Copy,
    body: {
      en: "Update the browser or try another current one. This page does not publish a minimum version, and it does not ask you to install a plugin.",
      zh: "更新浏览器，或换一个较新的。这一页不公布最低版本，也不要求安装插件。",
    } satisfies Copy,
  },
  {
    title: { en: "Pages load slowly", zh: "页面很慢" } satisfies Copy,
    body: {
      en: "Wait, retry, and check the connection. A slow page is not a reason to download an app from a search ad.",
      zh: "等一等，再试一次，并检查网络。页面慢，不是从搜索广告下载应用的理由。",
    } satisfies Copy,
  },
  {
    title: { en: "A file claims to be the app", zh: "有文件自称是应用" } satisfies Copy,
    body: {
      en: "Compare it with this page. If this page has no file, no version, and no date, the file is not the official release.",
      zh: "拿它和这一页对照。如果这一页没有文件、没有版本、没有日期，那个文件就不是正式发布。",
    } satisfies Copy,
  },
  {
    title: { en: "The language looks wrong", zh: "语言看起来不对" } satisfies Copy,
    body: {
      en: "Use the EN and 中文 control in the header. It should keep the same path. A translation that lives on another domain is not this site’s language switch.",
      zh: "使用页头的 EN 和中文。它应留在同一路径。放在另一个域名上的译文，不是本站的语言切换。",
    } satisfies Copy,
  },
] as const;

export const downloadFaq = [
  {
    question: { en: "How can I access VWORLD on my mobile phone?", zh: "怎样在手机上打开 VWORLD？" },
    answer: {
      en: "Open this website in the phone’s browser. The pages, the language control, and the menu are the mobile access this version provides. There is no install step.",
      zh: "用手机浏览器打开本站。这些页面、语言切换和菜单，就是这一版提供的手机入口。没有安装步骤。",
    },
  },
  {
    question: { en: "Does VWORLD have an Android application?", zh: "VWORLD 有安卓应用吗？" },
    answer: {
      en: "Not in this version. No APK is linked, and no version or date is printed. An official Android file would appear on this page with those details. A file from another website is not that release.",
      zh: "这一版没有。没有链出 APK，也没有印版本或日期。正式的安卓文件会出现在这一页，并带上那些信息。其他网站上的文件不是这个发布。",
    },
  },
  {
    question: { en: "Is there an official iOS application?", zh: "有正式的苹果应用吗？" },
    answer: {
      en: "No App Store listing is published here, and no configuration profile is offered. Until this page links a verified listing, the iPhone route is the browser.",
      zh: "这里没有公布 App Store 页面，也没有提供描述文件。在这一页链出已核实的页面之前，iPhone 的路径是浏览器。",
    },
  },
  {
    question: { en: "Can I access VWORLD without installing an application?", zh: "不安装应用可以使用 VWORLD 吗？" },
    answer: {
      en: "Yes. This website is built to open in a browser on a phone, a tablet, or a computer. Installing nothing is the correct step for this version.",
      zh: "可以。本站就是为了在手机、平板或电脑的浏览器里打开。对这一版来说，不安装才是正确的一步。",
    },
  },
  {
    question: { en: "Which devices can access VWORLD?", zh: "哪些设备可以打开 VWORLD？" },
    answer: {
      en: "Any device with a current browser can open these pages. This site does not publish a supported-device list or a minimum operating-system version, because it is not shipping an app.",
      zh: "有较新浏览器的设备都可以打开这些页面。本站不公布支持设备清单或最低系统版本，因为它没有在发行应用。",
    },
  },
  {
    question: { en: "How can I verify an official download link?", zh: "怎样核实正式下载链接？" },
    answer: {
      en: "It has to be on this page, and it has to name the system, the version, and the date. If those three are missing, you do not have an official link yet. Do not treat a message or a mirror as the missing link.",
      zh: "它必须在这一页上，并且写明系统、版本和日期。这三项缺一，就还没有正式链接。不要把消息或镜像当成那个缺失的链接。",
    },
  },
  {
    question: { en: "Is it safe to install APK files from third-party websites?", zh: "从第三方网站安装 APK 安全吗？" },
    answer: {
      en: "No. Those files are not published by this site and can be changed. The absence of an official APK is not a reason to take one from somewhere else.",
      zh: "不安全。那些文件不是本站公布的，而且可能被改过。没有正式 APK，不是去别处拿一个的理由。",
    },
  },
  {
    question: { en: "What should I do if the website does not load?", zh: "网站打不开怎么办？" },
    answer: {
      en: "Confirm the address, try again, and try a current browser. Do not follow a page that offers an alternate download. The FAQ and the contact page are on this same site.",
      zh: "确认地址，再试一次，并换一个较新的浏览器。不要跟随提供替代下载的页面。常见问题和联系页都在同一个网站上。",
    },
  },
  {
    question: { en: "Can I switch between English and Chinese?", zh: "可以在英文和中文之间切换吗？" },
    answer: {
      en: "Yes. The header control is marked EN and 中文. Choosing one opens the same path in that language when the translation exists.",
      zh: "可以。页头控件标着 EN 和中文。选择一种后，如果有译文，会打开同一路径的该语言页面。",
    },
  },
  {
    question: { en: "How do I protect my account on mobile?", zh: "在手机上怎样保护账户？" },
    answer: {
      en: "Do not enter a password on a site this page has not named, and never share a one-time code. This version does not host a player login form, so a mobile page that demands one is not this download center.",
      zh: "不要在这一页没有点名的网站上输入密码，也不要交出一次性验证码。这一版没有玩家登录表，所以一个索要登录的手机页面不是这个下载中心。",
    },
  },
  {
    question: { en: "Where can I get installation assistance?", zh: "安装协助在哪里？" },
    answer: {
      en: "There is no installer to assist with. Questions this site already answers are on the FAQ page. The contact page explains that a public inbox has not been confirmed, so it does not pretend to receive a file or a password.",
      zh: "没有需要协助安装的安装包。本站已经回答的问题在常见问题页。联系页说明公开信箱还没有确认，所以它不会假装能接收文件或密码。",
    },
  },
  {
    question: { en: "How can I access VWORLD gaming categories?", zh: "怎样进入 VWORLD 的游戏分区？" },
    answer: {
      en: "Use the menu, or the links on this page, for slots, live casino, sports, fishing, and fast games. Each opens a page on this website. They are not buttons inside an installed app.",
      zh: "使用菜单，或这一页上的链接，进入老虎机、真人娱乐场、体育、捕鱼和快速游戏。每一个都打开本站的一页。它们不是已安装应用里的按钮。",
    },
  },
] as const;
