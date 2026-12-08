import type { Translation } from './types';

const es = {
  brand: {
    name: 'El Oráculo Dorado',
    tagline: 'Un espacio para volver a tu centro',
  },
  nav: {
    home: 'Inicio',
    about: 'Nosotros',
    services: 'Servicios',
    faq: 'Preguntas frecuentes',
    contact: 'Contacto',
    privacy: 'Privacidad',
  },
  shared: {
    exploreServices: 'Explorar servicios',
    contactUs: 'Hablemos',
    learnMore: 'Conócenos',
    discover: 'Descubrir',
    readMore: 'Leer más',
    viewAll: 'Ver todos los servicios',
    consultation: 'Consultar',
    whatsapp: 'Consultar por WhatsApp',
    unavailable: 'Próximamente',
    menu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    skipToContent: 'Saltar al contenido',
    backHome: 'Volver al inicio',
    ethicalNote: 'Acompañamiento espiritual y reflexivo. Cada camino es personal.',
  },
  seo: {
    home: {
      title: 'El Oráculo Dorado | Orientación espiritual y tarot',
      description:
        'Un espacio de orientación espiritual, tarot y armonización personal. Explora tu camino con calma y claridad.',
    },
    about: {
      title: 'Nosotros | El Oráculo Dorado',
      description:
        'Conoce la visión de El Oráculo Dorado: un espacio de escucha, reflexión y acompañamiento espiritual.',
    },
    services: {
      title: 'Servicios | El Oráculo Dorado',
      description:
        'Explora lecturas espirituales y de tarot, limpiezas energéticas y otras prácticas tradicionales de acompañamiento.',
    },
    faq: {
      title: 'Preguntas frecuentes | El Oráculo Dorado',
      description:
        'Resuelve tus dudas sobre las consultas, el tarot y el acompañamiento ofrecido por El Oráculo Dorado.',
    },
    contact: {
      title: 'Contacto | El Oráculo Dorado',
      description:
        'Ponte en contacto con El Oráculo Dorado para conocer más sobre nuestros servicios de orientación espiritual.',
    },
    privacy: {
      title: 'Privacidad | El Oráculo Dorado',
      description:
        'Conoce qué información se utiliza al visitar El Oráculo Dorado y cómo funciona el formulario de contacto.',
    },
  },
  home: {
    eyebrow: 'Intuición · Reflexión · Bienestar',
    titleLineOne: 'Escucha lo que',
    titleLineTwo: 'tu alma ya sabe',
    description:
      'Un espacio sereno para explorar tus preguntas, conectar con tu intuición y encontrar perspectiva en tu propio camino.',
    heroNote: 'Un momento para ti, guiado por la reflexión.',
    heroCaption: 'INTUICIÓN · CALMA · CLARIDAD',
    servicesEyebrow: 'Acompañamiento consciente',
    servicesTitle: 'Un camino a tu manera',
    servicesDescription:
      'Prácticas tradicionales y espacios de reflexión, siempre desde el respeto a tu historia y tus decisiones.',
    aboutEyebrow: 'La esencia de nuestro espacio',
    aboutTitle: 'La claridad comienza cuando te das espacio.',
    aboutDescription:
      'Creemos en la escucha atenta, la introspección y el valor de mirar hacia dentro. Nuestro propósito es acompañarte con sensibilidad, sin prometer respuestas absolutas ni decidir por ti.',
    aboutLink: 'Conoce nuestra filosofía',
    quote:
      '“La brújula más valiosa es la que aprendes a escuchar dentro de ti.”',
    faqEyebrow: 'Lo que necesitas saber',
    faqTitle: 'Preguntas frecuentes',
    closingTitle: 'Tu camino merece un espacio de calma.',
    closingDescription:
      'Cuéntanos qué estás buscando y te ayudaremos a conocer las opciones disponibles.',
  },
  tarotDraw: {
    eyebrow: 'Una experiencia para ti',
    title: 'Revela una carta, abre un espacio de reflexión',
    description:
      'Haz una pausa y descubre un símbolo de nuestra colección junto con una pregunta para explorar. La selección es aleatoria y no ofrece predicciones.',
    instruction: 'Tu carta y su reflexión aparecerán aquí.',
    revealButton: 'Revelar mi carta',
    reselectButton: 'Volver a seleccionar',
    disclaimer:
      'Experiencia simbólica y de entretenimiento espiritual; no es una predicción, diagnóstico ni garantía sobre el futuro.',
    cards: {
      star: {
        name: 'La Estrella',
        theme: 'Esperanza · renovación',
        reflection:
          'La Estrella suele asociarse con la pausa, la confianza y la posibilidad de recuperar perspectiva después de un momento exigente.',
        question: '¿Qué gesto pequeño podría ayudarte a cuidar de ti hoy?',
      },
      temperance: {
        name: 'La Templanza',
        theme: 'Equilibrio · paciencia',
        reflection:
          'La Templanza invita a observar cómo conviven tus necesidades y tus límites, sin exigir que todo se resuelva de inmediato.',
        question: '¿Qué podrías ajustar para sentir más equilibrio esta semana?',
      },
      hermit: {
        name: 'El Ermitaño',
        theme: 'Pausa · introspección',
        reflection:
          'El Ermitaño representa un momento para bajar el ruido externo y escuchar con atención tu propia perspectiva.',
        question: '¿Qué notas cuando te das un instante de silencio?',
      },
    },
  },
  process: {
    eyebrow: 'Una consulta, paso a paso',
    title: 'Tú marcas el ritmo',
    description:
      'Un proceso sencillo y transparente para que puedas decidir con calma si este acompañamiento es para ti.',
    steps: [
      {
        title: 'Cuéntanos qué buscas',
        description: 'Comparte tu consulta y qué tipo de orientación te interesa explorar.',
      },
      {
        title: 'Revisa las opciones',
        description: 'Te explicaremos las prácticas disponibles y resolveremos tus dudas antes de avanzar.',
      },
      {
        title: 'Decide con libertad',
        description: 'Eliges si quieres continuar. Tus decisiones siempre son tuyas.',
      },
    ],
  },
  freeContent: {
    eyebrow: 'Un recurso para empezar',
    title: 'El tarot como espejo, no como sentencia',
    description:
      'Las cartas reúnen símbolos que pueden servir como punto de partida para conversar y pensar. Su interpretación no ofrece certezas sobre el futuro ni reemplaza decisiones personales.',
    points: [
      {
        title: 'Observa los símbolos',
        description: 'Fíjate en las imágenes y en las asociaciones que despiertan en ti.',
      },
      {
        title: 'Haz preguntas abiertas',
        description: 'Explora qué necesitas, qué valoras y qué posibilidades tienes.',
      },
      {
        title: 'Conserva tu autonomía',
        description: 'Toma cualquier reflexión como una invitación, nunca como una orden.',
      },
    ],
    link: 'Explorar preguntas frecuentes',
  },
  about: {
    eyebrow: 'Nuestra esencia',
    title: 'Un espacio para mirar hacia dentro',
    intro:
      'El Oráculo Dorado nace del deseo de ofrecer un lugar cálido, respetuoso y consciente para la reflexión personal.',
    sectionTitle: 'Acompañar, no decidir por ti',
    paragraphs: [
      'Cada persona llega con una historia y preguntas únicas. Por eso, entendemos las prácticas espirituales como una oportunidad para pausar, observar y escuchar la propia intuición.',
      'Nuestro enfoque prioriza la confidencialidad, el respeto y la libertad de cada persona. No ofrecemos certezas ni sustituimos orientación médica, psicológica, legal o financiera.',
    ],
    valuesTitle: 'Lo que guía nuestro trabajo',
    values: [
      {
        title: 'Escucha respetuosa',
        text: 'Cada consulta comienza con atención a lo que realmente necesitas.',
      },
      {
        title: 'Autonomía personal',
        text: 'Tus decisiones te pertenecen; el acompañamiento nunca reemplaza tu criterio.',
      },
      {
        title: 'Expectativas honestas',
        text: 'Compartimos con claridad lo que ofrecemos, sin promesas ni garantías.',
      },
    ],
  },
  services: {
    eyebrow: 'Espacios de acompañamiento',
    title: 'Nuestros servicios',
    intro:
      'Conoce las prácticas disponibles y elige con libertad la que mejor conecte con tus necesidades actuales.',
    items: {
      spiritual: {
        title: 'Lecturas espirituales',
        description:
          'Un espacio de conversación e introspección para observar tu momento presente desde nuevas perspectivas.',
      },
      tarot: {
        title: 'Lecturas de tarot',
        description:
          'Una lectura simbólica para reflexionar sobre inquietudes y explorar preguntas con apertura y curiosidad.',
      },
      sweetening: {
        title: 'Endulzamientos tradicionales',
        description:
          'Práctica simbólica de tradición popular enfocada en la intención personal y el autocuidado.',
      },
      love: {
        title: 'Rituales tradicionales del amor',
        description:
          'Rituales de reflexión personal inspirados en tradiciones, sin intervenir en la voluntad de otras personas.',
      },
      cleansing: {
        title: 'Limpiezas energéticas',
        description:
          'Un ritual de renovación simbólica para acompañar momentos de cambio, pausa y bienestar personal.',
      },
      harmony: {
        title: 'Armonización espiritual',
        description:
          'Prácticas reflexivas para cultivar una sensación de calma, equilibrio y conexión contigo.',
      },
    },
    disclaimer:
      'Estos servicios tienen un carácter espiritual, simbólico y reflexivo. No garantizan resultados ni sustituyen atención profesional.',
    closingTitle: '¿Tienes dudas sobre qué elegir?',
    closingDescription:
      'Escríbenos y te explicaremos cada opción con claridad, para que decidas sin presión.',
  },
  faq: {
    eyebrow: 'Un poco de claridad',
    title: 'Preguntas frecuentes',
    intro:
      'Queremos que conozcas cómo funciona nuestro acompañamiento antes de dar el siguiente paso.',
    items: [
      {
        question: '¿Qué puedo esperar de una consulta?',
        answer:
          'Un espacio de escucha y reflexión centrado en tus inquietudes. Te explicaremos la dinámica antes de comenzar y podrás decidir si deseas continuar.',
      },
      {
        question: '¿Las lecturas predicen el futuro?',
        answer:
          'No ofrecemos predicciones infalibles. El tarot se utiliza como una herramienta simbólica para explorar perspectivas, no como una certeza sobre el futuro.',
      },
      {
        question: '¿Pueden garantizar un resultado o cambiar lo que siente otra persona?',
        answer:
          'No. No prometemos resultados ni ofrecemos prácticas para controlar las decisiones o sentimientos de otras personas. Cada quien conserva su autonomía.',
      },
      {
        question: '¿La consulta sustituye ayuda profesional?',
        answer:
          'No. El acompañamiento espiritual no reemplaza la atención de profesionales de salud, salud mental, asuntos legales o finanzas.',
      },
      {
        question: '¿Cómo puedo saber el precio y la disponibilidad?',
        answer:
          'Escríbenos mediante los canales disponibles para consultar detalles actualizados. No publicamos precios ni disponibilidad hasta confirmarlos contigo.',
      },
      {
        question: '¿Mi información se mantiene privada?',
        answer:
          'Tratamos la información que compartes con respeto y discreción. No incluyas datos sensibles que no sean necesarios para tu consulta.',
      },
    ],
  },
  contact: {
    eyebrow: 'Estamos para escucharte',
    title: 'Conversemos',
    intro:
      'Cuéntanos qué te gustaría explorar. Te responderemos con información clara sobre las opciones disponibles.',
    formTitle: 'Envíanos un mensaje',
    name: 'Nombre',
    namePlaceholder: 'Tu nombre',
    email: 'Correo electrónico',
    emailPlaceholder: 'nombre@ejemplo.com',
    service: 'Servicio que te interesa',
    servicePlaceholder: 'Selecciona una opción',
    message: 'Mensaje',
    messagePlaceholder: '¿En qué podemos orientarte?',
    submit: 'Preparar mensaje',
    privacy:
      'Usaremos tus datos únicamente para responder a esta consulta. No compartas información sensible.',
    success: 'Se abrirá tu aplicación de correo para enviar el mensaje.',
    emailNotConfigured:
      'El formulario está validado, pero aún no se ha configurado un correo de recepción. Contáctanos por los canales que aparezcan disponibles.',
    channelsTitle: 'También puedes encontrarnos',
    channelsDescription:
      'Elige el canal que prefieras para resolver tus dudas sobre los servicios.',
    whatsappUnavailable: 'WhatsApp estará disponible próximamente.',
    socialUnavailable: 'Este canal aún no está configurado.',
    required: 'Este campo es obligatorio.',
    invalidEmail: 'Ingresa un correo electrónico válido.',
  },
  privacy: {
    eyebrow: 'Información clara',
    title: 'Aviso de privacidad',
    intro:
      'Esta página explica de forma sencilla qué ocurre con la información al utilizar este sitio.',
    sections: [
      {
        title: 'Formulario de contacto',
        description:
          'El formulario valida los campos en tu navegador. No envía ni guarda datos en este sitio. Si se configura un correo de recepción, prepara un mensaje en la aplicación de correo que elijas para que tú decidas si enviarlo.',
      },
      {
        title: 'Analítica y cookies',
        description:
          'Las etiquetas de Google Analytics, Google Tag Manager y Meta Pixel no se cargan salvo que se configuren sus identificadores. Antes de activar medición o cookies, el responsable del sitio debe revisar los requisitos de consentimiento y privacidad aplicables.',
      },
      {
        title: 'Enlaces externos',
        description:
          'Las fuentes tipográficas se sirven desde Google Fonts. Los enlaces a Facebook e Instagram te llevan a servicios de terceros, sujetos a sus propios avisos y prácticas de privacidad.',
      },
    ],
  },
  footer: {
    description:
      'Un espacio de orientación espiritual, reflexión y conexión contigo.',
    navigation: 'Explora',
    connect: 'Conecta',
    copyright: 'Todos los derechos reservados.',
    disclaimer:
      'El acompañamiento espiritual es reflexivo y no sustituye servicios profesionales.',
    socialFacebook: 'Facebook',
    socialInstagram: 'Instagram',
    privacy: 'Privacidad',
  },
} satisfies Translation;

export default es;
