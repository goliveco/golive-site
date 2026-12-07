import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';

/**
 * Website planning call booking card: month calendar, time slots, then contact details.
 *
 * Availability rules mirror the Google Calendar booking page ("Website planning call"):
 * Monday to Friday, 9:00–17:00 East Africa Time (UTC+3, no daylight saving), 30-minute calls,
 * at least 24 hours' notice, up to 60 days ahead.
 *
 * Today this sends a booking request (FormSubmit → info@golive.co.ke, cc the directors) and the team
 * confirms with a Calendar invite. To book instantly against real free/busy times, add an API that
 * returns busy ranges and creates the event, then pass `busyUrl` / `bookUrl`.
 */

type Props = {
  email: string;
  cc: string[];
  subject?: string;
  sector?: string;
  host?: string;
  bookingUrl?: string;
};

type Step = 'pick' | 'details' | 'sent';
type Errors = Partial<Record<'Name' | 'Email' | 'Organisation', string>>;

declare global {
  interface Window {
    golive?: { attribution: () => Record<string, string>; track: (e: string, d?: object, once?: string) => void };
  }
}

const EAT = 3; // hours ahead of UTC
const OPEN = 9;
const CLOSE = 17;
const STEP_MIN = 30;
const NOTICE_H = 24;
const AHEAD_DAYS = 60;
const DAY = 86_400_000;
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SECTORS = ['NGO or charity', 'Education', 'Hospital or clinic', 'Bank, SACCO or insurer', 'Business', 'Other'];

/** A calendar day in East Africa Time, as y/m/d numbers. */
type Ymd = { y: number; m: number; d: number };
const eatNow = () => new Date(Date.now() + EAT * 3_600_000); // read with getUTC* to get EAT parts
const ymdOf = (eat: Date): Ymd => ({ y: eat.getUTCFullYear(), m: eat.getUTCMonth(), d: eat.getUTCDate() });
const key = (a: Ymd) => `${a.y}-${a.m}-${a.d}`;
const slotUtc = (a: Ymd, minutes: number) => Date.UTC(a.y, a.m, a.d, 0, minutes) - EAT * 3_600_000;
const weekday = (a: Ymd) => (new Date(Date.UTC(a.y, a.m, a.d)).getUTCDay() + 6) % 7; // 0 = Monday

function slotsFor(day: Ymd, now: number): number[] {
  if (weekday(day) > 4) return [];
  const out: number[] = [];
  for (let min = OPEN * 60; min + STEP_MIN <= CLOSE * 60; min += STEP_MIN) {
    const t = slotUtc(day, min);
    if (t >= now + NOTICE_H * 3_600_000 && t <= now + AHEAD_DAYS * DAY) out.push(t);
  }
  return out;
}

const fmt = (t: number, opts: Intl.DateTimeFormatOptions, tz = 'Africa/Nairobi') =>
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...opts }).format(new Date(t));
const time = (t: number, tz?: string) => fmt(t, { hour: 'numeric', minute: '2-digit', hour12: true }, tz).replace(' ', '').toLowerCase();
const longDate = (t: number) => fmt(t, { weekday: 'long', day: 'numeric', month: 'long' });

