import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { DEFAULT_MARKET, MARKETS, isIndexable } from './src/i18n/markets.ts';

// Locales du sitemap : sous-dossier -> code hreflang (balises xhtml:link entre versions d'une page)
const sitemapLocales = Object.fromEntries(
  Object.values(MARKETS).map((m) => [m.prefix ? m.prefix.slice(1) : m.id, m.hreflang]),
);

export default defineConfig({
  site: 'https://alefia.co',
  trailingSlash: 'never',
  // Site statique par défaut : meilleur TTFB et pages toujours crawlables.
  // Seules les routes /api opt-out via `export const prerender = false`.
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true },
    speedInsights: { enabled: true },
    imageService: true,
  }),
  integrations: [
    tailwind(),
    react(),
    sitemap({
      // Seules les pages déclarées dans src/i18n/markets.ts (INDEXABLE_PATHS) et leurs versions par pays.
      // Pages légales, 404, archives : noindex, exclues du sitemap.
      filter: (page) => isIndexable(new URL(page).pathname),
      i18n: { defaultLocale: DEFAULT_MARKET, locales: sitemapLocales },
      changefreq: 'weekly',
      lastmod: new Date(),
    }),
  ],
  vite: {
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            lucide: ['lucide-react'],
          },
        },
      },
    },
  },
});
