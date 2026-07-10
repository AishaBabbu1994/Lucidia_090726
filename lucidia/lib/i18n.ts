export type Lang = 'es' | 'en';

export interface Dict {
  brand: string;
  tagline: string;
  heroLead: string;
  apiKeyLabel: string;
  apiKeyPlaceholder: string;
  apiKeySave: string;
  apiKeyHelp: string;
  apiKeyGetOne: string;
  inputLabel: string;
  inputPlaceholder: string;
  levelLabel: string;
  levels: Record<'child' | 'teen' | 'adult' | 'student' | 'expert', string>;
  toneLabel: string;
  tones: Record<'neutral' | 'warm' | 'playful' | 'motivating', string>;
  lengthLabel: string;
  lengths: Record<'short' | 'medium' | 'long', string>;
  outputLangLabel: string;
  generate: string;
  generating: string;
  resultTitle: string;
  keyTerms: string;
  analogy: string;
  readingLevel: string;
  oneLiner: string;
  copy: string;
  copied: string;
  download: string;
  historyTitle: string;
  historyEmpty: string;
  clearHistory: string;
  errorNoKey: string;
  errorNoText: string;
  errorGeneric: string;
  footerNote: string;
}

export const dict: Record<Lang, Dict> = {
  es: {
    brand: 'Lucidia',
    tagline: 'Convierte lo complejo en claro',
    heroLead:
      'Pega un texto denso, un tema académico o una idea técnica. Lucidia enciende el faro y te devuelve una explicación clara, a la medida de quien la va a leer.',
    apiKeyLabel: 'Tu clave de Groq',
    apiKeyPlaceholder: 'gsk_...',
    apiKeySave: 'Guardar en este navegador',
    apiKeyHelp: 'Se guarda solo en tu navegador (localStorage). Nunca se envía a nuestro servidor salvo para reenviarla a Groq en cada solicitud.',
    apiKeyGetOne: 'Obtener una clave gratis en Groq →',
    inputLabel: 'Texto o tema a simplificar',
    inputPlaceholder: 'Ej: "La apoptosis es un proceso de muerte celular programada regulado por caspasas..."',
    levelLabel: 'Nivel del lector',
    levels: {
      child: 'Niño o niña (6–9 años)',
      teen: 'Adolescente',
      adult: 'Adulto sin conocimientos previos',
      student: 'Estudiante universitario de otra área',
      expert: 'Experto que quiere un repaso rápido',
    },
    toneLabel: 'Tono',
    tones: {
      neutral: 'Neutro y claro',
      warm: 'Cercano y amable',
      playful: 'Con humor',
      motivating: 'Motivador',
    },
    lengthLabel: 'Extensión',
    lengths: {
      short: 'Breve',
      medium: 'Media',
      long: 'Detallada',
    },
    outputLangLabel: 'Idioma de la respuesta',
    generate: 'Encender el faro',
    generating: 'Iluminando...',
    resultTitle: 'Resultado',
    keyTerms: 'Términos clave',
    analogy: 'Analogía',
    readingLevel: 'Nivel de lectura estimado',
    oneLiner: 'En una frase',
    copy: 'Copiar',
    copied: '¡Copiado!',
    download: 'Descargar .txt',
    historyTitle: 'Historial',
    historyEmpty: 'Aún no hay explicaciones guardadas.',
    clearHistory: 'Vaciar historial',
    errorNoKey: 'Añade tu clave de Groq arriba para poder generar una explicación.',
    errorNoText: 'Escribe o pega un texto para simplificar.',
    errorGeneric: 'Algo se nubló en el camino. Inténtalo de nuevo.',
    footerNote: 'Lucidia funciona con Groq y no guarda tus textos en ningún servidor.',
  },
  en: {
    brand: 'Lucidia',
    tagline: 'Turn complexity into clarity',
    heroLead:
      'Paste a dense text, an academic topic or a technical idea. Lucidia lights the beacon and hands you back a clear explanation, tailored to whoever will read it.',
    apiKeyLabel: 'Your Groq API key',
    apiKeyPlaceholder: 'gsk_...',
    apiKeySave: 'Save in this browser',
    apiKeyHelp: 'Stored only in your browser (localStorage). Never sent to our server except to forward it to Groq with each request.',
    apiKeyGetOne: 'Get a free key on Groq →',
    inputLabel: 'Text or topic to simplify',
    inputPlaceholder: 'E.g: "Apoptosis is a process of programmed cell death regulated by caspases..."',
    levelLabel: "Reader's level",
    levels: {
      child: 'Child (6–9 years old)',
      teen: 'Teenager',
      adult: 'Adult with no background',
      student: 'University student from another field',
      expert: 'Expert wanting a quick refresher',
    },
    toneLabel: 'Tone',
    tones: {
      neutral: 'Neutral and clear',
      warm: 'Warm and friendly',
      playful: 'Playful',
      motivating: 'Motivating',
    },
    lengthLabel: 'Length',
    lengths: {
      short: 'Short',
      medium: 'Medium',
      long: 'Detailed',
    },
    outputLangLabel: 'Response language',
    generate: 'Light the beacon',
    generating: 'Lighting up...',
    resultTitle: 'Result',
    keyTerms: 'Key terms',
    analogy: 'Analogy',
    readingLevel: 'Estimated reading level',
    oneLiner: 'In one line',
    copy: 'Copy',
    copied: 'Copied!',
    download: 'Download .txt',
    historyTitle: 'History',
    historyEmpty: 'No saved explanations yet.',
    clearHistory: 'Clear history',
    errorNoKey: 'Add your Groq API key above to generate an explanation.',
    errorNoText: 'Write or paste a text to simplify.',
    errorGeneric: 'Something got foggy along the way. Please try again.',
    footerNote: 'Lucidia runs on Groq and never stores your texts on any server.',
  },
};
