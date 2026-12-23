export type PageKey = 'home' | 'about' | 'services' | 'faq' | 'contact' | 'privacy';
// Pages that exist and are prerendered but stay out of the menu, the sitemap and
// search results (noindex), such as the note about the internal analytics tool.
export type UnlistedPageKey = 'analyticsTool';
export type SeoPageKey = PageKey | ServiceKey | UnlistedPageKey;
export type TarotCardKey =
  | 'star'
  | 'highPriestess'
  | 'sun'
  | 'hermit'
  | 'temperance'
  | 'empress'
  | 'fivePentacles'
  | 'lovers'
  | 'wheelOfFortune';
export type TarotReadingCategory = 'relationships' | 'workMoney' | 'personal';
export type TarotSpreadPosition = 'current' | 'unnoticed' | 'guidance';

export interface TarotCardContent {
  name: string;
  romanNumeral: string;
  imageAlt: string;
  category: TarotReadingCategory;
  keywords: string[];
  generalInterpretation: string;
  categoryInterpretations: Record<TarotReadingCategory, string>;
  positionInterpretations: Record<TarotSpreadPosition, string>;
  reflection: string;
  question: string;
}

// A WhatsApp button: its visible label and the message it pre-fills.
export interface LoveCta {
  label: string;
  message: string;
}

export type ServiceKey =
  | 'love'
  | 'sweetening'
  | 'tarot'
  | 'cleansing'
  | 'spiritual'
  | 'prosperity';

