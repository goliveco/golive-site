// Adds FAQPage JSON-LD to every built page that shows "Questions we hear" (<details class="v-faq">),
// so the schema always matches the visible questions and answers. Pages that already carry FAQPage are skipped.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const strip = (s) =>
  s.replace(/<span[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|&#x27;/g, '’').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

export default function faqSchema() {
  return {
    name: 'golive-faq-schema',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let n = 0;
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          if (!html.includes('v-faq') || html.includes('"FAQPage"')) continue;
          const items = [...html.matchAll(/<details class="v-faq"[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g)]
            .map(([, q, a]) => ({ q: strip(q), a: strip(a) }))
            .filter((x) => x.q && x.a);
          if (!items.length) continue;
          const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) };
          await writeFile(file, html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script></head>`));
          n++;
        }
        logger.info(`FAQPage schema added to ${n} page(s)`);
      },
    },
  };
}
