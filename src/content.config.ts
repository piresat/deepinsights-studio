import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    author: z.string().default('esat-piroglu'),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    readTime: z.string(),
    /** Shared slug across languages — this is what pairs EN and TR for hreflang. */
    key: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
