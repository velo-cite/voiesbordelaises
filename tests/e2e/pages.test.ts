import { describe, it, expect } from 'vitest';
import { setupE2E } from './setup';

describe('Pages HTML rendering', () => {
  const { fetchHTML } = setupE2E();

  describe('Homepage', () => {
    it('renders with key content', async () => {
      const html = await fetchHTML('/');
      expect(html).toContain('Observatoire');
      expect(html).toContain('ReVE Bordelais');
      expect(html).toContain('Où en est le projet');
      expect(html).toContain('Avancement par ligne');
      expect(html).toContain('Voir le tableau de bord complet');
    });

    it('contains navigation header', async () => {
      const html = await fetchHTML('/');
      expect(html).toContain('Cartes détaillées');
    });
  });

  describe('Tableau de bord', () => {
    it('renders dashboard with progress data', async () => {
      const html = await fetchHTML('/tableau-de-bord');
      expect(html).toContain('Tableau de bord de suivi des lignes du ReVE');
      expect(html).toContain('Distance totale');
    });
  });

  describe('Historique', () => {
    it('renders changelog timeline', async () => {
      const html = await fetchHTML('/historique');
      expect(html).toContain('Historique des changements');
    });
  });

  describe('Mentions légales', () => {
    it('renders legal page', async () => {
      const html = await fetchHTML('/mentions-legales');
      expect(html).toContain('Mentions légales');
      expect(html).toContain('Hébergement');
      expect(html).toContain('Protection des données');
    });
  });

  describe('Lignes du ReVE', () => {
    it('renders every line page', async () => {
      for (let line = 1; line <= 14; line++) {
        const html = await fetchHTML(`/reve-${line}`);
        expect(html).toContain('Distance totale');
      }
    });
  });

  describe('Sitemap', () => {
    it('lists the line pages', async () => {
      const xml = await fetchHTML('/sitemap.xml');
      expect(xml).toContain('https://reve.velo-cite.org/reve-14');
    });
  });

  describe('Impression', () => {
    it('renders the print page', async () => {
      const html = await fetchHTML('/print');
      expect(html).toContain('Imprimer la carte des lignes du ReVE');
      expect(html).toContain('@page { size: 594mm 420mm; margin: 0; }');
    });
  });
});
