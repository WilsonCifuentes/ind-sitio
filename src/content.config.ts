// Colecciones de contenido: cada servicio y cada caso es un archivo Markdown.
// Para agregar uno nuevo, copia un archivo existente en src/content/... y cambia el texto.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    icono: z.enum(['bi', 'estrategia', 'procesos', 'erp', 'activos']),
    orden: z.number(),
    incluye: z.array(z.string()),
  }),
});

const casos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/casos' }),
  schema: z.object({
    titulo: z.string(),
    industria: z.string(),
    servicio: z.string(),
    cifra: z.string(),
    cifraTexto: z.string(),
    reto: z.string(),
    solucion: z.string(),
    destacado: z.boolean().default(false),
    orden: z.number().default(99),
  }),
});

export const collections = { servicios, casos };
