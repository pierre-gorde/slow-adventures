// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';
import netlify from '@astrojs/netlify';
import { readdirSync, readFileSync } from 'node:fs';
import rehypeCarnetSections from './src/lib/rehype-carnet-sections.mjs';

// Blog « Carnet de route » : la page liste n'entre dans le plan du site
// qu'à partir du premier article publié (sans `draft: true`).
const carnetDir = new URL('./src/content/carnet/', import.meta.url);
const carnetPublie = readdirSync(carnetDir).some(
  (f) =>
    f.endsWith('.md') &&
    !/^draft:\s*true/m.test(readFileSync(new URL(f, carnetDir), 'utf-8'))
);

export default defineConfig({
  site: process.env.SITE_URL || 'https://slowadventures.fr',
  adapter: netlify(),
  // L'ancienne page « Destinations » devient « Circuits ».
  // Les pages /destinations/<pays>/ restent en ligne pour le référencement.
  redirects: {
    '/destinations': '/circuits/',
    // Circuits masqués (`masque: true` dans src/data/circuits.ts) :
    // leur ancienne adresse renvoie vers la liste. Retirer la ligne si on
    // réaffiche le circuit (vérifié par tests/pages/circuits.test.ts).
    '/circuits/rocheuses-canadiennes': '/circuits/',
    // Anciennes fiches destinations retirées (draft: true).
    '/destinations/canada-grandeur-nature': '/circuits/',
    '/destinations/yukon-bout-du-monde': '/circuits/',
    '/destinations/alaska-grand-nord': '/circuits/',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/decouvrir') &&
        !page.includes('/projet') &&
        (carnetPublie || !page.includes('/carnet-de-route')),
    }),
    robotsTxt(),
  ],
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
    ],
  },
  markdown: { rehypePlugins: [rehypeCarnetSections] },
  vite: { plugins: [tailwindcss()] },
});
