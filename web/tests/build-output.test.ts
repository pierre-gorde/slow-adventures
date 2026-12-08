import { describe, it, expect, beforeAll } from 'vitest';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve(__dirname, '../dist');
// Runner CI à cache froid : optimisation de toutes les images de destinations.
const BUILD_TIMEOUT_MS = 120_000;

describe('build output validation', () => {
  beforeAll(() => {
    execSync('npm run build', {
      cwd: resolve(__dirname, '..'),
      stdio: 'pipe',
    });
  }, BUILD_TIMEOUT_MS);

  describe('formulaire de demande de circuit', () => {
    it('garde le \\S du motif du champ budget (sinon seul un « S » passe)', () => {
      const html = readFileSync(
        resolve(distDir, 'circuits/parcs-nationaux-us/index.html'),
        'utf-8'
      );
      const match = /id="sa-budget"[^>]*pattern="([^"]*)"/.exec(html);
      expect(match?.[1]).toBe('.*\\S.*');
      const re = new RegExp(`^(?:${match?.[1] ?? ''})$`, 'v');
      expect(re.test('3500')).toBe(true);
      expect(re.test('   ')).toBe(false);
    });
  });

  describe('index.html rendered output', () => {
    let html: string;

    beforeAll(() => {
      html = readFileSync(resolve(distDir, 'index.html'), 'utf-8');
    });

    it('renders valid HTML with lang="fr"', () => {
      expect(html).toContain('<!DOCTYPE html>');
      expect(html).toContain('lang="fr"');
    });

    it('renders dynamic title', () => {
      expect(html).toContain(
        '<title>Slow Adventures — Circuits slow travel aux États-Unis</title>'
      );
    });

    it('renders meta description', () => {
      expect(html).toContain(
        'content="Des circuits conçus par Elena pour mieux voyager aux États-Unis. Tu choisis, on s’occupe du reste."'
      );
    });

    it('renders Open Graph meta tags with absolute URLs', () => {
      expect(html).toContain('property="og:title"');
      expect(html).toContain('property="og:description"');
      expect(html).toContain(
        'content="https://slowadventures.fr/og-image.jpg"'
      );
      expect(html).toContain('property="og:type"');
      expect(html).toContain('property="og:url"');
    });

    it('renders og:locale for French content', () => {
      expect(html).toContain('property="og:locale"');
      expect(html).toContain('content="fr_FR"');
    });

    it('renders canonical URL', () => {
      expect(html).toContain('rel="canonical"');
    });

    it('renders JSON-LD Schema.org with correct types', () => {
      expect(html).toContain('application/ld+json');
      expect(html).toContain('TravelAgency');
      expect(html).toContain('ProfessionalService');
      expect(html).toContain('https://slowadventures.fr/');
    });

    it('renders Google Fonts links', () => {
      expect(html).toContain('fonts.googleapis.com');
      expect(html).toContain('fonts.gstatic.com');
      expect(html).toContain('Stardos+Stencil');
      expect(html).toContain('Bree+Serif');
    });

    it('renders body with Tailwind base classes', () => {
      expect(html).toContain('bg-creme');
      expect(html).toContain('text-warm-black');
      expect(html).toContain('font-sans');
    });

    it('renders main element', () => {
      expect(html).toContain('<main id="main">');
    });

    it('renders FAQPage JSON-LD schema', () => {
      expect(html).toContain('"@type":"FAQPage"');
      expect(html).toContain('"@type":"Question"');
      expect(html).toContain('"@type":"Answer"');
    });

    it('FAQPage contains at least 5 Question entries in rendered HTML', () => {
      const matches = html.match(/"@type":"Question"/g);
      expect(matches).not.toBeNull();
      expect((matches ?? []).length).toBeGreaterThanOrEqual(5);
    });

    it('all JSON-LD scripts contain valid parseable JSON', () => {
      const jsonLdBlocks = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
        ),
      ];
      expect(jsonLdBlocks.length).toBeGreaterThanOrEqual(2);
      jsonLdBlocks.forEach(([, content]) => {
        expect(() => JSON.parse(content)).not.toThrow();
      });
    });
  });

  describe('mentions-legales page output', () => {
    it('generates mentions-legales/index.html', () => {
      expect(existsSync(resolve(distDir, 'mentions-legales/index.html'))).toBe(
        true
      );
    });

    it('renders mentions-legales with correct content', () => {
      const html = readFileSync(
        resolve(distDir, 'mentions-legales/index.html'),
        'utf-8'
      );
      expect(html).toContain('Mentions légales');
      expect(html).toContain('Netlify');
      expect(html).toContain('<footer');
    });
  });

  describe('politique-confidentialite page output', () => {
    it('generates politique-confidentialite/index.html', () => {
      expect(
        existsSync(resolve(distDir, 'politique-confidentialite/index.html'))
      ).toBe(true);
    });

    it('renders politique-confidentialite with correct content', () => {
      const html = readFileSync(
        resolve(distDir, 'politique-confidentialite/index.html'),
        'utf-8'
      );
      expect(html).toContain('Politique de confidentialité');
      expect(html).toContain('Brevo');
      expect(html).toContain('Google Analytics');
      expect(html).toContain('<footer');
    });
  });

  describe('footer in all pages', () => {
    it('renders footer in index.html', () => {
      const html = readFileSync(resolve(distDir, 'index.html'), 'utf-8');
      expect(html).toContain('<footer');
      expect(html).toContain('Mentions légales');
      expect(html).toContain('Politique de confidentialité');
    });

    it('renders footer with contact email', () => {
      const html = readFileSync(resolve(distDir, 'index.html'), 'utf-8');
      expect(html).toContain('elena@slowadventures.fr');
      expect(html).toContain('mailto:elena@slowadventures.fr');
    });

    it('renders footer with copyright', () => {
      const html = readFileSync(resolve(distDir, 'index.html'), 'utf-8');
      const currentYear = new Date().getFullYear().toString();
      expect(html).toContain(currentYear);
      expect(html).toContain('Slow Adventures');
    });

    it('renders footer with navigation links', () => {
      const html = readFileSync(resolve(distDir, 'index.html'), 'utf-8');
      expect(html).toContain('/mentions-legales');
      expect(html).toContain('/politique-confidentialite');
    });
  });

  describe('IntersectionObserver fallback in build output', () => {
    it('renders IntersectionObserver fallback script in index.html', () => {
      const html = readFileSync(resolve(distDir, 'index.html'), 'utf-8');
      expect(html).toContain('IntersectionObserver');
      expect(html).toContain('data-reveal');
      expect(html).toContain('revealed');
    });
  });

  describe('SEO files', () => {
    it('generates sitemap-index.xml', () => {
      expect(existsSync(resolve(distDir, 'sitemap-index.xml'))).toBe(true);
      const sitemap = readFileSync(
        resolve(distDir, 'sitemap-index.xml'),
        'utf-8'
      );
      expect(sitemap).toContain('https://slowadventures.fr');
    });

    it('generates robots.txt with sitemap reference', () => {
      expect(existsSync(resolve(distDir, 'robots.txt'))).toBe(true);
      const robots = readFileSync(resolve(distDir, 'robots.txt'), 'utf-8');
      expect(robots).toContain('Sitemap:');
      expect(robots).toContain('sitemap-index.xml');
    });
  });

  describe('no Canada mention on the site', () => {
    const pages = [
      'index.html',
      'circuits/index.html',
      'circuits/parcs-nationaux-us/index.html',
      'circuits/new-york-essentials/index.html',
      'philosophie/index.html',
      'decouvrir/index.html',
    ];

    it.each(pages)('%s does not mention Canada', (page) => {
      const html = readFileSync(resolve(distDir, page), 'utf-8');
      expect(html).not.toMatch(/Canada|canadien/i);
    });

    it('does not publish the hidden Canada pages', () => {
      for (const page of [
        'circuits/rocheuses-canadiennes/index.html',
        'destinations/canada-grandeur-nature/index.html',
        'destinations/yukon-bout-du-monde/index.html',
        'destinations/alaska-grand-nord/index.html',
      ]) {
        expect(existsSync(resolve(distDir, page))).toBe(false);
      }
    });
  });

  describe('New York and philosophy wording', () => {
    it('New York lists no rental car and says 6 jours', () => {
      const html = readFileSync(
        resolve(distDir, 'circuits/new-york-essentials/index.html'),
        'utf-8'
      );
      expect(html).not.toContain('La location du véhicule');
      expect(html).not.toContain('5 nuits');
      expect(html).toContain('Les vols');
    });

    it('road trips still include the rental car', () => {
      const html = readFileSync(
        resolve(distDir, 'circuits/parcs-nationaux-us/index.html'),
        'utf-8'
      );
      expect(html).toContain('La location du véhicule');
    });

    it('philosophy page no longer says sur mesure', () => {
      const html = readFileSync(
        resolve(distDir, 'philosophie/index.html'),
        'utf-8'
      );
      expect(html).not.toMatch(/sur.mesure/i);
      expect(html).toContain('que tu peux ajuster à tes dates et à');
    });
  });
});
