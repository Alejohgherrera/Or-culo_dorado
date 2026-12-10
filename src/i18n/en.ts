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
    whatsappMessage: 'Hello, I would like more information about your services.',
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
      title: 'Tarot & Spiritual Guidance in Houston, TX | El Oráculo Dorado',
      description:
        'Explore tarot, spiritual readings and personal reflection. If you are in Houston, confirm format and availability; no physical address is published.',
    },
    about: {
      title: 'Our Approach | El Oráculo Dorado',
      description:
        'Discover the vision of El Oráculo Dorado: a space for listening, reflection and spiritual guidance.',
    },
    services: {
      title: 'Tarot & Spiritual Guidance Services in Houston',
      description:
        'Explore tarot readings, love and union rituals, sweetening, spiritual cleansing and despojos. Reflective practices with no guaranteed outcomes.',
    },
    faq: {
      title: 'Tarot and Consultation FAQs | El Oráculo Dorado',
      description:
        'Find answers about consultations, tarot and the guidance offered by El Oráculo Dorado.',
    },
    contact: {
      title: 'Contact | Tarot & Spiritual Guidance in Houston',
      description:
        'Contact El Oráculo Dorado to ask about tarot and spiritual guidance. Confirm format and availability for Houston, TX.',
    },
    privacy: {
      title: 'Privacy | El Oráculo Dorado',
      description:
        'Learn what information is used when visiting El Oráculo Dorado and how the contact form works.',
    },
    spiritual: {
      title: 'Spiritual Guidance in Houston, TX | El Oráculo Dorado',
      description:
        'Learn about a reflective space for exploring personal questions. Ask about the format and availability of spiritual guidance in Houston.',
    },
    tarot: {
      title: 'Tarot Reading in Houston, TX | El Oráculo Dorado',
      description:
        'A symbolic tarot reading to explore questions and perspectives. Confirm availability and format in Houston; no predictions or outcomes are guaranteed.',
    },
    sweetening: {
      title: 'Sweetening Rituals in Houston | El Oráculo Dorado',
      description:
        'Learn about traditional sweetening rituals as personal reflection and self-care, without promises or control over another person.',
    },
    love: {
      title: 'Love and Union Rituals in Houston | El Oráculo Dorado',
      description:
        'Explore traditional love rituals as personal reflection. They do not promise changes or interfere with another person’s choices.',
    },
    cleansing: {
      title: 'Spiritual Cleansing in Houston | El Oráculo Dorado',
      description:
        'Information about symbolic energy cleansing and personal wellbeing. Ask about Houston availability; it does not replace professional care.',
    },
    harmony: {
      title: 'Spiritual Harmony in Houston | El Oráculo Dorado',
      description:
        'Explore reflective practices for personal calm and balance. Confirm format and availability in Houston; no supernatural outcomes are promised.',
    },
    despojos: {
      title: 'Traditional Cleansing Rituals and Despojos | El Oráculo Dorado',
      description:
        'Learn about despojos as traditional spiritual cleansing and renewal practices, without guarantees or replacing professional support.',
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
    title: 'Listen to what the cards awaken within you',
    description:
      'Take a symbolic pause to explore the cards. If you are looking for a tarot reading in Houston, TX, contact us to confirm format and availability; no physical address is listed.',
    introDescription: 'A moment of stillness. A question worth listening to.',
    instruction: 'Focus on what you would like to explore.',
    stopButton: 'Stop the deck',
    reselectButton: 'Choose again',
    discoverInterpretation: 'Discover interpretation',
    reflectionLabel: 'Your reflection',
    reserveButton: 'Book a reading',
    exploreButton: 'Explore El Oráculo Dorado',
    disclaimer:
      'A symbolic spiritual entertainment experience; not a prediction, diagnosis or guarantee about the future. Illustrations presented by El Oráculo Dorado; some are AI-generated and are not original Rider-Waite-Smith reproductions.',
    cards: {
      star: {
        name: 'The Star',
        romanNumeral: 'XVII',
        imageAlt: 'Digital reinterpretation of The Star, card XVII.',
        interpretation:
          'The Star is often associated with pausing, trust and the possibility of regaining perspective after a demanding moment.',
        reflection: 'What small gesture could help you care for yourself today?',
      },
      highPriestess: {
        name: 'The High Priestess',
        romanNumeral: 'II',
        imageAlt: 'Digital reinterpretation of The High Priestess, card II.',
        interpretation:
          'The High Priestess is associated with quiet observation, intuition and what you may understand when you give yourself time to listen.',
        reflection: 'What might you notice if you pause before seeking an outside answer?',
      },
      sun: {
        name: 'The Sun',
        romanNumeral: 'XIX',
        imageAlt: 'Digital reinterpretation of The Sun, card XIX.',
        interpretation:
          'The Sun symbolically represents vitality, clarity and the chance to recognize what gives you energy in the present.',
        reflection: 'What part of your life deserves your attention and gratitude today?',
      },
      hermit: {
        name: 'The Hermit',
        romanNumeral: 'IX',
        imageAlt: 'Digital reinterpretation of The Hermit, card IX.',
        interpretation:
          'The Hermit represents a moment to quiet outside noise and listen closely to your own perspective.',
        reflection: 'What do you notice when you give yourself a moment of quiet?',
      },
      temperance: {
        name: 'Temperance',
        romanNumeral: 'XIV',
        imageAlt: 'Digital reinterpretation of Temperance, card XIV.',
        interpretation:
          'Temperance invites you to notice how your needs and boundaries can coexist, without expecting everything to resolve at once.',
        reflection: 'What could you adjust to feel more balanced this week?',
      },
      empress: {
        name: 'The Empress',
        romanNumeral: 'III',
        imageAlt: 'Illustration of The Empress, card III.',
        interpretation:
          'The Empress is symbolically connected with care, creativity and the conditions that help something meaningful grow.',
        reflection: 'What project or relationship would you like to nurture with more intention?',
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
    title: 'What would you like to transform in your life?',
    intro:
      'Every story is different, and every intention deserves a special space. Explore our spiritual guidance and support services.',
    catalogTitle: 'Explore each service',
    catalogDescription:
      'Each option offers a different space for listening, reflection and support. Explore at your own pace and choose what resonates with your intention.',
    discoverButton: 'Discover service',
    guideButton: 'Talk to a spiritual guide',
    whatsappButton: 'Enquire on WhatsApp',
    emailButton: 'Enquire by email',
    detailFaqTitle: 'Frequently asked questions',
    items: {
      spiritual: {
        title: 'Spiritual readings',
        description:
          'A space for conversation and introspection to consider your present moment from new perspectives.',
        imageAlt: 'The Hermit tarot card in a mountain landscape.',
      },
      tarot: {
        title: 'Tarot readings',
        description:
          'Explore concerns about love, work and important decisions. A reading to reflect on the present and discover new perspectives.',
        imageAlt: 'Tarot cards, a crystal ball and candles in a mystical setting.',
      },
      sweetening: {
        title: 'Sweetening rituals',
        description:
          'Symbolic rituals focused on harmony, sweetness and personal intentions in your relationships.',
        imageAlt: 'Honey, flowers and a candle for a symbolic sweetening ritual.',
      },
      love: {
        title: 'Love and union rituals',
        description:
          'Explore traditional practices centered on affection and reflection about relationships, always respecting each person’s autonomy and choices.',
        imageAlt: 'Red roses, candles and decorative hearts for a love ritual.',
      },
      cleansing: {
        title: 'Spiritual cleansing',
        description:
          'A symbolic space for renewal for those looking to close one chapter and begin a new one.',
        imageAlt: 'Burning sage, crystals and candles for an energy cleansing.',
      },
      harmony: {
        title: 'Spiritual harmony',
        description:
          'Reflective practices to nurture a sense of calm, balance and connection with yourself.',
        imageAlt: 'The Star tarot card beneath a night sky.',
      },
      despojos: {
        title: 'Traditional cleansing rituals',
        description:
          'Learn about traditional spiritual cleansing and renewal practices.',
        imageAlt: 'Herbs, crystals and candles in a symbolic cleansing and renewal bath.',
      },
    },
    disclaimer:
      'These practices are spiritual, symbolic and reflective. They do not guarantee results, control another person’s choices or replace professional care.',
    closingTitle: 'Not sure which service to choose?',
    closingDescription:
      'Tell us what you are looking for and we will guide you through the available options.',
    relatedTitle: 'Explore related services',
    relatedDescription:
      'Compare other guidance options and freely choose what best fits the questions you want to explore.',
  },
  serviceDetails: {
    spiritual: {
      intro:
        'A space for conversation and introspection to consider your concerns from a reflective perspective. If you are seeking spiritual guidance in Houston, ask about the format and availability before booking.',
      sections: [
        {
          title: 'What you can explore',
          body: 'A reading can help you put your concerns into words and consider different perspectives on your present situation.',
          points: ['Identify the question you want to explore', 'Recognize your needs and boundaries', 'Choose your own next steps'],
        },
        {
          title: 'How to prepare',
          body: 'You do not need to arrive with a defined answer. An open question and a little time to reflect can be a useful starting point.',
          points: ['Focus on your own experience and choices', 'Share only what you feel comfortable sharing'],
        },
      ],
      expectationsTitle: 'A reflective approach',
      expectations:
        'Spiritual guidance offers no certainty and does not replace medical, psychological, legal or financial support. Ask about Houston availability and format; no physical address is published.',
      localNote:
        'For spiritual guidance in Houston, contact us to confirm availability and format. No physical location is advertised.',
    },
    tarot: {
      intro:
        'A tarot reading can be a starting point for exploring a question through symbols and interpretation. Ask about availability and format if you are looking for tarot in Houston, TX.',
      sections: [
        {
          title: 'Tarot as a symbolic tool',
          body: 'Cards do not determine what will happen. A reading offers themes to discuss, observe and relate to your own experience.',
          points: ['Choose a concern that depends on you', 'Notice the associations the symbols bring up', 'Keep the freedom to accept or set aside an idea'],
        },
        {
          title: 'Preparing a question',
          body: 'Open questions can support reflection better than seeking an absolute answer about the future or another person.',
          points: ['Ask what you can understand or decide', 'Avoid sharing unnecessary sensitive information'],
        },
      ],
      expectationsTitle: 'No guaranteed predictions',
      expectations:
        'Tarot is presented as symbolic reflection, not certainty, diagnosis or professional advice. Confirm Houston availability and format by contacting us; no physical address is published.',
      localNote:
        'For a tarot reading in Houston, TX, contact us to confirm availability and format before booking.',
      faqs: [
        {
          question: 'Does a reading predict the future?',
          answer: 'No. Tarot is offered as a symbolic practice for reflection; it does not guarantee outcomes or replace professional advice.',
        },
        {
          question: 'What should I prepare?',
          answer: 'You can share the concern you would like to explore. Ask us about the consultation format and details when you get in touch.',
        },
      ],
    },
    sweetening: {
      intro:
        'Traditional sweetening rituals are presented as symbolic practices connected with personal intention and self-care. Ask about availability in Houston before booking.',
      sections: [
        {
          title: 'An intention centered on you',
          body: 'The conversation focuses on what you want to cultivate in your own life, without claiming that a ritual can change someone else’s feelings or decisions.',
          points: ['Clarify what personal area you want to focus on', 'Consider everyday actions that support your intention', 'Always respect other people’s boundaries'],
        },
        {
          title: 'Tradition and expectations',
          body: 'Practices vary by tradition and practitioner. Before proceeding, ask what is included and decide whether you are comfortable with it.',
          points: ['Ask for a clear explanation of the practice', 'Do not accept promises of guaranteed results'],
        },
      ],
      expectationsTitle: 'Respect and autonomy',
      expectations:
        'No outcomes are guaranteed, and no practice is offered to control another person. Confirm Houston availability and format by contacting us; no physical location is listed.',
      localNote:
        'If you are looking for traditional sweetening rituals in Houston, contact us to confirm availability and format; no studio address is listed.',
      faqs: [
        {
          question: 'Does a sweetening ritual guarantee changes in a relationship?',
          answer: 'No. It is symbolic and does not guarantee results or change another person’s choices or wishes.',
        },
        {
          question: 'What does the practice include?',
          answer: 'Available details are explained before any decision. This page does not list materials, duration or conditions.',
        },
      ],
    },
    love: {
      intro:
        'Traditional love rituals are approached as symbolic practices for personal reflection, without promises of reconciliation or influence over another person’s will.',
      sections: [
        {
          title: 'A practice with clear boundaries',
          body: 'Guidance can open a conversation about your needs, expectations and ways to care for relationships with mutual respect.',
          points: ['Reflect on what you need in a relationship', 'Prioritize communication and consent', 'Respect each person’s autonomy'],
        },
        {
          title: 'Before booking',
          body: 'Ask about the practice’s approach and what to expect. The decision to participate is always yours.',
          points: ['Be cautious of guarantees about someone else’s feelings', 'Do not share private information about others'],
        },
      ],
      expectationsTitle: 'No promises about other people',
      expectations:
        'No ritual guarantees an outcome or ensures a change in a relationship. Ask about Houston availability and format by contacting us; no physical address is published.',
      localNote:
        'Contact us to ask whether traditional love rituals are available in Houston. No physical location is advertised.',
      faqs: [
        {
          question: 'Can a love-binding ritual control someone else’s choices?',
          answer: 'No. The approach respects each person’s autonomy and does not promise to influence or guarantee changes in their feelings or decisions.',
        },
        {
          question: 'Can I ask questions before deciding?',
          answer: 'Yes. You can ask about the scope, format and availability before freely deciding whether to continue.',
        },
      ],
    },
    cleansing: {
      intro:
        'Energy cleansing is described as a symbolic ritual for renewal and personal pause. If you are looking for energy cleansing in Houston, ask about format and availability first.',
      sections: [
        {
          title: 'A moment to renew your intention',
          body: 'The practice can offer space to mark a transition and consider which habits or boundaries you want to care for going forward.',
          points: ['Define the personal change you want to reflect on', 'Choose safe actions that respect your boundaries', 'Treat the experience as reflection, not certainty'],
        },
        {
          title: 'Safety and wellbeing',
          body: 'Do not ingest substances or perform actions that may cause harm. You can ask about each step before agreeing to any practice.',
          points: ['Request an explanation beforehand', 'Stop if anything makes you uncomfortable'],
        },
      ],
      expectationsTitle: 'A symbolic complement',
      expectations:
        'Energy cleansing does not diagnose or treat health conditions and does not replace professional care. Confirm Houston availability and format; no physical location is listed.',
      localNote:
        'Energy cleansing availability and format in Houston are confirmed by contacting us; no service address is published.',
      faqs: [
        {
          question: 'Does spiritual cleansing replace professional care?',
          answer: 'No. It is a symbolic practice for reflection and does not diagnose or treat health conditions.',
        },
        {
          question: 'How does the practice work?',
          answer: 'Specific information about the approach and format is confirmed when you enquire; this page does not list steps, materials or duration.',
        },
      ],
    },
    harmony: {
      intro:
        'Spiritual harmony brings together reflective practices intended to nurture a personal sense of calm and balance, without promising supernatural effects.',
      sections: [
        {
          title: 'Notice your own balance',
          body: 'The process invites you to notice which routines, spaces and relationships help you feel present, and which you might want to reconsider.',
          points: ['Recognize what helps you feel calm', 'Choose one small change within your control', 'Review your needs without judgment'],
        },
        {
          title: 'A process at your pace',
          body: 'You can ask how the practice works and freely decide whether it makes sense for you. You do not need to accept an interpretation as absolute truth.',
          points: ['Share only what you want to discuss', 'Keep your personal choices and boundaries'],
        },
      ],
      expectationsTitle: 'Calm without guarantees',
      expectations:
        'Spiritual harmony is a symbolic practice and does not replace professional services. Ask about Houston availability and format; no physical address is published.',
      localNote:
        'For spiritual harmony in Houston, confirm availability and format before booking. No physical location is advertised.',
    },
    despojos: {
      intro:
        'Learn about despojos as traditional spiritual cleansing and renewal practices, presented from a symbolic and reflective perspective.',
      sections: [
        {
          title: 'What it involves',
          body: 'Despojos are part of different spiritual traditions. This page provides general information and does not attribute guaranteed outcomes to the practice.',
          points: [
            'Explore what the practice means to you',
            'Ask about its approach before deciding',
            'Maintain your personal boundaries and choices',
          ],
        },
        {
          title: 'How it works',
          body: 'Steps, format and any other details are explained directly when you enquire. Materials, duration and specific conditions are not published.',
          points: [
            'Request clear information before proceeding',
            'Freely decide whether the option is right for you',
          ],
        },
      ],
      expectationsTitle: 'Clear information, no guarantees',
      expectations:
        'Despojos are presented as a traditional, symbolic practice. They do not guarantee changes, replace professional care or promise health or financial outcomes.',
      localNote:
        'Format and availability are confirmed by contacting us. No physical address or specific information about materials or duration is published.',
      faqs: [
        {
          question: 'What does a traditional cleansing ritual (despojo) involve?',
          answer: 'Specific details are not published and should be confirmed before deciding. Materials and duration are not listed.',
        },
        {
          question: 'Are outcomes guaranteed?',
          answer: 'No. This is described as a traditional, symbolic practice, without guarantees or replacing professional support.',
        },
      ],
    },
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
        question: 'Can I enquire from Houston, Texas?',
        answer:
          'Contact us to confirm availability in your area and the service format. This site does not publish an in-person address.',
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
