import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path: string): string =>
  readFileSync(resolve(__dirname, '../../', path), 'utf-8');

const scripts = read('src/components/AnalyticsScripts.astro');
const banner = read('src/components/CookieConsent.astro');
const analytics = read('src/lib/analytics.ts');

describe('Mesure et consentement', () => {
  it('ne charge aucun script de mesure en dur dans la page', () => {
    expect(scripts).not.toMatch(/<script[^>]*\ssrc=/);
    expect(scripts).toContain('if (hasConsent()) loadAnalytics();');
  });

  it('expose gtag sur window pour src/lib/analytics.ts', () => {
    expect(scripts).toContain('window.gtag = function');
  });

  it('relie le bouton Accepter au chargement de la mesure', () => {
    expect(banner).toContain("new CustomEvent('sa:consent-granted')");
    expect(scripts).toContain("'sa:consent-granted'");
  });

  it('compte les clics WhatsApp', () => {
    expect(analytics).toContain("'whatsapp_click'");
  });
});
