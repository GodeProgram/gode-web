# gode.es

Portfolio de Gode, hecho con Astro.

- `npm install` y `npm run dev` para trabajar en local.
- `npm run build` genera la web en `dist/`. En Vercel se detecta sola como proyecto Astro.
- Textos y datos de contacto: `src/data/sitio.ts` y `src/pages/index.astro`.
- Al publicar el repositorio de Naviweb, pega su dirección en `repoNaviweb` (`src/data/sitio.ts`).
- Se usa Astro 6 porque el compilador nativo de Astro 7 lo bloquea Windows en este equipo.
- Si añades un servicio externo, permítelo en la CSP de `vercel.json`.
