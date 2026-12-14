import type { TarotCardContent, TarotCardKey } from './types';

export const tarotCardContent: Record<TarotCardKey, TarotCardContent> = {
  star: {
    name: 'La Estrella',
    romanNumeral: 'XVII',
    imageAlt: 'Ilustración de La Estrella, carta XVII del tarot.',
    category: 'personal',
    keywords: ['pausa', 'perspectiva', 'esperanza serena'],
    generalInterpretation:
      'Se asocia con recuperar perspectiva después de un periodo exigente y reconocer los apoyos y recursos disponibles.',
    categoryInterpretations: {
      relationships:
        'En el amor, invita a cuidar la confianza con conversaciones honestas, sin exigir certezas antes de tiempo.',
      workMoney:
        'Ante incertidumbre laboral o un proyecto detenido, sugiere revisar tus recursos y posibilidades con calma antes del siguiente paso.',
      personal:
        'Después de una decepción o un periodo difícil, recuerda que el descanso y los pequeños apoyos pueden abrir espacio para empezar de nuevo.',
    },
    positionInterpretations: {
      current:
        'Quizás tu presente necesita una pausa para reconocer qué te sostiene mientras atraviesas una etapa exigente.',
      unnoticed:
        'Podría haber gestos de apoyo o recursos cotidianos que han quedado fuera de tu atención.',
      guidance:
        'Avanzar a tu ritmo y cuidar tus necesidades puede ser más útil que exigirte una respuesta inmediata.',
    },
    reflection: '¿Qué gesto pequeño podría ayudarte a cuidarte hoy?',
    question: '¿Qué te ayudaría a sentir mayor claridad durante esta etapa?',
  },
  highPriestess: {
    name: 'La Sacerdotisa',
    romanNumeral: 'II',
    imageAlt: 'Ilustración de La Sacerdotisa, carta II del tarot.',
    category: 'personal',
    keywords: ['observación', 'intuición', 'paciencia'],
    generalInterpretation:
      'Representa la observación serena y el valor de distinguir entre una intuición, un hecho y una pregunta pendiente.',
    categoryInterpretations: {
      relationships:
        'Si hay dudas sobre la confianza o la fidelidad, invita a distinguir hechos, temores y preguntas; no confirma lo que otra persona hace.',
      workMoney:
        'En el trabajo y el dinero, puede ser útil reunir información antes de sacar conclusiones o tomar una decisión.',
      personal:
        'En tu vida personal, una pausa puede ayudarte a escuchar tus necesidades sin convertir una inquietud en certeza.',
    },
    positionInterpretations: {
      current:
        'Puede que estés observando una situación con atención mientras todavía buscas palabras para describirla.',
      unnoticed:
        'Quizás has dejado en segundo plano una necesidad propia mientras intentas interpretar señales externas.',
      guidance:
        'Darte tiempo, comprobar la información y expresar tus preguntas puede aportar más claridad.',
    },
    reflection: '¿Qué notas cuando haces una pausa antes de buscar una respuesta externa?',
    question: '¿Qué sabes con certeza y qué te gustaría conversar o comprender mejor?',
  },
  sun: {
    name: 'El Sol',
    romanNumeral: 'XIX',
    imageAlt: 'Ilustración de El Sol, carta XIX del tarot.',
    category: 'workMoney',
    keywords: ['claridad', 'energía', 'reconocimiento'],
    generalInterpretation:
      'Se relaciona simbólicamente con la vitalidad, la claridad y la posibilidad de reconocer lo que sí está funcionando.',
    categoryInterpretations: {
      relationships:
        'En el amor, propone buscar momentos de apertura y comunicación directa, respetando los tiempos de ambas personas.',
      workMoney:
        'En el trabajo y el dinero, anima a identificar habilidades, avances y opciones concretas sin dar por garantizado un resultado.',
      personal:
        'En la vida personal, invita a prestar atención a aquello que te aporta energía y a disfrutarlo sin presión.',
    },
    positionInterpretations: {
      current:
        'Quizás hay una parte de tu situación que empieza a sentirse más clara, aunque queden preguntas por resolver.',
      unnoticed:
        'Puede que estés pasando por alto un avance pequeño o una capacidad que ya has puesto en práctica.',
      guidance:
        'Nombrar lo que necesitas y reconocer tus recursos puede ayudarte a elegir un paso realista.',
    },
    reflection: '¿Qué aspecto de tu vida merece hoy tu atención y gratitud?',
    question: '¿Qué avance concreto te gustaría reconocer, aunque sea pequeño?',
  },
  hermit: {
    name: 'El Ermitaño',
    romanNumeral: 'IX',
    imageAlt: 'Ilustración de El Ermitaño, carta IX del tarot.',
    category: 'personal',
    keywords: ['introspección', 'espacio', 'perspectiva'],
    generalInterpretation:
      'Simboliza un momento de introspección y la búsqueda de una perspectiva propia, sin confundir la pausa con aislamiento.',
    categoryInterpretations: {
      relationships:
        'Ante conflictos familiares o distancia, puede ser valioso pedir un espacio para pensar y luego conversar sobre lo que cada persona necesita.',
      workMoney:
        'Ante un desacuerdo con compañeros, revisar tus prioridades y solicitar orientación confiable puede ayudarte a ordenar opciones.',
      personal:
        'Ante conflictos familiares o decisiones difíciles, un momento de calma puede ayudarte a reconocer qué se ajusta mejor a tus valores.',
    },
    positionInterpretations: {
      current:
        'Quizás estás intentando bajar el ruido externo para entender cómo te afecta una situación.',
      unnoticed:
        'Puede que necesites compañía o una perspectiva de confianza, aunque también valores tener tiempo para ti.',
      guidance:
        'Busca un equilibrio entre reflexionar y pedir apoyo; no tienes que resolver todo en soledad.',
    },
    reflection: '¿Qué notas cuando te das un instante de silencio?',
    question: '¿A quién podrías acudir para conversar sin sentirte presionado?',
  },
  temperance: {
    name: 'La Templanza',
    romanNumeral: 'XIV',
    imageAlt: 'Ilustración de La Templanza, carta XIV del tarot.',
    category: 'relationships',
    keywords: ['equilibrio', 'límites', 'diálogo'],
    generalInterpretation:
      'Invita a observar cómo pueden convivir distintas necesidades y límites, sin exigir que todo se resuelva de inmediato.',
    categoryInterpretations: {
      relationships:
        'Ante distancia, rupturas o deseos de reconciliarse, sugiere respetar límites y conversar sin asegurar un regreso.',
      workMoney:
        'En el trabajo y el dinero, propone revisar el ritmo y distribuir tus recursos de una manera más sostenible.',
      personal:
        'En la vida personal, pequeños ajustes pueden ofrecer más equilibrio que intentar cambiarlo todo a la vez.',
    },
    positionInterpretations: {
      current:
        'Puede que estés intentando equilibrar responsabilidades, emociones o expectativas que compiten entre sí.',
      unnoticed:
        'Quizás una conversación pendiente o un límite poco claro está influyendo más de lo que parece.',
      guidance:
        'Un acuerdo gradual y realista puede ser un primer paso; no necesitas resolver todo en un solo día.',
    },
    reflection: '¿Qué podrías ajustar para sentir más equilibrio esta semana?',
    question: '¿Qué límite o acuerdo ayudaría a que la situación se sienta más clara?',
  },
  empress: {
    name: 'La Emperatriz',
    romanNumeral: 'III',
    imageAlt: 'Ilustración de La Emperatriz, carta III del tarot.',
    category: 'relationships',
    keywords: ['cuidado', 'reciprocidad', 'crecimiento'],
    generalInterpretation:
      'Se relaciona con el cuidado, la creatividad y las condiciones que permiten que un vínculo o proyecto crezca con respeto.',
    categoryInterpretations: {
      relationships:
        'En una relación incierta, invita a observar si el cuidado y la atención pueden expresarse de forma recíproca.',
      workMoney:
        'En el trabajo y el dinero, anima a nutrir proyectos con pasos sostenibles y expectativas realistas.',
      personal:
        'En la vida personal, recuerda que atender tus propias necesidades también forma parte del cuidado.',
    },
    positionInterpretations: {
      current:
        'Quizás estás invirtiendo energía en un vínculo o proyecto que ocupa un lugar importante en tu vida.',
      unnoticed:
        'Puede que tus propias necesidades estén quedando atrás mientras te ocupas de otras personas o tareas.',
      guidance:
        'Cultivar la reciprocidad y reservar espacio para ti puede ayudar a que lo valioso crezca de manera más equilibrada.',
    },
    reflection: '¿Qué vínculo o proyecto te gustaría cuidar con más intención?',
    question: '¿Qué necesitas recibir, además de lo que ya estás ofreciendo?',
  },
  fivePentacles: {
    name: 'Cinco de Oros',
    romanNumeral: 'V',
    imageAlt: 'Carta Cinco de Oros del tarot, con dos figuras bajo una ventana iluminada.',
    category: 'workMoney',
    keywords: ['preocupación', 'apoyo', 'recursos'],
    generalInterpretation:
      'Puede representar una etapa de preocupación material o emocional y recordar que pedir apoyo es una opción válida.',
    categoryInterpretations: {
      relationships:
        'En las relaciones, invita a hablar de la sensación de distancia o falta de apoyo sin asumir de antemano sus motivos.',
      workMoney:
        'Ante dificultades económicas o temor a un cambio laboral, propone revisar recursos, prioridades y alternativas sin anticipar una pérdida.',
      personal:
        'Si una posible traición o decepción te inquieta, reconocer su impacto y buscar apoyo confiable puede ser un primer paso, sin tomar la incertidumbre como prueba.',
    },
    positionInterpretations: {
      current:
        'Quizás una preocupación por la estabilidad, el dinero o el apoyo recibido está ocupando mucho espacio.',
      unnoticed:
        'Puede que existan recursos o personas de confianza que aún no has considerado como parte de tus opciones.',
      guidance:
        'Pedir información y apoyo práctico puede ayudarte a mirar la situación con más elementos, sin anticipar lo peor.',
    },
    reflection: '¿Qué apoyo práctico o emocional te sería útil en este momento?',
    question: '¿Qué recurso podrías explorar antes de tomar una decisión?',
  },
  lovers: {
    name: 'Los Enamorados',
    romanNumeral: 'VI',
    imageAlt: 'Carta Los Enamorados del tarot, con dos figuras y un ángel.',
    category: 'relationships',
    keywords: ['elecciones', 'valores', 'comunicación'],
    generalInterpretation:
      'Se asocia con elecciones importantes, valores compartidos y la necesidad de comunicarse con honestidad.',
    categoryInterpretations: {
      relationships:
        'Ante celos o inseguridades, invita a conversar sobre acuerdos y expectativas; no es una prueba de engaño ni de la conducta de nadie.',
      workMoney:
        'En el trabajo y el dinero, sugiere comparar opciones según tus prioridades y las condiciones reales de cada una.',
      personal:
        'En la vida personal, recuerda que una decisión puede aclararse al reconocer qué valores quieres cuidar.',
    },
    positionInterpretations: {
      current:
        'Puede que estés ante una elección o una conversación que toca algo importante para ti.',
      unnoticed:
        'Quizás una diferencia de expectativas merece nombrarse con respeto, en vez de completarse con suposiciones.',
      guidance:
        'Aclara tus valores y busca un diálogo directo; cada persona conserva su autonomía para decidir.',
    },
    reflection: '¿Qué valor deseas proteger al tomar esta decisión?',
    question: '¿Qué conversación honesta podría ayudarte a comprender mejor tus opciones?',
  },
  wheelOfFortune: {
    name: 'La Rueda de la Fortuna',
    romanNumeral: 'X',
    imageAlt: 'Carta La Rueda de la Fortuna, carta X del tarot Rider-Waite-Smith.',
    category: 'personal',
    keywords: ['cambios', 'ciclos', 'adaptación'],
    generalInterpretation:
      'Representa los cambios y ciclos de la vida como una invitación a adaptarse, no como un destino inalterable.',
    categoryInterpretations: {
      relationships:
        'Ante cambios, distanciamiento o un cierre de ciclo, invita a conversar con apertura sin predecir una ruptura o reconciliación.',
      workMoney:
        'Ante un proyecto estancado, una oportunidad o un cambio laboral, anima a revisar opciones prácticas sin garantizar resultados.',
      personal:
        'Ante una sensación de estancamiento o un cierre de ciclo, recuerda que los cambios no determinan por sí solos cómo terminará una etapa.',
    },
    positionInterpretations: {
      current:
        'Quizás estás atravesando cambios de ritmo o circunstancias que todavía intentas comprender.',
      unnoticed:
        'Puede haber un patrón o una rutina que influye en cómo recibes los cambios actuales.',
      guidance:
        'Identificar lo que sí puedes elegir y avanzar paso a paso puede aportar estabilidad dentro del cambio.',
    },
    reflection: '¿Qué parte de este cambio está dentro de tu margen de decisión?',
    question: '¿Qué paso pequeño te ayudaría a adaptarte sin apresurarte?',
  },
};
