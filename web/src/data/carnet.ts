import { getCollection, type CollectionEntry } from 'astro:content';

export const CARNET_URL = '/carnet-de-route/';

export type Article = CollectionEntry<'carnet'>;

export const piliers: Record<Article['data']['pilier'], string> = {
  ouest: 'L’Ouest et les parcs',
  'new-york': 'New York',
  preparer: 'Préparer son voyage',
};

/**
 * Articles visibles, du plus récent au plus ancien.
 * Les brouillons n'apparaissent qu'en local (npm run dev).
 */
export async function articlesVisibles(): Promise<Article[]> {
  const articles = await getCollection(
    'carnet',
    ({ data }) => import.meta.env.DEV || !data.draft
  );
  return articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const articleHref = (a: Article): string => `${CARNET_URL}${a.slug}/`;

export const tempsDeLecture = (texte: string): number =>
  Math.max(1, Math.round(texte.split(/\s+/).filter(Boolean).length / 200));

export const formatDate = (d: Date): string =>
  d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
