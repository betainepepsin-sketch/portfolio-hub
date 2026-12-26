import { useState } from 'react';
import { StationCard } from './components/StationCard';
import { STATIONS, type StationItem } from './data/stations';

export function App() {
  const [activeStation, setActiveStation] = useState<StationItem>(STATIONS[0]);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100">
      <header className="border-b border-slate-800/90 bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
              Portfolio Hub · 7-Station Console
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">作品集總站控制台</h1>
          </div>
          <p className="text-xs text-slate-400">Cloudflare Pages 靜態外殼 · 無搜尋框架構</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-300">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-sky-400">{activeStation.shortLabel}</span>
              <span className="mx-2 text-slate-600">/</span>
              <strong className="text-slate-100">{activeStation.title}</strong>
            </div>
            <span className="text-xs text-slate-400">模式：{activeStation.deliveryMode}</span>
          </div>
          <p className="mt-2 text-slate-400">{activeStation.summary}</p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATIONS.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              onSelect={setActiveStation}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;