export interface Translation {
  brand: {
    name: string;
    tagline: string;
    // Used in the Organization structured data.
    description: string;
  };
  nav: Record<PageKey, string>;
  shared: {
    exploreServices: string;
    contactUs: string;
    learnMore: string;
    discover: string;
    readMore: string;
    viewAll: string;
    consultation: string;
    whatsapp: string;
    whatsappMessage: string;
    unavailable: string;
    menu: string;
    closeMenu: string;
    skipToContent: string;
    backHome: string;
    ethicalNote: string;
  };
  seo: Record<SeoPageKey, { title: string; description: string }>;
  home: {
    eyebrow: string;
    h1: string;
    titleLineOne: string;
    titleLineTwo: string;
    description: string;
    introParagraphs: string[];
    heroNote: string;
    heroCaption: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredDescription: string;
    complementaryEyebrow: string;
    complementaryTitle: string;
    complementaryDescription: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesDescription: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutDescription: string;
    aboutLink: string;
    quote: string;
    faqEyebrow: string;
    faqTitle: string;
    closingTitle: string;
    closingDescription: string;
  };
  tarotDraw: {
    eyebrow: string;
    title: string;
    description: string;
    introDescription: string;
    instruction: string;
    focusLabel: string;
    categories: Record<TarotReadingCategory, string>;
    positions: Record<TarotSpreadPosition, string>;
    revealProgress: string;
    unrevealedCardLabel: string;
    cardCategoryLabel: string;
    keywordsLabel: string;
    positionMessageLabel: string;
    focusInterpretationLabel: string;
    generalInterpretationLabel: string;
    moreMeaningsLabel: string;
    reflectionLabel: string;
    questionLabel: string;
    summaryTitle: string;
    summaryIntro: string;
    summaryInterpretation: string;
    summaryQuestionLabel: string;
    invitation: string;
    stopButton: string;
    reselectButton: string;
    reserveButton: string;
    exploreButton: string;
    disclaimer: string;
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: { title: string; description: string }[];
  };
  freeContent: {
    eyebrow: string;
    title: string;
    description: string;
    points: { title: string; description: string }[];
    link: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    sectionTitle: string;
    paragraphs: string[];
    valuesTitle: string;
    values: { title: string; text: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    catalogTitle: string;
    catalogDescription: string;
    featuredBadge: string;
    complementaryBadge: string;
    // Visible link text before the service name, e.g. "Ver amarres de amor".
    viewServicePrefix: string;
    guideButton: string;
    whatsappButton: string;
    emailButton: string;
    detailFaqTitle: string;
    items: Record<ServiceKey, {
      title: string;
      description: string;
      imageAlt: string;
      priceLabel: string;
      whatsappMessage: string;
      /** Service-specific WhatsApp button label; defaults to services.whatsappButton. */
      ctaLabel?: string;
    }>;
    disclaimer: string;
    closingTitle: string;
    closingDescription: string;
    relatedTitle: string;
    relatedDescription: string;
  };
  tarotPackages: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
    items: {
      id: 'basic' | 'complete' | 'deep';
      name: string;
      price: string;
      duration: string;
      features: string[];
      description: string;
      buttonLabel: string;
      whatsappMessage: string;
    }[];
  };
  // Content of the love page (/es/amarres-de-amor/), which uses its own
  // landing layout instead of the shared service detail sections.
  loveLanding: {
    eyebrow: string;
    hero: { title: string; paragraphs: string[]; highlights: string[]; cta: LoveCta };
    situations: {
      title: string;
      intro: string;
      items: { title: string; body: string }[];
      closing: string[];
      cta: LoveCta;
    };
    works: {
      title: string;
      intro: string;
      definition: { title: string; body: string; points: string[] };
      items: { title: string; body: string; service?: ServiceKey }[];
      closing: string;
      cta: LoveCta;
    };
    process: {
      title: string;
      intro: string;
      steps: { title: string; body: string }[];
      closing: string;
      cta: LoveCta;
    };
    pricing: {
      title: string;
      paragraphs: string[];
      methodsTitle: string;
      methods: string[];
      paymentTitle: string;
      payment: string;
      closing: string;
      cta: LoveCta;
    };
    commitment: {
      title: string;
      intro: string;
      items: { title: string; body: string }[];
      closing: string;
      cta: LoveCta;
    };
    testimonials: {
      title: string;
      intro: string;
      items: { name: string; location: string; service: string; quote: string; rating: number }[];
      // Read by screen readers in place of the stars; {rating} is the number of stars.
      ratingLabel: string;
      disclaimer: string;
      cta: LoveCta;
    };
    faq: { title: string; items: { question: string; answer: string }[] };
    finalCta: {
      title: string;
      paragraphs: string[];
      subtitle: string;
      cta: LoveCta;
      support: string;
    };
    chat: {
      launcher: string;
      subtitle: string;
      welcome: string;
      quickReplies: string[];
      fieldLabel: string;
      send: string;
      privacy: string;
      close: string;
    };
  };
  serviceDetails: Record<Exclude<ServiceKey, 'love'>, {
    h1: string;
    intro: string[];
    // `ordered` renders the points as numbered steps; an empty list renders no list.
    sections: { title: string; body: string; points: string[]; ordered?: boolean }[];
    expectationsTitle: string;
    expectations: string;
    pricingTitle: string;
    pricingNote: string;
    localNote: string;
    faqs?: { question: string; answer: string }[];
    // Overrides the generic FAQ heading with one that names the service.
    faqTitle?: string;
  }>;
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    formTitle: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    service: string;
    servicePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    privacy: string;
    success: string;
    emailNotConfigured: string;
    channelsTitle: string;
    channelsDescription: string;
    whatsappUnavailable: string;
    socialUnavailable: string;
    required: string;
    invalidEmail: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { title: string; description: string }[];
  };
  analyticsTool: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { title: string; description: string }[];
    privacyNote: string;
    privacyLink: string;
    contactNote: string;
    contactLink: string;
  };
  notFound: {
    seoTitle: string;
    eyebrow: string;
    title: string;
    description: string;
    backHome: string;
    exploreServices: string;
  };
  footer: {
    description: string;
    navigation: string;
    connect: string;
    copyright: string;
    disclaimer: string;
    socialFacebook: string;
    socialInstagram: string;
    privacy: string;
  };
}
