// Richer motion for the new-site preview (/lab): smooth scrolling, line-by-line headings, parallax and scroll-driven
// sections. Loaded only when the visitor has not asked for reduced motion; the page reads fully without it.
// Libraries: GSAP with ScrollTrigger and SplitText (standard no-charge licence) and Lenis (MIT).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
const root = document.querySelector<HTMLElement>('.lb')!;
const all = (s: string) => gsap.utils.toArray<HTMLElement>(s, root);
const ease = 'power3.out';
const mm = gsap.matchMedia();

// 1. Smooth scrolling with a mouse or trackpad. Touch screens keep their native scroll.
mm.add('(hover: hover) and (pointer: fine)', () => {
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); };
});

// 2. Headings rise line by line from behind a mask. The split is redone when fonts load or the width changes.
all('.lb-h1, .lb-h2').forEach((h) => {
  h.classList.remove('lb-r'); h.classList.add('lb-split-h');
  SplitText.create(h, {
    type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'lb-line',
    onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.5, ease, stagger: 0.12, scrollTrigger: { trigger: h, start: 'top 88%', once: true } }),
  });
});

// 3. A thin progress line across the top of the page.
const prog = document.createElement('i'); prog.className = 'lb-prog'; prog.setAttribute('aria-hidden', 'true'); root.prepend(prog);
gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.4 } });

// 4. Parallax on wide screens: the hero card and background drift apart, and each demonstration moves against its text.
mm.add('(min-width: 901px)', () => {
  const hero = root.querySelector('.lb-hero');
  if (hero) {
    const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 };
    gsap.to('.lb-hero .lb-form', { y: -56, ease: 'none', scrollTrigger: st });
    gsap.to('.lb-flow canvas', { yPercent: 14, ease: 'none', scrollTrigger: st });
    gsap.to('.lb-hero .lb-hero-in > div:first-child', { y: 36, opacity: 0.35, ease: 'none', scrollTrigger: st });
  }
  all('.lb-part').forEach((part) => {
    const demo = part.querySelector('.lb-demo'), txt = part.querySelector('.lb-part-txt');
    const st = { trigger: part, start: 'top bottom', end: 'bottom top', scrub: 0.8 };
    if (demo) gsap.fromTo(demo, { y: 64 }, { y: -64, ease: 'none', scrollTrigger: st });
    if (txt) gsap.fromTo(txt, { y: -18 }, { y: 18, ease: 'none', scrollTrigger: st });
    const ph = part.querySelector('.lb-ph');
    if (ph) gsap.fromTo(ph, { backgroundPositionY: '0%' }, { backgroundPositionY: '100%', ease: 'none', scrollTrigger: st });
  });
  all('.lb-results > *').forEach((card, i) => gsap.fromTo(card, { y: 30 + (i % 3) * 22 }, { y: 0, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 55%', scrub: 0.8 } }));
});

// 5. The journey lights up stage by stage as you scroll through it, and goes back when you scroll up.
const path = root.querySelector<HTMLElement>('[data-journey] .lb-path');
if (path) {
  const items = Array.from(path.querySelectorAll('li'));
  path.classList.add('lb-scrub');
  ScrollTrigger.create({
    trigger: path, start: 'top 78%', end: 'bottom 52%', scrub: true,
    onUpdate: (s) => { const n = Math.max(1, Math.ceil(s.progress * items.length + 0.001)); items.forEach((li, i) => li.classList.toggle('on', i < n)); path.style.setProperty('--p', String(s.progress)); },
  });
}

// 6. The closing band opens from a rounded card to full width as it arrives.
const close = root.querySelector('.lb-close');
if (close) gsap.fromTo(close, { clipPath: 'inset(0% 5% 0% 5% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: close, start: 'top 95%', end: 'top 35%', scrub: 0.6 } });

// 7. List rows and steps arrive one after another.
all('.lb-list, .lb-ticks, .lb-steps, .lb-faq').forEach((list) => {
  const rows = Array.from(list.children) as HTMLElement[];
  rows.forEach((r) => { r.classList.remove('lb-r'); r.querySelectorAll('.lb-r').forEach((c) => c.classList.add('in')); });
  gsap.from(rows, { y: 26, opacity: 0, duration: 1.2, ease, stagger: 0.09, scrollTrigger: { trigger: list, start: 'top 84%', once: true } });
});

addEventListener('load', () => ScrollTrigger.refresh());
