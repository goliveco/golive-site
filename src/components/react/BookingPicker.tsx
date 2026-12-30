import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ui } from '../../i18n/ui';
import { LANG_NAMES, type Lang } from '../../i18n/home';
import { sendLead, readContact, clearContact } from '../../lib';
import { valid, cleanPhone, NO_SITE } from '../../validate';

/**
 * Website planning call booking card, on one screen: day (month grid, or a day strip on phones), time and details, one button.
 *
 * Availability rules mirror the Google Calendar booking page ("Website planning call"):
 * Monday to Friday, 9:00–17:00 East Africa Time (UTC+3, no daylight saving), 30-minute calls,
 * at least 24 hours' notice, up to 60 days ahead.
 *
 * Today this sends a booking request (lead endpoint → "Golive website leads" Sheet + email to info@golive.co.ke, cc the directors) and the team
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
  /** Site language. Only a plain string crosses into the island (functions cannot be serialised); words are looked up here. */
  lang?: Lang;
};

type Step = 'form' | 'sent';
type Errors = Partial<Record<'Name' | 'Email' | 'Organisation' | 'Phone' | 'Website', string>>;

declare global {
  interface Window {
    golive?: { attribution: () => Record<string, string>; track: (e: string, d?: object, once?: string) => void; sendLead?: (url: string, fields: Record<string, string>) => Promise<unknown> };
  }
}

const EAT = 3; // hours ahead of UTC
const OPEN = 9;
const CLOSE = 17;
const STEP_MIN = 30;
const NOTICE_H = 24;
const AHEAD_DAYS = 60;
const DAY = 86_400_000;

/** A calendar day in East Africa Time, as y/m/d numbers. */
type Ymd = { y: number; m: number; d: number };
const eatNow = () => new Date(Date.now() + EAT * 3_600_000); // read with getUTC* to get EAT parts
const ymdOf = (eat: Date): Ymd => ({ y: eat.getUTCFullYear(), m: eat.getUTCMonth(), d: eat.getUTCDate() });
const key = (a: Ymd) => `${a.y}-${a.m}-${a.d}`;
const slotUtc = (a: Ymd, minutes: number) => Date.UTC(a.y, a.m, a.d, 0, minutes) - EAT * 3_600_000;
const weekday = (a: Ymd) => (new Date(Date.UTC(a.y, a.m, a.d)).getUTCDay() + 6) % 7; // 0 = Monday

/** Kenyan public holidays (observed dates). Eid dates are estimates until gazetted. Keep in step with FloatingUI.astro. */
const HOLIDAYS = new Set(['2026-12-25','2026-12-26','2027-01-01','2027-03-10','2027-03-26','2027-03-29','2027-05-01','2027-05-17','2027-06-01','2027-10-11','2027-10-20','2027-12-13','2027-12-25','2027-12-27']);
const iso = (a: Ymd) => `${a.y}-${String(a.m + 1).padStart(2, '0')}-${String(a.d).padStart(2, '0')}`;

