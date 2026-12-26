// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// gode.es redirige a www.gode.es, así que esta es la dirección canónica.
	site: 'https://www.gode.es',
	trailingSlash: 'always',
	integrations: [
		sitemap({ filter: (pagina) => !pagina.includes('/privacidad/') }),
	],
	// Las fuentes se descargan al compilar y se sirven desde el propio dominio.
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Gabarito',
			cssVariable: '--font-display',
			weights: [600, 700],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Figtree',
			cssVariable: '--font-body',
			weights: [400, 600],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
