import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://wewillalwaysremember.in',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
