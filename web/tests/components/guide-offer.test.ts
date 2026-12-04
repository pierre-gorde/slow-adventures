import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { circuits } from '../../src/data/circuits';

const read = (p: string): string =>
  readFileSync(resolve(__dirname, '../..', p), 'utf-8');

const component = read('src/components/GuideOffer.astro');
const route = read('src/pages/api/guide.ts');
const guidesData = read('src/data/guides.ts');
const indexPage = read('src/pages/index.astro');
const circuitPage = read('src/pages/circuits/[slug].astro');
const analytics = read('src/lib/analytics.ts');

describe('GuideOffer.astro', () => {
  it('affiche les textes de l’encart', () => {
    expect(component).toContain('Guide gratuit · PDF');
    expect(component).toContain('{titre}');
    expect(guidesData).toContain(
      'Road trip dans l’Ouest\u00a0: les 10 erreurs qui coûtent cher'
    );
    expect(guidesData).toContain(
      'New York, premier séjour\u00a0: les 10 erreurs qui le gâchent'
    );
    expect(component).toContain('placeholder="Ton adresse email"');
    expect(component).toContain('Recevoir le guide');
    expect(component).toContain(
      'Tu recevras aussi mes conseils voyage par email. Désinscription en un'
    );
    expect(component).toContain(
      'C’est envoyé&nbsp;! Regarde ta boîte mail (et tes spams, au cas où).'
    );
  });

  it('demande un consentement explicite (case à cocher)', () => {
    expect(component).toContain('type="checkbox"');
    expect(component).toContain('consent.checked');
  });

  it('respecte la charte de l’encart, sans vert', () => {
    for (const color of ['#2B2724', '#FCF8F2', '#A9532F', '#E09A6E']) {
      expect(component).toContain(color);
    }
    expect(component).not.toMatch(/sauge/);
  });

  it('empile la miniature au-dessus du texte sur mobile', () => {
    expect(component).toContain('flex-col md:flex-row');
  });

  it('envoie un événement GA4 à l’inscription réussie', () => {
    expect(component).toContain('trackGuideSignup(guide, placement)');
    expect(analytics).toContain("'generate_lead'");
    expect(analytics).toContain('lead_source: `guide_');
  });
});

describe('/api/guide', () => {
  it('reste côté serveur et exige le consentement', () => {
    expect(route).toContain('export const prerender = false');
    expect(route).toContain('body?.consent !== true');
    expect(route).toContain('GUIDE_LIST_IDS');
    expect(route).toContain("return json({ error: 'Guide inconnu' }, 400);");
  });
});

describe('emplacements de l’encart', () => {
  it('est sur l’accueil, juste après « Comment ton rêve prend vie »', () => {
    const processus = indexPage.indexOf('Comment ton rêve prend vie');
    const guide = indexPage.indexOf(
      '<GuideOffer guide="ouest" placement="accueil" />'
    );
    expect(guide).toBeGreaterThan(processus);
    expect(indexPage.slice(processus, guide)).not.toContain('<section');
  });

  it('est juste après « Pourquoi ce circuit » sur les fiches', () => {
    const pourquoi = circuitPage.indexOf('id="heading-pourquoi"');
    const guide = circuitPage.indexOf('<GuideOffer');
    const enBref = circuitPage.indexOf('<!-- EN BREF -->');
    expect(guide).toBeGreaterThan(pourquoi);
    expect(guide).toBeLessThan(enBref);
  });

  it('propose le bon guide sur chaque circuit', () => {
    expect(circuitPage).toContain('<GuideOffer guide={circuit.guide}');
    const parCircuit = Object.fromEntries(
      circuits.filter((c) => c.guide).map((c) => [c.slug, c.guide])
    );
    expect(parCircuit).toEqual({
      'parcs-nationaux-us': 'ouest',
      'grande-traversee-ouest': 'ouest',
      'new-york-essentials': 'new-york',
    });
  });
});
