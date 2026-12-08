import type { Translation } from './types';

const en = {
  brand: {
    name: 'El Oráculo Dorado',
    tagline: 'A space to find your center',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    faq: 'FAQ',
    contact: 'Contact',
    privacy: 'Privacy',
  },
  shared: {
    exploreServices: 'Explore services',
    contactUs: 'Let’s talk',
    learnMore: 'Get to know us',
    discover: 'Discover',
    readMore: 'Read more',
    viewAll: 'View all services',
    consultation: 'Enquire',
    whatsapp: 'Enquire on WhatsApp',
    unavailable: 'Coming soon',
    menu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    skipToContent: 'Skip to content',
    backHome: 'Back to home',
    ethicalNote: 'Spiritual and reflective guidance. Every path is personal.',
  },
  seo: {
    home: {
      title: 'El Oráculo Dorado | Spiritual guidance and tarot',
      description:
        'A space for spiritual guidance, tarot and personal harmony. Explore your path with calm and clarity.',
    },
    about: {
      title: 'About | El Oráculo Dorado',
      description:
        'Discover the vision of El Oráculo Dorado: a space for listening, reflection and spiritual guidance.',
    },
    services: {
      title: 'Services | El Oráculo Dorado',
      description:
        'Explore spiritual and tarot readings, energy cleansing and other traditional guidance practices.',
    },
    faq: {
      title: 'FAQ | El Oráculo Dorado',
      description:
        'Find answers about consultations, tarot and the guidance offered by El Oráculo Dorado.',
    },
    contact: {
      title: 'Contact | El Oráculo Dorado',
      description:
        'Contact El Oráculo Dorado to learn more about our spiritual guidance services.',
    },
    privacy: {
      title: 'Privacy | El Oráculo Dorado',
      description:
        'Learn what information is used when visiting El Oráculo Dorado and how the contact form works.',
    },
  },
  home: {
    eyebrow: 'Intuition · Reflection · Wellbeing',
    titleLineOne: 'Listen to what',
    titleLineTwo: 'your soul already knows',
    description:
      'A peaceful space to explore your questions, connect with your intuition and find perspective on your own path.',
    heroNote: 'A moment for yourself, guided by reflection.',
    heroCaption: 'INTUITION · CALM · CLARITY',
    servicesEyebrow: 'Mindful guidance',
    servicesTitle: 'A path of your own',
    servicesDescription:
      'Traditional practices and reflective spaces, always honoring your story and your choices.',
    aboutEyebrow: 'The essence of our space',
    aboutTitle: 'Clarity begins when you make room for it.',
    aboutDescription:
      'We believe in attentive listening, introspection and the value of looking within. Our purpose is to support you with care, without promising absolute answers or making decisions for you.',
    aboutLink: 'Discover our philosophy',
    quote: '“The most precious compass is the one you learn to hear within.”',
    faqEyebrow: 'What you need to know',
    faqTitle: 'Frequently asked questions',
    closingTitle: 'Your path deserves a space of calm.',
    closingDescription:
      'Tell us what you are looking for and we will help you explore the available options.',
  },
  tarotDraw: {
    eyebrow: 'A moment for you',
    title: 'Reveal a card and make room for reflection',
    description:
      'Pause and discover a symbol from our collection, together with a question to explore. The selection is random and does not offer predictions.',
    instruction: 'Your card and reflection will appear here.',
    revealButton: 'Reveal my card',
    reselectButton: 'Choose another card',
    disclaimer:
      'A symbolic spiritual entertainment experience; not a prediction, diagnosis or guarantee about the future.',
    cards: {
      star: {
        name: 'The Star',
        theme: 'Hope · renewal',
        reflection:
          'The Star is often associated with pausing, trust and the possibility of regaining perspective after a demanding moment.',
        question: 'What small gesture could help you care for yourself today?',
      },
      temperance: {
        name: 'Temperance',
        theme: 'Balance · patience',
        reflection:
          'Temperance invites you to notice how your needs and boundaries can coexist, without expecting everything to resolve at once.',
        question: 'What could you adjust to feel more balanced this week?',
      },
      hermit: {
        name: 'The Hermit',
        theme: 'Pause · introspection',
        reflection:
          'The Hermit represents a moment to quiet outside noise and listen closely to your own perspective.',
        question: 'What do you notice when you give yourself a moment of quiet?',
      },
    },
  },
  process: {
    eyebrow: 'A consultation, step by step',
    title: 'You set the pace',
    description:
      'A simple, transparent process so you can calmly decide whether this guidance is right for you.',
    steps: [
      {
        title: 'Tell us what you are looking for',
        description: 'Share your question and the kind of guidance you would like to explore.',
      },
      {
        title: 'Review the options',
        description: 'We will explain the available practices and answer your questions before you proceed.',
      },
      {
        title: 'Choose freely',
        description: 'You decide whether to continue. Your choices always remain yours.',
      },
    ],
  },
  freeContent: {
    eyebrow: 'A place to begin',
    title: 'Tarot as a mirror, not a verdict',
    description:
      'Cards bring together symbols that can be a starting point for conversation and thought. Their interpretation does not offer certainty about the future or replace personal decisions.',
    points: [
      {
        title: 'Notice the symbols',
        description: 'Look at the imagery and the associations it brings up for you.',
      },
      {
        title: 'Ask open questions',
        description: 'Explore what you need, what matters to you and what options you have.',
      },
      {
        title: 'Keep your autonomy',
        description: 'Treat any reflection as an invitation, never as an instruction.',
      },
    ],
    link: 'Explore frequently asked questions',
  },
  about: {
    eyebrow: 'Our essence',
    title: 'A space to look within',
    intro:
      'El Oráculo Dorado began with a wish to offer a warm, respectful and mindful place for personal reflection.',
    sectionTitle: 'To support, not decide for you',
    paragraphs: [
      'Everyone arrives with a unique story and their own questions. We see spiritual practices as an opportunity to pause, observe and listen to your intuition.',
      'Our approach values confidentiality, respect and each person’s freedom. We offer no certainties and do not replace medical, psychological, legal or financial guidance.',
    ],
    valuesTitle: 'What guides our work',
    values: [
      {
        title: 'Respectful listening',
        text: 'Every consultation begins by paying attention to what you truly need.',
      },
      {
        title: 'Personal autonomy',
        text: 'Your choices are yours; guidance never replaces your own judgment.',
      },
      {
        title: 'Honest expectations',
        text: 'We clearly explain what we offer, without promises or guarantees.',
      },
    ],
  },
  services: {
    eyebrow: 'Spaces for guidance',
    title: 'Our services',
    intro:
      'Explore the practices available and freely choose what best connects with your present needs.',
    items: {
      spiritual: {
        title: 'Spiritual readings',
        description:
          'A space for conversation and introspection to consider your present moment from new perspectives.',
      },
      tarot: {
        title: 'Tarot readings',
        description:
          'A symbolic reading to reflect on concerns and explore questions with openness and curiosity.',
      },
      sweetening: {
        title: 'Traditional sweetening rituals',
        description:
          'A symbolic folk tradition practice focused on personal intention and self-care.',
      },
      love: {
        title: 'Traditional love rituals',
        description:
          'Personal reflection rituals inspired by tradition, without interfering with anyone else’s free will.',
      },
      cleansing: {
        title: 'Energy cleansing',
        description:
          'A symbolic renewal ritual to support moments of change, pause and personal wellbeing.',
      },
      harmony: {
        title: 'Spiritual harmony',
        description:
          'Reflective practices to nurture a sense of calm, balance and connection with yourself.',
      },
    },
    disclaimer:
      'These services are spiritual, symbolic and reflective in nature. They do not guarantee results or replace professional care.',
    closingTitle: 'Not sure what to choose?',
    closingDescription:
      'Get in touch and we will explain each option clearly, so you can decide without pressure.',
  },
  faq: {
    eyebrow: 'A little clarity',
    title: 'Frequently asked questions',
    intro:
      'We want you to understand how our guidance works before taking the next step.',
    items: [
      {
        question: 'What can I expect from a consultation?',
        answer:
          'A space for listening and reflection focused on your concerns. We will explain how it works before beginning, and you can decide whether to continue.',
      },
      {
        question: 'Do readings predict the future?',
        answer:
          'We do not offer infallible predictions. Tarot is used as a symbolic tool for exploring perspectives, not as certainty about the future.',
      },
      {
        question: 'Can you guarantee an outcome or change how someone else feels?',
        answer:
          'No. We do not promise outcomes or offer practices to control anyone else’s choices or feelings. Everyone retains their autonomy.',
      },
      {
        question: 'Does a consultation replace professional help?',
        answer:
          'No. Spiritual guidance does not replace care from health, mental health, legal or financial professionals.',
      },
      {
        question: 'How can I find out about pricing and availability?',
        answer:
          'Contact us through the available channels to ask for current details. We do not publish prices or availability until confirmed with you.',
      },
      {
        question: 'Is my information kept private?',
        answer:
          'We treat the information you share with respect and discretion. Please do not include sensitive information that is not needed for your consultation.',
      },
    ],
  },
  contact: {
    eyebrow: 'We are here to listen',
    title: 'Let’s talk',
    intro:
      'Tell us what you would like to explore. We will reply with clear information about the available options.',
    formTitle: 'Send us a message',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email address',
    emailPlaceholder: 'name@example.com',
    service: 'Service you are interested in',
    servicePlaceholder: 'Choose an option',
    message: 'Message',
    messagePlaceholder: 'How can we guide you?',
    submit: 'Prepare message',
    privacy:
      'We will use your details only to reply to this enquiry. Please do not share sensitive information.',
    success: 'Your email application will open to send the message.',
    emailNotConfigured:
      'The form is validated, but no receiving email has been configured yet. Contact us through any available channels.',
    channelsTitle: 'You can also find us here',
    channelsDescription:
      'Choose the channel you prefer to ask questions about our services.',
    whatsappUnavailable: 'WhatsApp will be available soon.',
    socialUnavailable: 'This channel has not been configured yet.',
    required: 'This field is required.',
    invalidEmail: 'Enter a valid email address.',
  },
  privacy: {
    eyebrow: 'Clear information',
    title: 'Privacy notice',
    intro:
      'This page explains in simple terms what happens to information when you use this website.',
    sections: [
      {
        title: 'Contact form',
        description:
          'The form validates fields in your browser. It does not send or store data on this website. If a receiving email is configured, it prepares a message in the mail app you choose so you can decide whether to send it.',
      },
      {
        title: 'Analytics and cookies',
        description:
          'Google Analytics, Google Tag Manager and Meta Pixel tags are not loaded unless their IDs are configured. Before enabling measurement or cookies, the site owner should review applicable privacy and consent requirements.',
      },
      {
        title: 'External links',
        description:
          'Typography is served through Google Fonts. Links to Facebook and Instagram take you to third-party services subject to their own privacy notices and practices.',
      },
    ],
  },
  footer: {
    description: 'A space for spiritual guidance, reflection and connection with yourself.',
    navigation: 'Explore',
    connect: 'Connect',
    copyright: 'All rights reserved.',
    disclaimer:
      'Spiritual guidance is reflective and does not replace professional services.',
    socialFacebook: 'Facebook',
    socialInstagram: 'Instagram',
    privacy: 'Privacy',
  },
} satisfies Translation;

export default en;
