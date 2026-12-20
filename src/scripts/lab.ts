// Behaviour for the new-site preview (/lab). Nothing here sends, stores or charges anything.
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
    dds.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const open = b.getAttribute('aria-expanded') === 'true'; shut(b); b.setAttribute('aria-expanded', open ? 'false' : 'true'); }));
    burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
    document.addEventListener('click', (e) => { if (!nav.contains(e.target as Node)) shut(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
    $('a', nav).forEach((a) => a.addEventListener('click', () => { shut(); nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
  }

  // FAQs.
  $('.lb-q button').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));

  // ---- Website review form: one state shared by every copy on the page. Kept in memory only. ----
  const forms = $('[data-review]');
  if (forms.length) {
    const state: Record<string, string> = {};
    let at = 0;
    const total = $('[data-step]', forms[0]).length;
    const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    const phoneOk = (v: string) => v.replace(/\D/g, '').length >= 9;

    /** Returns an error message for the current step, or '' when it is complete. */
    const check = (f: HTMLElement): string => {
      const step = $('[data-step]', f)[at], type = step.dataset.type;
      $('input', step).forEach((i) => i.removeAttribute('aria-invalid'));
      if (type === 'choice') return state[step.dataset.step!] ? '' : 'Choose one option to continue.';
      if (type === 'contact') {
        const bad = (key: string) => one<HTMLInputElement>(`[data-key="${key}"]`, step)?.setAttribute('aria-invalid', 'true');
        const msgs: string[] = [];
        if (!(state.name || '').trim()) { bad('name'); msgs.push('your name'); }
        if (!(state.business || '').trim()) { bad('business'); msgs.push('your business name'); }
        if (!emailOk((state.email || '').trim())) { bad('email'); msgs.push('a valid email address'); }
        if (!phoneOk(state.phone || '')) { bad('phone'); msgs.push('a phone number with at least 9 digits'); }
        return msgs.length ? 'Please enter ' + msgs.join(', ') + '.' : '';
      }
      return '';
    };

    const paint = () => forms.forEach((f) => {
      swap($('[data-step]', f), at);
      one('.lb-form-bar b', f)!.style.width = ((at + 1) / total) * 100 + '%';
      one('[data-stepcount]', f)!.textContent = `Step ${at + 1} of ${total}`;
      one('[data-back]', f)!.hidden = at === 0;
      one('[data-next]', f)!.hidden = at === total - 1;
      $<HTMLInputElement>('input[data-key]', f).forEach((i) => { const v = state[i.dataset.key!] ?? ''; if (i.type === 'radio') i.checked = i.value === v; else if (i.value !== v) i.value = v; });
      const dl = one('[data-summary]', f);
      if (dl) { dl.textContent = ''; [['sells', 'Service'], ['channel', 'Enquiries arrive by'], ['followup', 'After a quotation'], ['site', 'Website'], ['name', 'Name'], ['business', 'Business'], ['email', 'Email'], ['phone', 'Phone']].forEach(([k, label]) => { const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = label; dd.textContent = state[k] || 'Not given'; d.append(dt, dd); dl.append(d); }); }
    });

    forms.forEach((f) => {
      const err = one('[data-err]', f)!;
      f.addEventListener('submit', (e) => e.preventDefault());
      f.addEventListener('input', (e) => { const i = e.target as HTMLInputElement; if (!i.dataset?.key) return; state[i.dataset.key] = i.value; err.textContent = ''; i.removeAttribute('aria-invalid'); forms.forEach((o) => { if (o !== f) $<HTMLInputElement>(`input[data-key="${i.dataset.key}"]`, o).forEach((x) => { if (x.type === 'radio') x.checked = x.value === i.value; else x.value = i.value; }); }); });
      one('[data-next]', f)!.addEventListener('click', () => { const m = check(f); err.textContent = m; if (m) { one<HTMLInputElement>('[aria-invalid=true]', f)?.focus(); return; } forms.forEach((o) => (one('[data-err]', o)!.textContent = '')); at = Math.min(total - 1, at + 1); paint(); });
      one('[data-back]', f)!.addEventListener('click', () => { err.textContent = ''; at = Math.max(0, at - 1); paint(); });
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') { e.preventDefault(); one('[data-next]', f)!.click(); } });
    });
  }

  // ---- Demonstration: visual enquiry form, which feeds the lead-response demo ----
  const demo = { service: 'Office fit-out', size: '50 to 150 m²', timing: 'This month' } as Record<string, string>;
  const resp = one('[data-resp]');
  const playResp = () => {
    if (!resp) return;
    $('[data-resp-sum]', resp).forEach((el) => (el.textContent = `${demo.service} · ${demo.size} · ${demo.timing}`));
    const phrase: Record<string, string> = { 'Office fit-out': 'an office fit-out', 'Fitted kitchen': 'a fitted kitchen', Wardrobes: 'fitted wardrobes' };
    one('[data-resp-svc]', resp)!.textContent = phrase[demo.service] ?? demo.service.toLowerCase();
    const items = $('li', resp); items.forEach((li) => li.classList.remove('on'));
    items.forEach((li, i) => setTimeout(() => li.classList.add('on'), calm ? 0 : 400 + i * 1300));
  };
  if (resp) {
    let played = false;
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !played) { played = true; playResp(); o.disconnect(); } }, { threshold: 0.4 }).observe(resp);
    one('[data-resp-replay]', resp)!.addEventListener('click', playResp);
  }
  const enq = one('[data-enq]');
  if (enq) {
    const stages = $('.lb-step', enq), back = one('[data-enq-back]', enq)!, next = one('[data-enq-next]', enq)!, count = one('[data-enq-count]', enq)!, done = one('[data-enq-done]', enq)!;
    let n = 0;
    const show = () => { swap(stages, n); count.textContent = `Question ${n + 1} of ${stages.length}`; back.hidden = n === 0; next.textContent = n === stages.length - 1 ? 'Send demonstration enquiry' : 'Continue'; };
    enq.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.dataset.enqKey) demo[i.dataset.enqKey] = i.value; });
    next.addEventListener('click', () => { if (n < stages.length - 1) { n++; done.hidden = true; show(); } else { done.hidden = false; playResp(); } });
    back.addEventListener('click', () => { n = Math.max(0, n - 1); done.hidden = true; show(); });
  }

  // ---- Demonstration: follow-up timeline. Accepting cancels every reminder not yet sent. ----
  const fu = one('[data-fu]');
  let acceptFollowUp = () => {};
  if (fu) {
    const rows = $('li[data-day]', fu), accRow = one('li[data-kind=accepted]', fu)!, dayEl = one('[data-fu-day]', fu)!, nextB = one<HTMLButtonElement>('[data-fu-next]', fu)!, accB = one<HTMLButtonElement>('[data-fu-accept]', fu)!, last = Number(fu.dataset.last);
    let day = 0, accepted = false;
    const draw = () => {
      dayEl.textContent = accepted ? `Accepted on day ${day}` : `Day ${day}`;
      rows.forEach((li) => {
        const d = Number(li.dataset.day), kind = li.dataset.kind, st = one('[data-state]', li)!;
        li.classList.remove('done', 'now', 'off');
        if (kind === 'sent') { li.classList.add('done'); st.textContent = 'Sent'; }
        else if (kind === 'waiting') { if (accepted) { li.classList.add('done'); st.textContent = 'Answered'; } else { li.classList.add('now'); st.textContent = 'Open'; } }
        else if (day >= d) { li.classList.add('done'); st.textContent = `Sent on day ${d}`; }
        else if (accepted) { li.classList.add('off'); st.textContent = 'Cancelled'; }
        else { st.textContent = `Scheduled for day ${d}`; }
      });
      accRow.hidden = !accepted;
      nextB.disabled = accepted || day >= last; accB.disabled = accepted;
    };
    nextB.addEventListener('click', () => { if (!accepted && day < last) { day++; draw(); } });
    acceptFollowUp = () => { if (!accepted) { accepted = true; draw(); } };
    accB.addEventListener('click', acceptFollowUp);
    one('[data-fu-reset]', fu)!.addEventListener('click', () => { day = 0; accepted = false; draw(); const q = one('[data-quote]'); if (q) { one('[data-accepted]', q)!.hidden = true; one<HTMLButtonElement>('[data-accept]', q)!.disabled = false; } });
    draw();
  }

  // ---- Demonstration: interactive quotation. Total = base + every ticked extra. No payment. ----
  const q = one('[data-quote]');
  if (q) {
    const base = Number(q.dataset.base), out = one('[data-total]', q)!, boxes = $<HTMLInputElement>('input[data-price]', q), acc = one<HTMLButtonElement>('[data-accept]', q)!;
    const sum = () => { out.textContent = ksh(boxes.reduce((a, b) => a + (b.checked ? Number(b.dataset.price) : 0), base)); };
    boxes.forEach((b) => b.addEventListener('change', sum)); sum();
    acc.addEventListener('click', () => { one('[data-accepted]', q)!.hidden = false; acc.disabled = true; acceptFollowUp(); });
  }

  // Getting started: steps highlight in turn while in view; journey stages light up as they arrive.
  const steps = one('[data-steps] .lb-steps');
  if (steps && !calm) {
    const items = $('li', steps); let cur = 0, timer = 0;
    steps.classList.add('run');
    new IntersectionObserver((es) => { clearInterval(timer); if (es[0].isIntersecting) timer = window.setInterval(() => { if (document.hidden) return; items[cur].classList.remove('on'); cur = (cur + 1) % items.length; items[cur].classList.add('on'); }, 7000); }, { threshold: 0.3 }).observe(steps);
  }
  const path = one('[data-journey] .lb-path');
  if (path) {
    const items = $('li', path);
    if (calm) items.forEach((li) => li.classList.add('on'));
    else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { items.forEach((li, i) => setTimeout(() => li.classList.add('on'), i * 900)); o.disconnect(); } }, { threshold: 0.4 }).observe(path);
  }
}
