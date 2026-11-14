import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

/**
 * "See what happens after someone enquires" — Visit → Enquire → Follow up → Book.
 * Accessible tabs (WAI-ARIA tabs pattern, as in Radix Tabs): arrow keys, Home and End move between
 * steps; the first step renders on the server so it shows before hydration. No autoplay.
 * Everything here is an illustrative example with a fictional bank and customer.
 */

const STEPS = [
  { id: 'visit', label: 'Visit', title: 'A prospective customer arrives from a campaign',
    body: 'Wanjiru runs a growing trading business. She clicks Example Bank’s LinkedIn ad and lands on a business banking page built around one action: book a consultation. The campaign source is captured with her visit.' },
  { id: 'enquire', label: 'Enquire', title: 'Her enquiry lands in the team’s lead queue',
    body: 'She requests a consultation in under a minute. The enquiry arrives in the queue with its source, so marketing knows which campaign produced it, and it is assigned to a relationship manager straight away.' },
  { id: 'follow', label: 'Follow up', title: 'An owner follows up, with reminders',
    body: 'David, the assigned relationship manager, gets an alert and calls back. Each step is logged against the enquiry, and a reminder is set in case the consultation is not confirmed.' },
  { id: 'book', label: 'Book', title: 'The confirmed consultation shows in the report',
    body: 'Once booked, the consultation is counted against the campaign that produced it. Marketing sees results by campaign; leadership sees the total of confirmed consultations.' },
];

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_24px_60px_-36px_rgba(20,7,90,.45)]">
      <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5 text-xs text-muted">
        <span className="flex gap-1" aria-hidden="true"><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /></span>
        <span className="truncate">{label}</span>
      </div>
      <div className="p-[clamp(16px,2.4vw,24px)]">{children}</div>
    </div>
  );
}

