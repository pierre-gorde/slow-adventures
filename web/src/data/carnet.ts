import { getCollection, type CollectionEntry } from 'astro:content';

export const CARNET_URL = '/carnet-de-route/';

export type Article = CollectionEntry<'carnet'>;

export const piliers: Record<Article['data']['pilier'], string> = {
  ouest: 'L’Ouest et les parcs',
  'new-york': 'New York',
  preparer: 'Préparer son voyage',
};

/**
 * Les brouillons s'affichent en local (npm run dev) et dans les
 * prévisualisations Netlify des PR (CONTEXT=deploy-preview), jamais en prod.
 */
const afficherBrouillons =
  import.meta.env.DEV || process.env.CONTEXT === 'deploy-preview';

/** Articles visibles, du plus récent au plus ancien. */
export async function articlesVisibles(): Promise<Article[]> {
  const articles = await getCollection(
    'carnet',
    ({ data }) => afficherBrouillons || !data.draft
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
