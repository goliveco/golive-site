// Behaviour for the new-site preview (/lab). Nothing here sends, stores or charges anything.
import { loan, education, safari, rentalYield, missed, rate } from './lab-calc';
const root = document.querySelector<HTMLElement>('.lb');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode | null = root) => Array.from(el?.querySelectorAll<T>(s) ?? []);
const one = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode | null = root) => el?.querySelector<T>(s) ?? null;
const ksh = (n: number) => 'KSh ' + n.toLocaleString('en-KE');

/** Show one panel of a set, with a short fade. */
function swap(list: HTMLElement[], n: number) {
  list.forEach((v, k) => {
    if (k === n) { v.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('on'))); }
    else { v.classList.remove('on'); v.hidden = true; }
  });
}

if (root) {
  // Reveal on scroll, once.
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  $('.lb-r, [data-grow]').forEach((el) => io.observe(el));

  // Count up.
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target as HTMLElement, to = Number(el.dataset.count); if (calm) return;
    let t0 = 0; el.textContent = '0';
    const step = (t: number) => { if (!t0) t0 = t; let p = Math.min(1, (t - t0) / 2200); p = 1 - Math.pow(1 - p, 3); el.textContent = String(Math.round(to * p)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $('[data-count]').forEach((el) => cio.observe(el));

  // Menu.
  const nav = one('[data-nav]');
  if (nav) {
    const dds = $('.lb-dd > button', nav), burger = one('.lb-burger', nav)!;
    const shut = (except?: HTMLElement) => dds.forEach((b) => { if (b !== except) b.setAttribute('aria-expanded', 'false'); });
    const fine = matchMedia('(hover: hover) and (min-width: 901px)');
    // A mouse click on a menu already opened by hover keeps it open; keyboard and touch toggle it.
    dds.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const open = b.getAttribute('aria-expanded') === 'true', byMouse = fine.matches && e.detail > 0; shut(b); b.setAttribute('aria-expanded', open && !byMouse ? 'false' : 'true'); }));
    // Drop-downs also open on hover with a mouse; the preview beside the list follows the item under the pointer or focus.
    $('.lb-dd', nav).forEach((dd) => {
      const btn = one('button', dd)!; let out = 0;
      dd.addEventListener('pointerenter', (e) => { if (fine.matches && (e as PointerEvent).pointerType === 'mouse') { clearTimeout(out); shut(btn); btn.setAttribute('aria-expanded', 'true'); } });
      dd.addEventListener('pointerleave', (e) => { if (fine.matches && (e as PointerEvent).pointerType === 'mouse') out = window.setTimeout(() => btn.setAttribute('aria-expanded', 'false'), 260); });
      const pick = (n: string) => $('[data-dd-item],[data-dd-card],[data-dd-dot]', dd).forEach((el) => el.classList.toggle('on', (el.dataset.ddItem ?? el.dataset.ddCard ?? el.dataset.ddDot) === n));
      $('[data-dd-item]', dd).forEach((a) => ['pointerenter', 'focus'].forEach((ev) => a.addEventListener(ev, () => pick(a.dataset.ddItem!))));
    });
    // Header state: compact once the page has scrolled, dark glass while it sits over a dark section.
    const darks = $('.lb-close, [data-dark]');
    // Section counter: the menu's sections in page order.
    const count = nav.querySelector<HTMLElement>('[data-sec]');
    const now = nav.querySelector<HTMLElement>('[data-sec-now]')!;
    const label = nav.querySelector<HTMLElement>('[data-sec-label]')!;
    const two = (n: number) => String(n).padStart(2, '0');
    const ids = [...new Set($('.lb-mlist a', nav).map((a) => (a.getAttribute('href') || '').split('#')[1]).filter(Boolean))];
    // Services inside the showcase share its position: only one of them is on screen at a time.
    const stage = document.querySelector<HTMLElement>('[data-show]');
    const box = (el: HTMLElement) => (el.matches('[data-show-panel]') && stage ? stage : el).getBoundingClientRect();
    const secs = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
      .sort((a, b) => box(a).top - box(b).top);
    let shown = -1;
    if (count && secs.length > 1) { count.hidden = false; nav.querySelector('[data-sec-all]')!.textContent = two(secs.length); }
    // Width of the compact pill = its own content, so the spacing inside stays even.
    const fit = () => {
      if (!matchMedia('(max-width: 900px)').matches) return;
      const cs = getComputedStyle(nav); const was = nav.className;
      const img = nav.querySelector<HTMLElement>('.lb-nav-logo img'); if (img) img.style.transition = 'none';
      nav.style.transition = 'none'; nav.classList.add('lb-mini'); nav.classList.remove('open');
      const kids = [...nav.children].filter((k) => k.tagName !== 'NAV' && (k as HTMLElement).offsetWidth) as HTMLElement[];
      const g = parseFloat(getComputedStyle(nav).columnGap) || 0;
      const w = kids.reduce((t, k) => t + k.offsetWidth, 0) + g * (kids.length - 1) + parseFloat(getComputedStyle(nav).paddingLeft) + parseFloat(getComputedStyle(nav).paddingRight);
      nav.className = was; void cs.width; nav.style.transition = ''; if (img) { void img.offsetWidth; img.style.transition = ''; }
      nav.style.setProperty('--mini-w', `${Math.ceil(w) + 1}px`);
    };
    fit(); addEventListener('resize', fit); document.fonts?.ready.then(fit);
    let queued = false;
    const state = () => {
      queued = false;
      const line = nav.getBoundingClientRect().top + nav.offsetHeight / 2;
      nav.classList.toggle('lb-mini', scrollY > 120);
      if (count && secs.length) {
        const mark = nav.getBoundingClientRect().bottom + 48;
        let at = 0;
        secs.forEach((el, i) => { if (box(el).top <= mark) at = i; });
        if (secs[at].matches('[data-show-panel]') && stage?.dataset.at) at = Math.max(0, secs.findIndex((el) => el.id === stage.dataset.at));
        if (at !== shown) { shown = at; now.textContent = two(at + 1); label.textContent = `Section ${at + 1} of ${secs.length}`; }
      }
      nav.classList.toggle('lb-dark', darks.some((d) => { const r = d.getBoundingClientRect(); return r.top <= line && r.bottom >= line; }));
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(state); } }, { passive: true });
    addEventListener('resize', state); state();
    burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
    document.addEventListener('click', (e) => { if (!nav.contains(e.target as Node)) shut(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
    $('a', nav).forEach((a) => a.addEventListener('click', () => { shut(); nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
  }

  // FAQs.
  $('.lb-q button').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));

  // ---- "See if you fit": one state shared by every copy on the page. Kept in memory only; nothing is sent. ----
  const forms = $('[data-review]');
  if (forms.length) {
    const state: Record<string, string> = {};
    let at = 0;
    const total = $('[data-step]', forms[0]).length, counted = total - 1; // the last panel is the review, not a step
    const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    const phoneOk = (v: string) => v.replace(/\D/g, '').length >= 9;
    const SEP = '; ';

    /** Returns an error message for the current step, or '' when it is complete. */
    const check = (f: HTMLElement): string => {
      const step = $('[data-step]', f)[at], type = step.dataset.type;
      $('input', step).forEach((i) => i.removeAttribute('aria-invalid'));
      if (type === 'choice') return state[step.dataset.step!] ? '' : 'Choose one option to continue.';
      if (type === 'multi') return state[step.dataset.step!] ? '' : 'Choose at least one option to continue.';
      if (type === 'contact') {
        const bad = (key: string) => one<HTMLInputElement>(`[data-key="${key}"]`, step)?.setAttribute('aria-invalid', 'true');
        const msgs: string[] = [];
        if (!(state.name || '').trim()) { bad('name'); msgs.push('your full name'); }
        if (!(state.organisation || '').trim()) { bad('organisation'); msgs.push('your organisation'); }
        if (!(state.role || '').trim()) { bad('role'); msgs.push('your role'); }
        if (!emailOk((state.email || '').trim())) { bad('email'); msgs.push('a valid work email'); }
        if (!phoneOk(state.phone || '')) { bad('phone'); msgs.push('a telephone number with at least 9 digits'); }
        return msgs.length ? 'Please enter ' + msgs.join(', ') + '.' : '';
      }
      return '';
    };
    const sync = (i: HTMLInputElement | HTMLSelectElement) => {
      const v = state[i.dataset.key!] ?? '';
      if (i instanceof HTMLInputElement && i.type === 'radio') i.checked = i.value === v;
      else if (i instanceof HTMLInputElement && i.type === 'checkbox') i.checked = v.split(SEP).includes(i.value);
      else if (i.value !== v) i.value = v;
    };

    const paint = () => forms.forEach((f) => {
      swap($('[data-step]', f), at);
      one('.lb-form-bar b', f)!.style.width = Math.min(1, (at + 1) / counted) * 100 + '%';
      one('[data-stepcount]', f)!.textContent = at < counted ? `Step ${at + 1} of ${counted}` : 'Review';
      one('[data-back]', f)!.hidden = at === 0;
      const next = one('[data-next]', f)!; next.hidden = at === total - 1; next.textContent = at === counted - 1 ? 'Check answers and choose a time' : 'Continue';
      // The answer to the question before this one, with a way back to change it.
      const prev = one('[data-prev]', f);
      if (prev) {
        const before = at > 0 && at < counted ? $('[data-step]', f)[at - 1] : null;
        const picked = before ? $<HTMLInputElement>('input:checked', before) : [];
        prev.hidden = !picked.length;
        if (picked.length) {
          const first = picked[0].closest('label')!;
          one('[data-prev-icon]', prev)!.innerHTML = first.querySelector('svg')?.outerHTML || '';
          one('[data-prev-text]', prev)!.textContent = (first.textContent || '').trim() + (picked.length > 1 ? ` and ${picked.length - 1} more` : '');
        }
      }
      // One-choice steps move on when an option is tapped, so their Continue button only shows for keyboard users.
      next.classList.toggle('lb-auto', $('[data-step]', f)[at]?.dataset.type === 'choice');
      $<HTMLInputElement | HTMLSelectElement>('[data-key]', f).forEach(sync);
      const dl = one('[data-summary]', f);
      if (dl) {
        const rows = JSON.parse(dl.dataset.summary || '[]') as [string, string][];
        dl.textContent = '';
        rows.forEach(([k, label]) => { const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = label; dd.textContent = state[k] || 'Not given'; d.append(dt, dd); dl.append(d); });
      }
    });

    forms.forEach((f) => {
      const err = one('[data-err]', f)!;
      f.addEventListener('submit', (e) => e.preventDefault());
      const take = (e: Event) => {
        const i = e.target as HTMLInputElement; const key = i.dataset?.key; if (!key) return;
        if (i.type === 'checkbox') state[key] = $<HTMLInputElement>(`input[data-key="${key}"]:checked`, f).map((x) => x.value).join(SEP);
        else state[key] = i.value;
        err.textContent = ''; i.removeAttribute('aria-invalid');
        forms.forEach((o) => { if (o !== f) $<HTMLInputElement | HTMLSelectElement>(`[data-key="${key}"]`, o).forEach(sync); });
      };
      f.addEventListener('input', take); f.addEventListener('change', take);
      // After a step change, bring the whole card back on screen if part of it is cut off (it fits one screen at every size).
      const fit = (el: HTMLElement) => requestAnimationFrame(() => {
        const r = el.getBoundingClientRect(); const pad = 88;
        if (r.top >= pad - 4 && r.bottom <= innerHeight - 8) return;
        const y = r.height + pad + 12 <= innerHeight ? r.top + scrollY - Math.max(pad, (innerHeight - r.height) / 2) : r.top + scrollY - pad;
        window.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      });
      // A pointer tap on a one-choice option goes straight to the next step. Keyboard users press Enter or the Continue button.
      f.addEventListener('click', (e) => {
        const i = e.target as HTMLInputElement;
        if (!(i instanceof HTMLInputElement) || i.type !== 'radio' || (e as MouseEvent).detail === 0) return;
        const from = at; take(e);
        setTimeout(() => { if (at === from && !check(f)) { at = Math.min(total - 1, at + 1); paint(); fit(f); } }, 260);
      });
      one('[data-next]', f)!.addEventListener('click', () => { const m = check(f); err.textContent = m; if (m) { one<HTMLInputElement>('[aria-invalid=true]', f)?.focus(); return; } forms.forEach((o) => (one('[data-err]', o)!.textContent = '')); at = Math.min(total - 1, at + 1); paint(); fit(f); });
      one('[data-back]', f)!.addEventListener('click', () => { err.textContent = ''; at = Math.max(0, at - 1); paint(); });
      one('[data-prev-edit]', f)?.addEventListener('click', () => { err.textContent = ''; at = Math.max(0, at - 1); paint(); });
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT' && (e.target as HTMLInputElement).type !== 'checkbox') { e.preventDefault(); one('[data-next]', f)!.click(); } });
    });
  }

  // ---- Booking step preview: a day and a time can be chosen, nothing is booked or sent ----
  const times = one<HTMLDialogElement>('[data-times]');
  if (times) {
    const days = one('[data-times-days]', times)!, slots = one('[data-times-slots]', times)!, pick = one('[data-times-pick]', times)!;
    let day = '', slot = '';
    const say = () => { pick.textContent = day && slot ? `You chose ${day} at ${slot} EAT. This is a preview, so nothing was booked or sent.` : 'Choose a day and a time.'; };
    const fill = () => {
      if (days.childElementCount) return;
      const d = new Date(); let n = 0;
      while (n < 10) { d.setDate(d.getDate() + 1); if (d.getDay() === 0 || d.getDay() === 6) continue; n++;
        const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        const label = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
        b.innerHTML = `<small>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-GB', { month: 'short' })}</small>`;
        b.addEventListener('click', () => { day = label; $('button', days).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); say(); }); days.append(b); }
      ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30'].forEach((t) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { slot = t; $('button', slots).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); say(); }); slots.append(b); });
    };
    $('[data-times-open]').forEach((b) => b.addEventListener('click', () => { fill(); times.showModal(); }));
    $('[data-times-close]', times).forEach((b) => b.addEventListener('click', () => times.close()));
    times.addEventListener('click', (e) => { if (e.target === times) times.close(); });
  }

  // ---- Hero: one enquiry moving through the system, a stage at a time ----
  const trail = one('[data-trail]');
  if (trail) {
    const items = $('li', trail);
    if (calm) items.forEach((li) => li.classList.add('on'));
    else {
      let n = 0, seen = true;
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(trail);
      const paintTrail = () => items.forEach((li, i) => { li.classList.toggle('on', i <= n); li.classList.toggle('now', i === n); });
      setInterval(() => { if (!seen || document.hidden) return; n = n >= items.length - 1 ? 0 : n + 1; paintTrail(); }, 1900);
      paintTrail();
    }
  }

  // ---- Demonstration 01: a visitor goes from a service page to an enquiry ----
  const site = one('[data-site]');
  if (site) {
    const panes = $('[data-site-pane]', site);
    $('[data-site-go]', site).forEach((b) => b.addEventListener('click', () => swap(panes, panes.findIndex((x) => x.dataset.sitePane === b.dataset.siteGo))));
    const views = $('[data-site-view]', site);
    views.forEach((b) => b.addEventListener('click', () => { views.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); site.classList.toggle('lb-mobile', b.dataset.siteView === 'mobile'); }));
  }

  // ---- Demonstration 02: illustrative searches ----
  const serp = one('[data-serp]');
  if (serp) {
    const chips = $('[data-serp-q]', serp), panes = $('[data-serp-pane]', serp), text = one('[data-serp-text]', serp)!;
    chips.forEach((b, i) => b.addEventListener('click', () => { chips.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); text.textContent = (b.textContent || '').toLowerCase(); $('[data-serp-done]', serp).forEach((d) => (d.hidden = true)); swap(panes, i); }));
    panes.forEach((p) => one('[data-serp-go]', p)!.addEventListener('click', () => (one('[data-serp-done]', p)!.hidden = false)));
  }

  // ---- Demonstration 03: safari enquiry form, which feeds the lead-response demonstration ----
  const demo: Record<string, string> = { where: 'Maasai Mara', people: '2', when: 'Jul to Sep', budget: 'KSh 150,000 to 300,000' };
  const sumText = () => `${demo.where} · ${demo.people} ${demo.people === '1' ? 'person' : 'people'} · ${demo.when} · ${demo.budget}`;
  const resp = one('[data-resp]');
  const playResp = () => {
    if (!resp) return;
    $('[data-resp-sum]', resp).forEach((el) => (el.textContent = sumText()));
    one('[data-resp-where]', resp)!.textContent = demo.where;
    const items = $('li', resp); items.forEach((li) => li.classList.remove('on'));
    items.forEach((li, i) => setTimeout(() => li.classList.add('on'), calm ? 0 : 500 + i * 1500));
  };
  if (resp) {
    if (calm) $('li', resp).forEach((li) => li.classList.add('on'));
    let played = false;
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !played) { played = true; playResp(); o.disconnect(); } }, { threshold: 0.4 }).observe(resp);
    one('[data-resp-replay]', resp)!.addEventListener('click', playResp);
  }
  const enq = one('[data-enq]');
  if (enq) {
    const stages = $('.lb-step', enq), asks = stages.length - 1; // the last one is the completion state
    const back = one('[data-enq-back]', enq)!, next = one('[data-enq-next]', enq)!, count = one('[data-enq-count]', enq)!, bar = one('[data-enq-bar]', enq)!, people = one('[data-enq-people]', enq)!;
    let n = 0;
    const outs = () => $('[data-enq-out]', enq).forEach((el) => (el.textContent = demo[el.dataset.enqOut!]));
    const show = () => {
      swap(stages, n); outs();
      count.textContent = n < asks ? `Step ${n + 1} of ${asks}` : 'Complete'; bar.style.width = Math.min(1, (n + 1) / asks) * 100 + '%';
      back.hidden = n === 0; back.textContent = n === asks ? 'Start again' : 'Back';
      next.hidden = n === asks; next.textContent = n === asks - 1 ? 'Send demonstration enquiry' : 'Continue';
    };
    enq.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.dataset.enqKey) demo[i.dataset.enqKey] = i.value; });
    const bump = (d: number) => { demo.people = String(Math.min(12, Math.max(1, Number(demo.people) + d))); people.textContent = demo.people; };
    one('[data-enq-inc]', enq)!.addEventListener('click', () => bump(1));
    one('[data-enq-dec]', enq)!.addEventListener('click', () => bump(-1));
    next.addEventListener('click', () => { n = Math.min(asks, n + 1); show(); if (n === asks) playResp(); });
    back.addEventListener('click', () => { n = n === asks ? 0 : Math.max(0, n - 1); show(); });
  }

  // ---- Calculators (demonstration 05 and Golive's own). Formulas live in lab-calc.ts and are tested separately. ----
  const fmt: Record<string, (n: number) => string> = {
    ksh: (n) => ksh(Math.round(n)), pct: (n) => (Math.round(n * 10 + 1e-6) / 10).toLocaleString('en-KE') + '%', num: (n) => (Math.round(n * 10 + 1e-6) / 10).toLocaleString('en-KE'),
  };
  const run: Record<string, (g: (f: string) => number) => Record<string, number>> = {
    loan: (g) => loan(g('amount'), g('rate'), g('months')),
    education: (g) => education(g('tuition'), g('accommodation'), g('living'), g('years')),
    safari: (g) => safari(g('guests'), g('nights'), g('category'), g('destination')),
    yield: (g) => rentalYield(g('price'), g('rent'), g('expenses')),
    missed: (g) => missed(g('enquiries'), g('current'), g('target'), g('contribution')),
  };
  $('[data-calc]').forEach((box) => {
    /** A field's value as a number, kept inside the limits set on the input. Empty or invalid counts as the minimum. */
    const get = (f: string) => {
      const el = one<HTMLInputElement | HTMLSelectElement>(`[data-f="${f}"]`, box)!; let n = Number(el.value);
      if (!Number.isFinite(n)) n = 0;
      if (el instanceof HTMLInputElement) { if (el.min !== '') n = Math.max(Number(el.min), n); if (el.max !== '') n = Math.min(Number(el.max), n); }
      return n;
    };
    const calc = () => { const r = run[box.dataset.calc!](get); $('[data-o]', box).forEach((o) => (o.textContent = fmt[o.dataset.fmt || 'ksh'](r[o.dataset.o!]))); };
    box.addEventListener('input', calc); box.addEventListener('change', calc);
    const preset = one<HTMLSelectElement>('[data-preset]', box);
    preset?.addEventListener('change', () => { const o = JSON.parse(preset.value) as Record<string, number>; Object.entries(o).forEach(([k, val]) => { const el = one<HTMLInputElement>(`[data-f="${k}"]`, box); if (el) el.value = String(val); }); calc(); });
    calc();
  });
  const toolbox = one('[data-tools]');
  if (toolbox) {
    const tabs = $('[data-tool]', toolbox), panes = $('[data-calc]', toolbox);
    const pick = (i: number, focus = false) => { tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); swap(panes, i); if (focus) tabs[i].focus(); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(i));
      t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') pick((i + 1) % tabs.length, true); if (e.key === 'ArrowLeft') pick((i - 1 + tabs.length) % tabs.length, true); });
    });
  }

  // ---- Demonstration 06: follow-up timeline. A booking cancels every reminder not yet sent, and a person takes over. ----
  const fu = one('[data-fu]');
  if (fu) {
    const rows = $('li[data-day]', fu), bookRow = one('li[data-kind=booked]', fu)!, humanRow = one('li[data-kind=human]', fu)!, dayEl = one('[data-fu-day]', fu)!, note = one('[data-fu-note]', fu)!;
    const nextB = one<HTMLButtonElement>('[data-fu-next]', fu)!, accB = one<HTMLButtonElement>('[data-fu-accept]', fu)!, bookDay = Number(fu.dataset.book), last = Number(fu.dataset.last);
    let day = 1, booked = 0; // booked = the day the customer booked, 0 while still open
    const draw = () => {
      dayEl.textContent = booked ? `Booked on day ${booked}` : `Day ${day}`;
      let cancelled = 0;
      rows.forEach((li) => {
        const d = Number(li.dataset.day), st = one('[data-state]', li)!;
        li.classList.remove('done', 'now', 'off');
        if (li.dataset.kind === 'start') { li.classList.add('done'); st.textContent = 'Received'; }
        else if (booked ? d < booked : d <= day) { li.classList.add('done'); st.textContent = 'Sent'; }
        else if (booked) { li.classList.add('off'); st.textContent = 'Cancelled'; cancelled++; }
        else { st.textContent = 'Scheduled'; }
      });
      bookRow.hidden = humanRow.hidden = !booked; if (booked) one('[data-fu-bookday]', bookRow)!.textContent = `Day ${booked}`;
      note.hidden = !booked; note.textContent = booked ? `${cancelled} ${cancelled === 1 ? 'reminder' : 'reminders'} cancelled. No more automatic messages go to this customer.` : '';
      fu.dataset.cancelled = String(cancelled);
      nextB.disabled = !!booked || day >= last; accB.disabled = !!booked;
    };
    nextB.addEventListener('click', () => { if (booked || day >= last) return; day++; if (day === bookDay) booked = day; draw(); });
    accB.addEventListener('click', () => { if (!booked) { booked = day; draw(); } });
    one('[data-fu-reset]', fu)!.addEventListener('click', () => { day = 1; booked = 0; draw(); });
    draw();
  }

  // ---- The outcome: illustrative dashboard with a before and after view ----
  const dash = one('[data-dash]');
  if (dash) {
    type View = { funnel: number[]; response: string; sources: number[] };
    const views = JSON.parse(dash.dataset.views || '[]') as View[], btns = $('[data-dash-view]', dash);
    const top = Math.max(...views.map((w) => w.funnel[1]));
    const stages = $('.lb-funnel li > span', dash).map((el) => (el.textContent || '').toLowerCase());
    const show = (i: number) => {
      const w = views[i]; btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      w.funnel.forEach((n, k) => {
        one(`[data-dash-n="${k}"]`, dash)!.textContent = n.toLocaleString('en-KE');
        one(`[data-dash-bar="${k}"]`, dash)!.style.width = (k === 0 ? 100 : Math.max(3, (n / top) * 100)) + '%';
        if (k > 0) one(`[data-dash-rate="${k}"]`, dash)!.textContent = `${fmt.pct(rate(n, w.funnel[k - 1]))} of ${stages[k - 1]}`;
      });
      one('[data-dash-resp]', dash)!.textContent = w.response;
      one('[data-dash-conv]', dash)!.textContent = fmt.pct(rate(w.funnel[4], w.funnel[1]));
      w.sources.forEach((n, k) => { one(`[data-dash-src="${k}"]`, dash)!.style.width = n + '%'; one(`[data-dash-srcn="${k}"]`, dash)!.textContent = n + '%'; });
    };
    btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
    show(0);
  }

  // Getting started: steps highlight in turn while in view; journey stages light up as they arrive.
  const steps = one('[data-steps] .lb-steps');
  if (steps && !calm) {
    const items = $('li', steps); let cur = 0, timer = 0;
    steps.classList.add('run');
    new IntersectionObserver((es) => { clearInterval(timer); if (es[0].isIntersecting) timer = window.setInterval(() => { if (document.hidden) return; items[cur].classList.remove('on'); cur = (cur + 1) % items.length; items[cur].classList.add('on'); }, 7000); }, { threshold: 0.3 }).observe(steps);
  }
  // Richer motion (smooth scroll, line-by-line headings, parallax) loads only when motion is allowed.
  if (!calm) import('./lab-motion').catch(() => {});
}


