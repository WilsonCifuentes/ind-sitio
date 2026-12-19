# Sitio web de iND · Inteligencia de Negocios Digital

Sitio estático hecho con [Astro](https://astro.build) y publicado en Vercel. Cada cambio que se sube a la rama `main` se publica solo.

## Cómo editar el contenido

| Qué cambiar | Dónde |
|---|---|
| Servicios (título, resumen, lista) | `src/content/servicios/es/*.md` |
| Casos de éxito | `src/content/casos/es/*.md` (copia uno existente para crear otro) |
| Teléfono, correo, LinkedIn, clave del formulario | `src/i18n/ui.ts` |
| Textos de la página de inicio (cifras, pasos, paquetes, trayectoria) | `src/pages/index.astro` (parte de arriba, entre `---`) |
| Datos ficticios de las demos de tableros | `src/scripts/demos.ts` |
| Logo e ícono | `public/logo-ind.svg`, `public/logo-ind-blanco.svg`, `public/favicon.svg` |

## Probar en tu computadora

```
bun install
bun run dev
```

Abre http://localhost:4321.
