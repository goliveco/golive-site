/**
 * Field rules shared by every lead form (booking card, chat, contact) and mirrored in scripts/lead-endpoint.gs.
 * All fields are required. Inline form scripts get these as regex sources through define:vars.
 */
export const RULES = {
  /** At least two letters; letters, spaces, apostrophes, dots and hyphens only. */
  name: "^(?=(?:.*\\p{L}){2})[\\p{L}\\p{M}' .-]{2,80}$",
  email: '^[^\\s@]+@[^\\s@.]+(\\.[^\\s@.]+)*\\.[A-Za-z]{2,}$',
  /** Digits only after removing spaces, dashes, dots and brackets: 9 to 15 digits, optional leading +. */
  phone: '^\\+?\\d{9,15}$',
  /** A real web address: a domain with a dot and a top-level domain, optional https:// and path. */
  site: '^(https?:\\/\\/)?([A-Za-z0-9-]+\\.)+[A-Za-z]{2,}(\\/\\S*)?$',
  /** Placeholder answers that are not an organisation's name. */
  orgJunk: '^(n\\/?a|none|nil|null|no|nothing|test|testing|business|company|organi[sz]ation|self|me|private|[-.x_ ]+)$',
};
export const MIN_ORG = 2;
export const MIN_MESSAGE = 15;
export const NO_SITE = 'None yet';

const rx = (s: string, f = '') => new RegExp(s, f);
export const cleanPhone = (v: string) => v.replace(/[\s().-]/g, '');
export const valid = {
  name: (v: string) => rx(RULES.name, 'u').test(v.trim()),
  email: (v: string) => rx(RULES.email).test(v.trim()),
  phone: (v: string) => rx(RULES.phone).test(cleanPhone(v)),
  site: (v: string) => rx(RULES.site, 'i').test(v.trim()),
  org: (v: string) => v.trim().length >= MIN_ORG && /\p{L}/u.test(v) && !rx(RULES.orgJunk, 'i').test(v.trim()),
  message: (v: string) => v.trim().length >= MIN_MESSAGE,
};
