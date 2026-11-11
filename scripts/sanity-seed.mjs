// Turns the bundled JSON content into studio/seed.ndjson, ready for
//   cd studio && npx sanity dataset import seed.ndjson production --replace
// so Sanity starts with exactly what the site shows today.
import { readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

const load = async (f) => JSON.parse(await readFile(`src/content/data/${f}.json`, 'utf8'));
// Sanity needs a _key on every object inside an array.
const keyed = (v) =>
  Array.isArray(v) ? v.map((x) => (x && typeof x === 'object' ? { _key: randomUUID().slice(0, 12), ...keyed(x) } : x))
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, keyed(x)]))
  : v;

const [site, home, proc, about, services, cases, clients] = await Promise.all(
  ['site', 'home', 'process', 'about', 'services', 'cases', 'clients'].map(load),
);
const { ga4, languages, ...siteRest } = site;
const docs = [
  { _id: 'siteSettings', _type: 'siteSettings', ...keyed(siteRest) },
  { _id: 'homePage', _type: 'homePage', ...keyed({ hero: home.hero, actions: home.actions, triggers: home.triggers, benefits: home.benefits, faq: home.faq, callPoints: home.callPoints }) },
  { _id: 'processPage', _type: 'processPage', ...keyed({ wheelStages: proc.wheelStages.map(({ num, title, body }) => ({ num, title, body })), stages: proc.stages, sixQuestions: proc.sixQuestions }) },
  { _id: 'aboutPage', _type: 'aboutPage', ...keyed({ values: about.values }) },
  ...services.map(({ slug, ...s }) => ({ _id: `service-${slug}`, _type: 'service', slug: { _type: 'slug', current: slug }, ...keyed(s) })),
  ...cases.map(({ slug, ...c }, i) => ({ _id: `case-${slug}`, _type: 'caseStudy', order: i + 1, slug: { _type: 'slug', current: slug }, ...keyed(c) })),
  ...clients.logos.map((l, i) => ({ _id: `client-${l.key}`, _type: 'clientLogo', order: i + 1, ...l })),
];
await writeFile('studio/seed.ndjson', docs.map((d) => JSON.stringify(d)).join('\n') + '\n');
console.log(`Wrote ${docs.length} documents to studio/seed.ndjson`);
