// Page-level JSON-LD for the product pages and case studies (the Organization graph lives in Base.astro).
const SITE = 'https://golive.co.ke';
const ORG = { '@id': `${SITE}/#org` };

const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${path}` })),
});

export const serviceSchema = (o: { path: string; name: string; serviceType: string; description: string }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service', '@id': `${SITE}${o.path}#service`, name: o.name, serviceType: o.serviceType, description: o.description,
      url: `${SITE}${o.path}`, provider: ORG, areaServed: ['Kenya', 'East Africa', 'United Kingdom', 'United States'],
    },
    crumbs([['Home', '/'], [o.name, o.path]]),
  ],
});

export const caseStudySchema = (o: { path: string; headline: string; description: string; client: string }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article', '@id': `${SITE}${o.path}#article`, headline: o.headline, description: o.description, url: `${SITE}${o.path}`,
      author: ORG, publisher: ORG, about: { '@type': 'Organization', name: o.client }, articleSection: 'Case study', inLanguage: 'en',
    },
    crumbs([['Home', '/'], [o.client, o.path]]),
  ],
});
