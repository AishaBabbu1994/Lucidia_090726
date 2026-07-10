'use client';

import { useState } from 'react';
import type { Dict } from '@/lib/i18n';

export default function ApiKeyBar({
  t,
  apiKey,
  onSave,
}: {
  t: Dict;
  apiKey: string;
  onSave: (key: string) => void;
}) {
  const [value, setValue] = useState(apiKey);
  const [savedFlash, setSavedFlash] = useState(false);

  function handleSave() {
    onSave(value.trim());
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1500);
  }

  return (
    <div className="rounded-2xl border border-ink-600/70 bg-ink-900/60 p-4 backdrop-blur-sm sm:p-5">
      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-fog-400">
        {t.apiKeyLabel}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t.apiKeyPlaceholder}
          className="flex-1 rounded-xl border border-ink-600 bg-ink-950/80 px-4 py-2.5 font-mono text-sm text-fog-200 placeholder:text-fog-400/50 focus:border-beacon-500 focus:outline-none focus:ring-1 focus:ring-beacon-500"
        />
        <button
          onClick={handleSave}
          className="whitespace-nowrap rounded-xl bg-beacon-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-beacon-400 active:scale-[0.98]"
        >
          {savedFlash ? '✓' : t.apiKeySave}
        </button>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-fog-400/80">
        {t.apiKeyHelp}{' '}
        <a
          href="https://console.groq.com/keys"
          target="_blank"
          rel="noreferrer"
          className="text-beacon-400 underline decoration-beacon-500/40 underline-offset-2 hover:text-beacon-300"
        >
          {t.apiKeyGetOne}
        </a>
      </p>
    </div>
  );
}