/* Hero background: slow currents in Golive violet tones. Drawn small and blurred by CSS, so it stays cheap.
   One still frame for reduced motion; pauses when the hero is off screen or the tab is hidden. */
(() => {
  const cv = document.querySelector<HTMLCanvasElement>('[data-flow]');
  const ctx = cv?.getContext('2d');
  if (!cv || !ctx) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bands = [
    { y: 0.30, amp: 0.16, len: 1.1, w: 0.30, sp: 0.050, a: '111,42,232', b: '196,181,253', o: 0.55 },
    { y: 0.52, amp: 0.20, len: 0.8, w: 0.24, sp: -0.038, a: '185,162,255', b: '239,233,253', o: 0.80 },
    { y: 0.70, amp: 0.14, len: 1.5, w: 0.24, sp: 0.064, a: '255,154,122', b: '255,209,183', o: 0.62 },
    { y: 0.44, amp: 0.12, len: 1.3, w: 0.12, sp: -0.046, a: '255,209,183', b: '255,236,224', o: 0.6 },
    { y: 0.18, amp: 0.10, len: 1.9, w: 0.14, sp: -0.056, a: '196,181,253', b: '255,255,255', o: 0.70 },
  ];
  let W = 0, H = 0, raf = 0, seen = true, last = 0, t = 0;
  const size = () => { const r = cv.getBoundingClientRect(); W = cv.width = Math.max(160, Math.round(r.width / 4)); H = cv.height = Math.max(90, Math.round(r.height / 4)); };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const [i, k] of bands.entries()) {
      const g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, `rgba(${k.b},0)`); g.addColorStop(0.35, `rgba(${k.b},${k.o * 0.7})`); g.addColorStop(0.75, `rgba(${k.a},${k.o})`); g.addColorStop(1, `rgba(${k.a},${k.o * 0.5})`);
      ctx.fillStyle = g; ctx.beginPath();
      const edge = (x: number, side: number) => {
        const u = x / W, ph = t * k.sp * 6.283 + i * 1.7;
        const mid = k.y + k.amp * Math.sin(u * k.len * 6.283 + ph) + 0.05 * Math.sin(u * 2.3 * 6.283 - ph * 0.6) - u * 0.12;
        const wide = k.w * (0.55 + 0.45 * Math.sin(u * 3.1 + ph * 0.8 + i));
        return (mid + side * wide * 0.5) * H;
      };
      for (let x = 0; x <= W; x += 4) ctx.lineTo(x, edge(x, -1));
      for (let x = W; x >= 0; x -= 4) ctx.lineTo(x, edge(x, 1));
      ctx.closePath(); ctx.fill();
    }
  };
  const loop = (now: number) => {
    raf = 0;
    if (!seen || document.hidden) return;
    if (now - last > 32) { t += Math.min(0.1, (now - last) / 1000); last = now; draw(); drawStrands(); }
    raf = requestAnimationFrame(loop);
  };
  const go = () => { if (!still && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  // Fine strands over the soft bands: many lines of interest that gather towards the form, with a few enquiries travelling along them.
  const sv = document.querySelector<HTMLCanvasElement>('[data-strands]');
  const sx = sv?.getContext('2d');
  const N = 34, dots = Array.from({ length: 9 }, (_, i) => ({ j: (i * 7 + 3) % N, o: (i * 0.37) % 1, sp: 0.018 + (i % 4) * 0.006 }));
  let SW = 0, SH = 0;
  const strandY = (u: number, v: number) => {
    const base = 0.1 + 0.8 * v + 0.085 * Math.sin(u * 8.2 + t * 0.22 + v * 3.4) + 0.04 * Math.sin(u * 19 - t * 0.16 + v * 9);
    const pull = Math.min(1, u * u * 0.78);
    return (base + (0.46 - base) * pull) * SH;
  };
  const drawStrands = () => {
    if (!sv || !sx) return;
    sx.clearRect(0, 0, SW, SH);
    const g = sx.createLinearGradient(0, 0, SW, 0);
    g.addColorStop(0, 'rgba(111,42,232,0)'); g.addColorStop(0.3, 'rgba(111,42,232,.16)'); g.addColorStop(0.68, 'rgba(134,69,255,.42)'); g.addColorStop(1, 'rgba(255,154,122,.6)');
    sx.strokeStyle = g; sx.lineWidth = Math.max(1, SW / 1500);
    for (let j = 0; j < N; j++) {
      const v = j / (N - 1);
      sx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(v * 9.4 + 1));
      sx.beginPath();
      for (let x = 0; x <= SW; x += 10) sx.lineTo(x, strandY(x / SW, v));
      sx.stroke();
    }
    sx.globalAlpha = 1;
    for (const d of dots) {
      const u = (d.o + t * d.sp) % 1, x = u * SW, y = strandY(u, d.j / (N - 1)), r = Math.max(2, SW / 620);
      const glow = sx.createRadialGradient(x, y, 0, x, y, r * 5);
      glow.addColorStop(0, `rgba(255,255,255,${0.9 * Math.min(1, u * 4)})`); glow.addColorStop(0.3, `rgba(134,69,255,${0.5 * Math.min(1, u * 4)})`); glow.addColorStop(1, 'rgba(134,69,255,0)');
      sx.fillStyle = glow; sx.beginPath(); sx.arc(x, y, r * 5, 0, 6.283); sx.fill();
    }
  };
  const sizeStrands = () => { if (!sv) return; const r = sv.getBoundingClientRect(), k = Math.min(1.5, devicePixelRatio || 1); SW = sv.width = Math.round(r.width * k); SH = sv.height = Math.round(r.height * k); };
  const draw0 = draw;
  const drawAll = () => { draw0(); drawStrands(); };
  size(); sizeStrands(); t = 7; drawAll(); cv.classList.add('on'); sv?.classList.add('on');
  addEventListener('resize', () => { size(); sizeStrands(); drawAll(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }).observe(cv);
  document.addEventListener('visibilitychange', go);
  go();
})();

