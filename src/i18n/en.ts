import type { Dictionary } from "@/i18n/types";
import { pagePaths } from "@/lib/routes";

export const en: Dictionary = {
  meta: {
    defaultTitle: "VWORLD Malaysia | Online Casino and Sports Betting",
    description:
      "Written for readers in Malaysia, VWORLD explains online casino games and sports betting: slots, live dealers, fishing and fast games. No Malaysian licence is published here. 18+.",
  },
  nav: {
    home: "Home",
    about: "About",
    topLists: "Top Lists",
    sports: "Sports",
    games: "Games",
    lottery: "Lottery",
    slots: "Slots",
    live: "Live Casino",
    fishing: "Fishing",
    fastGames: "Fast Games",
    promotions: "Promotions",
    vip: "VIP",
    login: "Login",
    register: "Register",
    getStarted: "Get Started",
    download: "Download",
    news: "News",
    faq: "FAQ",
    contact: "Contact",
    responsible: "Responsible Gaming",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    security: "Security",
  },
  footer: {
    platform: "Platform",
    products: "Games",
    guides: "Support",
    policies: "Policies",
  },
  ui: {
    skip: "Skip to content",
    menu: "Open menu",
    close: "Close menu",
    language: "Language",
    age: "18+ only. Entertainment, not income.",
    primaryNav: "Primary",
    breadcrumb: "Breadcrumb",
    related: "Continue reading",
    published: "Published",
    readArticle: "Read the note",
    allNews: "All notes",
    allFaq: "All questions",
    notFoundTitle: "This page is not on the site",
    notFoundBody: "The address does not match a published page. Use the home page or the primary navigation to continue.",
    backHome: "Back to home",
    footerNote: "Written for readers in Malaysia. Be 18 or older. This site does not say casino or betting play is lawful for every person there. Only use money you can afford to lose.",
    rights: "© 2026 VWORLD",
    errorTitle: "This page could not be displayed",
    errorBody: "The request failed before the page could render. Try again, or return home.",
    retry: "Try again",
    invalidLocaleTitle: "This language is not available",
    invalidLocaleBody: "Choose English or Simplified Chinese.",
  },
  home: {
    kicker: "Online casino · Malaysia",
    title: "VWORLD online casino for Malaysia",
    lede: "Slots, live dealer games, sports betting, fishing games and fast games, explained for readers in Malaysia. This website does not take a stake, and it does not say that play is lawful for every person in Malaysia.",
    heroAlt: "Dark casino floor with gold light, a roulette wheel, and slot reels",
    playCta: "Enter the lobby",
    categoriesTitle: "Choose a floor",
    gamesTitle: "Featured lobby",
    viewAll: "View all games",
    showcaseNote: "These tiles are original lobby art for each floor. What is open, and which studio supplies it, is shown in the product.",
    promoTitle: "Promotions",
    promoLede: "Campaigns are announced with their terms. This site does not print bonus amounts, wagering rules, or prize figures.",
    learnMore: "Learn more",
    providersTitle: "Studios named publicly",
    providersNote: "These names appear on the public VWORLD games page. Their logos are not redrawn here, and a current supply contract is not stated.",
    whyTitle: "Why players open VWORLD",
    appTitle: "Play on your phone",
    appBody: "The public platform describes Android and iOS access. This page will link a build only after the file, version, and date are verified. No unofficial package is offered.",
    appCta: "Download page",
    appAlt: "A phone on a dark table, its screen a blurred gold casino interface",
    vipTitle: "A member desk, not a printed rate card",
    vipBody: "The public platform describes a loyalty path. Tier percentages and cashback figures are not published on this website.",
    vipCta: "See the VIP page",
    faqTitle: "Questions",
    sampleBadge: "Design sample",
    explore: "Explore games",
    recommendedTitle: "A closer look",
    recommendedLede: "Larger lobby studies for slots, tables, sports, and fishing. These are original illustrations, separate from the row above, and they are not a list of playable titles.",
    liveTitle: "Live casino",
    liveLede: "Dealer-hosted tables sit on their own floor. Baccarat, blackjack, and roulette appear here as table types the public platform groups with live games, when the product offers them.",
    liveCta: "Explore live casino",
    sportsTitle: "Sports",
    sportsLede: "Match and outright markets live on the sports floor. The pictures below are sports, not fixtures.",
    sportsCta: "Explore sports",
    sportsNote: "No odds, scores, or kickoff times are shown on this page. The product is where a market is actually listed.",
    fishingTitle: "Fishing games",
    fishingLede: "Arcade fishing has its own floor. These scenes are original art for that floor, not a catalogue of released titles.",
    fishingCta: "Explore fishing",
    promosAll: "View all promotions",
    experienceTitle: "One lobby, more than one way in",
    experienceLede: "The same floors are described for a wide screen and a phone. What is open, and at what price, stays inside the product.",
    providersCta: "View the games page",
    whyLede: "What this site can actually say about the platform.",
    newsTitle: "Latest notes",
    newsLede: "Short reading about the lobby and about limits. These are not campaign announcements.",
    readMore: "Read more",
    newsAll: "View all news",
    closeTitle: "Read one floor before you play.",
    closeLede: "Use the start guide on this site. Set a limit before the first casino or betting session. This page does not say play is lawful for every person in Malaysia.",
    closeAlt: "Gold casino chips and a playing card on black marble",
  },
  news: {
    eyebrow: "Malaysia",
    title: "Casino guides for Malaysia",
    seoTitle: "VWORLD Malaysia News | Casino Guides and Safer Play",
    description: "Guides for readers in Malaysia on VWORLD casino floors, sports betting, and how to set a limit before play. These notes are not campaign offers.",
    lede: "These notes explain the floors, how to read a category, and the limit you set before a session. They are not promotions.",
  },
  faq: {
    eyebrow: "Questions",
    title: "Questions about VWORLD Malaysia",
    seoTitle: "VWORLD Malaysia FAQ | Casino, Betting, Mobile, Limits",
    description: "Answers for readers in Malaysia on accounts, casino games, sports betting, mobile access and limits. No price or installer is invented here.",
    lede: "The questions are grouped by what you are trying to do: start, read a floor, check an offer, use a phone, or set a limit. A figure that is not written here is not a promise.",
    items: [
      {
        question: "How do I start?",
        answer:
          "Read Get Started, then Responsible Gaming. Confirm you are of legal age where you are, choose sports, games, or lottery, and use only an entry point that this site has published.",
      },
      {
        question: "Where do I download the app?",
        answer:
          "The download page is the only place this site will link an official build. No installer is published in this version, and unofficial mirrors are not endorsed.",
      },
      {
        question: "What can I play?",
        answer:
          "The lobby is divided into slots, live casino, sports, fishing, fast games, and lottery. What is open at a given moment is shown in the product, not frozen on these pages.",
      },
      {
        question: "Does this website take bets or payments?",
        answer:
          "No. These pages explain the platform. They do not open accounts, accept stakes, or move money.",
      },
      {
        question: "How do I register?",
        answer:
          "Use Get Started on this website. Login and Register on the header lead there. This site does not send you to an unverified mirror.",
      },
      {
        question: "Where are promotions explained?",
        answer:
          "The promotions page describes the kinds of campaigns the platform announces. Amounts, wagering rules, and prize figures stay with the offer in the product.",
      },
      {
        question: "How does responsible gaming work here?",
        answer:
          "You must be at least 18, and old enough where you are. Decide a time and a loss limit before you play. The responsible gaming page is the reference. This site does not publish a helpline number it cannot verify.",
      },
      {
        question: "Which currencies are supported?",
        answer:
          "Currency support is shown in the product at the time of a payment. This site does not publish a currency list it has not verified.",
      },
      {
        question: "How fast are deposits and withdrawals?",
        answer:
          "Timing depends on the method and the conditions in the product. This site does not state a speed as a guarantee.",
      },
      {
        question: "Why do similar names appear elsewhere?",
        answer:
          "This website uses the name VWORLD. Other spellings and numbers used elsewhere are not confirmed here as the same service or as a different one.",
      },
      {
        question: "Where are the company and licence details?",
        answer:
          "They are not on this version of the site. A regulator, registration number, or address will be published only when it can be checked. Until then, the omission is deliberate.",
      },
    ],
  },
  pages: {
    about: {
      eyebrow: "Malaysia",
      title: "About VWORLD Malaysia",
      seoTitle: "About VWORLD Malaysia | What This Casino Site Publishes",
      description: "What this VWORLD site tells readers in Malaysia about its casino and betting floors, and which claims it leaves unpublished. No licence is printed. 18+.",
      lede: "VWORLD is described here as an online casino and betting platform for readers in Malaysia. This website explains the floors. It is not a review of other casinos, and it is not a Malaysian licence.",
      blocks: [
        {
          kind: "paragraphs",
          items: [
            "The reference for this project is a public site that mixes a platform story with casino reviews, offers, and download prompts. This version keeps the platform structure and drops the claims that cannot be checked: rankings, bonus amounts, licence statements, and speed promises.",
            "English and Simplified Chinese are written as separate pages. Navigation, buttons, and body copy stay in the language you selected.",
          ],
        },
        {
          kind: "heading",
          text: "What the sections are for",
        },
        {
          kind: "items",
          items: [
            {
              title: "Product areas",
              body: "Sports, games, and lottery each have a page that describes the kind of play, not a live catalogue.",
            },
            {
              title: "Orientation",
              body: "Get Started, Download, News, and FAQ tell you how to approach the platform and where files will appear.",
            },
            {
              title: "Rules",
              body: "Responsible Gaming, Privacy, and Terms describe conduct on this website and the limit that comes before play.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Left unpublished on purpose",
          body: "Operating companies, licence numbers, market lists, game counts, and customer-service hours are not stated here. If a sentence would require a source this site does not have, the sentence is omitted.",
        },
      ],
      related: [
        { href: pagePaths.getStarted, label: "Get started" },
        { href: pagePaths.responsible, label: "Responsible gaming" },
        { href: pagePaths.news, label: "How the site is organized" },
      ],
    },
    topLists: {
      eyebrow: "Comparisons",
      title: "No casino ranking is published",
      seoTitle: "VWORLD Malaysia | Why No Casino Ranking Is Published",
      description: "How a VWORLD comparison for readers in Malaysia would be built, and why this version publishes the method without a ranked casino table.",
      lede: "Top Lists is the place for comparisons. A list is published only when every entry can be tied to a criterion and a source. This version publishes the criteria and withholds the list.",
      blocks: [
        {
          kind: "paragraphs",
          items: [
            "A ranking without a method is advertising. This page records the method first so a later list can be read against it. Nothing below is a score, a winner, or a recommendation of a third-party casino.",
          ],
        },
        {
          kind: "heading",
          text: "Criteria a future list has to meet",
        },
        {
          kind: "items",
          items: [
            {
              title: "Range",
              body: "Which product areas are actually offered, described without an unverified count.",
            },
            {
              title: "Payments",
              body: "Which methods are named in the product, and whether limits and timing are stated there.",
            },
            {
              title: "Support",
              body: "Whether help is offered in the product, and in which languages, without inventing a response time.",
            },
            {
              title: "Safer play",
              body: "Whether deposit limits, time limits, or self-exclusion tools are available in the product.",
            },
            {
              title: "Terms",
              body: "Whether the rules of an offer or a market are readable before a person commits money.",
            },
          ],
        },
        {
          kind: "callout",
          title: "No list is live",
          body: "There is no ranked table on this page. Do not treat the absence as a hidden endorsement of any operator.",
        },
      ],
      related: [
        { href: pagePaths.about, label: "About the site" },
        { href: pagePaths.games, label: "Game categories" },
        { href: pagePaths.responsible, label: "Responsible gaming" },
      ],
    },
    sports: {
      eyebrow: "Product area",
      title: "Sports",
      seoTitle: "VWORLD Sports Betting Malaysia | How Markets Are Read",
      description: "How VWORLD describes sports betting for readers in Malaysia: match markets and outrights. Prices and fixtures stay in the product.",
      lede: "The sports area is for wagering on sporting events. This page explains the kinds of markets a person should expect to see. It does not quote a price.",
      blocks: [
        {
          kind: "items",
          items: [
            {
              title: "Match markets",
              body: "Markets tied to a single event, such as the result, the margin, or a total. The event list changes and is not reprinted here.",
            },
            {
              title: "Outrights",
              body: "Markets on a competition rather than one match, such as a tournament winner. Settlement rules belong to the product.",
            },
            {
              title: "Prices",
              body: "A price on this website would be stale as soon as it was typed. Read the price in the product at the moment you decide.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Before a market",
          body: "Confirm your age, set a loss limit, and read Responsible Gaming. A sports market is still gambling.",
        },
      ],
      related: [
        { href: pagePaths.getStarted, label: "Get started" },
        { href: pagePaths.games, label: "Games" },
        { href: pagePaths.responsible, label: "Responsible gaming" },
      ],
    },
    games: {
      eyebrow: "Product area",
      title: "Casino games Malaysia",
      seoTitle: "VWORLD Casino Games Malaysia | Slots, Live and Fishing",
      description: "A map of VWORLD casino games for readers in Malaysia: online slots, live casino, fishing, fast games, sports betting and lottery. 18+.",
      lede: "Online casino games are grouped by type for readers in Malaysia. This page does not name a supplier contract, and it does not count titles.",
      blocks: [
        {
          kind: "items",
          items: [
            {
              title: "Live tables",
              body: "Table games hosted by a dealer and streamed to the player. Table limits are shown in the product.",
            },
            {
              title: "Slots",
              body: "Reel games with their own pay information. That information stays on the game, not in a summary here.",
            },
            {
              title: "Table games",
              body: "Card and table games played without a live dealer, including familiar forms such as baccarat and blackjack where the product offers them.",
            },
            {
              title: "Fishing-style games",
              body: "Arcade-style games in which play is aimed at targets. Rules and stake sizes are specific to each title.",
            },
            {
              title: "Esports",
              body: "Markets on competitive video-game events. Treat them as sports markets with their own settlement rules.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Suppliers are not listed yet",
          body: "A software name will be added only when the relationship can be confirmed. A name on another website is not confirmation.",
        },
      ],
      related: [
        { href: pagePaths.slots, label: "Slots" },
        { href: pagePaths.live, label: "Live casino" },
        { href: pagePaths.fishing, label: "Fishing" },
        { href: pagePaths.fastGames, label: "Fast games" },
        { href: pagePaths.sports, label: "Sports" },
        { href: pagePaths.lottery, label: "Lottery" },
      ],
    },
    lottery: {
      eyebrow: "Product area",
      title: "Number draws, not prize tables",
      seoTitle: "VWORLD Lottery Malaysia | Number Draws, Not Prize Tables",
      description: "How readers in Malaysia can read a VWORLD number draw: format, schedule, stake and result. No prize table is reprinted. 18+.",
      lede: "The lottery area covers number draws. Some draws follow a 4D-style format. This page explains how to read that kind of product. It does not publish a prize or a result.",
      blocks: [
        {
          kind: "paragraphs",
          items: [
            "A draw has a number format, a schedule, a stake, and a published result. Those four things belong together. Quoting a prize without the schedule and the rules is how a page becomes misleading, so none of the four is invented here.",
          ],
        },
        {
          kind: "heading",
          text: "How to read a draw",
        },
        {
          kind: "steps",
          items: [
            {
              title: "Format",
              body: "See how many digits the draw uses and whether the order matters. 4D-style play is one format, not the whole category.",
            },
            {
              title: "Schedule",
              body: "Read the draw time in the product. A time copied onto this page would not be a reliable clock.",
            },
            {
              title: "Stake and result",
              body: "The stake you choose and the official result are shown with the draw. This site does not reconstruct either.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Results are not reprinted",
          body: "Past results on a marketing page are easy to detach from the official draw. Look up the result in the product.",
        },
      ],
      related: [
        { href: pagePaths.games, label: "Games" },
        { href: pagePaths.getStarted, label: "Get started" },
        { href: pagePaths.responsible, label: "Responsible gaming" },
      ],
    },
    getStarted: {
      eyebrow: "Start",
      title: "Age, limits, then one floor",
      seoTitle: "Get Started | VWORLD Malaysia Age, Limits and Access",
      description: "How readers in Malaysia approach VWORLD: check the law that applies to you, set a limit, then read one casino or betting floor. No form here.",
      lede: "Starting is a sequence, not a button. This website cannot open an account for you. It can put the reading in the right order.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Check the law where you are",
              body: "You must be at least 18. Some places set a higher age, or restrict this kind of product entirely. This site does not tell you that play is legal in your location.",
            },
            {
              title: "Read Responsible Gaming",
              body: "Set a money limit and a time limit before the first session. If you cannot set both, do not start.",
            },
            {
              title: "Pick one area",
              body: "Read Sports, Games, or Lottery. The rules are not interchangeable.",
            },
            {
              title: "Wait for a verified entry",
              body: "Registration and downloads will be linked from this site when the destination is confirmed. A page on another domain is not that confirmation.",
            },
          ],
        },
        {
          kind: "callout",
          title: "No account is created here",
          body: "There is no registration form on this website. Do not send identity documents or payment details to an address that this site has not published.",
        },
      ],
      related: [
        { href: pagePaths.download, label: "Download" },
        { href: pagePaths.faq, label: "FAQ" },
        { href: pagePaths.responsible, label: "Responsible gaming" },
      ],
    },
    download: {
      eyebrow: "Apps",
      title: "Download",
      seoTitle: "VWORLD Mobile Casino Malaysia | Browser, Not an APK",
      description: "Mobile access to VWORLD for readers in Malaysia. This version publishes no Android APK and no iOS listing. Use the browser. 18+.",
      lede: "Official application files for the platform will be listed on this page. They are not listed yet. This page describes what a verified listing must contain so a later file can be checked.",
      blocks: [
        {
          kind: "items",
          items: [
            {
              title: "Platform",
              body: "The listing will say which system the file is for. A file that does not name its system is not ready to publish.",
            },
            {
              title: "Version and date",
              body: "The listing will name the version and the date it was added, so an older file can be recognized as older.",
            },
            {
              title: "Source",
              body: "The file will be linked from this site. A shortened link, a mirror, or a message from an unknown account is not a substitute.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Nothing to install from this version",
          body: "There is no Android package and no iOS link on this page. Do not install a build that claims to be VWORLD unless it is linked here.",
        },
      ],
      related: [
        { href: pagePaths.getStarted, label: "Get started" },
        { href: pagePaths.contact, label: "Contact" },
        { href: pagePaths.faq, label: "FAQ" },
      ],
    },
    contact: {
      eyebrow: "Correspondence",
      title: "Contact",
      seoTitle: "Contact VWORLD Malaysia | No Inbox Is Confirmed Yet",
      description: "How readers in Malaysia use the VWORLD contact page while no inbox is confirmed, and which documents and codes should never be sent.",
      lede: "A public contact channel will be printed on this page when it is confirmed. This version does not invent an email address, a phone number, or an office.",
      blocks: [
        {
          kind: "paragraphs",
          items: [
            "Until a channel is published, there is nowhere on this website to send a message. That is safer than a form that appears to deliver mail and does not.",
            "Questions that are already answered — starting, downloads, currencies, and company details — are on the FAQ page. Read that page before you look for a person.",
          ],
        },
        {
          kind: "heading",
          text: "Do not send these to an unofficial address",
        },
        {
          kind: "items",
          items: [
            {
              title: "Identity documents",
              body: "Passports, identity cards, and selfies do not belong in an email to an address this site has not published.",
            },
            {
              title: "Payment data",
              body: "Card numbers, wallet keys, and one-time codes should never be sent to support, even after a real channel exists.",
            },
            {
              title: "Account recovery",
              body: "This website does not hold player accounts. A message that asks you to recover an account from here is not from this site.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Social accounts are not listed",
          body: "Profiles that use the name elsewhere are not confirmed as channels for this website, so they are not linked in the footer.",
        },
      ],
      related: [
        { href: pagePaths.faq, label: "FAQ" },
        { href: pagePaths.download, label: "Download" },
        { href: pagePaths.privacy, label: "Privacy policy" },
      ],
    },
    responsible: {
      eyebrow: "Safer play",
      title: "Responsible Gaming",
      seoTitle: "VWORLD Malaysia Responsible Gaming | Limits and Breaks",
      description: "Age, spending limits, breaks and help before using VWORLD. This site does not say play is lawful for every person in Malaysia, and it prints no helpline.",
      lede: "Gambling can cause harm. This page is written for readers in Malaysia and does not say play is lawful for every person there. If you cannot stop today, do not start today.",
      blocks: [
        {
          kind: "heading",
          text: "The minimum",
        },
        {
          kind: "items",
          items: [
            {
              title: "Age",
              body: "18 or older, and any higher age required where you are. Do not play on behalf of someone who is underage.",
            },
            {
              title: "Money",
              body: "Stake only what you can lose. Do not use rent, wages you need, or borrowed money. Do not raise the limit mid-session to recover a loss.",
            },
            {
              title: "Time",
              body: "Decide the end of the session before it starts. Leave when you reach it, including when you are ahead.",
            },
            {
              title: "Condition",
              body: "Do not play when you are intoxicated, very tired, or trying to change your mood with a stake.",
            },
          ],
        },
        {
          kind: "heading",
          text: "If you need to stop",
        },
        {
          kind: "paragraphs",
          items: [
            "Use the limit and exclusion tools inside the product when they are available. A tool you cannot find is not a tool you can rely on, so do not assume one exists until you see it.",
            "Help lines and treatment services are run locally. Use the service published by the health authority or gambling regulator in your country. This website does not print a number it has not verified, because a wrong number is worse than none.",
            "If someone else controls your money or is underage, the right step is to stop access, not to negotiate a smaller stake.",
          ],
        },
        {
          kind: "callout",
          title: "This site does not pay winnings",
          body: "Nothing on these pages is an offer, a bonus, or a promise of return. A page that tells you otherwise is not this page.",
        },
      ],
      related: [
        { href: "/news/set-a-limit-before-you-play", label: "Set a limit before you play" },
        { href: pagePaths.getStarted, label: "Get started" },
        { href: pagePaths.faq, label: "FAQ" },
      ],
    },
    privacy: {
      eyebrow: "Policy",
      title: "Privacy Policy",
      seoTitle: "VWORLD Malaysia Privacy Policy | Data This Site Collects",
      description: "What this VWORLD website collects from readers in Malaysia: no accounts, no tracking cookies, and no published inbox. Host logs may exist.",
      lede: "This policy covers the VWORLD website you are reading. It does not cover a separate product, app, or account system, because those are not operated from these pages.",
      blocks: [
        {
          kind: "paragraphs",
          items: [
            "Published 1 November 2026. It describes this version of the site. When the site starts to collect something new, this page has to change first.",
          ],
        },
        {
          kind: "heading",
          text: "What this version collects",
        },
        {
          kind: "items",
          items: [
            {
              title: "No accounts",
              body: "You cannot register on this website. We do not ask for a name, a phone number, or a payment method.",
            },
            {
              title: "No tracking cookies",
              body: "This version does not set analytics or advertising cookies, and it does not embed third-party trackers.",
            },
            {
              title: "Technical logs",
              body: "The host that serves the site may keep ordinary connection logs, such as IP address, user agent, and the URL requested, for security and operations. Those logs are not used here to build a marketing profile.",
            },
            {
              title: "Messages",
              body: "There is no contact form and no published inbox, so this website is not receiving correspondence.",
            },
          ],
        },
        {
          kind: "heading",
          text: "Other points",
        },
        {
          kind: "paragraphs",
          items: [
            "The site is not directed at children. If you are under 18, leave. Do not send a child’s information to any address that claims to represent this site.",
            "Language preference is carried in the URL, not in a profile. Choosing 中文 or EN only changes the page you are on.",
            "A future form, account, or measurement tool will require an update to this policy that names the data, the purpose, and the contact for requests. Until that update exists, those tools are not part of the site.",
          ],
        },
        {
          kind: "callout",
          title: "Privacy requests",
          body: "A privacy contact will be added to the contact page when one is confirmed. Until then, do not send identity documents anywhere in the hope that they reach this site.",
        },
      ],
      related: [
        { href: pagePaths.terms, label: "Terms and conditions" },
        { href: pagePaths.contact, label: "Contact" },
        { href: pagePaths.responsible, label: "Responsible gaming" },
      ],
    },
    terms: {
      eyebrow: "Policy",
      title: "Terms & Conditions",
      seoTitle: "VWORLD Malaysia Terms | Rules for This Information Site",
      description: "Terms for using the VWORLD site. They do not open an account, accept a stake, or say that casino or betting play is lawful everywhere in Malaysia.",
      lede: "These terms govern your use of this website. They do not open an account, accept a stake, or form a gambling contract. Play, if you play, happens somewhere else and under that product’s own rules.",
      blocks: [
        {
          kind: "paragraphs",
          items: [
            "Published 1 November 2026. If these terms and a page disagree, the more specific page controls for that topic. Responsible Gaming controls on safer-play questions. The privacy policy controls on personal information.",
          ],
        },
        {
          kind: "items",
          items: [
            {
              title: "What the site is",
              body: "An information site about VWORLD casino games and sports betting, written for readers in Malaysia. Pages describe structure and rules of use. They are not offers, and they are not a licence.",
            },
            {
              title: "Age",
              body: "The site is for adults. You may not use it if you are under 18 or under the age required where you are.",
            },
            {
              title: "No reliance on missing claims",
              body: "If a licence, a bonus, a price, a prize, or a company detail is not written on the page, it has not been offered. Do not infer it from another website that uses a similar name.",
            },
            {
              title: "Acceptable use",
              body: "Do not attempt to break the site, scrape it in a way that degrades service, or present its text as a guarantee of winnings.",
            },
            {
              title: "Our material",
              body: "The writing, layout, and marks created for this website are part of the site. Do not copy them into another gambling promotion and present them as yours.",
            },
            {
              title: "No warranty",
              body: "The site is provided as published. Product availability, payment timing, and game rules can change in the product without this page updating at the same moment.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Governing law is not selected here",
          body: "This version does not name a court or a country of dispute. A governing-law sentence will be added only with a confirmed operator. Until then, these terms still limit what the website itself is offering: information, not a wager.",
        },
      ],
      related: [
        { href: pagePaths.privacy, label: "Privacy policy" },
        { href: pagePaths.responsible, label: "Responsible gaming" },
        { href: pagePaths.about, label: "About VWORLD" },
      ],
    },
    security: {
      eyebrow: "Verification",
      title: "Security",
      seoTitle: "VWORLD Malaysia Security | Verify the Address and File",
      description: "How readers in Malaysia check this VWORLD address, a secure connection, and why an unofficial APK is not a backup. No certificate is invented.",
      lede: "Security here means knowing which page you are on and which file, if any, this website actually links. A familiar logo is not a check.",
      blocks: [
        {
          kind: "paragraphs",
          items: [
            "Open the address of this website yourself. A shortened link, a lookalike domain, or a message that says “the new VWORLD” is not this page.",
            "The browser should show a secure connection for that address. A warning is a reason to stop. This page does not ask you to click through a certificate error.",
          ],
        },
        {
          kind: "heading",
          text: "A file is official only when this site says so",
        },
        {
          kind: "items",
          items: [
            {
              title: "Named on the download page",
              body: "An official build would be linked from the download page, with the system, version, and date written beside it. That line is empty in this version.",
            },
            {
              title: "Not a search result",
              body: "An APK, a store listing, or a configuration profile that this site does not link is not the official release.",
            },
            {
              title: "Permissions",
              body: "If a future installer asks for access, read the list on the device before you accept it. There is nothing to grant today.",
            },
          ],
        },
        {
          kind: "heading",
          text: "Accounts and codes",
        },
        {
          kind: "paragraphs",
          items: [
            "This website has no registration form and no player login. A page that demands a password, a card number, or a one-time code is not this security guide.",
            "Never share a one-time code, even with someone who claims to be support. This site does not ask for one, and it has not published an inbox that could ask.",
          ],
        },
        {
          kind: "callout",
          title: "No seal is printed here",
          body: "A licence number, a security badge, or an audit logo will be added only when it can be checked. Until then, the absence is the accurate statement.",
        },
      ],
      related: [
        { href: pagePaths.download, label: "Download" },
        { href: pagePaths.privacy, label: "Privacy policy" },
        { href: pagePaths.faq, label: "FAQ" },
      ],
    },
  },
};
