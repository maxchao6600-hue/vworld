export type LinkItem = {
  href: string;
  label: string;
};

export type Block =
  | { kind: "paragraphs"; items: string[] }
  | { kind: "heading"; text: string }
  | { kind: "items"; items: { title: string; body: string }[] }
  | { kind: "steps"; items: { title: string; body: string }[] }
  | { kind: "callout"; title: string; body: string };

export type PageCopy = {
  eyebrow: string;
  title: string;
  description: string;
  lede: string;
  seoTitle: string;
  blocks: Block[];
  related: LinkItem[];
};

export type EditorialKey =
  | "about"
  | "topLists"
  | "sports"
  | "games"
  | "lottery"
  | "getStarted"
  | "download"
  | "contact"
  | "responsible"
  | "privacy"
  | "terms"
  | "security";

export type Dictionary = {
  meta: {
    defaultTitle: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    topLists: string;
    sports: string;
    games: string;
    lottery: string;
    getStarted: string;
    download: string;
    slots: string;
    live: string;
    fishing: string;
    fastGames: string;
    promotions: string;
    vip: string;
    login: string;
    register: string;
    news: string;
    faq: string;
    contact: string;
    responsible: string;
    privacy: string;
    terms: string;
    security: string;
  };
  footer: {
    platform: string;
    products: string;
    guides: string;
    policies: string;
  };
  ui: {
    skip: string;
    menu: string;
    close: string;
    language: string;
    age: string;
    primaryNav: string;
    breadcrumb: string;
    related: string;
    published: string;
    readArticle: string;
    allNews: string;
    allFaq: string;
    notFoundTitle: string;
    notFoundBody: string;
    backHome: string;
    footerNote: string;
    rights: string;
    errorTitle: string;
    errorBody: string;
    retry: string;
    invalidLocaleTitle: string;
    invalidLocaleBody: string;
  };
  home: {
    kicker: string;
    title: string;
    lede: string;
    heroAlt: string;
    playCta: string;
    categoriesTitle: string;
    gamesTitle: string;
    viewAll: string;
    showcaseNote: string;
    promoTitle: string;
    promoLede: string;
    learnMore: string;
    providersTitle: string;
    providersNote: string;
    whyTitle: string;
    appTitle: string;
    appBody: string;
    appCta: string;
    appAlt: string;
    vipTitle: string;
    vipBody: string;
    vipCta: string;
    faqTitle: string;
    sampleBadge: string;
    explore: string;
    recommendedTitle: string;
    recommendedLede: string;
    liveTitle: string;
    liveLede: string;
    liveCta: string;
    sportsTitle: string;
    sportsLede: string;
    sportsCta: string;
    sportsNote: string;
    fishingTitle: string;
    fishingLede: string;
    fishingCta: string;
    promosAll: string;
    experienceTitle: string;
    experienceLede: string;
    providersCta: string;
    whyLede: string;
    newsTitle: string;
    newsLede: string;
    readMore: string;
    newsAll: string;
    closeTitle: string;
    closeLede: string;
    closeAlt: string;
  };
  news: {
    eyebrow: string;
    title: string;
    seoTitle: string;
    description: string;
    lede: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    seoTitle: string;
    description: string;
    lede: string;
    items: { question: string; answer: string }[];
  };
  pages: Record<EditorialKey, PageCopy>;
};
