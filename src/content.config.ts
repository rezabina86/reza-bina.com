import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // One short line shown under the title in the homepage writing rows.
    // Optional: the homepage falls back to the description.
    subtitle: z.string().optional(),
    pubDate: z.coerce.date(),
    // Set when a post is materially revised, so search engines and the meta
    // line can show freshness. Optional: unset means "never updated".
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    // Topic labels shown on post cards. Optional so older posts stay valid.
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
