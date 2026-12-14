import { useEffect, useRef, useState, type FormEvent } from 'react';

type Props = { email: string; cc: string[]; subject?: string; button?: string };
type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<string, string>>;

declare global {
  interface Window {
    golive?: { attribution: () => Record<string, string>; track: (e: string, d?: object, once?: string) => void; sendLead?: (url: string, fields: Record<string, string>) => Promise<unknown> };
  }
}

const ORG_TYPES = ['NGO', 'Financial institution', 'Startup', 'Medical institution or hospital', 'Other'];

/**
 * "Book a website discovery call" request form.
 * There is no calendar integration yet, so this sends a call request (FormSubmit → info@golive.co.ke,
 * cc the directors) and the team replies with times. Swap the endpoint for the HubSpot form or a
 * booking provider when one is approved.
 */
export default function DiscoveryForm({ email, cc, subject = 'Website discovery call request — golive.co.ke', button = 'Book a website discovery call' }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [attr, setAttr] = useState<Record<string, string>>({});
  const started = useRef(false);
  const thanks = useRef<HTMLDivElement>(null);
  const action = `https://formsubmit.co/ajax/${email}`;

  useEffect(() => setAttr(window.golive?.attribution() ?? {}), []);
  useEffect(() => { if (status === 'sent') thanks.current?.focus(); }, [status]);

  function onStart() {
    if (started.current) return;
    started.current = true;
    window.golive?.track('form_start', { form: 'discovery_call', lead_ref: attr.lead_ref });
  }

  function validate(f: HTMLFormElement): Errors {
    const v = (n: string) => ((f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '').trim();
    const e: Errors = {};
    if (!v('Name')) e.Name = 'Enter your name.';
    if (!v('Organisation')) e.Organisation = 'Enter your organisation.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('Email'))) e.Email = 'Enter a work email we can reply to, like name@organisation.org.';
    if (!v('Organisation type')) e['Organisation type'] = 'Choose the closest match.';
    return e;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return; // no double submits
    const form = e.currentTarget;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      (form.elements.namedItem(Object.keys(found)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const r = await fetch(action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const body = await r.json().catch(() => ({}));
      if (!r.ok || String(body.success) === 'false') throw new Error(String(r.status));
      const { lead_ref, utm_source, utm_medium, utm_campaign } = attr;
      // Counted once per lead reference, so a retry after an error is not double-counted.
      window.golive?.track('enquiry_submitted', { form: 'discovery_call', lead_ref, utm_source, utm_medium, utm_campaign }, `sent-${lead_ref}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="flex flex-col gap-3 rounded-[24px] bg-white p-7 text-ink outline-none">
        <p className="text-2xl font-semibold">Request received.</p>
        <p className="text-muted">Lincoln or Patricia will reply within one working day with times for your discovery call.</p>
        {attr.lead_ref && <p className="text-sm text-muted">Your reference: <strong className="text-ink">{attr.lead_ref}</strong></p>}
      </div>
    );
  }

  const field = 'min-h-12 w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink';
  const err = (n: string) => errors[n] && <p id={`${n}-err`} className="mt-1 text-sm text-[#b42318]">{errors[n]}</p>;
  const a11y = (n: string) => ({ 'aria-invalid': !!errors[n] || undefined, 'aria-describedby': errors[n] ? `${n}-err` : undefined });
  const border = (n: string) => (errors[n] ? 'border-[#b42318]' : 'border-line');

  return (
    <form action={action} method="POST" onSubmit={onSubmit} onFocus={onStart} noValidate
      className="flex flex-col gap-4 rounded-[24px] bg-white p-[clamp(20px,3vw,32px)] text-ink">
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_cc" value={cc.join(',')} />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {['lead_ref', 'utm_source', 'utm_medium', 'utm_campaign', 'landing_page', 'referrer'].map((k) => (
        <input key={k} type="hidden" name={k} value={attr[k] ?? ''} />
      ))}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="df-name" className="mb-1.5 block text-sm font-semibold">Name</label>
          <input id="df-name" name="Name" autoComplete="name" required className={`${field} ${border('Name')}`} {...a11y('Name')} />
          {err('Name')}
        </div>
        <div>
          <label htmlFor="df-org" className="mb-1.5 block text-sm font-semibold">Organisation</label>
          <input id="df-org" name="Organisation" autoComplete="organization" required className={`${field} ${border('Organisation')}`} {...a11y('Organisation')} />
          {err('Organisation')}
        </div>
        <div>
          <label htmlFor="df-email" className="mb-1.5 block text-sm font-semibold">Work email</label>
          <input id="df-email" name="Email" type="email" autoComplete="email" required className={`${field} ${border('Email')}`} {...a11y('Email')} />
          {err('Email')}
        </div>
        <div>
          <label htmlFor="df-type" className="mb-1.5 block text-sm font-semibold">Organisation type</label>
          <select id="df-type" name="Organisation type" required defaultValue="" className={`${field} ${border('Organisation type')}`} {...a11y('Organisation type')}>
            <option value="" disabled>Choose one</option>
            {ORG_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          {err('Organisation type')}
        </div>
      </div>
      <div>
        <label htmlFor="df-site" className="mb-1.5 block text-sm font-semibold">Current website <span className="font-normal text-muted">(optional)</span></label>
        <input id="df-site" name="Website" type="url" inputMode="url" placeholder="https://" className={`${field} border-line`} />
      </div>
      <div>
        <label htmlFor="df-goal" className="mb-1.5 block text-sm font-semibold">What should your website get people to do? <span className="font-normal text-muted">(optional)</span></label>
        <textarea id="df-goal" name="Goal" rows={3} placeholder="For example: book a consultation, request a demo, enquire about a partnership"
          className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[15px]" />
      </div>
      <button type="submit" data-cta="form_submit" disabled={status === 'sending'} className="btn-dark justify-center disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : button}
      </button>
      <p className="text-xs text-muted">
        We use these details only to arrange and prepare for the call. <a href="/privacy">Privacy notice</a>.
      </p>
      <p role="alert" className="text-sm text-[#b42318] empty:hidden">
        {status === 'error' && `That didn’t send. Please try again, or email ${email}.`}
      </p>
    </form>
  );
}
