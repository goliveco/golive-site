import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://golive.co.ke',
  trailingSlash: 'ignore',
  // Archived pages send visitors to the homepage.
  redirects: { '/classic': '/', '/test': '/' },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
