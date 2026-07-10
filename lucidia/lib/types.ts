export type Level = 'child' | 'teen' | 'adult' | 'student' | 'expert';
export type Tone = 'neutral' | 'warm' | 'playful' | 'motivating';
export type Length = 'short' | 'medium' | 'long';
export type OutputLang = 'es' | 'en';

export interface SimplifyRequestBody {
  apiKey: string;
  text: string;
  level: Level;
  tone: Tone;
  length: Length;
  outputLang: OutputLang;
}

export interface KeyTerm {
  termino: string;
  definicion: string;
}

export interface SimplifyResult {
  titulo: string;
  explicacion: string;
  analogia: string;
  terminos_clave: KeyTerm[];
  nivel_lectura_estimado: string;
  resumen_una_frase: string;
}

export interface HistoryEntry extends SimplifyResult {
  id: string;
  createdAt: number;
  sourceText: string;
}
