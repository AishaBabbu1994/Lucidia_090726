'use client';

export default function Beacon({ active }: { active: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="fog-layer animate-drift" />
      <div
        className={`beam origin-top ${active ? 'animate-sweep' : ''}`}
        style={{ opacity: active ? 0.9 : 0.35 }}
      />
      <div
        className="absolute left-1/2 top-[7%] h-3 w-3 -translate-x-1/2 rounded-full bg-beacon-400 shadow-glow"
        style={{ animation: active ? 'blink 1.4s ease-in-out infinite' : undefined }}
      />
    </div>
  );
}