export default function BookingPicker({ email, cc, subject, sector = '', host = 'Lincoln', bookingUrl }: Props) {
  const [now] = useState(() => Date.now());
  const today = ymdOf(eatNow());
  const [view, setView] = useState({ y: today.y, m: today.m });
  const [day, setDay] = useState<Ymd | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [step, setStep] = useState<Step>('pick');
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [attr, setAttr] = useState<Record<string, string>>({});
  const [tz, setTz] = useState('Africa/Nairobi');
  const started = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setAttr(window.golive?.attribution() ?? {});
    try { setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Nairobi'); } catch { /* keep EAT */ }
  }, []);
  useEffect(() => { if (step !== 'pick') heading.current?.focus(); }, [step]);

  // First day with a free slot: preselect it so visitors see times straight away.
  useEffect(() => {
    for (let i = 0; i <= AHEAD_DAYS; i++) {
      const d = ymdOf(new Date(Date.UTC(today.y, today.m, today.d) + i * DAY));
      if (slotsFor(d, now).length) { setDay(d); setView({ y: d.y, m: d.m }); break; }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cells = useMemo(() => {
    const first = { y: view.y, m: view.m, d: 1 };
    const lead = weekday(first);
    const len = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    return [...Array(lead).fill(null), ...Array.from({ length: len }, (_, i) => ({ y: view.y, m: view.m, d: i + 1 }))] as (Ymd | null)[];
  }, [view]);

  const slots = day ? slotsFor(day, now) : [];
  const monthLabel = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(view.y, view.m, 1)));
  const firstMonth = view.y === today.y && view.m === today.m;
  const lastDay = ymdOf(new Date(Date.UTC(today.y, today.m, today.d) + AHEAD_DAYS * DAY));
  const lastMonth = view.y > lastDay.y || (view.y === lastDay.y && view.m >= lastDay.m);
  const abroad = tz !== 'Africa/Nairobi' && slot !== null && time(slot) !== time(slot, tz);
  const summary = slot !== null ? `${longDate(slot)}, ${time(slot)}–${time(slot + STEP_MIN * 60_000)} EAT` : null;

  function moveMonth(delta: number) {
    const d = new Date(Date.UTC(view.y, view.m + delta, 1));
    setView({ y: d.getUTCFullYear(), m: d.getUTCMonth() });
  }

  function pickDay(d: Ymd) {
    setDay(d);
    setSlot(null);
    window.golive?.track('booking_day_selected', { form: 'planning_call' });
  }

  function onStart() {
    if (started.current) return;
    started.current = true;
    window.golive?.track('form_start', { form: 'planning_call', lead_ref: attr.lead_ref });
  }

  function validate(f: HTMLFormElement): Errors {
    const v = (n: string) => ((f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '').trim();
    const e: Errors = {};
    if (!v('Name')) e.Name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('Email'))) e.Email = 'Enter an email we can send the invite to.';
    if (!v('Organisation')) e.Organisation = 'Enter your organisation.';
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (sending || slot === null) return;
    const form = ev.currentTarget;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      (form.elements.namedItem(Object.keys(found)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setSending(true);
    setFailed(false);
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${email}`, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const body = await r.json().catch(() => ({}));
      if (!r.ok || String(body.success) === 'false') throw new Error(String(r.status));
      const { lead_ref, utm_source, utm_medium, utm_campaign } = attr;
      window.golive?.track('enquiry_submitted', { form: 'planning_call', lead_ref, utm_source, utm_medium, utm_campaign }, `sent-${lead_ref}`);
      setStep('sent');
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  const field = 'min-h-12 w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink';
  const border = (n: keyof Errors) => (errors[n] ? 'border-[#b42318]' : 'border-line');
  const err = (n: keyof Errors) => errors[n] && <p id={`bp-${n}-err`} className="mt-1 text-sm text-[#b42318]">{errors[n]}</p>;
  const a11y = (n: keyof Errors) => ({ 'aria-invalid': !!errors[n] || undefined, 'aria-describedby': errors[n] ? `bp-${n}-err` : undefined });

  return (
    <div className="overflow-hidden rounded-[24px] bg-white text-ink shadow-[0_30px_80px_-40px_rgba(4,2,26,.6)]">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-line px-[clamp(18px,3vw,28px)] py-5">
        <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-full border border-line">
          <svg viewBox="0 0 24 24" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        </span>
        <div className="min-w-0">
          <h3 ref={heading} tabIndex={-1} className="text-[17px] font-semibold outline-none">
            {step === 'pick' ? 'Website planning call' : step === 'details' ? 'Your details' : 'Request received'}
          </h3>
          <p className="text-[15px] text-muted">30 minutes · Google Meet · with {host}</p>
        </div>
        <ol aria-label="Booking steps" className="ml-auto hidden items-center gap-2 text-xs font-semibold sm:flex">
          {['Time', 'Details', 'Done'].map((s, i) => {
            const at = ['pick', 'details', 'sent'].indexOf(step);
            return (
              <li key={s} aria-current={at === i ? 'step' : undefined}
                className={`rounded-full px-3 py-1 ${i <= at ? 'bg-violet text-white' : 'bg-mist text-night'}`}>{i + 1}. {s}</li>
            );
          })}
        </ol>
      </div>

      {step === 'pick' && (
        <div className="grid md:grid-cols-[1.15fr_1fr]">
          {/* Calendar */}
          <div className="px-[clamp(14px,3vw,28px)] py-6 md:border-r md:border-line">
            <div className="mb-4 flex items-center justify-between">
              <button type="button" onClick={() => moveMonth(-1)} disabled={firstMonth} aria-label="Previous month"
                className="grid size-11 cursor-pointer place-items-center rounded-full text-muted hover:bg-mist disabled:cursor-default disabled:opacity-30">‹</button>
              <p className="text-[17px] font-semibold" aria-live="polite">{monthLabel}</p>
              <button type="button" onClick={() => moveMonth(1)} disabled={lastMonth} aria-label="Next month"
                className="grid size-11 cursor-pointer place-items-center rounded-full text-muted hover:bg-mist disabled:cursor-default disabled:opacity-30">›</button>
            </div>
            <div className="grid grid-cols-7 gap-y-1 text-center">
              {WEEK.map((w) => <div key={w} aria-hidden="true" className="pb-2 text-sm text-muted">{w}</div>)}
              {cells.map((c, i) => {
                if (!c) return <div key={`e${i}`} />;
                const free = slotsFor(c, now).length > 0;
                const selected = day && key(day) === key(c);
                const isToday = key(c) === key(today);
                return (
                  <div key={key(c)} className="grid place-items-center py-0.5">
                    <button type="button" disabled={!free} onClick={() => pickDay(c)} aria-pressed={!!selected}
                      aria-label={`${new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(c.y, c.m, c.d)))}${free ? '' : ', unavailable'}`}
                      className={`grid size-10 place-items-center rounded-full text-[15px] transition sm:size-11
                        ${selected ? 'bg-violet font-semibold text-white' : free ? 'cursor-pointer bg-mist/70 font-medium text-night hover:bg-violet hover:text-white' : 'text-muted/40'}
                        ${isToday && !selected ? 'ring-1 ring-violet/40' : ''}`}>
                      {c.d}
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-muted">Weekdays, 9am to 5pm East Africa Time. Book at least a day ahead.</p>
          </div>

          {/* Times */}
          <div className="px-[clamp(14px,3vw,28px)] py-6">
            <p className="mb-1 text-[15px] font-semibold">{day ? new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(day.y, day.m, day.d))) : 'Choose a day'}</p>
            <p className="mb-4 text-sm text-muted">Times in East Africa Time (Nairobi){tz !== 'Africa/Nairobi' ? ` · your time zone: ${tz.replace(/_/g, ' ')}` : ''}</p>
            {day && slots.length > 0 ? (
              <div className="grid max-h-[340px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3" role="group" aria-label="Available times">
                {slots.map((t) => (
                  <button key={t} type="button" aria-pressed={slot === t} onClick={() => setSlot(t)}
                    className={`min-h-11 cursor-pointer rounded-xl border text-[15px] font-medium transition
                      ${slot === t ? 'border-violet bg-violet text-white' : 'border-line bg-white text-ink hover:border-violet hover:text-violet'}`}>
                    {time(t)}
                  </button>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-paper p-4 text-[15px] text-muted">Pick a highlighted day to see times.</p>
            )}
          </div>
        </div>
      )}

      {step === 'details' && slot !== null && (
        <form id="bp-form" action={`https://formsubmit.co/${email}`} method="POST" onSubmit={onSubmit} onFocus={onStart} noValidate
          className="grid gap-4 px-[clamp(18px,3vw,28px)] py-6 sm:grid-cols-2">
          <input type="hidden" name="_subject" value={`${subject ?? 'Website planning call request'}: ${summary}`} />
          <input type="hidden" name="_cc" value={cc.join(',')} />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <input type="hidden" name="Requested time (EAT)" value={summary ?? ''} />
          {abroad && <input type="hidden" name="Requested time (visitor)" value={`${time(slot, tz)} ${tz}`} />}
          {['lead_ref', 'utm_source', 'utm_medium', 'utm_campaign', 'landing_page', 'referrer'].map((k) => (
            <input key={k} type="hidden" name={k} value={attr[k] ?? ''} />
          ))}
          <div>
            <label htmlFor="bp-name" className="mb-1.5 block text-sm font-semibold">Name</label>
            <input id="bp-name" name="Name" autoComplete="name" className={`${field} ${border('Name')}`} {...a11y('Name')} />
            {err('Name')}
          </div>
          <div>
            <label htmlFor="bp-email" className="mb-1.5 block text-sm font-semibold">Email for the invite</label>
            <input id="bp-email" name="Email" type="email" autoComplete="email" className={`${field} ${border('Email')}`} {...a11y('Email')} />
            {err('Email')}
          </div>
          <div>
            <label htmlFor="bp-org" className="mb-1.5 block text-sm font-semibold">Organisation</label>
            <input id="bp-org" name="Organisation" autoComplete="organization" className={`${field} ${border('Organisation')}`} {...a11y('Organisation')} />
            {err('Organisation')}
          </div>
          <div>
            <label htmlFor="bp-sector" className="mb-1.5 block text-sm font-semibold">Sector</label>
            <select id="bp-sector" name="Sector" defaultValue={sector} className={`${field} border-line`}>
              <option value="">Choose one</option>
              {SECTORS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="bp-phone" className="mb-1.5 block text-sm font-semibold">Phone or WhatsApp <span className="font-normal text-muted">(optional)</span></label>
            <input id="bp-phone" name="Phone" type="tel" autoComplete="tel" className={`${field} border-line`} />
          </div>
          <div>
            <label htmlFor="bp-site" className="mb-1.5 block text-sm font-semibold">Current website <span className="font-normal text-muted">(optional)</span></label>
            <input id="bp-site" name="Website" type="url" inputMode="url" placeholder="https://" className={`${field} border-line`} />
          </div>
          <p className="text-xs text-muted sm:col-span-2">We use these details only to arrange and prepare for the call. <a href="/privacy">Privacy notice</a>.</p>
          <p role="alert" className="text-sm text-[#b42318] empty:hidden sm:col-span-2">
            {failed && `That didn’t send. Please try again, or email ${email}.`}
          </p>
        </form>
      )}

      {step === 'sent' && slot !== null && (
        <div role="status" className="px-[clamp(18px,3vw,28px)] py-8">
          <p className="text-2xl font-semibold">Thanks. Your time is requested.</p>
          <p className="mt-2 max-w-[34em] text-muted">
            {host} will confirm <strong className="text-ink">{summary}</strong> with a Google Calendar invite and Meet link within one working day.
          </p>
          {attr.lead_ref && <p className="mt-3 text-sm text-muted">Your reference: <strong className="text-ink">{attr.lead_ref}</strong></p>}
        </div>
      )}

      {/* Footer: summary and actions */}
      {step !== 'sent' && (
        <div className="flex flex-col gap-4 border-t border-line px-[clamp(18px,3vw,28px)] py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-muted" aria-live="polite">
            {summary ? <>Call: <span className="font-medium text-ink">{summary}</span>{abroad && slot !== null && <> ({time(slot, tz)} your time)</>}</> : 'Choose a day and time.'}
          </p>
          <div className="flex gap-3">
            {step === 'details' && (
              <button key="back" type="button" onClick={() => { setErrors({}); setStep('pick'); }} className="btn min-h-12 cursor-pointer border border-line bg-white px-6 text-ink hover:border-ink">Back</button>
            )}
            {step === 'pick' ? (
              <button key="continue" type="button" disabled={slot === null} data-cta="booking_time_chosen"
                onClick={() => setStep('details')} className="btn-dark min-h-12 cursor-pointer px-7 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0">Continue</button>
            ) : (
              <button key="submit" type="submit" form="bp-form" disabled={sending} data-cta="booking_submit"
                className="btn-dark min-h-12 cursor-pointer px-7 disabled:opacity-60">{sending ? 'Sending…' : 'Request this time'}</button>
            )}
          </div>
        </div>
      )}

      {bookingUrl && step === 'pick' && (
        <p className="border-t border-line bg-paper px-[clamp(18px,3vw,28px)] py-3 text-sm text-muted">
          Prefer Google Calendar? <a href={bookingUrl} target="_blank" rel="noopener" data-cta="booking_open">Book on our Google booking page</a>
        </p>
      )}
    </div>
  );
}
