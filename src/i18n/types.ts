export type Language = 'es' | 'en';
export type PageKey = 'home' | 'about' | 'services' | 'faq' | 'contact' | 'privacy';
export type SeoPageKey = PageKey | ServiceKey;
export type TarotCardKey =
  | 'star'
  | 'highPriestess'
  | 'sun'
  | 'hermit'
  | 'temperance'
  | 'empress';
export type ServiceKey =
  | 'spiritual'
  | 'tarot'
  | 'sweetening'
  | 'love'
  | 'cleansing'
  | 'harmony'
  | 'despojos';

export interface Translation {
  brand: {
    name: string;
    tagline: string;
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
    language: string;
    skipToContent: string;
    backHome: string;
    ethicalNote: string;
  };
  seo: Record<SeoPageKey, { title: string; description: string }>;
  home: {
    eyebrow: string;
    titleLineOne: string;
    titleLineTwo: string;
    description: string;
    heroNote: string;
    heroCaption: string;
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
    stopButton: string;
    reselectButton: string;
    discoverInterpretation: string;
    reflectionLabel: string;
    reserveButton: string;
    exploreButton: string;
    disclaimer: string;
    cards: Record<TarotCardKey, {
      name: string;
      romanNumeral: string;
      imageAlt: string;
      interpretation: string;
      reflection: string;
    }>;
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
    discoverButton: string;
    guideButton: string;
    whatsappButton: string;
    emailButton: string;
    detailFaqTitle: string;
    items: Record<ServiceKey, { title: string; description: string; imageAlt: string }>;
    disclaimer: string;
    closingTitle: string;
    closingDescription: string;
    relatedTitle: string;
    relatedDescription: string;
  };
  serviceDetails: Record<ServiceKey, {
    intro: string;
    sections: { title: string; body: string; points: string[] }[];
    expectationsTitle: string;
    expectations: string;
    localNote: string;
    faqs?: { question: string; answer: string }[];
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
