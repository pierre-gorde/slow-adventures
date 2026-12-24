import { defineCollection, z } from 'astro:content';

const destinations = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      draft: z.boolean().default(false),
      country: z.string(),
      description: z.string(),
      image: z.union([image(), z.string()]),
      gallery: z.array(image()).optional(),
      overlayColor: z.enum(['terracotta', 'sauge']),
      order: z.number(),
      featured: z.boolean().default(false),
      region: z.enum([
        'amerique-du-nord',
        'amerique-centrale',
        'amerique-du-sud',
        'caraibes',
      ]),
      title: z.string().optional(),
      metaDescription: z.string().max(160).optional(),
      keywords: z.array(z.string()).optional(),
    }),
});

// Blog « Carnet de route » : un fichier Markdown par article.
// `draft: true` = visible en local et en prévisualisation de PR, jamais en ligne.
const carnet = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      draft: z.boolean().default(false),
      title: z.string(),
      metaDescription: z.string().max(160),
      date: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      pilier: z.enum(['ouest', 'new-york', 'preparer']),
      // Slug d'un circuit de src/data/circuits.ts, ou une liste de slugs
      // (affichés dans cet ordre) ; absent = « Tous les circuits ».
      circuit: z.union([z.string(), z.array(z.string()).min(1)]).optional(),
    }),
});

export const collections = { destinations, carnet };
