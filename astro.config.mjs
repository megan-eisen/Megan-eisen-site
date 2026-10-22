import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static marketing site — two routes: / (Megan Eisen) and /optimo (Óptimo).
// Output is fully static HTML; interactions are progressive-enhancement client scripts.
export default defineConfig({
  site: 'https://meganeisen.com',
  output: 'static',
  compressHTML: true,
  // Trailing slashes: GitHub Pages serves /optimo/ — keep links and the
  // sitemap consistent with that so canonicals don't fight the 301.
  trailingSlash: 'ignore',
  // Legacy URLs Google still crawls as 404s. The current site uses homepage
  // anchor sections instead of standalone pages, so point these at them.
  // Static output emits a redirect page (meta-refresh + canonical) per path.
  redirects: {
    '/work': '/#work',
    '/contact': '/#contact',
  },
  integrations: [
    sitemap({
      lastmod: new Date(),
      changefreq: 'monthly',
      priority: 0.8,
      serialize(item) {
        // Home page is the primary entry point.
        if (item.url === 'https://meganeisen.com/') item.priority = 1.0;
        return item;
      },
    }),
  ],
});
