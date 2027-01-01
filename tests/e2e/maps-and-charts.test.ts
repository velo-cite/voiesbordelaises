import { describe, it, expect } from 'vitest';
import { setupE2E } from './setup';

describe('Maps rendering', () => {
  const { createPage } = setupE2E();

  describe('Interactive map page', () => {
    it('renders the MapLibre map', async () => {
      const page = await createPage('/carte-interactive');
      await page.waitForSelector('.maplibregl-canvas', { timeout: 15_000 });
      const canvasCount = await page.locator('.maplibregl-canvas').count();
      expect(canvasCount).toBeGreaterThan(0);

      const controls = await page.locator('.maplibregl-ctrl').count();
      expect(controls).toBeGreaterThan(0);
      await page.close();
    });
  });
});
