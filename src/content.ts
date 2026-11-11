/**
 * Content layer. Every page reads its content through these functions.
 *
 * When SANITY_PROJECT_ID is set (in Vercel's environment variables), content
 * comes from Sanity, so the team edits it in the Studio and a publish triggers
 * a rebuild. If Sanity is not configured yet, or a document type has no
 * content in Sanity yet, the bundled JSON in src/content/data is used instead,
 * so the site always builds.
 */
import { createClient, type SanityClient } from '@sanity/client';
import siteJson from './content/data/site.json';
import homeJson from './content/data/home.json';
import processJson from './content/data/process.json';
import aboutJson from './content/data/about.json';
import servicesJson from './content/data/services.json';
import casesJson from './content/data/cases.json';
import clientsJson from './content/data/clients.json';

export type Site = typeof siteJson;
export type Home = typeof homeJson;
export type Process = typeof processJson;
export type About = typeof aboutJson;
export type Service = (typeof servicesJson)[number];
export type Case = (typeof casesJson)[number] & {
  url?: string; urlLabel?: string; metricN?: string; metricL?: string; outcome?: string; challenge?: string;
};
export type ClientLogo = (typeof clientsJson)['logos'][number];

const projectId = import.meta.env.SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.SANITY_DATASET as string | undefined) ?? 'production';

const client: SanityClient | null = projectId
  ? createClient({ projectId, dataset, apiVersion: '2026-10-01', useCdn: false, perspective: 'published', timeout: 15000, maxRetries: 1 })
  : null;

let sanityHits = 0;
/** Where this build's content came from, shown in each page's <meta name="content-source">. */
export const contentSource = () =>
  !client ? 'local-json' : sanityHits > 0 ? `sanity:${projectId}/${dataset}` : 'local-json (sanity unreachable)';

async function fromSanity<T>(query: string, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    const result = await client.fetch<T | null>(query);
    const empty = result == null || (Array.isArray(result) && result.length === 0);
    if (empty) console.warn(`[content] Sanity returned nothing for: ${query.slice(0, 60)}… using bundled JSON`);
    if (!empty) sanityHits++;
    return empty ? fallback : (result as T);
  } catch (e) {
    console.warn(`[content] Sanity fetch failed (${(e as Error).message}); using bundled JSON`);
    return fallback;
  }
}

// Images: an uploaded Sanity image wins; otherwise the legacy file name in /assets.
export const getSite = () => fromSanity<Site>(`*[_id == "siteSettings"][0]`, siteJson);
export const getHome = () => fromSanity<Home>(`*[_id == "homePage"][0]`, homeJson);
export const getProcess = () => fromSanity<Process>(`*[_id == "processPage"][0]`, processJson);
export const getAbout = () => fromSanity<About>(`*[_id == "aboutPage"][0]`, aboutJson);
export const getServices = () =>
  fromSanity<Service[]>(`*[_type == "service"] | order(num asc){..., "slug": slug.current}`, servicesJson);
export const getCases = () =>
  fromSanity<Case[]>(
    `*[_type == "caseStudy"] | order(order asc){..., "slug": slug.current, "img": coalesce(image.asset->url, img)}`,
    casesJson as Case[],
  );
export const getClientLogos = () =>
  fromSanity<ClientLogo[]>(
    `*[_type == "clientLogo"] | order(order asc){..., "file": coalesce(logo.asset->url, file)}`,
    clientsJson.logos,
  );
