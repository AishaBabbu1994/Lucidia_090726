import { NextRequest, NextResponse } from 'next/server';
import type { SimplifyRequestBody } from '@/lib/types';

export const runtime = 'edge';

const LEVEL_DESCRIPTIONS: Record<string, string> = {
  child: 'a 6-9 year old child, with very simple words, short sentences, and a concrete everyday analogy',
  teen: 'a teenager with no specialized background, using relatable references',
  adult: 'an adult with no prior background on the topic, avoiding jargon',
  student: 'a university student from a different field, who is smart but unfamiliar with this specific domain',
  expert: 'an expert in the field who just wants a fast, precise refresher without basic definitions',
};

const TONE_DESCRIPTIONS: Record<string, string> = {
  neutral: 'neutral, clear and precise',
  warm: 'warm, friendly, like a patient mentor',
  playful: 'playful and lightly humorous, but still accurate',
  motivating: 'encouraging and motivating, celebrating small wins in understanding',
};

const LENGTH_DESCRIPTIONS: Record<string, string> = {
  short: 'very short, 2-3 sentences for the main explanation',
  medium: 'medium length, one solid paragraph of 4-6 sentences',
  long: 'detailed, 2-3 paragraphs covering nuance and edge cases',
};

export async function POST(req: NextRequest) {
  let body: SimplifyRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_body' }, { status: 400 });
  }

  const { apiKey, text, level, tone, length, outputLang } = body;

  if (!apiKey || typeof apiKey !== 'string') {
    return NextResponse.json({ error: 'missing_api_key' }, { status: 400 });
  }
  if (!text || typeof text !== 'string' || text.trim().length < 3) {
    return NextResponse.json({ error: 'missing_text' }, { status: 400 });
  }

  const languageInstruction =
    outputLang === 'en'
      ? 'Write the entire JSON response in English.'
      : 'Escribe toda la respuesta JSON en español.';

  const systemPrompt = `You are Lucidia, an explanation engine that rewrites dense, academic, technical or medical text into explanations tailored to a specific reader.

Target reader: ${LEVEL_DESCRIPTIONS[level] ?? LEVEL_DESCRIPTIONS.adult}
Tone: ${TONE_DESCRIPTIONS[tone] ?? TONE_DESCRIPTIONS.neutral}
Main explanation length: ${LENGTH_DESCRIPTIONS[length] ?? LENGTH_DESCRIPTIONS.medium}
${languageInstruction}

Respond ONLY with a single valid JSON object, no markdown fences, no preamble, matching exactly this shape:
{
  "titulo": string (a short clear title for the explanation),
  "explicacion": string (the main simplified explanation, respecting the requested length and tone),
  "analogia": string (one concrete analogy or metaphor that helps understanding, fitting the target reader),
  "terminos_clave": [{ "termino": string, "definicion": string }] (2 to 5 key terms from the original text, defined simply),
  "nivel_lectura_estimado": string (a short label estimating the resulting reading level, e.g. "Nivel primaria" or "Grade 4 reading level"),
  "resumen_una_frase": string (the whole idea compressed into a single sentence)
}`;

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.6,
        max_tokens: 1400,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: text.slice(0, 8000) },
        ],
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      let message = 'groq_error';
      try {
        const parsed = JSON.parse(errText);
        message = parsed?.error?.message || message;
      } catch {
        /* ignore parse error */
      }
      return NextResponse.json({ error: message }, { status: groqRes.status });
    }

    const data = await groqRes.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: 'empty_response' }, { status: 502 });
    }

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      return NextResponse.json({ error: 'malformed_json' }, { status: 502 });
    }

    return NextResponse.json(parsed);
  } catch (err) {
    return NextResponse.json({ error: 'network_error' }, { status: 500 });
  }
}
