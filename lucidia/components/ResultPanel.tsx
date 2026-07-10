'use client';

import { useState } from 'react';
import type { Dict } from '@/lib/i18n';
import type { SimplifyResult } from '@/lib/types';

export default function ResultPanel({ t, result }: { t: Dict; result: SimplifyResult }) {
  const [copied, setCopied] = useState(false);

  const plainText = [
    result.titulo,
    '',
    result.explicacion,
    '',
    `${t.analogy}: ${result.analogia}`,
    '',
    `${t.keyTerms}:`,
    ...result.terminos_clave.map((k) => `- ${k.termino}: ${k.definicion}`),
    '',
    `${t.readingLevel}: ${result.nivel_lectura_estimado}`,
    `${t.oneLiner}: ${result.resumen_una_frase}`,
  ].join('\n');

  function handleCopy() {
    navigator.clipboard.writeText(plainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function handleDownload() {
    const blob = new Blob([plainText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.titulo.slice(0, 40).replace(/\s+/g, '_') || 'lucidia'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="animate-rise rounded-2xl border border-ink-600/70 bg-ink-900/70 p-6 backdrop-blur-sm sm:p-8">
      <div className="mb-5 flex items-start justify-between gap-4">
        <h3 className="font-display text-2xl italic text-beacon-300 sm:text-3xl">{result.titulo}</h3>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={handleCopy}
            className="rounded-lg border border-ink-600 px-3 py-1.5 text-xs font-medium text-fog-300 transition hover:border-beacon-500 hover:text-beacon-300"
          >
            {copied ? t.copied : t.copy}
          </button>
          <button
            onClick={handleDownload}
            className="rounded-lg border border-ink-600 px-3 py-1.5 text-xs font-medium text-fog-300 transition hover:border-beacon-500 hover:text-beacon-300"
          >
            {t.download}
          </button>
        </div>
      </div>

      <p className="whitespace-pre-line text-[15px] leading-relaxed text-fog-200 sm:text-base">
        {result.explicacion}
      </p>

      <div className="mt-6 rounded-xl border border-beacon-500/25 bg-beacon-500/5 p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-beacon-400">{t.analogy}</p>
        <p className="text-sm italic text-fog-200">{result.analogia}</p>
      </div>

      {result.terminos_clave?.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-fog-400">{t.keyTerms}</p>
          <dl className="grid gap-3 sm:grid-cols-2">
            {result.terminos_clave.map((k, i) => (
              <div key={i} className="rounded-lg border border-ink-600/60 bg-ink-950/40 p-3">
                <dt className="text-sm font-semibold text-beacon-300">{k.termino}</dt>
                <dd className="mt-0.5 text-sm text-fog-300">{k.definicion}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-2 border-t border-ink-600/60 pt-4 text-xs text-fog-400 sm:flex-row sm:justify-between">
        <span>
          {t.readingLevel}: <span className="text-fog-200">{result.nivel_lectura_estimado}</span>
        </span>
        <span className="italic">"{result.resumen_una_frase}"</span>
      </div>
    </div>
  );
}
