'use client';

import { useEffect, useState } from 'react';
import { dict, Lang } from '@/lib/i18n';
import type {
  Level,
  Tone,
  Length,
  OutputLang,
  SimplifyResult,
  HistoryEntry,
} from '@/lib/types';
import Beacon from '@/components/Beacon';
import ApiKeyBar from '@/components/ApiKeyBar';
import ResultPanel from '@/components/ResultPanel';
import HistoryPanel from '@/components/HistoryPanel';

const LS_KEY_API = 'lucidia_api_key';
const LS_KEY_HISTORY = 'lucidia_history';
const LS_KEY_LANG = 'lucidia_lang';

export default function Home() {
  const [uiLang, setUiLang] = useState<Lang>('es');
  const t = dict[uiLang];

  const [apiKey, setApiKey] = useState('');
  const [text, setText] = useState('');
  const [level, setLevel] = useState<Level>('adult');
  const [tone, setTone] = useState<Tone>('neutral');
  const [length, setLength] = useState<Length>('medium');
  const [outputLang, setOutputLang] = useState<OutputLang>('es');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<SimplifyResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setApiKey(localStorage.getItem(LS_KEY_API) || '');
    const storedLang = localStorage.getItem(LS_KEY_LANG) as Lang | null;
    if (storedLang === 'es' || storedLang === 'en') setUiLang(storedLang);
    const storedHistory = localStorage.getItem(LS_KEY_HISTORY);
    if (storedHistory) {
      try {
        setHistory(JSON.parse(storedHistory));
      } catch {
        /* ignore */
      }
    }
  }, []);

  function saveApiKey(key: string) {
    setApiKey(key);
    localStorage.setItem(LS_KEY_API, key);
  }

  function toggleLang() {
    const next: Lang = uiLang === 'es' ? 'en' : 'es';
    setUiLang(next);
    localStorage.setItem(LS_KEY_LANG, next);
  }

  function persistHistory(next: HistoryEntry[]) {
    setHistory(next);
    localStorage.setItem(LS_KEY_HISTORY, JSON.stringify(next.slice(0, 20)));
  }

  async function handleGenerate() {
    setError('');
    if (!apiKey) {
      setError(t.errorNoKey);
      return;
    }
    if (!text || text.trim().length < 3) {
      setError(t.errorNoText);
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey, text, level, tone, length, outputLang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(typeof data?.error === 'string' ? data.error : t.errorGeneric);
        return;
      }
      setResult(data);
      const entry: HistoryEntry = {
        ...data,
        id: `${Date.now()}`,
        createdAt: Date.now(),
        sourceText: text,
      };
      persistHistory([entry, ...history]);
    } catch {
      setError(t.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  function handleSelectHistory(entry: HistoryEntry) {
    setResult(entry);
    setText(entry.sourceText);
  }

  function handleClearHistory() {
    persistHistory([]);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-950">
      <Beacon active={loading} />

      <div className="relative mx-auto max-w-4xl px-5 py-14 sm:py-20">
        <header className="mb-10 flex items-start justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-fog-400">Lucidia</p>
            <h1 className="font-display text-4xl italic leading-tight text-fog-200 sm:text-5xl">
              {t.tagline}
            </h1>
          </div>
          <button
            onClick={toggleLang}
            className="mt-1 shrink-0 rounded-full border border-ink-600 px-3 py-1.5 text-xs font-medium text-fog-300 transition hover:border-beacon-500 hover:text-beacon-300"
          >
            {uiLang === 'es' ? 'EN' : 'ES'}
          </button>
        </header>

        <p className="mb-10 max-w-xl text-sm leading-relaxed text-fog-300 sm:text-base">
          {t.heroLead}
        </p>

        <div className="mb-6">
          <ApiKeyBar t={t} apiKey={apiKey} onSave={saveApiKey} />
        </div>

        <div className="mb-6 rounded-2xl border border-ink-600/70 bg-ink-900/60 p-5 backdrop-blur-sm sm:p-7">
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-fog-400">
            {t.inputLabel}
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.inputPlaceholder}
            rows={7}
            className="w-full resize-y rounded-xl border border-ink-600 bg-ink-950/80 px-4 py-3 text-sm leading-relaxed text-fog-200 placeholder:text-fog-400/40 focus:border-beacon-500 focus:outline-none focus:ring-1 focus:ring-beacon-500"
          />

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label={t.levelLabel}>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as Level)}
                className="select"
              >
                {Object.entries(t.levels).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t.toneLabel}>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as Tone)}
                className="select"
              >
                {Object.entries(t.tones).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t.lengthLabel}>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value as Length)}
                className="select"
              >
                {Object.entries(t.lengths).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t.outputLangLabel}>
              <select
                value={outputLang}
                onChange={(e) => setOutputLang(e.target.value as OutputLang)}
                className="select"
              >
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </Field>
          </div>

          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-beacon-500 py-3.5 text-sm font-semibold tracking-wide text-ink-950 shadow-glow transition hover:bg-beacon-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
          >
            {loading ? t.generating : t.generate}
          </button>
        </div>

        {result && (
          <div className="mb-6">
            <ResultPanel t={t} result={result} />
          </div>
        )}

        <HistoryPanel t={t} history={history} onSelect={handleSelectHistory} onClear={handleClearHistory} />

        <footer className="mt-14 text-center text-xs text-fog-400/60">{t.footerNote}</footer>
      </div>

      <style jsx global>{`
        .select {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #22304a;
          background: rgba(7, 11, 20, 0.8);
          padding: 0.6rem 0.9rem;
          font-size: 0.875rem;
          color: #cbd8e6;
        }
        .select:focus {
          outline: none;
          border-color: #e8a23d;
          box-shadow: 0 0 0 1px #e8a23d;
        }
      `}</style>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-fog-400">
        {label}
      </label>
      {children}
    </div>
  );
}
