import { useState, type FormEvent } from 'react';

type Props = { email: string; cc: string[]; topics: string[] };
type Status = 'idle' | 'sending' | 'sent' | 'error';

const FIELDS = [
  { id: 'name', label: 'Name', type: 'text', auto: 'name', required: true },
  { id: 'organisation', label: 'Organisation', type: 'text', auto: 'organization', required: true },
  { id: 'email', label: 'Email', type: 'email', auto: 'email', required: true },
  { id: 'phone', label: 'Phone or WhatsApp', type: 'tel', auto: 'tel', required: false },
] as const;

/** Enquiry form. Posts to FormSubmit today; swap the endpoint for HubSpot when the portal is ready. */
export default function ContactForm({ email, cc, topics }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const action = `https://formsubmit.co/ajax/${email}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const r = await fetch(action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="card flex flex-col gap-3 border border-line p-7" role="status">
        <p className="text-2xl font-semibold">Thank you.</p>
        <p className="text-muted">Lincoln or Patricia will be in touch within one working day.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-dark self-start">Send another</button>
      </div>
    );
  }

  return (
    <form action={action} method="POST" onSubmit={onSubmit} className="card flex flex-col gap-4 border border-line p-7">
      <input type="hidden" name="_subject" value="[Golive lead] Enquiry from golive.co.ke" />
      <input type="hidden" name="_cc" value={cc.join(',')} />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {FIELDS.map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} className="mb-1.5 block text-sm font-semibold">{f.label}</label>
          <input id={f.id} name={f.label} type={f.type} autoComplete={f.auto} required={f.required}
            className="min-h-12 w-full rounded-xl border border-line px-3.5 text-[15px]" />
        </div>
      ))}
      <div>
        <label htmlFor="topic" className="mb-1.5 block text-sm font-semibold">What is it about?</label>
        <select id="topic" name="Topic" className="min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[15px]">
          {topics.map((t) => <option key={t}>{t}</option>)}
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Message</label>
        <textarea id="message" name="Message" rows={4} className="w-full rounded-xl border border-line px-3.5 py-3 text-[15px]" />
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn-dark justify-center disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : 'Send enquiry →'}
      </button>
      <p role="status" className="text-sm text-muted">
        {status === 'error' && `That did not send. Please email ${email} or use WhatsApp.`}
      </p>
    </form>
  );
}