function slotsFor(day: Ymd, now: number): number[] {
  if (weekday(day) > 4 || HOLIDAYS.has(iso(day))) return [];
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

export default function BookingPicker({ email, cc, subject, sector = '', host = 'Lincoln', bookingUrl, lang = 'en' }: Props) {
  const w = (ui[lang] ?? ui.en).booking;
  const language = LANG_NAMES[lang] ?? 'English';
  const dayName = (y: number, m: number, d: number) => new Intl.DateTimeFormat(w.locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m, d)));
  const [now] = useState(() => Date.now());
  const today = ymdOf(eatNow());
  const [view, setView] = useState({ y: today.y, m: today.m });
  const [day, setDay] = useState<Ymd | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [step, setStep] = useState<Step>('form');
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [fallback, setFallback] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [attr, setAttr] = useState<Record<string, string>>({});
  const [tz, setTz] = useState('Africa/Nairobi');
  const [noSite, setNoSite] = useState(false);
  const started = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [known, setKnown] = useState(false);

  useEffect(() => {
    setAttr(window.golive?.attribution() ?? {});
    try { setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Nairobi'); } catch { /* keep EAT */ }
  }, []);
  // Details already given in "See if you fit" are filled in, never over something the visitor has typed here.
  useEffect(() => {
    const c = readContact(), f = formRef.current;
    if (!c || !f) return;
    (['Name', 'Organisation', 'Email', 'Phone', 'Website'] as const).forEach((k) => {
      const i = f.elements.namedItem(k) as HTMLInputElement | null, v = c[k];
      if (!i || i.value || typeof v !== 'string' || !v) return;
      if (k === 'Website' && v === NO_SITE) setNoSite(true); else i.value = v;
    });
    setKnown(true);
  }, []);
  useEffect(() => {
    if (step === 'sent') heading.current?.focus();
  }, [step]);

  // A day chosen on the floating quick booking card (FloatingUI.astro) wins; it arrives in sessionStorage
  // (from another page, or before this card hydrated) or as a `golive:book-day` event (card already on screen).
  useEffect(() => {
    const use = (d: unknown) => {
      const v = d as Ymd | null;
      if (!v || typeof v.y !== 'number' || typeof v.m !== 'number' || typeof v.d !== 'number') return false;
      const free = slotsFor(v, now);
      if (!free.length) return false;
      setDay(v); setSlot(free[0]); setView({ y: v.y, m: v.m });
      try { sessionStorage.removeItem('golive-book-day'); } catch { /* private mode */ }
      return true;
    };
    const on = (e: Event) => { use((e as CustomEvent).detail); };
    document.addEventListener('golive:book-day', on);
    let stored: unknown = null;
    try { stored = JSON.parse(sessionStorage.getItem('golive-book-day') || 'null'); } catch { /* ignore */ }
    if (use(stored)) return () => document.removeEventListener('golive:book-day', on);
    for (let i = 0; i <= AHEAD_DAYS; i++) {
      const d = ymdOf(new Date(Date.UTC(today.y, today.m, today.d) + i * DAY));
      const free = slotsFor(d, now);
      if (free.length) { setDay(d); setSlot(free[0]); setView({ y: d.y, m: d.m }); break; }
    }
    return () => document.removeEventListener('golive:book-day', on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cells = useMemo(() => {
    const first = { y: view.y, m: view.m, d: 1 };
    const lead = weekday(first);
    const len = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    return [...Array(lead).fill(null), ...Array.from({ length: len }, (_, i) => ({ y: view.y, m: view.m, d: i + 1 }))] as (Ymd | null)[];
  }, [view]);

  const slots = day ? slotsFor(day, now) : [];
  const monthLabel = new Intl.DateTimeFormat(w.locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(view.y, view.m, 1)));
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
    setSlot(slotsFor(d, now)[0] ?? null); // first free time preselected, one tap less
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
    // Every field is required (Dec 2026): leads need a real name, organisation, email and phone to be followed up.
    if (!valid.name(v('Name'))) e.Name = w.errName;
    if (!valid.org(v('Organisation'))) e.Organisation = w.errOrg;
    if (!valid.email(v('Email'))) e.Email = w.errEmail;
    if (!valid.phone(v('Phone'))) e.Phone = w.errPhone;
    if (!noSite && !valid.site(v('Website'))) e.Website = w.errSite;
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
      // Fill ad-source fields at send time too, in case this card loaded before analytics.js (e.g. a visit straight to #book).
      const fd = new FormData(form);
      fd.set('Phone', cleanPhone(String(fd.get('Phone') ?? '')));
      if (noSite) fd.set('Website', NO_SITE);
      const now = window.golive?.attribution() ?? {};
      Object.entries(now).forEach(([k, v]) => { if (v && !fd.get(k)) fd.set(k, v); });
      await sendLead(fd);
      const { lead_ref, utm_source, utm_medium, utm_campaign } = { ...now, ...attr };
      window.golive?.track('enquiry_submitted', { form: 'planning_call', lead_ref, utm_source, utm_medium, utm_campaign }, `sent-${lead_ref}`);
      clearContact();
      setStep('sent');
    } catch {
      // Sending service unreachable: hand the visitor a prefilled email so the request still reaches us.
      const fd = new FormData(form);
      const lines = ['Name', 'Organisation', 'Email', 'Phone', 'Website', 'Sector'].map((k) => [k, String(fd.get(k) ?? '').trim()]).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
      setFallback(`mailto:${email}?cc=${encodeURIComponent(cc.join(','))}&subject=${encodeURIComponent(`[Golive lead] ${subject ?? 'Website planning call request'}: ${summary}`)}&body=${encodeURIComponent(`Please book my website planning call.\n\nRequested time: ${summary}\n${lines.join('\n')}`)}`);
      window.golive?.track('form_send_failed', { form: 'planning_call' });
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  const field = 'h-11 w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink';
  const border = (n: keyof Errors) => (errors[n] ? 'border-[#b42318]' : 'border-line');
  const err = (n: keyof Errors) => errors[n] && <p id={`bp-${n}-err`} className="mt-1 text-xs text-[#b42318]">{errors[n]}</p>;
  const a11y = (n: keyof Errors) => ({ 'aria-required': true, 'aria-invalid': !!errors[n] || undefined, 'aria-describedby': errors[n] ? `bp-${n}-err` : undefined });
  const lab = 'mb-1 block text-[13px] font-semibold';
  const pad = 'px-[clamp(16px,2.6vw,24px)]';

  // Next free days, for the compact day strip on phones (the month grid is too tall for one screen there).
  const strip = useMemo(() => {
    const out: Ymd[] = [];
    for (let i = 0; i <= AHEAD_DAYS && out.length < 10; i++) {
      const d = ymdOf(new Date(Date.UTC(today.y, today.m, today.d) + i * DAY));
      if (slotsFor(d, now).length) out.push(d);
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);
  const short = (c: Ymd) => new Intl.DateTimeFormat(w.locale, { weekday: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(c.y, c.m, c.d)));

  return (
    <div className="overflow-hidden rounded-[24px] bg-white text-ink shadow-[0_30px_80px_-40px_rgba(4,2,26,.6)]">
      {/* Header */}
      <div className={`flex items-center gap-3.5 border-b border-line ${pad} py-3.5`}>
        <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-full bg-mist text-violet">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>
        </span>
        <div className="min-w-0">
          <h3 ref={heading} tabIndex={-1} className="text-[16px] font-semibold outline-none">{step === 'sent' ? w.titleSent : w.titlePick}</h3>
          <p className="truncate text-sm text-muted">{w.meta(host)}</p>
        </div>
      </div>

      {step === 'sent' && slot !== null ? (
        <div role="status" className={`${pad} py-8`}>
          <p className="text-2xl font-semibold">{w.thanks}</p>
          <p className="mt-2 max-w-[34em] text-muted">
            {host} {w.confirm[0]} <strong className="text-ink">{summary}</strong> {w.confirm[1]}
          </p>
          {attr.lead_ref && <p className="mt-3 text-sm text-muted">{w.ref} <strong className="text-ink">{attr.lead_ref}</strong></p>}
        </div>
      ) : (
        <form id="bp-form" ref={formRef} onSubmit={onSubmit} onFocus={onStart} noValidate>
          <input type="hidden" name="_subject" value={`[Golive lead] ${subject ?? 'Website planning call request'}: ${summary}`} />
          <input type="hidden" name="_cc" value={cc.join(',')} />
          <input type="hidden" name="_form" value="booking" />
          <input type="hidden" name="Language" value={language} />
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <input type="hidden" name="Requested time (EAT)" value={summary ?? ''} />
          {abroad && slot !== null && <input type="hidden" name="Requested time (visitor)" value={`${time(slot, tz)} ${tz}`} />}
          {sector && <input type="hidden" name="Sector" value={sector} />}
          {['lead_ref', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'landing_page', 'referrer'].map((k) => (
            <input key={k} type="hidden" name={k} value={attr[k] ?? ''} />
          ))}

          <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            {/* Day: month grid on tablet and desktop */}
            <div className={`hidden ${pad} py-4 md:block md:border-r md:border-line`}>
              <div className="mb-2 flex items-center justify-between rounded-full bg-paper p-1">
                <button type="button" onClick={() => moveMonth(-1)} disabled={firstMonth} aria-label={w.prev}
                  className="grid size-8 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-sm disabled:cursor-default disabled:opacity-30">‹</button>
                <p className="text-[15px] font-medium" aria-live="polite">{monthLabel}</p>
                <button type="button" onClick={() => moveMonth(1)} disabled={lastMonth} aria-label={w.next}
                  className="grid size-8 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-sm disabled:cursor-default disabled:opacity-30">›</button>
              </div>
              <div className="grid grid-cols-7 text-center">
                {w.week.map((x) => <div key={x} aria-hidden="true" className="py-1.5 text-xs text-muted uppercase">{x.slice(0, 2)}</div>)}
                {cells.map((c, i) => {
                  if (!c) return <div key={`e${i}`} />;
                  const free = slotsFor(c, now).length > 0;
                  const selected = day && key(day) === key(c);
                  const isToday = key(c) === key(today);
                  return (
                    <div key={key(c)} className="grid place-items-center py-[3px]">
                      <button type="button" disabled={!free} onClick={() => pickDay(c)} aria-pressed={!!selected}
                        aria-label={`${c.d}, ${dayName(c.y, c.m, c.d)}${free ? '' : w.unavailable}`}
                        className={`grid size-9 place-items-center rounded-full text-[14px] transition
                          ${selected ? 'bg-violet font-semibold text-white' : free ? 'cursor-pointer font-medium text-night hover:bg-mist' : 'text-muted/40'}
                          ${isToday && !selected ? 'ring-1 ring-violet/40' : ''}`}>
                        {c.d}
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-muted">{w.hours}</p>
            </div>

            {/* Time and details */}
            <div className={`flex min-w-0 flex-col gap-3 ${pad} py-4`}>
              {/* Day strip on phones */}
              <div className="md:hidden">
                <p className={lab}>{w.chooseDay}</p>
                <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label={w.chooseDay}>
                  {strip.map((c) => {
                    const selected = day && key(day) === key(c);
                    return (
                      <button key={key(c)} type="button" onClick={() => pickDay(c)} aria-pressed={!!selected} aria-label={`${short(c)}, ${dayName(c.y, c.m, c.d)}`}
                        className={`h-10 flex-none cursor-pointer rounded-xl border px-3 text-sm font-medium whitespace-nowrap ${selected ? 'border-violet bg-violet text-white' : 'border-line bg-white text-ink'}`}>
                        {short(c)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="bp-time" className={lab}>{w.available} <span className="font-normal text-muted">· EAT{tz !== 'Africa/Nairobi' ? ` (${w.yourTz}: ${tz.replace(/_/g, ' ')})` : ''}</span></label>
                <div className="grid overflow-hidden rounded-xl border border-line md:grid-cols-[1fr_1.7fr]">
                  <p className="hidden h-11 items-center md:flex truncate border-r border-line px-3.5 text-[15px]">{day ? short(day) : w.chooseDay}</p>
                  <select id="bp-time" value={slot ?? ''} onChange={(e) => setSlot(Number(e.target.value))} disabled={!slots.length}
                    className="h-11 w-full cursor-pointer bg-white px-3 text-[15px] text-ink">
                    {slots.map((t) => <option key={t} value={t}>{time(t)}{abroad ? ` (${time(t, tz)})` : ''}</option>)}
                  </select>
                </div>
              </div>

              {known && <p className="rounded-xl bg-mist px-3.5 py-2.5 text-[13px] text-ink">We have filled in the details you gave us. Choose a time and send your request.</p>}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="bp-name" className={lab}>{w.name}</label>
                  <input id="bp-name" name="Name" autoComplete="name" className={`${field} ${border('Name')}`} {...a11y('Name')} />
                  {err('Name')}
                </div>
                <div>
                  <label htmlFor="bp-org" className={lab}>{w.org}</label>
                  <input id="bp-org" name="Organisation" autoComplete="organization" className={`${field} ${border('Organisation')}`} {...a11y('Organisation')} />
                  {err('Organisation')}
                </div>
              </div>
              <div>
                <label htmlFor="bp-email" className={lab}>{w.email}</label>
                <input id="bp-email" name="Email" type="email" autoComplete="email" className={`${field} ${border('Email')}`} {...a11y('Email')} />
                {err('Email')}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="bp-phone" className={lab}>{w.phone}</label>
                  <input id="bp-phone" name="Phone" type="tel" autoComplete="tel" placeholder="07XX XXX XXX" className={`${field} ${border('Phone')}`} {...a11y('Phone')} />
                  {err('Phone')}
                </div>
                <div>
                  <label htmlFor="bp-site" className={lab}>{w.site}</label>
                  <input id="bp-site" name="Website" type="text" inputMode="url" autoComplete="url" placeholder="yourorganisation.co.ke" disabled={noSite}
                    className={`${field} ${border('Website')} disabled:bg-paper disabled:text-muted`} {...a11y('Website')} />
                  <label className="mt-1.5 flex cursor-pointer items-center gap-2 text-xs text-muted">
                    <input type="checkbox" checked={noSite} onChange={(e) => { setNoSite(e.target.checked); setErrors((x) => ({ ...x, Website: undefined })); }} className="size-4 accent-violet" />
                    {w.noSite}
                  </label>
                  {err('Website')}
                </div>
              </div>
              {failed && (
                <div role="alert" className="rounded-xl bg-[#fef3f2] p-3 text-sm text-[#b42318]">
                  <p>{w.failed(email)}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {fallback && <a href={fallback} data-cta="booking_fallback_email" className="rounded-lg bg-violet px-3 py-1.5 font-semibold text-white no-underline">Email these details</a>}
                    {bookingUrl && <a href={bookingUrl} target="_blank" rel="noopener" data-cta="booking_fallback_calendar" className="rounded-lg border border-line bg-white px-3 py-1.5 font-semibold text-ink no-underline">Book on Google Calendar</a>}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer: summary and one action */}
          <div className={`flex flex-col gap-3 border-t border-line ${pad} py-3.5 sm:flex-row sm:items-center sm:justify-between`}>
            <div className="min-w-0">
              <p className="text-sm text-muted" aria-live="polite">
                {summary ? <>{w.call} <span className="font-medium text-ink">{summary}</span></> : w.chooseDayTime}
              </p>
              <p className="hidden text-xs text-muted sm:block">{w.privacy} <a href="/privacy">{w.privacyLink}</a></p>
            </div>
            <button type="submit" disabled={sending || slot === null} data-cta="booking_submit"
              className="btn-dark min-h-11 w-full justify-center flex-none cursor-pointer px-7 sm:w-auto disabled:cursor-not-allowed disabled:opacity-50">{sending ? w.sending : w.request}</button>
          </div>
        </form>
      )}
    </div>
  );
}
