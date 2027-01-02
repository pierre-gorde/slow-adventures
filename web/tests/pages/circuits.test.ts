import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (p: string) => readFileSync(resolve(__dirname, p), 'utf-8');

const circuitsData = read('../../src/data/circuits.ts');
const contact = read('../../src/data/contact.ts');
const form = read('../../src/components/CircuitForm.astro');
const netlifyForms = read('../../public/__forms.html');
const astroConfig = read('../../astro.config.mjs');
const topBar = read('../../src/components/TopBar.astro');

const fieldNames = (html: string) =>
  new Set([...html.matchAll(/name="([a-z-]+)"/g)].map((m) => m[1]));

describe('circuits data', () => {
  it('defines the two published circuits', () => {
    expect(circuitsData).toContain("slug: 'parcs-nationaux-us'");
    expect(circuitsData).toContain("slug: 'rocheuses-canadiennes'");
  });

  it('uses the validated names and durations', () => {
    expect(circuitsData).toContain("nom: 'Les parcs nationaux US'");
    expect(circuitsData).not.toMatch(/duree: '1[56] jours'/);
    expect(circuitsData).toContain("nom: 'Les Rocheuses canadiennes'");
    expect(circuitsData.match(/duree: '2 semaines'/g)).toHaveLength(3);
  });
});

describe('circuit content', () => {
  const page = read('../../src/pages/circuits/[slug].astro');

  it('describes two days in Las Vegas, not one evening', () => {
    expect(circuitsData).toContain('Deux jours pour le contraste');
    expect(circuitsData).not.toContain('Une soirée pour le contraste');
  });

  it('offers the one-week extension on the US parks circuit', () => {
    const parcs = circuitsData.slice(
      circuitsData.indexOf("slug: 'parcs-nationaux-us'"),
      circuitsData.indexOf("slug: 'rocheuses-canadiennes'")
    );
    expect(parcs).toContain('Le petit plus');
    expect(parcs).toContain('Prolonge ton voyage d’une semaine');
    expect(parcs).not.toContain("label: 'Prolonge ton voyage d’une semaine'");
    expect(circuitsData).toMatch(/extra:\s*'Prolonger d’une semaine/);
  });

  it('offers "Un mélange" as an accommodation choice on both circuits', () => {
    const roadTrips = circuitsData.match(/'Hôtels supérieurs',\s*\],/g) ?? [];
    const withMix =
      circuitsData.match(/'Hôtels supérieurs',\s*'Un mélange',/g) ?? [];
    expect(roadTrips).toHaveLength(0);
    expect(withMix.length).toBeGreaterThanOrEqual(2);
  });

  it('offers WhatsApp under the Calendly link on circuit pages', () => {
    expect(page).toContain('Tu préfères par WhatsApp');
    expect(page).toContain(
      'href={whatsappLink(whatsappMessageCircuit(circuit.nom))}'
    );
  });

  it('offers WhatsApp on the circuits listing page too', () => {
    const listing = read('../../src/pages/circuits/index.astro');
    expect(listing).toContain('Tu préfères par WhatsApp');
    expect(listing).toContain('href={whatsappLink()}');
  });

  it('explains how prices work on the circuits listing page', () => {
    const listing = read('../../src/pages/circuits/index.astro');
    const faq = read('../../src/data/faq.ts');
    const texte = 'je te propose un devis personnalisé';
    expect(listing).toContain('Et côté prix&nbsp;?');
    expect(listing.replace(/\s+/g, ' ')).toContain(texte);
    expect(faq).toContain(texte);
  });

  it('shows the included and price sections on every circuit page', () => {
    expect(page).toContain('Ce qui est inclus');
    expect(page).toContain('Combien ça coûte');
    expect(circuitsData).toContain('export const circuitInclus');
    expect(circuitsData).toContain("'Les vols, si tu le souhaites'");
    expect(circuitsData).toContain(
      "'Une assistance 24 h/24 en français pendant ton voyage'"
    );
  });
});

