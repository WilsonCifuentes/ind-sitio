// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Cambiar por la URL definitiva cuando exista (por ejemplo, el dominio de Vercel)
  site: 'https://ind-consultoria.vercel.app',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
