// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Static portfolio. No SSR, no client framework, no JS bundles — the small
 * enhancement script is inlined into the HTML and everything is self-hosted.
 */
export default defineConfig({
  /**
   * The dev toolbar docks bottom-centre, which is exactly where the footer
   * link row sits — measured: it covered the "/uses" link completely, so
   * clicks hit the toolbar instead of the page. Disable it rather than fight
   * for the same pixels; nothing on the site depends on it.
   */
  devToolbar: { enabled: false },
  site: 'https://shashankgautam.dev',
  output: 'static',
  trailingSlash: 'ignore',
  // /cv is intentionally noindex + disallowed in robots.txt, so it must not
  // appear in the sitemap either — contradicting signals get pages dropped.
  integrations: [sitemap({ filter: (page) => !page.includes("/cv") })],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    // Inline anything under 4 kB: fewer round-trips on a single-page site.
    inlineStylesheets: 'auto',
  },
});
