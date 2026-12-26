import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.gode.es',
  // Todo el CSS y el JS va en archivos: así la CSP de vercel.json no necesita 'unsafe-inline'.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