const Tag = ({ children, tone = 'mist' }: { children: ReactNode; tone?: 'mist' | 'green' | 'amber' }) => (
  <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${tone === 'green' ? 'bg-[#e3f5ea] text-[#17643a]' : tone === 'amber' ? 'bg-[#fdf1d8] text-[#7a4b00]' : 'bg-mist text-night'}`}>{children}</span>
);

function View({ step }: { step: number }) {
  if (step === 0)
    return (
      <Frame label="examplebank.co.ke/business/consultation">
        <div className="grid gap-5 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-semibold text-violet">Business banking</p>
            <p className="mt-1 text-xl leading-tight font-semibold">Talk to a relationship manager about your business account</p>
            <p className="mt-2 text-sm text-muted">Book a 30-minute consultation at a branch or by video.</p>
            <span className="mt-4 inline-block rounded-full bg-night px-4 py-2 text-sm font-semibold text-white">Book a consultation</span>
          </div>
          <dl className="grid content-start gap-2 rounded-xl bg-paper p-3 text-sm">
            <div><dt className="text-xs text-muted">Visitor source</dt><dd><Tag>LinkedIn · SME Growth campaign</Tag></dd></div>
            <div><dt className="text-xs text-muted">Landing page</dt><dd>/business/consultation</dd></div>
          </dl>
        </div>
      </Frame>
    );
  if (step === 1)
    return (
      <Frame label="Lead queue · Business banking">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Lead queue</caption>
          <thead className="text-xs text-muted"><tr><th className="pb-2 font-medium">Enquiry</th><th className="pb-2 font-medium">Source</th><th className="hidden pb-2 font-medium sm:table-cell">Owner</th><th className="pb-2 font-medium">Status</th></tr></thead>
          <tbody className="divide-y divide-line">
            <tr className="bg-mist/60"><td className="py-2.5 pr-2"><strong>Wanjiru K.</strong><br /><span className="text-muted">Kilele Traders</span></td><td className="pr-2">LinkedIn · SME Growth</td><td className="hidden pr-2 sm:table-cell">David O.</td><td><Tag>New</Tag></td></tr>
            <tr><td className="py-2.5 pr-2">Otieno M.<br /><span className="text-muted">Lakeside Logistics</span></td><td className="pr-2">Google · Business accounts</td><td className="hidden pr-2 sm:table-cell">Grace N.</td><td><Tag tone="amber">Contacted</Tag></td></tr>
            <tr><td className="py-2.5 pr-2">Achieng A.<br /><span className="text-muted">Mto Studio</span></td><td className="pr-2">Email · Existing customers</td><td className="hidden pr-2 sm:table-cell">David O.</td><td><Tag tone="green">Booked</Tag></td></tr>
          </tbody>
        </table>
        <p className="mt-3 text-sm sm:hidden">Owner of Wanjiru’s enquiry: <strong>David O.</strong></p>
      </Frame>
    );
  if (step === 2)
    return (
      <Frame label="Enquiry · Wanjiru K., Kilele Traders">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm"><span>Owner <strong>David O.</strong>, Relationship manager</span><Tag tone="amber">Contacted</Tag></div>
        <ol className="relative space-y-3 border-l-2 border-line pl-4 text-sm">
          <li><span className="text-muted">09:14</span> Enquiry received · source LinkedIn · SME Growth</li>
          <li><span className="text-muted">09:14</span> Assigned to David O. and alert sent</li>
          <li><span className="text-muted">09:31</span> Call made · consultation times offered</li>
          <li><span className="text-muted">Tomorrow</span> Reminder if the consultation is not confirmed</li>
        </ol>
      </Frame>
    );
  return (
    <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
      <Frame label="Marketing view · results by campaign">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Enquiries and confirmed consultations by campaign</caption>
          <thead className="text-xs text-muted"><tr><th className="pb-2 font-medium">Campaign</th><th className="pb-2 text-right font-medium">Enquiries</th><th className="pb-2 text-right font-medium">Confirmed</th></tr></thead>
          <tbody className="divide-y divide-line">
            <tr className="bg-mist/60"><td className="py-2">LinkedIn · SME Growth</td><td className="text-right">24</td><td className="text-right font-semibold">9</td></tr>
            <tr><td className="py-2">Google · Business accounts</td><td className="text-right">18</td><td className="text-right font-semibold">5</td></tr>
            <tr><td className="py-2">Email · Existing customers</td><td className="text-right">7</td><td className="text-right font-semibold">4</td></tr>
          </tbody>
        </table>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">Wanjiru K. · Thu 10:00 · Westlands branch <Tag tone="green">Confirmed</Tag></p>
      </Frame>
      <Frame label="Leadership view · this month">
        <p className="text-sm text-muted">Confirmed consultations</p>
        <p className="mt-1 text-5xl font-medium tracking-[-0.04em] text-night">18</p>
        <p className="mt-2 text-sm text-muted">from 49 enquiries across 3 campaigns</p>
      </Frame>
    </div>
  );
}

export default function Walkthrough() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function go(i: number) {
    const n = (i + STEPS.length) % STEPS.length;
    setActive(n);
    tabs.current[n]?.focus();
  }
  function onKey(e: KeyboardEvent) {
    const keys: Record<string, () => void> = {
      ArrowRight: () => go(active + 1), ArrowDown: () => go(active + 1),
      ArrowLeft: () => go(active - 1), ArrowUp: () => go(active - 1),
      Home: () => go(0), End: () => go(STEPS.length - 1),
    };
    if (keys[e.key]) { e.preventDefault(); keys[e.key](); }
  }

  const s = STEPS[active];
  return (
    <div>
      <div role="tablist" aria-label="Enquiry journey" onKeyDown={onKey} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STEPS.map((t, i) => (
          <button key={t.id} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`wt-tab-${t.id}`} aria-controls={`wt-panel-${t.id}`}
            aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
            className={`flex min-h-14 items-center gap-3 rounded-2xl border px-4 text-left text-[15px] font-semibold transition-colors ${i === active ? 'border-night bg-night text-white' : 'border-line bg-white text-ink hover:border-violet'}`}>
            <span className={`grid size-7 flex-none place-items-center rounded-full text-xs ${i === active ? 'bg-lilac text-night' : 'bg-mist text-night'}`}>{i + 1}</span>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`wt-panel-${s.id}`} aria-labelledby={`wt-tab-${s.id}`} tabIndex={0}
        className="mt-5 grid items-start gap-6 rounded-[28px] bg-paper p-[clamp(16px,3vw,32px)] lg:grid-cols-[0.8fr_1.4fr]">
        <div className="lg:pt-2">
          <p className="mb-2 text-sm font-semibold text-violet">Step {active + 1} of 4 · {s.label}</p>
          <h3 className="mb-3 text-[clamp(22px,2.4vw,28px)] leading-tight font-medium tracking-[-0.02em]">{s.title}</h3>
          <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
          <div className="mt-5 flex gap-2">
            <button type="button" onClick={() => setActive(Math.max(0, active - 1))} disabled={active === 0} className="btn min-h-10 border border-line bg-white px-4 text-ink disabled:opacity-40">Back</button>
            <button type="button" onClick={() => setActive(Math.min(3, active + 1))} disabled={active === 3} className="btn min-h-10 bg-night px-4 text-white hover:text-white disabled:opacity-40">Next step</button>
          </div>
        </div>
        <View step={active} />
      </div>
      <p className="mt-3 text-sm text-muted"><strong className="font-semibold text-ink">Illustrative example.</strong> Example Bank, its customers and all figures are fictional.</p>
    </div>
  );
}
