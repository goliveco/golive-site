// Pulls brand and case-study images from the current golive.co.ke site into
// public/assets at build time, and records which ones arrived in
// src/content/data/asset-manifest.json. Anything that fails is served from
// golive.co.ke instead, so a failed download never breaks the build.
import { mkdir, writeFile, access } from 'node:fs/promises';

const ORIGIN = 'https://golive.co.ke/assets/';
const FILES = [
  'logo-icon-dark.png', 'logo-icon-color-sm.png', 'logo-full-sm.png', 'share.png',
  'hero-person.webp', 'about-people.webp',
  'ins-first-hour.webp', 'ins-events.webp', 'ins-campaigns.webp', 'ins-homepage.webp', 'ins-measurement.webp',
  'case-afex-hub.webp', 'case-aar-hospital.jpg', 'case-tekkerz.jpg', 'case-allison-wanaina.jpg',
  'case-ol-pejeta.webp', 'case-ankole-grill.webp', 'case-ebee.webp', 'case-mahindra-kenya.webp',
  'case-dynamic-people.webp', 'case-lanterns-for-light.webp', 'case-kcspog.jpg', 'case-afcaa.jpg',
  'client-aar-hospital.png', 'client-helen-keller.png', 'client-aar-healthcare.png', 'client-aspira.png',
  'client-ankole.png', 'client-afex-hub.png', 'client-lions.png', 'client-ol-pejeta.png',
  'client-mahindra.png', 'client-ebee.png', 'client-intra-africa.png',
];

await mkdir('public/assets', { recursive: true });
const local = [];
await Promise.all(FILES.map(async (f) => {
  try { await access(`public/assets/${f}`); local.push(f); return; } catch {}
  try {
    const r = await fetch(ORIGIN + f, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(String(r.status));
    await writeFile(`public/assets/${f}`, Buffer.from(await r.arrayBuffer()));
    local.push(f);
  } catch (e) {
    console.warn(`[assets] ${f} not fetched (${e.message}); using golive.co.ke`);
  }
}));
await writeFile('src/content/data/asset-manifest.json', JSON.stringify(local.sort(), null, 2));
console.log(`[assets] ${local.length}/${FILES.length} local`);
