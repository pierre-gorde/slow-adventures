/**
 * Les circuits Slow Adventures.
 * Pour ajouter un circuit : ajouter une entrée dans `circuits` (la page,
 * le menu, le carrousel et le formulaire sont générés automatiquement).
 */
import type { ImageMetadata } from 'astro';
import type { GuideId } from './guides';

import parcsHero from '../assets/images/destinations/west-coast-usa.webp';
import parcsSlide from '../assets/images/destinations/gallery/west-coast/wc-2.webp';
import parcsCarte from '../assets/images/circuits/carte-parcs-nationaux-us.webp';
import wc1 from '../assets/images/destinations/gallery/west-coast/wc-1.webp';
import wc2 from '../assets/images/destinations/gallery/west-coast/wc-2.webp';
import wc3 from '../assets/images/destinations/gallery/west-coast/wc-3.webp';
import wc4 from '../assets/images/destinations/gallery/west-coast/wc-4.webp';
import wc5 from '../assets/images/destinations/gallery/west-coast/wc-5.webp';
import wc6 from '../assets/images/destinations/gallery/west-coast/wc-6.webp';
import wc7 from '../assets/images/destinations/gallery/west-coast/wc-7.webp';

import rocheusesHero from '../assets/homepage-carousel/bow-lake.webp';
import rocheusesSlide from '../assets/images/destinations/gallery/canada/02.webp';
import rocheusesCarte from '../assets/images/circuits/carte-rocheuses-canadiennes.webp';
import ca1 from '../assets/images/destinations/gallery/canada/01.webp';
import ca2 from '../assets/images/destinations/gallery/canada/02.webp';
import ca3 from '../assets/images/destinations/gallery/canada/03.webp';
import ca4 from '../assets/images/destinations/gallery/canada/04.webp';
import ca5 from '../assets/images/destinations/gallery/canada/05.webp';
import ca6 from '../assets/images/destinations/gallery/canada/06.webp';

import gtCarte from '../assets/images/circuits/carte-grande-traversee-ouest.webp';
import gtArches from '../assets/images/circuits/grande-traversee/01-arches-delicate-arch.webp';
import gtBison from '../assets/images/circuits/grande-traversee/02-yellowstone-bison.webp';
import gtPrismatic from '../assets/images/circuits/grande-traversee/03-yellowstone-grand-prismatic.webp';
import gtFalls from '../assets/images/circuits/grande-traversee/04-yellowstone-lower-falls.webp';
import gtSanFrancisco from '../assets/images/circuits/grande-traversee/06-san-francisco-cable-car.webp';

import nycCoucherSoleil from '../assets/images/circuits/new-york/01-coucher-soleil-hudson.webp';
import nycArchitecture from '../assets/images/circuits/new-york/02-architecture-lower-manhattan.webp';
import nycMemorial from '../assets/images/circuits/new-york/03-memorial-911.webp';
import nycSkyline from '../assets/images/circuits/new-york/04-skyline-manhattan.webp';
import nycCarte from '../assets/images/circuits/carte-new-york-essentials.webp';
import nycStatue from '../assets/images/circuits/new-york/05-statue-de-la-liberte.webp';
import nycCentralParkAutomne from '../assets/images/circuits/new-york/06-central-park-automne.webp';
import nycMoma from '../assets/images/circuits/new-york/07-moma-nuit-etoilee.webp';
import nycCentralParkElena from '../assets/images/circuits/new-york/08-central-park-elena.webp';
import nycTopOfTheRock from '../assets/images/circuits/new-york/09-top-of-the-rock-nuit.webp';
import nycDumbo from '../assets/images/circuits/new-york/10-dumbo-manhattan-bridge.webp';

import nyfCarte from '../assets/images/circuits/carte-new-york-en-famille.webp';
import nyfEmpireState from '../assets/images/circuits/new-york-famille/01-empire-state-building.webp';
import nyfLittleIsland from '../assets/images/circuits/new-york-famille/02-little-island.webp';
import nyfBrooklynBridge from '../assets/images/circuits/new-york-famille/03-brooklyn-bridge.webp';
import nyfTaxi from '../assets/images/circuits/new-york-famille/04-taxi-midtown.webp';
import nyfCentralPark from '../assets/images/circuits/new-york-famille/05-central-park-neige.webp';

import flCarte from '../assets/images/circuits/carte-floride-everglades-keys.webp';
import flMiamiBeach from '../assets/images/circuits/floride/01-miami-beach-south-pointe.webp';
import flPosteSauveteur from '../assets/images/circuits/floride/02-miami-beach-poste-sauveteur.webp';
import flUniversal from '../assets/images/circuits/floride/03-orlando-universal.webp';
import flKennedy from '../assets/images/circuits/floride/04-kennedy-space-center.webp';
import flAlligator from '../assets/images/circuits/floride/05-everglades-alligator.webp';
import flMangroves from '../assets/images/circuits/floride/06-mangroves.webp';

/** Partie d'une journée détaillée (« Matin », « Le soir »…). */
export interface CircuitEtapeBloc {
  titre?: string;
  texte?: string;
  items?: string[];
}

export interface CircuitEtape {
  jours: string;
  lieu: string;
  route?: string;
  texte: string;
  /** Programme détaillé de la journée (circuits en ville). */
  blocs?: CircuitEtapeBloc[];
  /** Encadré « Mon conseil » sous la journée. */
  conseil?: string;
}

export interface CircuitInfo {
  label: string;
  valeur: string;
}

export interface CircuitEvenements {
  titre: string;
  intro: string;
  lignes: { nom: string; quand: string; ou: string }[];
  note: string;
}

export interface CircuitOption {
  label: string;
  texte: string;
}

export interface CircuitFormulaire {
  hebergements: string[];
  /** Laisser vide si le circuit n'a pas de véhicule (city trip). */
  vehicules: string[];
  /** Option supplémentaire (Oui / Non), propre au circuit. */
  extra?: string;
  /** Deuxième option supplémentaire (Oui / Non), facultative. */
  extra2?: string;
}

export interface Circuit {
  slug: string;
  /** true : circuit caché (page non publiée, absent du menu et des listes). */
  masque?: boolean;
  nom: string;
  duree: string;
  trajet: string;
  tags: string[];
  /** Ce qui distingue le circuit, en une ligne (carte de la page /circuits). */
  signature?: string;
  /** 3 ou 4 lieux phares, affichés sur la carte de la page /circuits. */
  tempsForts?: string[];
  accroche: string;
  pourquoi: string;
  etapes: CircuitEtape[];
  options: CircuitOption[];
  formulaire: CircuitFormulaire;
  hero: ImageMetadata;
  heroAlt: string;
  slide: ImageMetadata;
  slideAlt: string;
  gallery: ImageMetadata[];
  /** Carte du trajet (facultative : pas de carte pour un city trip). */
  carte?: ImageMetadata;
  carteAlt?: string;
  /** Partie de la photo d'en-tête à garder visible (CSS object-position). */
  heroPosition?: string;
  metaTitle: string;
  metaDescription: string;
  /** Section « En bref » : durée, rythme, ambiance… */
  enBref?: CircuitInfo[];
  /** Remplace la liste commune « Ce qui est inclus ». */
  inclus?: string[];
  petitPlus?: { titre: string; texte: string };
  evenements?: CircuitEvenements;
  conseils?: CircuitInfo[];
  /** Guide gratuit proposé dans l'encart de la fiche (voir src/data/guides.ts). */
  guide?: GuideId;
  /** Lien vers une autre version du même voyage (ex. la version famille). */
  variante?: { question: string; lien: string; cible: string };
  /** Encadré « Partir en juillet-août », sous « Bon à savoir ». */
  ete?: { titre: string; items: string[] };
  /** Phrase ajoutée sous « Combien ça coûte ? », propre au circuit. */
  prixNote?: string;
}

