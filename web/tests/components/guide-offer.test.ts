import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { circuits } from '../../src/data/circuits';

const read = (p: string): string =>
  readFileSync(resolve(__dirname, '../..', p), 'utf-8');

const component = read('src/components/GuideOffer.astro');
const route = read('src/pages/api/guide-ouest.ts');
const indexPage = read('src/pages/index.astro');
const circuitPage = read('src/pages/circuits/[slug].astro');
const analytics = read('src/lib/analytics.ts');

describe('GuideOffer.astro', () => {
  it('affiche les textes de l’encart', () => {
    expect(component).toContain('Guide gratuit · PDF');
    expect(component).toContain(
      'Road trip dans l’Ouest&nbsp;: les 10 erreurs qui coûtent cher'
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
    expect(component).toContain('trackGuideSignup(placement)');
    expect(analytics).toContain("'generate_lead'");
    expect(analytics).toContain("lead_source: 'guide_ouest'");
  });
});

describe('/api/guide-ouest', () => {
  it('reste côté serveur et exige le consentement', () => {
    expect(route).toContain('export const prerender = false');
    expect(route).toContain('body?.consent !== true');
    expect(route).toContain('GUIDE_OUEST_LIST_ID');
  });
});

describe('emplacements de l’encart', () => {
  it('est sur l’accueil, juste après « Comment ton rêve prend vie »', () => {
    const processus = indexPage.indexOf('Comment ton rêve prend vie');
    const guide = indexPage.indexOf('<GuideOffer placement="accueil" />');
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

  it('est seulement sur les circuits de l’Ouest américain', () => {
    expect(circuitPage).toContain('circuit.guideOuest && <GuideOffer');
    const avecGuide = circuits
      .filter((c) => c.guideOuest)
      .map((c) => c.slug)
      .sort();
    expect(avecGuide).toEqual(['grande-traversee-ouest', 'parcs-nationaux-us']);
  });
});
