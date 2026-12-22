// Shared by every page: sections fade in, bars grow, and the phone menu closes after a choice.
const all = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
all('.nx .rv').forEach((x) => seen.observe(x));

// Bars grow from zero the first time they are seen. Without this script they are drawn at full size.
const bars = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('up'); bars.unobserve(e.target); } }), { threshold: 0.2 });
all('.nx .grow').forEach((x) => bars.observe(x));

all('.mb a').forEach((a) => a.addEventListener('click', () => { a.closest('details')!.open = false; }));
