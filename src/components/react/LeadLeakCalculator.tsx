import { useId, useState } from 'react';

const kes = (n: number) => 'KES ' + Math.round(n).toLocaleString('en-KE');

type Field = { key: 'enq' | 'fast' | 'close' | 'deal'; label: string; min: number; max: number; step: number; fmt: (n: number) => string };
const FIELDS: Field[] = [
  { key: 'enq', label: 'Enquiries per month', min: 10, max: 2000, step: 10, fmt: (n) => n.toLocaleString('en-KE') },
  { key: 'fast', label: 'Answered within an hour', min: 0, max: 100, step: 5, fmt: (n) => `${n}%` },
  { key: 'close', label: 'Enquiries that become clients', min: 1, max: 60, step: 1, fmt: (n) => `${n}%` },
  { key: 'deal', label: 'Average value of a new client', min: 5000, max: 2000000, step: 5000, fmt: kes },
];

/**
 * "What are slow replies costing you?" Assumes an enquiry answered late
 * converts half as often as one answered within the hour.
 */
export default function LeadLeakCalculator() {
  const id = useId();
  const [v, setV] = useState({ enq: 120, fast: 40, close: 15, deal: 150000 });
  const late = v.enq * (1 - v.fast / 100);
  const lostClients = (late * v.close) / 100 / 2;
  const lost = lostClients * v.deal;

  return (
    <div className="grid gap-6 rounded-[28px] bg-white p-[clamp(20px,3vw,36px)] md:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-5">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <label htmlFor={`${id}-${f.key}`} className="text-sm font-semibold">{f.label}</label>
              <output htmlFor={`${id}-${f.key}`} className="text-sm font-semibold text-violet">{f.fmt(v[f.key])}</output>
            </div>
            <input
              id={`${id}-${f.key}`}
              type="range"
              min={f.min}
              max={f.max}
              step={f.step}
              value={v[f.key]}
              onChange={(e) => setV({ ...v, [f.key]: Number(e.target.value) })}
              className="h-7 w-full cursor-pointer accent-violet"
            />
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-4 rounded-[22px] bg-ink p-6 text-white" aria-live="polite">
        <div>
          <p className="text-sm text-white/70">Revenue lost to slow replies each month</p>
          <p className="mt-2 text-[clamp(32px,4vw,44px)] leading-none font-medium text-lilac">{kes(lost)}</p>
          <p className="mt-2 text-sm text-white/70">{kes(lost * 12)} a year</p>
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div><dt className="text-white/60">Replied to late</dt><dd className="text-lg font-semibold">{Math.round(late)}</dd></div>
          <div><dt className="text-white/60">Clients lost</dt><dd className="text-lg font-semibold">{lostClients.toFixed(1)}</dd></div>
        </dl>
        <p className="text-xs text-white/60">Estimate only. Assumes late replies convert half as often.</p>
        <a href="/contact" className="btn-light justify-center">Fix my first hour →</a>
      </div>
    </div>
  );
}
