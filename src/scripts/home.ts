// Behaviour for the homepage. The demonstrations send and store nothing. "See if you fit" goes to the lead endpoint.
import './reveal';
import { missed } from './home-calc';
import { sendLead, saveContact, WA } from '../lib';
import { valid, cleanPhone, NO_SITE } from '../validate';
type Step = { key: string; type: string; q: string; hint?: string; options?: string[]; icons?: string[]; alone?: number[] };
const all = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// The route: mark the service whose panel is in the middle of the screen.
const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) all('[data-rail]').forEach((a) => a.classList.toggle('on', a.dataset.rail === e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
all('[data-stop]').forEach((x) => spy.observe(x));

all('[data-tabs]').forEach((w) => {
  const tabs = all('[role=tab]', w), pans = all('.pan', w);
  const pick = (n: number) => tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === n)); t.tabIndex = i === n ? 0 : -1; pans[i].hidden = i !== n; });
  pick(0);
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', (e) => {
      const d = /Right|Down/.test(e.key) ? 1 : /Left|Up/.test(e.key) ? -1 : 0;
      if (d) { e.preventDefault(); const n = (i + d + tabs.length) % tabs.length; pick(n); tabs[n].focus(); }
    });
  });
});

all('[data-pick] button').forEach((b) => b.addEventListener('click', () => {
  all('[data-pick] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelector('[data-where]')!.textContent = b.dataset.v!;
}));

const calc = document.querySelector<HTMLElement>('[data-calc]');
if (calc) {
  const val = (n: string) => +calc.querySelector<HTMLInputElement>(`[name=${n}]`)!.value;
  const put = (k: string, v: string) => { calc.querySelector(`[data-${k}]`)!.textContent = v; };
  const ksh = (n: number) => `KSh ${Math.round(n).toLocaleString('en-GB')}`;
  calc.addEventListener('input', () => {
    const a = val('amount'), m = val('months'), r = val('rate'), q = r / 1200;
    put('oa', ksh(a)); put('om', `${m} months`); put('or', `${r}%`); put('ot', ksh((a * q) / (1 - (1 + q) ** -m)));
  });
}

const miss = document.querySelector<HTMLElement>('[data-missed]');
if (miss) miss.addEventListener('input', () => {
  const v = (n: string) => { const i = miss.querySelector<HTMLInputElement>(`[name=${n}]`)!; return Math.min(+i.max, Math.max(+i.min, +i.value || 0)); };
  const m = missed(v('enquiries'), v('current'), v('target'), v('contribution')), most = Math.max(m.current, m.potential, 0.01);
  ([['now', m.current], ['goal', m.potential]] as const).forEach(([k, n]) => {
    const el = miss.querySelector<HTMLElement>(`[data-${k}]`)!;
    el.style.setProperty('--h', `${(n / most) * 100}%`);
    el.querySelector('b')!.textContent = n.toLocaleString('en-GB', { maximumFractionDigits: 1 });
  });
  miss.querySelector('[data-month]')!.textContent = `KSh ${Math.round(Math.max(0, m.monthly)).toLocaleString('en-GB')}`;
});

const follow = document.querySelector<HTMLElement>('[data-follow]');
if (follow) all('[data-s]', follow).forEach((b) => b.addEventListener('click', () => {
  const booked = b.dataset.s === '1';
  all('[data-s]', follow).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  follow.querySelector('ul')!.classList.toggle('stp', booked);
  all('.z', follow).forEach((l) => { l.toggleAttribute('data-x', booked); l.querySelector('small')!.textContent = booked ? 'Cancelled' : 'Scheduled'; });
}));

const reel = document.querySelector<HTMLElement>('.reel');
all('[data-reel]').forEach((b) => b.addEventListener('click', () => reel?.scrollBy({ left: +b.dataset.reel! * (reel.querySelector('li')!.offsetWidth + 18), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })));

// Both copies of the form share one set of answers, kept in memory until the visitor sends them.
type Golive = { attribution: () => Record<string, string>; track: (e: string, d?: object, once?: string) => void };
const golive = () => (window as unknown as { golive?: Golive }).golive;
const data = JSON.parse(document.getElementById('fit-data')!.textContent!) as { steps: Step[]; icons: Record<string, string>; privacy: string };
const picked: Record<string, number[]> = {}, typed: Record<string, string> = {};
const forms = all('[data-fit]'), total = data.steps.length, MAIL = 'info@golive.co.ke';
let at = 0, busy = false, failed = false;
const fields = [['name', 'Full name', 'text', 'name'], ['organisation', 'Organisation', 'text', 'organization'], ['role', 'Role', 'text', 'organization-title'], ['website', 'Website (optional)', 'text', 'url'], ['email', 'Work email', 'email', 'email'], ['phone', 'Telephone number', 'tel', 'tel']];
const checks: Record<string, [(v: string) => boolean, string]> = {
  name: [valid.name, 'Please enter your full name.'],
  organisation: [valid.org, 'Please enter the name of your organisation.'],
  role: [(v) => v.trim().length > 1, 'Please enter your role.'],
  website: [(v) => !v.trim() || valid.site(v), 'Please enter a web address such as example.co.ke, or leave it empty.'],
  email: [valid.email, 'Please enter a valid email address.'],
  phone: [valid.phone, 'Please enter a telephone number with 9 to 15 digits.'],
};
const answer = (key: string) => { const s = data.steps.find((x) => x.key === key)!; return (picked[key] ?? []).slice().sort((a, b) => a - b).map((i) => s.options![i]).join('; '); };
// Services, set-up budget and the message come first: alert emails show only the start of a long enquiry.
const note = () => (typed.message ?? '').trim();
const summary = () => [`Services wanted: ${answer('services')}`, `Set-up budget (one-off): ${answer('budget')}`, ...(note() ? [`Message: ${note()}`] : [])].concat([['Capacity', 'capacity'], ['Industry', 'industry'], ['Losing customers', 'losing'], ['Monthly enquiries', 'volume']].map(([l, k]) => `${l}: ${answer(k)}`), `Role: ${typed.role.trim()}`).join('\n');

/** Resolves only when the lead endpoint confirms it has the enquiry. */
async function send(trap: string) {
  const from = golive()?.attribution() ?? {}, fd = new FormData();
  const set = (o: Record<string, string>) => Object.entries(o).forEach(([k, v]) => { if (v) fd.set(k, v); });
  set({ ...from, _form: 'website_review', _subject: `[Golive lead] Website review: ${typed.organisation.trim()}`, _honey: trap,
    Name: typed.name.trim(), Organisation: typed.organisation.trim(), Email: typed.email.trim(), Phone: cleanPhone(typed.phone), Website: typed.website?.trim() || NO_SITE,
    Sector: answer('industry'), Message: summary(), Language: 'en', Page: location.pathname });
  await sendLead(fd);
  saveContact({ Name: typed.name.trim(), Organisation: typed.organisation.trim(), Email: typed.email.trim(), Phone: typed.phone.trim(), Website: typed.website?.trim() || NO_SITE });
  golive()?.track('enquiry_submitted', { form: 'website_review', lead_ref: from.lead_ref, utm_source: from.utm_source, utm_medium: from.utm_medium, utm_campaign: from.utm_campaign }, `sent-${from.lead_ref}`);
}

function draw(active?: HTMLElement) {
  const s = data.steps[at];
  forms.forEach((el) => {
    let h = `<div class="fit-h"><b>See if you fit</b><span>${s ? `Step ${at + 1} of ${total}` : 'Sent'}</span></div><div class="bar"><i style="width:${Math.min(100, ((at + 1) / total) * 100)}%"></i></div>`;
    if (!s) h += `<h3 tabindex="-1">Thank you. We have your answers.</h3><p>A director will review them and contact you to arrange your free website review.</p><p style="margin-top:14px">Would you rather pick a time now? <a href="/contact#book">Book a planning call</a>.</p>`;
    else {
      h += `<h3 tabindex="-1">${esc(s.q)}</h3>${s.hint ? `<p class="hint">${esc(s.hint)}</p>` : ''}`;
      if (s.options) h += `<div class="op${s.options.length > 3 ? ' duo' : ''}">${s.options.map((o, i) => `<button type="button" data-o="${i}" aria-pressed="${(picked[s.key] ?? []).includes(i)}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${data.icons[s.icons![i]]}</svg><span>${esc(o)}</span></button>`).join('')}</div><p class="bad" role="alert"></p>`;
      else h += `<form novalidate><div class="flds">${fields.map(([k, l, t, a]) => `<label>${l}<input name="${k}" type="${t}" autocomplete="${a}" value="${esc(typed[k] ?? '')}"${k === 'website' ? '' : ' required'}></label>`).join('')}<label class="msg-f">Message (optional)<textarea name="message" rows="3" maxlength="2000">${esc(typed.message ?? '')}</textarea></label></div><input class="trap" name="_honey" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="eg" style="margin:4px 0 0">${esc(data.privacy)} Read our <a href="/privacy">privacy policy</a>.</p><p class="bad" role="alert"></p></form>`;
    }
    const next = s && (s.type === 'multi' || !s.options);
    if (s && at) h += `<div class="ft">${next ? `<button type="button" class="btn" data-next${busy ? ' disabled' : ''}>${s.options ? 'Continue' : busy ? 'Sending…' : 'Send my answers'}</button>` : ''}<button type="button" class="bk" data-back${busy ? ' disabled' : ''}>Back</button></div>`;
    el.innerHTML = h;
    const bad = el.querySelector<HTMLElement>('.bad');
    if (failed && bad && !s?.options) {
      const text = encodeURIComponent(`${summary()}\n\n${typed.name}, ${typed.organisation}\n${typed.email} / ${typed.phone}`);
      bad.innerHTML = `Your answers have not reached us yet. Please try again, or send them by <a href="mailto:${MAIL}?subject=${encodeURIComponent('Website review request')}&body=${text}">email</a> or <a href="${WA}?text=${text}" rel="noopener">WhatsApp</a>.`;
    }
    const go = (d: number) => { at += d; failed = false; golive()?.track('form_start', { form: 'website_review', lead_ref: golive()?.attribution().lead_ref }, 'fit-start'); draw(el); };
    all('[data-o]', el).forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.o!;
      if (s.type !== 'multi') { picked[s.key] = [i]; return go(1); }
      const a = (picked[s.key] ??= []), x = a.indexOf(i);
      if (x >= 0) a.splice(x, 1);
      else {
        const alone = s.alone ?? [];
        picked[s.key] = alone.includes(i) ? [i] : a.filter((n) => !alone.includes(n)).concat(i);
      }
      all('[data-o]', el).forEach((o) => o.setAttribute('aria-pressed', String(picked[s.key].includes(+o.dataset.o!))));
      bad!.textContent = '';
    }));
    const form = el.querySelector('form');
    form?.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; if (t.name in checks || t.name === 'message') typed[t.name] = t.value; t.removeAttribute('aria-invalid'); });
    const submit = async () => {
      if (busy) return;
      if (!form) { if (picked[s.key]?.length) go(1); else bad!.textContent = 'Please choose at least one.'; return; }
      // Read the fields again: some browsers fill them in without an input event.
      const input = (k: string) => form.querySelector<HTMLInputElement>(`[name=${k}]`)!;
      Object.keys(checks).forEach((k) => { typed[k] = input(k).value; input(k).removeAttribute('aria-invalid'); });
      typed.message = form.querySelector('textarea')!.value;
      const wrong = Object.keys(checks).find((k) => !checks[k][0](typed[k]));
      if (wrong) { bad!.textContent = checks[wrong][1]; input(wrong).setAttribute('aria-invalid', 'true'); input(wrong).focus(); return; }
      const trap = input('_honey').value;
      busy = true; failed = false; draw();
      try { await send(trap); at = total; } catch { failed = true; }
      busy = false; draw(el);
    };
    form?.addEventListener('submit', (e) => { e.preventDefault(); submit(); });
    el.querySelector('[data-next]')?.addEventListener('click', submit);
    el.querySelector('[data-back]')?.addEventListener('click', () => go(-1));
    // A shorter step can leave its heading behind the fixed header on phones.
    if (el === active && el.getBoundingClientRect().top < 90) el.scrollIntoView({ block: 'start' });
    if (el === active) (failed ? el.querySelector<HTMLElement>('[data-next]') : el.querySelector<HTMLElement>('h3'))!.focus({ preventScroll: true });
  });
}
draw();
