import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import faqSchema from './integrations/faq-schema.mjs';

export default defineConfig({
  site: 'https://golive.co.ke',
  trailingSlash: 'ignore',
  // Archived pages send visitors to the homepage.
  redirects: { '/classic': '/', '/test': '/' },
  integrations: [react(), faqSchema()],
  vite: { plugins: [tailwindcss()] },
});
