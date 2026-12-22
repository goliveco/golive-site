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
    const secs = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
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
        secs.forEach((el, i) => { if (el.getBoundingClientRect().top <= mark) at = i; });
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
    // With motion allowed, lab-motion.ts drives the stages from the scroll position; this is the fallback.
    const lightAll = () => items.forEach((li) => li.classList.add('on'));
    if (calm) lightAll(); else import('./lab-motion').catch(lightAll);
  }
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
    { y: 0.68, amp: 0.14, len: 1.5, w: 0.20, sp: 0.064, a: '20,7,90', b: '111,42,232', o: 0.28 },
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
    if (now - last > 32) { t += Math.min(0.1, (now - last) / 1000); last = now; draw(); }
    raf = requestAnimationFrame(loop);
  };
  const go = () => { if (!still && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  size(); t = 7; draw(); cv.classList.add('on');
  addEventListener('resize', () => { size(); draw(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }).observe(cv);
  document.addEventListener('visibilitychange', go);
  go();
})();