describe('road time and children ages', () => {
  it('says "de route" on every step with a drive', () => {
    const routes = [...circuitsData.matchAll(/route: '([^']*)'/g)].map(
      (m) => m[1]
    );
    expect(routes.length).toBeGreaterThan(10);
    routes.forEach((r) => expect(r).toContain('de route'));
  });

  it('asks the age of each child and still sends it in age-enfants', () => {
    expect(form).toContain('Précise l’âge de chacun pendant le voyage');
    expect(form).toContain('moins de 18 ans');
    expect(form).toContain('name="age-enfants"');
    expect(netlifyForms).toContain('name="age-enfants"');
  });
});

describe('New York Essentials', () => {
  const page = read('../../src/pages/circuits/[slug].astro');

  it('is listed as a circuit with its own content', () => {
    expect(circuitsData).toContain("slug: 'new-york-essentials'");
    expect(circuitsData).toContain("nom: 'New York Essentials'");
    expect(circuitsData).toContain("duree: '6 jours'");
    expect(circuitsData).toContain('Lever de soleil sur le Brooklyn Bridge');
  });

  it('shows the 10 photos from Elena in its gallery', () => {
    const files = circuitsData.match(
      /circuits\/new-york\/\d{2}-[a-z0-9-]+\.webp/g
    );
    expect(new Set(files).size).toBe(10);
    expect(circuitsData).toContain('nycCentralParkElena');
  });

  it('keeps the New York day-by-day simple: no clock times, no shop list', () => {
    const nyc = circuitsData.slice(
      circuitsData.indexOf("slug: 'new-york-essentials'")
    );
    const etapes = nyc.slice(nyc.indexOf('etapes:'), nyc.indexOf('petitPlus:'));
    expect(etapes).not.toMatch(/\d[\s\u00a0]h\b|vers \d|ouvre vers/);
    expect(etapes).not.toContain('Awoke Vintage');
    expect(etapes).not.toContain('gospel');
    expect(nyc).toContain('en couple, en famille ou entre amis');
    expect(nyc).toContain('s’acclimater à la ville');
  });

  it('has a route map, the common included list and no budget tip', () => {
    const nyc = circuitsData.slice(
      circuitsData.indexOf("slug: 'new-york-essentials'")
    );
    expect(nyc).toContain('carte: nycCarte');
    expect(nyc).not.toMatch(/\n\s*inclus: \[/);
    expect(nyc).not.toContain('Budget sur place');
    expect(nyc).not.toContain('fais la demande en ligne');
  });

  it('keeps only a short "Bon à savoir" and no "Comment ça marche ?"', () => {
    const nyc = circuitsData.slice(
      circuitsData.indexOf("slug: 'new-york-essentials'")
    );
    const tips = [
      ...nyc
        .slice(nyc.indexOf('conseils:'), nyc.indexOf('options:'))
        .matchAll(/label: '([^']*)'/g),
    ].map((m) => m[1]);
    expect(tips).toEqual(['Métro', 'Pourboire', 'Formalités']);
    expect(page).toContain('Bon à savoir');
    expect(page).not.toContain('Comment ça marche');
    expect(circuitsData).not.toContain('commentCaMarche');
  });

  it('has no vehicle question; the map section stays optional', () => {
    expect(circuitsData).toMatch(/vehicules: \[\],/);
    expect(form).toContain('vehicules.length > 0');
    expect(page).toContain('circuit.carte && carteFull');
  });

  it('renders the city-trip sections only when a circuit has them', () => {
    for (const key of [
      'circuit.enBref',
      'circuit.evenements',
      'circuit.conseils',
      'circuit.petitPlus',
    ]) {
      expect(page).toContain(key);
    }
    expect(page).toContain('circuit.inclus ?? circuitInclus');
  });
});

