import type { StationItem } from '../data/stations';

interface StationCardProps {
  station: StationItem;
  onSelect: (station: StationItem) => void;
}

export function StationCard({ station, onSelect }: StationCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-slate-600">
      <div className="space-y-3">
        <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
          <img
            src={station.image}
            alt={station.title}
            className="h-36 w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
          <span className="font-mono text-sky-400">{station.shortLabel}</span>
          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
            {station.statusNote}
          </span>
        </div>

        <div>
          <h2 className="text-base font-semibold text-slate-100">{station.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">{station.summary}</p>
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {station.highlights.map((item) => (
            <li
              key={item}
              className="rounded border border-slate-800 bg-slate-950/80 px-2 py-0.5 text-xs text-slate-300"
            >
              {item}
            </li>
          ))}
        </ul>

        {station.futureRoadmap && (
          <p className="text-xs text-amber-300/90">路線：{station.futureRoadmap}</p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
        {station.url ? (
          <a
            href={station.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
          >
            {station.actionLabel}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onSelect(station)}
            className="inline-flex items-center justify-center rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-slate-700"
          >
            {station.actionLabel}
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelect(station)}
          className="text-xs text-slate-400 hover:text-slate-200"
        >
          檢視規格
        </button>
      </div>
    </article>
  );
}