import { useMemo, useState } from 'react';

export type WorkItem = {
  slug: string; img: string; sector: string; client: string; scope: string; metricN?: string; metricL?: string;
};

/** Case-study grid with a sector filter. Rendered on the server, then made interactive in the browser. */
export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const sectors = useMemo(() => ['All', ...Array.from(new Set(items.map((i) => i.sector)))], [items]);
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? items : items.filter((i) => i.sector === active);

  return (
    <div>
      <div role="group" aria-label="Filter work by sector" className="mb-8 flex flex-wrap gap-2">
        {sectors.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={active === s}
            onClick={() => setActive(s)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition ${
              active === s ? 'border-violet bg-violet text-white' : 'border-line bg-white text-ink hover:border-violet'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
        {shown.map((c) => (
          <article key={c.slug} className="card group flex flex-col overflow-hidden">
            <a href={`/work/${c.slug}`} className="block aspect-video overflow-hidden bg-mist" tabIndex={-1} aria-hidden="true">
              <img src={c.img} alt="" loading="lazy" decoding="async" className="size-full object-cover transition duration-500 group-hover:scale-[1.04]" />
            </a>
            <div className="flex flex-1 flex-col gap-2.5 p-6">
              <p className="text-xs font-semibold text-violet">{c.sector}</p>
              <h2 className="text-xl font-semibold tracking-tight">
                <a href={`/work/${c.slug}`} className="text-ink hover:text-violet">{c.client}</a>
              </h2>
              <p className="flex-1 text-[15px] leading-relaxed text-muted">{c.scope}</p>
              {c.metricN && (
                <p className="mt-1 text-sm"><strong className="text-lg text-night">{c.metricN}</strong> <span className="text-muted">{c.metricL}</span></p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
