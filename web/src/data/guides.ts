// Guides PDF offerts contre une inscription Brevo (encart GuideOffer).
import type { ImageMetadata } from 'astro';
// Les ID de listes Brevo sont dans src/pages/api/guide.ts.
import ouestCover from '../assets/images/guides/guide-ouest-couverture.jpg';
import newYorkCover from '../assets/images/guides/guide-new-york-couverture.jpg';

export type GuideId = 'ouest' | 'new-york';

export interface Guide {
  titre: string;
  texte: string;
  cover: ImageMetadata;
  coverAlt: string;
}

export const guides: Record<GuideId, Guide> = {
  ouest: {
    titre: 'Road trip dans l’Ouest : les 10 erreurs qui coûtent cher',
    texte:
      'Temps de route, réservations des parcs, saison : les pièges que je vois le plus souvent, et comment les éviter.',
    cover: ouestCover,
    coverAlt:
      'Couverture du guide « Road trip dans l’Ouest : les 10 erreurs qui coûtent cher »',
  },
  'new-york': {
    titre: 'New York, premier séjour : les 10 erreurs qui le gâchent',
    texte:
      'Trop de visites en 4 jours, mauvais quartier, entrées payées au prix fort : les pièges que je vois le plus souvent, et comment les éviter.',
    cover: newYorkCover,
    coverAlt:
      'Couverture du guide « New York, premier séjour : les 10 erreurs qui gâchent un premier séjour »',
  },
};