/** Parades de New York, communes aux deux circuits New York. */
const evenementsNewYork: CircuitEvenements = {
  titre: 'Selon la saison : les parades à ne pas manquer',
  intro:
    'Tomber sur une parade, c’est la cerise sur le gâteau. Si tes dates coïncident, on l’intègre au programme.',
  lignes: [
    {
      nom: 'Village Halloween Parade',
      quand: '31 octobre, en soirée',
      ou: '6th Avenue, Greenwich Village',
    },
    {
      nom: 'Macy’s Thanksgiving Day Parade',
      quand: '4e jeudi de novembre, le matin',
      ou: 'De Central Park West à Herald Square',
    },
    {
      nom: 'Sapin du Rockefeller Center',
      quand: 'De fin novembre à mi-janvier environ',
      ou: 'Rockefeller Center',
    },
    {
      nom: 'St. Patrick’s Day Parade',
      quand: 'Autour du 17 mars',
      ou: '5th Avenue',
    },
    {
      nom: 'NYC Pride March',
      quand: 'Dernier dimanche de juin',
      ou: 'Lower Manhattan',
    },
  ],
  note: 'Les dates exactes changent chaque année : je les vérifie avec toi au moment de ta demande.',
};

/** Section « Ce qui est inclus », commune à tous les circuits. */
const circuitInclusCommun: string[] = [
  'Les vols, si tu le souhaites',
  'Les hébergements',
  'La location du véhicule',
  'Les activités prévues au programme',
  'L’itinéraire détaillé',
  'Une assistance 24 h/24 en français pendant ton voyage',
  'La protection de tes fonds, et une option d’annulation flexible si tu veux plus de liberté',
  'Un voyage ajusté à tes dates et à tes options',
];

