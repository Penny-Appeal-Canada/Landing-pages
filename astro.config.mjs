// @ts-check
import { defineConfig } from 'astro/config';

// Fully static site for Cloudflare Pages. No adapter, no server code.
export default defineConfig({
  site: 'https://l.pennyappeal.ca',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // dist/<slug>.html → served at /<slug> with no redirect hop on ad clicks
    format: 'file',
    inlineStylesheets: 'always',
  },
  image: {
    // Images are optimised at build time by sharp (AVIF + WebP).
    responsiveStyles: false,
  },
  devToolbar: { enabled: false },
});
