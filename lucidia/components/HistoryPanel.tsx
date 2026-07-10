'use client';

import type { Dict } from '@/lib/i18n';
import type { HistoryEntry } from '@/lib/types';

export default function HistoryPanel({
  t,
  history,
  onSelect,
  onClear,
}: {
  t: Dict;
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}) {
  return (
    <div className="rounded-2xl border border-ink-600/70 bg-ink-900/50 p-5">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-fog-400">{t.historyTitle}</h4>
        {history.length > 0 && (
          <button onClick={onClear} className="text-xs text-fog-400 underline hover:text-beacon-400">
            {t.clearHistory}
          </button>
        )}
      </div>
      {history.length === 0 ? (
        <p className="text-sm text-fog-400/70">{t.historyEmpty}</p>
      ) : (
        <ul className="scrollbar-thin max-h-72 space-y-2 overflow-y-auto pr-1">
          {history.map((entry) => (
            <li key={entry.id}>
              <button
                onClick={() => onSelect(entry)}
                className="w-full rounded-lg border border-ink-600/60 bg-ink-950/40 p-3 text-left transition hover:border-beacon-500/60"
              >
                <p className="truncate text-sm font-medium text-fog-200">{entry.titulo}</p>
                <p className="mt-0.5 truncate text-xs text-fog-400">
                  {new Date(entry.createdAt).toLocaleString()}
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