export const circuits: Circuit[] = [
  {
    slug: 'parcs-nationaux-us',
    guide: 'ouest',
    nom: 'Les parcs nationaux US',
    duree: '2 semaines',
    trajet: 'Boucle Los Angeles → Los Angeles',
    signature: 'Déserts rouges et canyons du Sud-Ouest',
    tempsForts: [
      'Monument Valley',
      'Grand Canyon',
      'Zion',
      'Bryce Canyon',
      'Death Valley',
    ],
    tags: ['Grands espaces', 'Road trip', 'En famille', 'Rythme équilibré'],
    accroche:
      'Grand Canyon, Zion, Bryce, Death Valley… L’Ouest américain dans ce qu’il a de plus spectaculaire, à ton rythme.',
    pourquoi:
      'L’Ouest américain dans ce qu’il a de plus spectaculaire, en une boucle pensée pour en profiter vraiment. On part des palmiers de Los Angeles pour traverser les déserts de Californie, on rejoint les roches rouges de l’Arizona, le vertige du Grand Canyon et les buttes de Monument Valley, puis les canyons sculptés de l’Utah. Deux jours entre les néons de Las Vegas et les roches rouges du Nevada, une dernière nuit au cœur de la Vallée de la Mort, et retour au Pacifique. Deux semaines de paysages qui semblent venir d’une autre planète, sans jamais avoir l’impression de courir.',
    enBref: [
      { label: 'Durée', valeur: '2 semaines, en boucle depuis Los Angeles' },
      {
        label: 'Rythme',
        valeur:
          'Équilibré\u00a0: une à deux nuits par étape, jamais plus de 5\u00a0h de route dans la journée',
      },
      {
        label: 'Ambiance',
        valeur:
          'Road trip dans les grands espaces de l’Ouest, entre déserts, canyons et parcs mythiques',
      },
      {
        label: 'Idéal pour',
        valeur:
          'Un premier road trip dans l’Ouest américain, en couple, en famille ou entre amis',
      },
      {
        label: 'Où dormir',
        valeur:
          'Selon tes envies\u00a0: camping, lodges et motels de charme, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Quand partir',
        valeur:
          'Au printemps et à l’automne, pour des températures plus douces dans les déserts. L’été est possible, mais très chaud à Death Valley',
      },
    ],
    etapes: [
      {
        jours: 'Jours 1 et 2',
        lieu: 'Los Angeles',
        texte:
          'Arrivée et deux jours pour savourer la ville : Universal Studios, Santa Monica, Venice Beach et Griffith Observatory au coucher du soleil.',
      },
      {
        jours: 'Jour 3',
        lieu: 'Joshua Tree',
        route: 'environ 2 h 30 de route',
        texte:
          'En passant par Palm Springs, les arbres de Josué, les rochers géants et l’un des plus beaux ciels étoilés de Californie.',
      },
      {
        jours: 'Jours 4 et 5',
        lieu: 'Sedona',
        route: 'environ 4 h 30 de route',
        texte:
          'Des randonnées au milieu des roches rouges, une petite ville à l’énergie unique et des couchers de soleil incandescents.',
      },
      {
        jours: 'Jour 6',
        lieu: 'Grand Canyon',
        route: 'environ 2 h de route',
        texte:
          'Une journée sur la rive sud pour vivre le canyon du coucher au lever du soleil, et marcher sur les sentiers qui plongent dans la roche.',
      },
      {
        jours: 'Jour 7',
        lieu: 'Monument Valley',
        route: 'environ 3 h de route',
        texte:
          'Les buttes rouges des westerns, sur la terre de la nation navajo : la piste qui serpente entre les géants de pierre, puis le coucher du soleil sur la vallée.',
      },
      {
        jours: 'Jours 8 et 9',
        lieu: 'Page',
        route: 'environ 2 h de route',
        texte:
          'Antelope Canyon et ses jeux de lumière, Horseshoe Bend et les eaux bleues du lac Powell.',
      },
      {
        jours: 'Jour 10',
        lieu: 'Bryce Canyon',
        route: 'environ 2 h 30 de route',
        texte:
          'Un amphithéâtre de cheminées de fées orange et rose, à couper le souffle.',
      },
      {
        jours: 'Jours 11 et 12',
        lieu: 'Zion',
        route: 'environ 1 h 30 de route',
        texte:
          'Les falaises monumentales, la rivière Virgin et quelques-unes des plus belles randonnées de l’Ouest.',
      },
      {
        jours: 'Jours 13 et 14',
        lieu: 'Las Vegas',
        route: 'environ 2 h 30 de route',
        texte:
          'Deux jours pour le contraste : néons et démesure le soir, et en journée, Red Rock Canyon ou la Valley of Fire, à moins d’une heure de la ville.',
      },
      {
        jours: 'Jour 15',
        lieu: 'Death Valley',
        route: 'environ 2 h de route',
        texte:
          'Les dunes de Mesquite, Badwater Basin et Zabriskie Point : le point le plus bas d’Amérique du Nord, et des paysages lunaires.',
      },
      {
        jours: 'Jour 16',
        lieu: 'Retour à Los Angeles',
        route: 'environ 4 h 30 de route',
        texte: 'Restitution du véhicule et vol retour.',
      },
    ],
    petitPlus: {
      titre: 'Le petit plus\u00a0: une semaine de plus jusqu’à San Francisco',
      texte:
        'Prolonge ton voyage d’une semaine\u00a0: Sequoia, Yosemite et San Francisco, avec retour depuis San Francisco.',
    },
    conseils: [
      {
        label: 'Formalités',
        valeur: 'L’ESTA est obligatoire.',
      },
      {
        label: 'Parcs nationaux',
        valeur:
          'Un pass annuel donne accès à tous les parcs nationaux\u00a0: avec autant de parcs sur la route, il est vite rentabilisé.',
      },
      {
        label: 'Chaleur',
        valeur:
          'Garde toujours beaucoup d’eau dans le véhicule, surtout à Death Valley et dans les déserts de l’Arizona.',
      },
      {
        label: 'Réseau',
        valeur:
          'Il capte rarement dans les parcs\u00a0: télécharge tes cartes hors ligne, par exemple avec l’application officielle des parcs nationaux (NPS), et fais le plein dès que tu peux.',
      },
      {
        label: 'Pourboire',
        valeur: 'Environ 18 à 20\u00a0% au restaurant, c’est la norme là-bas.',
      },
    ],
    options: [
      {
        label: 'Hébergement',
        texte:
          'camping, lodges et motels de charme, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Véhicule',
        texte: 'SUV, van aménagé, tente de toit ou camping-car',
      },
    ],
    formulaire: {
      hebergements: [
        'Camping',
        'Lodges et motels de charme',
        'Hôtels supérieurs',
        'Un mélange',
      ],
      vehicules: ['SUV', 'Van aménagé', 'Tente de toit', 'Camping-car'],
      extra:
        'Prolonger d’une semaine : Sequoia, Yosemite et San Francisco (retour depuis San Francisco)',
    },
    hero: parcsHero,
    heroAlt: 'Route droite à travers le désert de l’Ouest américain',
    slide: parcsSlide,
    slideAlt: 'Voyageuse sur les roches ondulées de l’Ouest américain',
    gallery: [wc1, wc2, wc3, wc4, wc5, wc6, wc7],
    carte: parcsCarte,
    carteAlt:
      'Carte du circuit Les parcs nationaux US : Los Angeles, Joshua Tree, Sedona, Grand Canyon, Monument Valley, Page, Bryce Canyon, Zion, Las Vegas, Death Valley, retour à Los Angeles',
    metaTitle:
      'Les parcs nationaux US — Circuit de 2 semaines | Slow Adventures',
    metaDescription:
      'Circuit de 2 semaines en boucle depuis Los Angeles : Grand Canyon, Zion, Bryce, Death Valley. Un road trip imaginé par Elena, à ton rythme.',
  },
  {
    slug: 'rocheuses-canadiennes',
    masque: true,
    nom: 'Les Rocheuses canadiennes',
    duree: '2 semaines',
    trajet: 'Boucle Calgary → Calgary',
    signature: 'Lacs turquoise et glaciers des Rocheuses',
    tempsForts: ['Banff', 'Lake Louise', 'Icefields Parkway', 'Jasper'],
    tags: [
      'Grands espaces',
      'Nature & faune',
      'Randonnée',
      'Hors des sentiers battus',
      'Rythme équilibré',
    ],
    accroche:
      'Lacs turquoise, glaciers et forêts à perte de vue, entre Banff et Jasper.',
    pourquoi:
      'Deux semaines entièrement consacrées aux Rocheuses, pour enfin prendre le temps. Des lacs d’un turquoise irréel, des glaciers que l’on touche presque, des sources chaudes au milieu des montagnes, et des ours, des wapitis et des mouflons au bord des routes. On sillonne l’Alberta et la Colombie-Britannique, de Banff à Jasper par l’Icefields Parkway, l’une des plus belles routes du monde. Et pour finir, un détour par Abraham Lake, un lac sauvage que peu de voyageurs connaissent. Un circuit pour ceux qui aiment marcher, respirer et se sentir tout petits face à la nature.',
    enBref: [
      { label: 'Durée', valeur: '2 semaines, en boucle depuis Calgary' },
      {
        label: 'Rythme',
        valeur:
          'Équilibré\u00a0: la plupart des étapes durent deux à trois nuits, pour prendre le temps de randonner, et jamais plus de 4\u00a0h de route dans la journée',
      },
      {
        label: 'Ambiance',
        valeur:
          'Road trip nature au cœur des Rocheuses, entre lacs turquoise, glaciers et faune sauvage',
      },
      {
        label: 'Idéal pour',
        valeur:
          'Les amoureux de nature et de randonnée, en couple, en famille ou entre amis',
      },
      {
        label: 'Où dormir',
        valeur:
          'Selon tes envies\u00a0: camping, lodges et chalets de montagne, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Quand partir',
        valeur:
          'De juin à septembre, quand les journées sont longues, les sentiers ouverts et la faune active. Septembre pour les couleurs d’automne et moins de monde',
      },
    ],
    etapes: [
      {
        jours: 'Jour 1',
        lieu: 'Calgary',
        texte:
          'Arrivée, prise du véhicule et première soirée dans l’Ouest canadien.',
      },
      {
        jours: 'Jours 2 à 4',
        lieu: 'Banff',
        route: 'environ 1 h 30 de route',
        texte:
          'Johnston Canyon et ses passerelles au-dessus des cascades, le lac Minnewanka, la petite ville de Banff et une soirée dans les sources chaudes face aux montagnes.',
      },
      {
        jours: 'Jours 5 et 6',
        lieu: 'Radium Hot Springs',
        route: 'environ 1 h 30 de route',
        texte:
          'La traversée du parc de Kootenay, entre Marble Canyon et les Paint Pots, des bassins d’argile ocre. Puis deux jours au calme dans une petite ville de montagne, réputée pour ses sources chaudes et ses mouflons.',
      },
      {
        jours: 'Jours 7 à 9',
        lieu: 'Lake Louise',
        route: 'environ 1 h 45 de route',
        texte:
          'Le lac Louise, Moraine Lake (accessible en navette) et deux escapades dans le parc de Yoho : Emerald Lake et les chutes Takakkaw.',
      },
      {
        jours: 'Jours 10 à 12',
        lieu: 'Jasper',
        route: 'environ 4 h de route par l’Icefields Parkway',
        texte:
          'Une journée entière sur l’Icefields Parkway, entre Bow Lake, Peyto Lake et le glacier Athabasca. Puis le plus sauvage des parcs des Rocheuses : le lac Maligne et Spirit Island, le Maligne Canyon et des ciels étoilés exceptionnels.',
      },
      {
        jours: 'Jours 13 et 14',
        lieu: 'Abraham Lake',
        route: 'environ 3 h de route',
        texte:
          'Un lac turquoise immense, bordé de montagnes, loin de la foule. Deux jours pour randonner, pagayer et profiter du silence.',
      },
      {
        jours: 'Jour 15',
        lieu: 'Calgary',
        route: 'environ 3 h de route',
        texte: 'Restitution du véhicule et vol retour.',
      },
    ],
    options: [
      {
        label: 'Hébergement',
        texte:
          'camping, lodges et chalets de montagne, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Véhicule',
        texte: 'SUV, van aménagé ou camping-car',
      },
      {
        label: 'Commence ton voyage par l’océan (4 jours)',
        texte: 'Vancouver et Whistler, avec arrivée à Vancouver',
      },
    ],
    formulaire: {
      hebergements: [
        'Camping',
        'Lodges et chalets de montagne',
        'Hôtels supérieurs',
        'Un mélange',
      ],
      vehicules: ['SUV', 'Van aménagé', 'Camping-car'],
      extra:
        'Commencer par l’océan : Vancouver et Whistler (4 jours, arrivée à Vancouver)',
    },
    hero: rocheusesHero,
    heroAlt: 'Bow Lake et ses eaux turquoise au pied des Rocheuses canadiennes',
    slide: rocheusesSlide,
    slideAlt: 'Peyto Lake, lac turquoise au cœur des Rocheuses canadiennes',
    gallery: [ca1, ca2, ca3, ca4, ca5, ca6],
    carte: rocheusesCarte,
    carteAlt:
      'Carte du circuit Les Rocheuses canadiennes : Calgary, Banff, Radium Hot Springs, Lake Louise, Jasper, Abraham Lake, retour à Calgary',
    metaTitle:
      'Les Rocheuses canadiennes — Circuit de 2 semaines | Slow Adventures',
    metaDescription:
      'Circuit de 2 semaines en boucle depuis Calgary : Banff, Lake Louise, l’Icefields Parkway, Jasper et Abraham Lake. Un road trip imaginé par Elena.',
  },
  {
    slug: 'grande-traversee-ouest',
    guide: 'ouest',
    nom: 'La grande traversée de l’Ouest',
    duree: '3 semaines',
    trajet: 'Salt Lake City → San\u00a0Francisco',
    signature: 'Montagnes, geysers, canyons et séquoias géants, d’est en ouest',
    tempsForts: ['Grand Teton', 'Yellowstone', 'Arches', 'Yosemite'],
    tags: [
      'Grands espaces',
      'Road trip',
      'Nature & faune',
      'Hors des sentiers battus',
      'Rythme équilibré',
    ],
    accroche:
      'Du Wyoming, là où l’on croise plus de bisons que de voitures, à la baie de San Francisco, à travers les canyons de l’Utah et les déserts du Nevada.',
    pourquoi:
      'Trois semaines pour traverser l’Ouest américain, de Salt Lake City à San Francisco, loin des itinéraires classiques. On commence par les grands parcs du Wyoming\u00a0: les montagnes de Grand Teton, puis Yellowstone, ses geysers et ses vallées peuplées de bisons. Cap ensuite sur l’Utah et les roches rouges de Moab, entre Canyonlands et Arches, puis les falaises de Capitol Reef, avant de filer à travers le désert du Nevada et le parc de Great Basin, jusqu’à Mono Lake et aux falaises de Yosemite. Les séquoias géants, puis San Francisco pour finir en beauté. Un road trip pour ceux qui rêvent de grands espaces, de faune sauvage et de routes infinies.',
    enBref: [
      {
        label: 'Durée',
        valeur: '3 semaines, de Salt Lake City à San Francisco',
      },
      {
        label: 'Rythme',
        valeur:
          'Équilibré\u00a0: deux à trois nuits sur la plupart des grandes étapes, avec quelques journées de route plus longues',
      },
      {
        label: 'Ambiance',
        valeur:
          'Road trip nature, des montagnes du Wyoming à la baie de San Francisco, entre parcs mythiques, faune sauvage et déserts',
      },
      {
        label: 'Idéal pour',
        valeur:
          'Les amoureux de grands espaces et de faune sauvage, en couple, en famille ou entre amis',
      },
      {
        label: 'Où dormir',
        valeur:
          'Selon tes envies\u00a0: camping, lodges et motels de charme, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Quand partir',
        valeur:
          'De juin à septembre\u00a0: c’est la période où le Tioga Pass, l’entrée de Yosemite côté Mono Lake, est ouvert',
      },
    ],
    etapes: [
      {
        jours: 'Jour 1',
        lieu: 'Salt Lake City',
        texte: 'Arrivée, prise du véhicule et première nuit sur place.',
      },
      {
        jours: 'Jours 2 à 4',
        lieu: 'Grand Teton',
        route: 'environ 5\u00a0h de route',
        texte:
          'Les élans d’Oxbow Bend au lever du soleil, Jenny Lake, avec Hidden Falls et Inspiration Point, et les granges de Mormon Row. Puis l’ambiance western de Jackson.',
      },
      {
        jours: 'Jours 5 à 7',
        lieu: 'Yellowstone',
        route: 'environ 2\u00a0h\u00a030 de route',
        texte:
          'Old Faithful, Grand Prismatic vu d’en haut et le Grand Canyon de Yellowstone depuis Artist Point. Et pour la faune, Lamar Valley à l’aube et Hayden Valley en fin de journée\u00a0: des bisons, des ours et peut-être des loups.',
      },
      {
        jours: 'Jour 8',
        lieu: 'Retour à Salt Lake City',
        route: 'environ 5\u00a0h\u00a030 de route',
        texte:
          'Une nuit en ville pour souffler après les grands parcs. S’il te reste de l’énergie, file voir l’immensité blanche des Bonneville Salt Flats. Sinon, Antelope Island et repos.',
      },
      {
        jours: 'Jours 9 à 11',
        lieu: 'Moab, Canyonlands et Arches',
        route: 'environ 3\u00a0h\u00a045 de route',
        texte:
          'Corona Arch et Dead Horse Point au coucher du soleil, une journée à Canyonlands qui commence par Mesa Arch au lever du soleil, puis une journée à Arches, du lever du soleil à The Windows jusqu’au coucher du soleil sur Delicate Arch.',
      },
      {
        jours: 'Jour 12',
        lieu: 'Capitol Reef',
        route: 'environ 2\u00a0h\u00a045 de route',
        texte:
          'La randonnée de Hickman Bridge, la Scenic Drive entre les falaises rouges, puis les vergers et les pétroglyphes de Fruita. Coucher du soleil à Sunset Point et nuit à Torrey.',
      },
      {
        jours: 'Jour 13',
        lieu: 'Ely et Great Basin',
        route:
          'environ 4\u00a0h\u00a045 de route, une heure gagnée avec le fuseau horaire',
        texte:
          'Si on s’arrête ici, c’est pour la nuit\u00a0: loin des villes, le ciel étoilé est complètement dingue, l’un des plus beaux de l’Ouest. En journée, la route panoramique de Wheeler Peak ou les grottes de Lehman, à réserver.',
      },
      {
        jours: 'Jour 14',
        lieu: 'Lee Vining et Mono Lake',
        route: 'environ 5\u00a0h\u00a030 de route',
        texte:
          'Les étranges colonnes de calcaire de South Tufa, au bord de Mono Lake, puis une pause dans les sources chaudes de Travertine Hot Springs.',
        conseil:
          'Fais le plein à Ely, puis à Tonopah\u00a0: les stations sont rares sur cette route.',
      },
      {
        jours: 'Jours 15 et 16',
        lieu: 'Yosemite',
        route: 'environ 2\u00a0h de route',
        texte:
          'On entre par le Tioga Pass, l’une des plus belles routes de montagne de Californie. Deux jours entre falaises de granit, cascades et randonnées, avec le coucher du soleil à Glacier Point.',
      },
      {
        jours: 'Jours 17 et 18',
        lieu: 'Sequoia',
        route: 'environ 4\u00a0h de route',
        texte:
          'Les séquoias géants, dont le General Sherman, la vue depuis Moro Rock, et les ours, surtout du côté de Crescent Meadow.',
      },
      {
        jours: 'Jours 19 à 21',
        lieu: 'San Francisco',
        route: 'environ 4\u00a0h\u00a030 de route',
        texte:
          'Deux jours pour profiter de la ville et du Golden Gate, restitution du véhicule, puis vol retour le jour 21.',
      },
    ],
    petitPlus: {
      titre: 'Le petit plus\u00a0: une nuit de plus à Yellowstone ou à Torrey',
      texte:
        'À Yellowstone, pour avoir plus de temps avec les geysers et la faune, et une route plus douce vers Salt Lake City. Ou à Torrey, pour souffler à Capitol Reef avant la traversée du Nevada. Le voyage passe alors à 22 jours.',
    },
    conseils: [
      {
        label: 'Formalités',
        valeur: 'L’ESTA est obligatoire.',
      },
      {
        label: 'Faune',
        valeur:
          'Garde tes distances\u00a0: au moins 25 mètres avec les bisons et 100 mètres avec les ours. Pour randonner à Grand Teton et Yellowstone, un spray anti-ours est vivement conseillé.',
      },
      {
        label: 'Météo',
        valeur:
          'Même en été, les matinées et les soirées sont fraîches à Grand Teton et Yellowstone\u00a0: prévois une polaire.',
      },
      {
        label: 'Réseau',
        valeur:
          'Il capte rarement dans les parcs et au Nevada\u00a0: télécharge tes cartes hors ligne, par exemple avec l’application officielle des parcs nationaux (NPS), et fais le plein dès que tu peux.',
      },
      {
        label: 'Pourboire',
        valeur: 'Environ 18 à 20\u00a0% au restaurant, c’est la norme là-bas.',
      },
    ],
    options: [
      {
        label: 'Hébergement',
        texte:
          'camping, lodges et motels de charme, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Véhicule',
        texte: 'SUV, van aménagé, tente de toit ou camping-car',
      },
    ],
    formulaire: {
      hebergements: [
        'Camping',
        'Lodges et motels de charme',
        'Hôtels supérieurs',
        'Un mélange',
      ],
      vehicules: ['SUV', 'Van aménagé', 'Tente de toit', 'Camping-car'],
      extra: 'Ajouter une nuit à Yellowstone',
      extra2: 'Ajouter une nuit à Torrey (Capitol Reef)',
    },
    hero: gtArches,
    heroAlt:
      'Delicate Arch au coucher du soleil, dans le parc national d’Arches',
    heroPosition: 'center 45%',
    slide: gtBison,
    slideAlt:
      'Un bison dans les prairies dorées de Yellowstone, au bord de la rivière',
    gallery: [gtBison, gtPrismatic, gtFalls, gtArches, gtSanFrancisco],
    carte: gtCarte,
    carteAlt:
      'Carte du circuit La grande traversée de l’Ouest : Salt Lake City, Grand Teton, Yellowstone, retour à Salt Lake City, Moab, Capitol Reef, Ely, Lee Vining, Yosemite, Sequoia, San Francisco',
    metaTitle:
      'La grande traversée de l’Ouest — Road trip de 3 semaines | Slow Adventures',
    metaDescription:
      'Trois semaines de Salt Lake City à San Francisco, imaginées par Elena\u00a0: Grand Teton, Yellowstone, Arches, Yosemite et les séquoias géants.',
  },
  {
    slug: 'new-york-essentials',
    guide: 'new-york',
    variante: {
      question: 'Tu pars avec des enfants ?',
      lien: 'Voir New York en famille',
      cible: 'new-york-en-famille',
    },
    nom: 'New York Essentials',
    duree: '6 jours',
    trajet: 'City trip à New York',
    signature: 'Les icônes de New York et ses coins plus locaux',
    tempsForts: [
      'Brooklyn Bridge',
      'Central Park',
      'Statue de la Liberté',
      'Match NBA',
    ],
    tags: [
      'Incontournables',
      'Friperies',
      'Food',
      'Vues panoramiques',
      'Soirées',
      'Rythme soutenu',
    ],
    accroche:
      'Lever de soleil sur le Brooklyn Bridge, friperies de Williamsburg, ferry au coucher du soleil, jazz club et match NBA.',
    pourquoi:
      'Six jours pour cocher les incontournables de New York sans passer à côté de la ville des New-Yorkais : lever de soleil sur le Brooklyn Bridge, friperies de Williamsburg, ferry au coucher du soleil, jazz club et match NBA. Cet itinéraire, je l’ai fait moi-même. C’est celui que je referais les yeux fermés.',
    enBref: [
      { label: 'Durée', valeur: '6 jours' },
      {
        label: 'Rythme',
        valeur: 'Soutenu : on marche beaucoup, prévois de bonnes baskets',
      },
      {
        label: 'Ambiance',
        valeur: 'City trip, entre icônes et coins plus locaux',
      },
      {
        label: 'Idéal pour',
        valeur:
          'Un premier voyage à New York, en couple, en famille ou entre amis',
      },
      {
        label: 'Où dormir',
        valeur:
          'Midtown (autour de Times Square), pour tout faire à pied ou en métro. Autre option : Staten Island',
      },
      {
        label: 'Quand partir',
        valeur:
          'Toute l’année. Coup de cœur pour l’automne et la période des fêtes',
      },
    ],
    etapes: [
      {
        jours: 'Jour 1',
        lieu: 'New York, New York',
        texte:
          'Arrivée en fin de matinée et installation à l’hôtel, puis première balade pour s’acclimater à la ville.',
        blocs: [
          {
            items: [
              'Union Square, le cœur animé du sud de Manhattan',
              'Flatiron Building, l’immeuble en forme de fer à repasser',
              'East Village : Tompkins Square Park, puis le Strand Book Store, librairie mythique où l’on peut passer des heures',
            ],
          },
          {
            titre: 'Le soir',
            texte: 'Times Square illuminé, juste en bas de l’hôtel.',
          },
        ],
      },
      {
        jours: 'Jour 2',
        lieu: 'Brooklyn au lever du soleil & soirée Broadway',
        texte:
          'Réveil aux aurores pour voir le soleil se lever sur Manhattan depuis le pont de Brooklyn.',
        blocs: [
          {
            titre: 'Tôt le matin',
            items: [
              'Arrivée en métro à la station Brooklyn Bridge–City Hall un peu avant le lever du soleil',
              'Traversée du pont de Brooklyn : place-toi au milieu du pont, le soleil se lève côté Brooklyn',
              'DUMBO et sa vue culte sur le Manhattan Bridge',
              'Balade sur la Brooklyn Heights Promenade, puis un café ou un petit-déj dans le quartier',
            ],
          },
          {
            titre: 'Fin de matinée : Williamsburg',
            texte:
              'Direction Williamsburg, le quartier des friperies : plus tu t’enfonces dans ses rues, plus les boutiques vintage se multiplient. Parfait pour chiner la pièce que personne d’autre n’aura.',
          },
          {
            titre: 'Après-midi',
            texte: 'Retour à Manhattan, côté Union Square.',
          },
          {
            titre: 'Le soir',
            texte:
              'Spectacle à Broadway, avec un verre sur un rooftop avant ou après.',
          },
        ],
        conseil:
          'La plupart des théâtres de Broadway sont fermés le lundi, on cale donc le spectacle un autre soir.',
      },
      {
        jours: 'Jour 3',
        lieu: 'Central Park & vues sur la skyline',
        texte:
          'Une journée entre nature en pleine ville, art et la plus belle vue sur Manhattan.',
        blocs: [
          {
            titre: 'Matin',
            items: [
              'Longue balade à Central Park',
              'Petit-déj ou brunch dans un vrai diner new-yorkais, façon luncheonette',
              'Le MoMA (billets à prendre en ligne à l’avance)',
            ],
          },
          {
            titre: 'Après-midi',
            items: [
              'Marche sur la 5th Avenue : cathédrale Saint-Patrick, Rockefeller Center et boutiques',
              'Top of the Rock : arrive avant le coucher du soleil pour voir la ville de jour, puis s’illuminer, avec l’Empire State Building juste en face',
            ],
          },
        ],
      },
      {
        jours: 'Jour 4',
        lieu: 'Statue de la Liberté, Wall Street & Lower Manhattan',
        texte:
          'Petit-déj dans un diner près de l’hôtel avant de descendre vers le sud.',
        blocs: [
          {
            titre: 'Matin',
            items: [
              'Ferry de Staten Island, gratuit, avec une super vue sur la Statue de la Liberté. À l’aller, place-toi côté droit ; au retour, côté gauche',
              'Petit café ou balade à Staten Island, puis retour',
              'Wall Street, le Charging Bull, Ground Zero et l’Oculus',
            ],
          },
          {
            titre: 'Après-midi',
            items: [
              'Chinatown : Mott Street, Canal Street, Doyers Street et Columbus Park, parfait pour déjeuner',
              'Little Italy : Mulberry Street, Ferrara Bakery & Café et l’épicerie Di Palo’s',
            ],
          },
          {
            titre: 'Fin d’après-midi',
            texte:
              'NYC Ferry (ligne East River) depuis Wall St/Pier 11 jusqu’à Hunter’s Point South Park, pour un coucher de soleil sur toute la skyline. Pars bien avant le coucher du soleil. Plan B : un rooftop.',
          },
          {
            titre: 'Le soir',
            texte: 'Jazz club ! Greenwich Village en regorge.',
          },
        ],
      },
      {
        jours: 'Jour 5',
        lieu: 'Midtown, temps libre & soirée NBA',
        texte:
          'Les grands classiques de Midtown le matin, puis un après-midi à ta façon.',
        blocs: [
          {
            titre: 'Matin',
            items: [
              'Grand Central, la New York Public Library et Bryant Park',
              'Pause dans un diner, comme The Comfort Diner',
              'Selon tes envies : le nord de Central Park, ou le Roosevelt Island Tramway pour une vue aérienne sur l’East River',
              'L’Empire State Building',
            ],
          },
          {
            titre: 'Après-midi libre, à composer selon tes envies',
            items: [
              'West Village et la High Line',
              'Chelsea Market',
              'Gantry Plaza State Park',
              'Les bonnes adresses souvenirs, comme Grand Slam',
            ],
          },
          {
            titre: 'Le soir',
            texte:
              'Match NBA (saison d’octobre à avril). Hors saison, place à Broadway ou à un dernier rooftop.',
          },
        ],
      },
      {
        jours: 'Jour 6',
        lieu: 'See you soon, New York',
        texte: 'Check-out, un dernier café, et direction l’aéroport.',
      },
    ],
    petitPlus: {
      titre: 'Le petit plus : un jour de plus pour Harlem',
      texte:
        'Si tu peux rester une journée de plus, file à Harlem : ses rues de brownstones, son histoire musicale et ses adresses soul food. Et si tu as la chance d’y être un dimanche, assiste à une messe gospel sur place.',
    },
    evenements: evenementsNewYork,
    conseils: [
      {
        label: 'Métro',
        valeur:
          'Paie directement en sans contact (carte bancaire ou téléphone) avec le système OMNY. Le trajet coûte 3 $, et après 12 trajets sur 7 jours, tout le reste est gratuit (35 $ maximum par semaine).',
      },
      {
        label: 'Pourboire',
        valeur: 'Environ 18 à 20 % au restaurant, c’est la norme là-bas.',
      },
      {
        label: 'Formalités',
        valeur: 'L’ESTA est obligatoire.',
      },
    ],
    ete: {
      titre: 'Partir en juillet-août',
      items: [
        'Il fait chaud et humide. Garde les heures chaudes pour l’intérieur : le MoMA du jour 3 se place très bien en début d’après-midi.',
        'Le pont de Brooklyn au lever du soleil et le ferry au coucher du soleil, c’est encore mieux l’été : tu évites la chaleur.',
        'Kayak gratuit face à la skyline à Brooklyn Bridge Park, certains soirs de semaine et le week-end (créneaux de 20 minutes, à réserver environ 2 semaines avant).',
        'Pas de match NBA en été (la saison va d’octobre à avril). À la place, je te conseille un match de baseball des Yankees ou des Mets.',
        'L’été, il y a des films et des concerts gratuits en plein air dans les parcs. La programmation change chaque année, donc à vérifier selon tes dates.',
      ],
    },
    // Liste commune, sans la location de véhicule (pas de voiture à New York).
    inclus: circuitInclusCommun.filter(
      (item) => item !== 'La location du véhicule'
    ),
    options: [
      {
        label: 'Hôtel',
        texte:
          'à Midtown, du simple et bien placé au haut de gamme, selon ton budget, ou à Staten Island : souvent bien moins cher, avec un ferry gratuit 24h/24 vers Manhattan, en 25 min environ, qui passe devant la Statue de la Liberté (prévois aussi le trajet jusqu’au ferry si l’hôtel est plus excentré)',
      },
      {
        label: 'Billets',
        texte:
          'Broadway, match NBA, Top of the Rock, MoMA, Empire State Building, à ajouter selon tes envies',
      },
      {
        label: 'Ajoute un jour à Harlem',
        texte: 'brownstones, histoire musicale, soul food et messe gospel',
      },
      {
        label: 'Termine par 3 jours à Boston',
        texte: 'une ville plus chill, pour finir en douceur avant de rentrer',
      },
    ],
    formulaire: {
      hebergements: [
        'Hôtel simple et bien placé',
        'Hôtel de charme',
        'Hôtel haut de gamme',
      ],
      vehicules: [],
      extra: 'Ajouter un jour à Harlem',
      extra2: 'Ajouter 3 jours à Boston',
    },
    hero: nycSkyline,
    heroAlt:
      'La skyline de Lower Manhattan et le One World Trade Center vus depuis l’eau',
    heroPosition: 'center 68%',
    carte: nycCarte,
    carteAlt:
      'Carte du circuit New York Essentials : Central Park, Times Square, High Line, East Village, Chinatown, Wall Street, Statue de la Liberté, Brooklyn Bridge, Williamsburg, Hunter’s Point',
    slide: nycCoucherSoleil,
    slideAlt:
      'Voyageuse de dos face à la skyline au coucher du soleil, au bord de l’Hudson',
    gallery: [
      nycCoucherSoleil,
      nycCentralParkElena,
      nycDumbo,
      nycTopOfTheRock,
      nycStatue,
      nycSkyline,
      nycCentralParkAutomne,
      nycMoma,
      nycArchitecture,
      nycMemorial,
    ],
    metaTitle: 'New York Essentials — City trip de 6 jours | Slow Adventures',
    metaDescription:
      'Six jours à New York imaginés par Elena : Brooklyn Bridge au lever du soleil, friperies, ferry au coucher du soleil, jazz club et match NBA.',
  },
  {
    slug: 'new-york-en-famille',
    nom: 'New York en famille',
    duree: '6 jours',
    trajet: 'City trip à New York',
    variante: {
      question: 'Tu voyages sans enfants ?',
      lien: 'Voir New York Essentials',
      cible: 'new-york-essentials',
    },
    signature: 'Idéal avec des enfants',
    tempsForts: [
      'Musée d’histoire naturelle',
      'Central Park',
      'Le Roi Lion à Broadway',
      'Empire State Building',
    ],
    tags: [
      'En famille',
      'Incontournables',
      'Parcs et aires de jeux',
      'Pauses l’après-midi',
      'Rythme doux',
    ],
    accroche:
      'Dinosaures au Musée d’histoire naturelle, ferry devant la Statue de la Liberté, Le Roi Lion à Broadway et New York vue d’en haut.',
    pourquoi:
      'New York avec des enfants, c’est possible sans courir partout. J’ai repris mon itinéraire New York Essentials et je l’ai adapté aux familles : une grosse activité le matin, une vraie pause après le déjeuner, et une fin de journée plus légère.',
    enBref: [
      { label: 'Durée', valeur: '6 jours' },
      {
        label: 'Rythme',
        valeur:
          'Doux : une activité principale par jour, une pause l’après-midi',
      },
      {
        label: 'Ambiance',
        valeur:
          'Dinosaures, bateaux, parcs, gratte-ciel et lumières de Times Square',
      },
      {
        label: 'Idéal pour',
        valeur: 'Les familles avec des enfants à partir de 6 ans environ',
      },
      {
        label: 'Où dormir',
        valeur:
          'Midtown, ou Long Island City / Jersey City pour plus de place à 4 : les chambres y sont souvent plus grandes, avec deux grands lits, et c’est à quelques minutes de Manhattan en métro ou en train PATH. Autre option : Staten Island',
      },
      {
        label: 'Quand partir',
        valeur: 'Au printemps et à l’automne. En été, lis l’encadré plus bas',
      },
    ],
    etapes: [
      {
        jours: 'Jour 1',
        lieu: 'Arrivée et première vue sur la skyline',
        texte:
          'Installation à l’hôtel, puis balade au bord de l’eau face à Manhattan : Gantry Plaza à Long Island City ou les quais de l’Hudson à Jersey City. Dîner tôt et couché tôt pour digérer le décalage horaire.',
      },
      {
        jours: 'Jour 2',
        lieu: 'Dinosaures et Central Park',
        texte: 'Une journée entre squelettes géants et aires de jeux.',
        blocs: [
          {
            titre: 'Matin',
            texte:
              'Le Musée d’histoire naturelle dès l’ouverture, avant la foule : squelettes de dinosaures, baleine géante, salles sur l’espace.',
          },
          {
            titre: 'Midi',
            texte: 'Pique-nique dans Central Park, juste en face.',
          },
          {
            titre: 'Après-midi',
            texte: 'Pause.',
          },
          {
            titre: 'Fin de journée',
            texte: 'Retour au parc pour les aires de jeux et le carrousel.',
          },
        ],
      },
      {
        jours: 'Jour 3',
        lieu: 'La Statue de la Liberté et Times Square',
        texte: 'Un bateau le matin, les lumières de Broadway le soir.',
        blocs: [
          {
            titre: 'Matin',
            texte:
              'Le ferry de Staten Island : gratuit, et il passe devant la Statue de la Liberté. Retour par Battery Park.',
          },
          {
            titre: 'Après-midi',
            texte: 'Pause.',
          },
          {
            titre: 'Le soir',
            texte:
              'Times Square à la tombée de la nuit, puis Le Roi Lion à Broadway.',
          },
        ],
        conseil:
          'Le Roi Lion, c’est le spectacle que je conseille avec des enfants : il est très visuel et on suit l’histoire même sans parler anglais.',
      },
      {
        jours: 'Jour 4',
        lieu: 'Brooklyn',
        texte:
          'Le pont le plus célèbre de New York, puis un grand parc au bord de l’eau.',
        blocs: [
          {
            titre: 'Matin',
            items: [
              'Traversée du pont de Brooklyn à pied',
              'DUMBO et sa vue sur le Manhattan Bridge',
              'Brooklyn Bridge Park : aires de jeux au bord de l’eau (ouvertes jusqu’au coucher du soleil, donc à faire avant la pause en hiver), carrousel, glace',
              'L’été, certains jours, on peut aussi faire du kayak gratuitement face à la skyline',
            ],
          },
          {
            titre: 'Après-midi',
            texte: 'Pause.',
          },
          {
            titre: 'Fin de journée',
            texte: 'Retour en NYC Ferry.',
          },
        ],
      },
      {
        jours: 'Jour 5',
        lieu: 'Little Island et Empire State Building',
        texte: 'Un parc sur pilotis le matin, New York vue d’en haut le soir.',
        blocs: [
          {
            titre: 'Matin',
            items: [
              'Un bout de la High Line',
              'Little Island, le parc sur pilotis au-dessus de l’Hudson',
              'Déjeuner à Chelsea Market, où chacun trouve ce qu’il veut manger',
            ],
          },
          {
            titre: 'Après-midi libre, quelques idées',
            items: [
              'East Village : une balade courte jusqu’à Tompkins Square Park et son aire de jeux, avec un goûter en route',
              'Greenwich Village : Washington Square Park, ses musiciens de rue et son aire de jeux',
              'Ou tout simplement du repos à l’hôtel',
            ],
          },
          {
            titre: 'Fin de journée',
            texte:
              'Montée à l’Empire State Building pour voir New York d’en haut. Au coucher du soleil si les enfants tiennent le coup, un peu plus tôt sinon.',
          },
        ],
      },
      {
        jours: 'Jour 6',
        lieu: 'Départ',
        texte: 'Check-out et route vers l’aéroport.',
      },
    ],
    petitPlus: {
      titre: 'Bonus : une journée à Coney Island',
      texte:
        'L’été, la plage, la promenade en bois et les manèges, au bout de la ligne de métro. Hors saison, une bonne partie des attractions est fermée : je te conseille plutôt l’aquarium de New York, juste à côté.',
    },
    evenements: evenementsNewYork,
    conseils: [
      {
        label: 'Métro',
        valeur:
          'Paie directement en sans contact (carte bancaire ou téléphone) avec le système OMNY. Les enfants de moins de 112 cm voyagent gratuitement avec un adulte qui paie son trajet.',
      },
      {
        label: 'Empire State Building',
        valeur:
          'Mieux vaut réserver un créneau à l’avance, surtout pour le coucher du soleil.',
      },
      {
        label: 'Pourboire',
        valeur: 'Environ 18 à 20 % au restaurant, c’est la norme là-bas.',
      },
      {
        label: 'Formalités',
        valeur:
          'L’ESTA est obligatoire pour chaque voyageur, enfants et bébés compris, avec son propre passeport.',
      },
    ],
    ete: {
      titre: 'Partir en juillet-août avec des enfants',
      items: [
        'Il fait chaud et humide. On sort le matin et en fin de journée, et on garde les heures chaudes pour l’intérieur.',
        'Beaucoup d’aires de jeux ont des jeux d’eau l’été, comme le Water Lab à Brooklyn Bridge Park : prévois un maillot dans le sac.',
        'Kayak gratuit à Brooklyn Bridge Park certains soirs de semaine et le week-end, en kayak double, un parent avec un enfant. Les créneaux sont courts (20 minutes) et se réservent environ 2 semaines avant. Si tu loges à Long Island City, il y a aussi des sessions gratuites certains week-ends à Hallets Cove, tout près.',
        'Gourde et casquette obligatoires, surtout sur le ferry et la High Line.',
      ],
    },
    // Liste commune, sans la location de véhicule (pas de voiture à New York).
    inclus: circuitInclusCommun.filter(
      (item) => item !== 'La location du véhicule'
    ),
    prixNote:
      'Le devis tient compte de la composition de ta famille et de l’âge des enfants.',
    options: [
      {
        label: 'Hôtel',
        texte:
          'à Midtown, du simple et bien placé au haut de gamme, selon ton budget. On peut aussi voir pour Long Island City (Queens), Jersey City ou Staten Island : souvent bien moins cher, avec un ferry gratuit 24h/24 vers Manhattan, en 25 min environ, qui passe devant la Statue de la Liberté (prévois aussi le trajet jusqu’au ferry si l’hôtel est plus excentré)',
      },
      {
        label: 'Top of the Rock',
        texte:
          'à la place de l’Empire State Building, avec la vue sur l’Empire State et sur Central Park',
      },
      {
        label: 'Débarque sur Liberty Island',
        texte:
          'avec le ferry officiel, à la place du ferry gratuit de Staten Island',
      },
      {
        label: 'Ajoute une journée à Coney Island',
        texte: 'ou à l’aquarium de New York hors saison',
      },
      {
        label: 'Rallonge ton voyage',
        texte: 'de quelques jours',
      },
    ],
    formulaire: {
      hebergements: [
        'Hôtel simple et bien placé',
        'Hôtel de charme',
        'Hôtel haut de gamme',
      ],
      vehicules: [],
      extra: 'Ajouter une journée à Coney Island (ou à l’aquarium)',
    },
    hero: nyfEmpireState,
    heroAlt:
      'L’Empire State Building et les toits de Manhattan au coucher du soleil, vus depuis l’Hudson',
    heroPosition: 'center 40%',
    carte: nyfCarte,
    carteAlt:
      'Carte du circuit New York en famille : Musée d’histoire naturelle, Central Park, Times Square, Empire State Building, High Line, Little Island, Statue de la Liberté, Brooklyn Bridge, Brooklyn Bridge Park',
    slide: nyfEmpireState,
    slideAlt:
      'L’Empire State Building et les toits de Manhattan au coucher du soleil, vus depuis l’Hudson',
    gallery: [
      nyfEmpireState,
      nyfLittleIsland,
      nyfBrooklynBridge,
      nyfTaxi,
      nyfCentralPark,
    ],
    metaTitle: 'New York en famille — City trip de 6 jours | Slow Adventures',
    metaDescription:
      'Six jours à New York avec des enfants, imaginés par Elena : Musée d’histoire naturelle, Central Park, ferry devant la Statue de la Liberté, Le Roi Lion et l’Empire State Building, avec une pause chaque après-midi.',
  },
  {
    slug: 'floride-everglades-keys',
    nom: 'Floride, des Everglades aux Keys',
    duree: '2 semaines',
    trajet: 'Boucle Miami → Miami',
    signature: 'Mangroves, plages et îles tropicales, de Miami à Key West',
    tempsForts: [
      'Everglades',
      'Kennedy Space Center',
      'Seven Mile Bridge',
      'Key West',
    ],
    tags: [
      'Plages',
      'Road trip',
      'Nature & faune',
      'En famille',
      'Rythme équilibré',
    ],
    accroche:
      'Miami Beach, les alligators des Everglades, puis la route posée sur la mer jusqu’à Key West… La Floride côté nature, à ton rythme.',
    pourquoi:
      'La Floride autrement qu’en courant d’un parc à l’autre. On commence par l’ambiance et l’énergie latine de Miami, on remonte vers Orlando pour trois nuits où nous attend le fameux parc d’attractions Universal Studios, avec une journée au Kennedy Space Center. Puis on redescend vers les Everglades, leurs mangroves et leurs alligators, avant de filer sur l’Overseas Highway, cette route posée sur la mer qui saute d’île en île jusqu’à Key West. Deux semaines au soleil, avec une vraie journée sans voiture dans les Keys, une dernière nuit à Miami pour repartir l’esprit tranquille, et des souvenirs plein la tête.',
    enBref: [
      { label: 'Durée', valeur: '2 semaines, en boucle depuis Miami' },
      {
        label: 'Rythme',
        valeur:
          'Équilibré : deux à trois nuits sur la plupart des étapes, jamais plus de 4 h de route dans la journée',
      },
      {
        label: 'Ambiance',
        valeur:
          'Road trip entre océan, mangroves et îles tropicales, de Miami au bout des Keys, multiculturalité au rendez-vous',
      },
      {
        label: 'Idéal pour',
        valeur:
          'Un road trip au soleil en plein hiver, en couple, en famille ou entre amis',
      },
      {
        label: 'Où dormir',
        valeur:
          'Selon tes envies : camping, lodges et motels de charme, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Quand partir',
        valeur:
          'De décembre à avril, pendant la saison sèche : des températures douces et moins de moustiques dans les Everglades. De juin à novembre, c’est la saison des ouragans',
      },
    ],
    etapes: [
      {
        jours: 'Jours 1 et 2',
        lieu: 'Miami',
        texte:
          'Arrivée et deux jours pour prendre le rythme : les façades Art déco de South Beach au lever du soleil, un cafecito à Little Havana et le street art de Wynwood.',
      },
      {
        jours: 'Jours 3 à 5',
        lieu: 'Orlando',
        route: 'environ 3 h 30 de route',
        texte:
          'Trois nuits au même endroit pour souffler. Une journée dans le parc de ton choix, ou une journée nature à Blue Spring, où l’on observe les lamantins depuis les pontons en hiver. Et une journée au Kennedy Space Center, à 1 h de route, avant la plage sauvage de Canaveral National Seashore.',
        conseil:
          'Regarde le calendrier des lancements avant de partir : voir décoller une fusée depuis la côte, c’est un souvenir inoubliable.',
      },
      {
        jours: 'Jour 6',
        lieu: 'Homestead ou Miami',
        route: 'environ 3 h 45 de route',
        texte:
          'Une nuit à Homestead, aux portes des Everglades, ou à Miami. On pose les valises et on part pour une première balade dans les Everglades en fin d’après-midi, quand la lumière devient dorée et que les oiseaux reviennent.',
      },
      {
        jours: 'Jours 7 et 8',
        lieu: 'Everglades et Islamorada',
        route: 'environ 1 h de route',
        texte:
          'Le matin, excursion direction les Everglades, à la fraîche, pour voir alligators, tortues et hérons de tout près, puis cap sur les Keys. Le lendemain, une vraie journée sans voiture : paddle dans les mangroves, snorkeling sur le récif de John Pennekamp et coucher de soleil les pieds dans l’eau.',
      },
      {
        jours: 'Jours 9 et 10',
        lieu: 'Key West',
        route: 'environ 2 h de route',
        texte:
          'Par l’Overseas Highway et le Seven Mile Bridge, avec une baignade à Bahia Honda en chemin. Puis Key West à vélo : maisons colorées, la maison d’Hemingway et ses chats, et le coucher de soleil à Mallory Square.',
      },
      {
        jours: 'Jour 11',
        lieu: 'Retour à Miami',
        route: 'environ 4 h de route',
        texte:
          'On remonte les Keys une dernière fois, et une nuit à Miami pour ne pas prendre l’avion le jour d’une longue route.',
      },
      {
        jours: 'Jour 12',
        lieu: 'Miami',
        texte: 'Restitution du véhicule et vol retour.',
      },
    ],
    petitPlus: {
      titre: 'Le petit plus : une journée aux Dry Tortugas',
      texte:
        'Ajoute une nuit à Key West pour embarquer vers le fort Jefferson, au milieu des eaux turquoise du parc national des Dry Tortugas.',
    },
    conseils: [
      {
        label: 'Formalités',
        valeur: 'L’ESTA est obligatoire.',
      },
      {
        label: 'Parcs nationaux',
        valeur:
          'L’entrée des Everglades se paie par véhicule et reste valable 7 jours. Télécharge l’application officielle des parcs nationaux (NPS) pour avoir les cartes hors ligne.',
      },
      {
        label: 'Péages',
        valeur:
          'Beaucoup d’autoroutes sont à péage, sans guichet : demande le badge de télépéage à la location du véhicule si possible.',
      },
      {
        label: 'Soleil',
        valeur:
          'Prends une crème solaire minérale, sans danger pour les coraux, et un anti-moustique pour les Everglades.',
      },
      {
        label: 'Pourboire',
        valeur: 'Environ 18 à 20 % au restaurant, c’est la norme là-bas.',
      },
    ],
    options: [
      {
        label: 'Hébergement',
        texte:
          'camping, lodges et motels de charme, hôtels supérieurs, ou un mélange des trois',
      },
      {
        label: 'Véhicule',
        texte: 'SUV',
      },
    ],
    formulaire: {
      hebergements: [
        'Camping',
        'Lodges et motels de charme',
        'Hôtels supérieurs',
        'Un mélange',
      ],
      vehicules: ['SUV'],
      extra: 'Ajouter une nuit à Key West pour les Dry Tortugas',
    },
    hero: flPosteSauveteur,
    heroAlt:
      'Poste de sauveteur rose et blanc face à l’océan, sur la plage de Miami Beach',
    heroPosition: 'center 55%',
    slide: flMiamiBeach,
    slideAlt:
      'La plage de South Pointe et les tours de Miami Beach, au bord de l’océan turquoise',
    gallery: [
      flMiamiBeach,
      flPosteSauveteur,
      flUniversal,
      flAlligator,
      flKennedy,
      flMangroves,
    ],
    carte: flCarte,
    carteAlt:
      'Carte du circuit Floride, des Everglades aux Keys : Miami, Orlando, Kennedy Space Center, Homestead ou Miami, Everglades, Islamorada, Key West, retour à Miami',
    metaTitle:
      'Floride, des Everglades aux Keys — Circuit de 2 semaines | Slow Adventures',
    metaDescription:
      'Circuit de 2 semaines en boucle depuis Miami : Orlando, Kennedy Space Center, Everglades, Islamorada et Key West. Un road trip imaginé par Elena, à ton rythme.',
  },
];

export const circuitInclus = circuitInclusCommun;

export const circuitInclusNote =
  'Les prestations exactes sont confirmées dans ton devis, selon ta destination, la saison et tes envies.';

/** Section « Combien ça coûte ? », commune à tous les circuits. */
export const circuitPrix =
  'Le prix de ton voyage dépend de tes dates, du nombre de voyageurs et des options choisies. Tu reçois un devis précis et sans engagement dans la semaine qui suit ta demande.';

/** Circuits affichés sur le site (sans les circuits masqués). */
export const circuitsVisibles: Circuit[] = circuits.filter((c) => !c.masque);

export const circuitHref = (c: Circuit): string => `/circuits/${c.slug}/`;

/**
 * Nombre de colonnes sur grand écran pour une grille de `n` circuits, choisi
 * pour éviter une carte seule sur la dernière ligne : 4 → 4 colonnes
 * (2 × 2 sur tablette), 2 → 2, sinon 3. S'il reste une ligne incomplète
 * (5, 7…), elle est centrée (classe `sa-circuit-grid` de global.css).
 */
export const colonnesCircuits = (n: number): 2 | 3 | 4 => {
  if (n <= 2) return 2;
  if (n % 4 === 0 && n % 3 !== 0) return 4;
  return 3;
};
