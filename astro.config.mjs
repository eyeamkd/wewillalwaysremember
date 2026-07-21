import { defineConfig } from 'astro/config';

// Deployed as a GitHub Pages project site. When the custom domain
// (wewillalwaysremember.in) is connected, change `site` to it and remove `base`.
export default defineConfig({
  site: 'https://eyeamkd.github.io',
  base: '/wewillalwaysremember',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
