import manifest from './content/data/asset-manifest.json';
const local = new Set<string>(manifest as string[]);
/** Path to an image: self-hosted when the build fetched it, else the live golive.co.ke copy. */
export const asset = (file: string) => {
  if (/^https?:\/\//.test(file) || file.startsWith('/images/')) return file; // already absolute, e.g. a Sanity image URL
  const name = file.replace(/^\/?assets\//, '');
  return local.has(name) ? `/assets/${name}` : `https://golive.co.ke/assets/${name}`;
};
export const WA = 'https://wa.me/254720975909';

/** Website lead endpoint: Google Apps Script web app owned by info@golive.co.ke (scripts/lead-endpoint.gs).
 *  Emails each lead to info@ (cc Patricia and Lincoln) and logs it in the "Golive website leads" Google Sheet. */
export const LEAD_URL = 'https://script.google.com/macros/s/AKfycbzL5zezwdfyx9a61mNt21dLIflBZqv-Ikm_zHPWgEur31CviuLf13wklB6TsaGctLNu/exec';
/** Posts a form to the lead endpoint as a simple (CORS-safe) form-encoded request. Throws if it was not accepted. */
export async function sendLead(data: FormData) {
  const r = await fetch(LEAD_URL, { method: 'POST', body: new URLSearchParams(data as unknown as Record<string, string>) });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.success !== true) throw new Error(String(r.status));
}
