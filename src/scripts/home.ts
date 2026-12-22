// Behaviour for /lab/home. Nothing here sends or stores data.
import { missed } from './lab-calc';
type Step = { key: string; type: string; q: string; hint?: string; options?: string[]; icons?: string[] };
const all = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
all('.nx .rv').forEach((x) => seen.observe(x));

// Bars grow from zero the first time they are seen. Without this script they are drawn at full size.
const bars = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('up'); bars.unobserve(e.target); } }), { threshold: 0.2 });
all('.nx .grow').forEach((x) => bars.observe(x));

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
all('.mb a').forEach((a) => a.addEventListener('click', () => { a.closest('details')!.open = false; }));

// Both copies of the form share one set of answers, kept in memory only.
const data = JSON.parse(document.getElementById('fit-data')!.textContent!) as { steps: Step[]; icons: Record<string, string>; times: string[]; privacy: string; marketing: string };
const picked: Record<string, number[]> = {}, typed: Record<string, string> = {};
const forms = all('[data-fit]'), total = data.steps.length;
let at = 0;
const fields = [['name', 'Full name', 'text', 'name'], ['organisation', 'Organisation', 'text', 'organization'], ['role', 'Role', 'text', 'organization-title'], ['website', 'Website (optional)', 'text', 'url'], ['email', 'Work email', 'email', 'email'], ['phone', 'Telephone number', 'tel', 'tel']];
function draw(active?: HTMLElement) {
  const s = data.steps[at];
  forms.forEach((el) => {
    let h = `<div class="fit-h"><b>See if you fit</b><span>${s ? `Step ${at + 1} of ${total}` : 'Finished'}</span></div><div class="bar"><i style="width:${Math.min(100, ((at + 1) / total) * 100)}%"></i></div>`;
    if (!s) h += '<h3 tabindex="-1">That is all six.</h3><p>This preview is not connected, so nothing has been sent and no review is booked. On the finished site a director reviews your answers and arranges your free website review.</p>';
    else {
      h += `<h3 tabindex="-1">${esc(s.q)}</h3>${s.hint ? `<p class="hint">${esc(s.hint)}</p>` : ''}`;
      if (s.options) h += `<div class="op${s.options.length > 3 ? ' duo' : ''}">${s.options.map((o, i) => `<button type="button" data-o="${i}" aria-pressed="${(picked[s.key] ?? []).includes(i)}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${data.icons[s.icons![i]]}</svg><span>${esc(o)}</span></button>`).join('')}</div>`;
      else h += `<form novalidate><div class="flds">${fields.map(([k, l, t, a]) => `<label>${l}<input name="${k}" type="${t}" autocomplete="${a}" value="${esc(typed[k] ?? '')}"${k === 'website' ? '' : ' required'}></label>`).join('')}</div><p class="eg" style="margin:4px 0 0">${esc(data.privacy)} Read our <a href="/lab/privacy-policy">privacy policy</a>.</p><p class="bad" role="alert"></p></form>`;
    }
    const next = s && (s.type === 'multi' || !s.options);
    if (at) h += `<div class="ft">${next ? `<button type="button" class="btn" data-next>${s.options ? 'Continue' : 'Finish'}</button>` : ''}<button type="button" class="bk" data-back>Back</button></div>`;
    el.innerHTML = h;
    const go = (d: number) => { at += d; draw(el); };
    all('[data-o]', el).forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.o!;
      if (s.type !== 'multi') { picked[s.key] = [i]; return go(1); }
      const a = (picked[s.key] ??= []), x = a.indexOf(i);
      if (x < 0) a.push(i); else a.splice(x, 1);
      b.setAttribute('aria-pressed', String(x < 0));
    }));
    const form = el.querySelector('form');
    form?.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; typed[t.name] = t.value; });
    const submit = () => {
      const bad = form && all<HTMLInputElement>('input', form).find((i) => (i.required && !i.value.trim()) || !i.checkValidity());
      if (bad) { form!.querySelector('.bad')!.textContent = `Please check: ${bad.closest('label')!.textContent!.toLowerCase()}.`; bad.focus(); return; }
      go(1);
    };
    form?.addEventListener('submit', (e) => { e.preventDefault(); submit(); });
    el.querySelector('[data-next]')?.addEventListener('click', submit);
    el.querySelector('[data-back]')?.addEventListener('click', () => go(-1));
    if (el === active) el.querySelector<HTMLElement>('h3')!.focus({ preventScroll: true });
  });
}
draw();
