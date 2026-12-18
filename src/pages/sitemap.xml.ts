import { LIVE_LANGS as LANGS, homePath } from '../i18n/home';
import { stories } from '../content/data/stories';
const SITE = 'https://golive.co.ke';
const sectors: string[] = [];
const posts = Object.entries(import.meta.glob<{ frontmatter: { date: string; updated?: string } }>('../blog/*.md', { eager: true })).map(([p, m]) => ({
  slug: p.split('/').pop()!.replace(/\.md$/, ''),
  lastmod: new Date(m.frontmatter.updated ?? m.frontmatter.date).toISOString().slice(0, 10),
}));
export const GET = () => {
  const alt = LANGS.length < 2 ? '' : LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${homePath(l)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`;
  const homes = LANGS.map((l) => `<url><loc>${SITE}${homePath(l)}</loc>${alt}<changefreq>weekly</changefreq><priority>${l === 'en' ? '1.0' : '0.8'}</priority></url>`);
  const pages = [...['platforms', 'sales-pipeline', 'care', 'customers', ...stories.map((x) => `work/${x.slug}`)].map((s) => `<url><loc>${SITE}/${s}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`), ...sectors.map((s) => `<url><loc>${SITE}/${s}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`), `<url><loc>${SITE}/blog</loc><changefreq>weekly</changefreq><priority>0.6</priority></url>`, ...posts.map((p) => `<url><loc>${SITE}/blog/${p.slug}</loc><lastmod>${p.lastmod}</lastmod><priority>0.6</priority></url>`), `<url><loc>${SITE}/about</loc><priority>0.6</priority></url>`, `<url><loc>${SITE}/contact</loc><priority>0.6</priority></url>`, `<url><loc>${SITE}/privacy</loc><priority>0.2</priority></url>`];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${[...homes, ...pages].join('')}</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
