import manifest from './content/data/asset-manifest.json';
const local = new Set<string>(manifest as string[]);
/** Path to an image: self-hosted when the build fetched it, else the live golive.co.ke copy. */
export const asset = (file: string) => {
  if (/^https?:\/\//.test(file) || file.startsWith('/images/')) return file; // already absolute, e.g. a Sanity image URL
  const name = file.replace(/^\/?assets\//, '');
  return local.has(name) ? `/assets/${name}` : `https://golive.co.ke/assets/${name}`;
};
export const WA = 'https://wa.me/254720975909';
/** Open spots for new website projects, shown on the home pill and the quick booking card. Hidden after `until` (EAT, inclusive). */
export const SPOTS = { n: 4, until: '2027-01-31' };

/** Website lead endpoint: Google Apps Script web app owned by info@golive.co.ke (scripts/lead-endpoint.gs).
 *  Emails each lead to info@ (cc Patricia and Lincoln) and logs it in the "Golive website leads" Google Sheet. */
export const LEAD_URL = 'https://script.google.com/macros/s/AKfycbzL5zezwdfyx9a61mNt21dLIflBZqv-Ikm_zHPWgEur31CviuLf13wklB6TsaGctLNu/exec';
/** Contact details from "See if you fit", kept in this browser tab only so the booking card does not ask for them again. Cleared once a call is booked. */
export type Contact = Partial<Record<'Name' | 'Organisation' | 'Email' | 'Phone' | 'Website', string>>;
const CONTACT_KEY = 'golive-contact';
export const saveContact = (c: Contact) => { try { sessionStorage.setItem(CONTACT_KEY, JSON.stringify(c)); } catch { /* private mode: the card is simply empty */ } };
export const readContact = (): Contact | null => { try { return JSON.parse(sessionStorage.getItem(CONTACT_KEY) || 'null'); } catch { return null; } };
export const clearContact = () => { try { sessionStorage.removeItem(CONTACT_KEY); } catch { /* private mode */ } };

/** Posts a form to the lead endpoint. Uses window.golive.sendLead (public/analytics.js) when it has loaded: it retries,
 *  adds a submission id the endpoint uses to drop duplicates, and keeps failed leads in an on-device outbox to resend.
 *  Throws if the lead was not accepted, so the form can show its email/WhatsApp fallbacks. */
export async function sendLead(data: FormData) {
  const fields: Record<string, string> = {};
  data.forEach((v, k) => { fields[k] = String(v); });
  const g = (window as unknown as { golive?: { sendLead?: (url: string, f: Record<string, string>) => Promise<unknown> } }).golive;
  if (g?.sendLead) { await g.sendLead(LEAD_URL, fields); return; }
  const r = await fetch(LEAD_URL, { method: 'POST', body: new URLSearchParams(fields) });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.success !== true) throw new Error(String(r.status));
}