// Showcase: one service at a time. Any link to a service, from the menu or elsewhere, opens it here.
(() => {
  const show = document.querySelector<HTMLElement>('[data-show]');
  if (!show) return;
  const rail = show.querySelector<HTMLElement>('[role=tablist]')!;
  const tabs = $<HTMLAnchorElement>('[data-show-tab]', show);
  const panels = $('[data-show-panel]', show);
  const open = (id: string, focus = false) => {
    if (!panels.some((p) => p.id === id)) return false;
    panels.forEach((p) => { p.hidden = p.id !== id; });
    tabs.forEach((t) => {
      const on = t.dataset.showTab === id;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      if (!on) return;
      if (focus) t.focus({ preventScroll: true });
      rail.scrollTo({ left: t.offsetLeft - (rail.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    });
    const moved = show.dataset.at !== undefined && show.dataset.at !== id;
    show.dataset.at = id;
    if (moved) dispatchEvent(new Event('resize')); // the page below has moved: header counter and scroll effects re-measure
    return true;
  };
  open(panels.some((p) => `#${p.id}` === location.hash) ? location.hash.slice(1) : panels[0].id);
  show.dataset.ready = '';
  if (panels.some((p) => `#${p.id}` === location.hash)) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  // Capture phase, so the service is on the page before anything scrolls to it.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute('href')!.slice(1);
    const inside = a.matches('[data-show-tab],[data-show-go]');
    if (!open(id, a.matches('[data-show-tab]'))) return;
    if (!inside) return; // menu and other links carry on and scroll to the service
    e.preventDefault(); e.stopPropagation();
    history.replaceState(null, '', `#${id}`);
    if (rail.getBoundingClientRect().top < 96) rail.scrollIntoView({ block: 'start' });
  }, true);
  addEventListener('hashchange', () => { open(location.hash.slice(1)); });
  rail.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLAnchorElement); if (i < 0) return;
    const to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
    if (to < 0 || to === i && e.key !== 'Home') return;
    e.preventDefault(); open(tabs[(to + tabs.length) % tabs.length].dataset.showTab!, true);
  });
})();