describe('En bref on every circuit', () => {
  it('gives each circuit the same six key facts', () => {
    const blocks = circuitsData.split(/slug: '/).slice(1);
    expect(blocks.length).toBeGreaterThanOrEqual(4);
    for (const block of blocks) {
      const enBref = block.slice(
        block.indexOf('enBref:'),
        block.indexOf('etapes:')
      );
      for (const label of [
        'Durée',
        'Rythme',
        'Ambiance',
        'Idéal pour',
        'Où dormir',
        'Quand partir',
      ]) {
        expect(enBref).toContain(`label: '${label}'`);
      }
    }
  });
});

describe('hidden circuits', () => {
  const masked = [
    ...circuitsData.matchAll(/slug: '([^']+)',\s*masque: true/g),
  ].map((m) => m[1]);

  it('hides the Rockies circuit without deleting it', () => {
    expect(masked).toEqual(['rocheuses-canadiennes']);
    expect(circuitsData).toContain("nom: 'Les Rocheuses canadiennes'");
  });

  it('redirects exactly the hidden circuits to the circuits list', () => {
    const redirected = [
      ...astroConfig.matchAll(/'\/circuits\/([a-z-]+)': '\/circuits\/'/g),
    ].map((m) => m[1]);
    expect(redirected.sort()).toEqual(masked.sort());
  });

  it('lists, routes and links only visible circuits', () => {
    for (const f of [
      '../../src/components/TopBar.astro',
      '../../src/pages/circuits/index.astro',
      '../../src/pages/circuits/[slug].astro',
    ]) {
      const src = read(f);
      expect(src).toContain('circuitsVisibles');
      expect(src).not.toMatch(/\bcircuits\.map\(/);
    }
  });
});

describe('New York en famille', () => {
  const page = read('../../src/pages/circuits/[slug].astro');
  const nyf = circuitsData.slice(
    circuitsData.indexOf("slug: 'new-york-en-famille'"),
    circuitsData.indexOf("slug: 'floride-everglades-keys'")
  );

  it('is a 6-day city trip with its own map and the 5 family photos', () => {
    expect(nyf).toContain("nom: 'New York en famille'");
    expect(nyf).toContain("duree: '6 jours'");
    expect(nyf).toContain('carte: nyfCarte');
    const files = circuitsData.match(
      /circuits\/new-york-famille\/\d{2}-[a-z0-9-]+\.webp/g
    );
    expect(new Set(files).size).toBe(5);
    expect(nyf).not.toMatch(/masque: true/);
  });

  it('links to New York Essentials, and Essentials links back', () => {
    expect(nyf).toContain("cible: 'new-york-essentials'");
    expect(circuitsData).toContain("cible: 'new-york-en-famille'");
    expect(page).toContain('circuit.variante.cible');
  });

  it('has a summer box and a family note under the price', () => {
    expect(nyf).toContain('Partir en juillet-août avec des enfants');
    expect(nyf).toContain('l’âge des enfants');
    expect(page).toContain('circuit.ete.items');
    expect(page).toContain('circuit.prixNote');
  });
});

describe('La grande traversée de l’Ouest', () => {
  const gt = circuitsData.slice(
    circuitsData.indexOf("slug: 'grande-traversee-ouest'"),
    circuitsData.indexOf("slug: 'new-york-essentials'")
  );

  it('is a 3-week road trip from Salt Lake City to San Francisco', () => {
    expect(gt).toContain("nom: 'La grande traversée de l’Ouest'");
    expect(gt).toContain("duree: '3 semaines'");
    expect(gt).toContain("trajet: 'Salt Lake City → San\\u00a0Francisco'");
    expect(gt).toContain('carte: gtCarte');
    expect(gt).not.toMatch(/masque: true/);
  });

  it('covers 21 days in 11 steps, starting and picking up the car in Salt Lake City', () => {
    const etapes = gt.slice(gt.indexOf('etapes:'), gt.indexOf('petitPlus:'));
    expect((etapes.match(/jours: '/g) ?? []).length).toBe(11);
    expect(etapes).toMatch(
      /jours: 'Jour 1',\s*lieu: 'Salt Lake City',\s*texte: 'Arrivée, prise du véhicule/
    );
    expect(etapes).toMatch(/jours: 'Jours 19 à 21',\s*lieu: 'San Francisco'/);
  });

  it('stops at Capitol Reef between Moab and Ely', () => {
    expect(gt).toMatch(
      /lieu: 'Moab, Canyonlands et Arches'[\s\S]*?jours: 'Jour 12',\s*lieu: 'Capitol Reef'[\s\S]*?jours: 'Jour 13',\s*lieu: 'Ely et Great Basin'/
    );
  });

  it('no longer mentions the former route', () => {
    expect(gt).not.toMatch(
      /Glacier(?! Point)|Calgary|Kalispell|Bozeman|Montana|Winnemucca|Tahoe/
    );
  });

  it('never says Jeep', () => {
    expect(gt).not.toMatch(/jeep/i);
  });

  it('offers an extra night at Yellowstone or Torrey as "Le petit plus"', () => {
    expect(gt).toContain('une nuit de plus à Yellowstone');
    expect(gt).toContain("extra: 'Ajouter une nuit à Yellowstone'");
    expect(gt).toContain("extra2: 'Ajouter une nuit à Torrey (Capitol Reef)'");
  });

  it('says when to go (June to September)', () => {
    expect(gt).toContain('De juin à septembre');
  });
});

describe('Floride, des Everglades aux Keys', () => {
  const fl = circuitsData.slice(
    circuitsData.indexOf("slug: 'floride-everglades-keys'")
  );
  const etapes = fl.slice(fl.indexOf('etapes:'), fl.indexOf('petitPlus:'));

  it('is shown as a 2-week loop from Miami, with its route map', () => {
    expect(fl).toContain("nom: 'Floride, des Everglades aux Keys'");
    expect(fl).toContain("duree: '2 semaines'");
    expect(fl).toContain("trajet: 'Boucle Miami → Miami'");
    expect(fl).toContain('carte: flCarte');
    expect(fl).not.toMatch(/masque: true/);
  });

  it('says "12 jours" nowhere, day 12 only in the day-by-day', () => {
    expect(fl).not.toMatch(/12 jours/);
    expect(etapes).toContain("jours: 'Jour 12'");
    expect(fl.replace(etapes, '')).not.toContain('Jour 12');
  });

  it('sleeps in Miami before the flight home', () => {
    expect(etapes).toMatch(/Retour à Miami[\s\S]*?Jour 12/);
  });

  it('never offers to swim with animals', () => {
    expect(fl).not.toMatch(/nager avec|nage avec|Crystal River/i);
  });

  it('has a short "Bon à savoir" with the ESTA', () => {
    const tips = fl.slice(fl.indexOf('conseils:'), fl.indexOf('options:'));
    expect(tips).toContain('ESTA est obligatoire');
    expect((tips.match(/label: '/g) ?? []).length).toBeLessThanOrEqual(5);
  });
});

describe('Bon à savoir on the road trips', () => {
  for (const [slug, next] of [
    ['parcs-nationaux-us', 'rocheuses-canadiennes'],
    ['grande-traversee-ouest', 'new-york-essentials'],
  ]) {
    it(`${slug} has a short "Bon à savoir" with the ESTA`, () => {
      const block = circuitsData.slice(
        circuitsData.indexOf(`slug: '${slug}'`),
        circuitsData.indexOf(`slug: '${next}'`)
      );
      const tips = block.slice(
        block.indexOf('conseils:'),
        block.indexOf('options:')
      );
      expect(tips).toContain("label: 'Formalités'");
      expect(tips).toContain('ESTA est obligatoire');
      expect(tips).toContain(
        'application officielle des parcs nationaux (NPS)'
      );
      expect((tips.match(/label: '/g) ?? []).length).toBeLessThanOrEqual(5);
    });
  }
});

describe('contact links', () => {
  it('uses the 15-minute Calendly event', () => {
    expect(contact).toContain(
      'https://calendly.com/elena-slowadventures/15min'
    );
  });

  it('pre-writes the WhatsApp message, naming the circuit when known', () => {
    expect(contact).toContain('export const whatsappLink');
    expect(contact).toContain('encodeURIComponent(message)');
    expect(contact).toContain(
      'Je suis intéressé(e) par le circuit « ${nomCircuit} »'
    );
    expect(contact).toContain('Je découvre tes circuits');
  });

  it('uses the WhatsApp number in international format', () => {
    expect(contact).toContain('https://wa.me/33652949913');
  });
});

describe('CircuitForm ↔ Netlify Forms declaration', () => {
  it('posts the same form name that Netlify knows', () => {
    expect(form).toContain("const FORM_NAME = 'demande-circuit'");
    expect(netlifyForms).toContain('name="demande-circuit"');
    expect(netlifyForms).toContain('data-netlify="true"');
  });

  it('declares every field of the visible form in public/__forms.html', () => {
    const declared = fieldNames(netlifyForms);
    for (const field of fieldNames(form)) {
      expect(declared, `champ manquant : ${field}`).toContain(field);
    }
  });

  it('asks for a required budget range, declared for Netlify', () => {
    expect(form).toContain('Fourchette budgétaire / personne, tout inclus');
    expect(form).toMatch(/name="budget-par-personne"[\s\S]*?required/);
    expect(netlifyForms).toContain('name="budget-par-personne"');
  });

  it('sends the circuit name as a quoted hidden value', () => {
    expect(form).toContain('name="circuit" value={circuit.nom}');
  });
});

describe('consent and privacy (RGPD)', () => {
  const privacy = read('../../src/pages/politique-confidentialite.astro');

  it('tells the visitor their data goes to the partner agency for the quote', () => {
    expect(form).toContain(
      'transmises à l’agence partenaire chargée de mon devis'
    );
    expect(form).toContain('href="/politique-confidentialite"');
  });

  it('explains the transfer to the partner agency in the privacy policy', () => {
    expect(privacy).toContain('Transmission à notre agence partenaire');
    expect(privacy).toContain('chargée d’établir ton devis');
  });
});

describe('navigation', () => {
  it('redirects the old destinations listing to the circuits page', () => {
    expect(astroConfig).toContain("'/destinations': '/circuits/'");
  });

  it('shows a "Circuits" menu instead of "Destinations"', () => {
    expect(topBar).toContain('Circuits');
    expect(topBar).not.toContain('Toutes les destinations');
  });
});

describe('Aperçu rapide (page /circuits)', () => {
  const listing = read('../../src/pages/circuits/index.astro');
  const card = read('../../src/components/CircuitListCard.astro');
  const apercu = read('../../src/components/CircuitApercu.astro');

  it('uses the light card with a quick-view button on the listing', () => {
    expect(listing).toContain('<CircuitListCard circuit={circuit} />');
    expect(card).toContain('Aperçu rapide');
    expect(card).toContain('data-apercu-open={apercuId}');
    expect(card).toContain('<CircuitApercu circuit={circuit} id={apercuId} />');
  });

  it('shows map, tags, day by day and the reassurance line in the quick view', () => {
    expect(apercu).toContain('circuit.carte');
    expect(apercu).toContain('circuit.tags.map');
    expect(apercu).toContain('Jour par jour');
    expect(apercu).toContain(
      'Les conseils d’une passionnée, les garanties d’une agence de voyage'
    );
    expect(apercu).toContain('showModal()');
  });

  it('gives every circuit a signature and 3 or 4 highlights', () => {
    const count = (re: RegExp) => (circuitsData.match(re) ?? []).length;
    const nb = count(/^ {4}slug: '/gm);
    expect(count(/^ {4}signature: /gm)).toBe(nb);
    expect(count(/^ {4}tempsForts: \[/gm)).toBe(nb);
  });
});

describe('grille des circuits équilibrée', () => {
  it('chooses 4 columns for 4 circuits and 3 otherwise', () => {
    expect(circuitsData).toContain('export const colonnesCircuits');
    expect(circuitsData).toContain('if (n % 4 === 0 && n % 3 !== 0) return 4;');
  });

  it('uses the shared balanced grid on the listing page', () => {
    const src = read('../../src/pages/circuits/index.astro');
    expect(src).toContain('colonnesCircuits(circuitsVisibles.length)');
    expect(src).toContain('sa-circuit-grid--${colonnes}');
  });

  it('turns the homepage section into a single link to the circuits page', () => {
    const src = read('../../src/components/CircuitCarousel.astro');
    expect(src).toContain('Ton circuit de rêve se trouve ici');
    expect(src).toContain('href={CIRCUITS_URL}');
    expect(src).toContain('01-arches-delicate-arch.webp');
    expect(src).not.toContain('CircuitListCard');
    expect(src).not.toContain('Voir tous les circuits');
  });
});
