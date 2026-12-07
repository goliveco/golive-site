import manifest from './content/data/asset-manifest.json';
const local = new Set<string>(manifest as string[]);
/** Path to an image: self-hosted when the build fetched it, else the live golive.co.ke copy. */
export const asset = (file: string) => {
  if (/^https?:\/\//.test(file) || file.startsWith('/images/')) return file; // already absolute, e.g. a Sanity image URL
  const name = file.replace(/^\/?assets\//, '');
  return local.has(name) ? `/assets/${name}` : `https://golive.co.ke/assets/${name}`;
};
export const WA = 'https://wa.me/254720975909';
