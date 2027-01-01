import { SitemapStream, streamToPromise } from 'sitemap';
import config from '~~/config.json';

const BASE_URL = 'https://reve.velo-cite.org';

export default defineEventHandler(async (event) => {
  const sitemap = new SitemapStream({ hostname: BASE_URL });

  const voies = await queryCollection(event, 'voiesCyclablesPage').order('line', 'ASC').all();
  for (const voie of voies) {
    sitemap.write({ url: `/${config.slug}-${voie.line}`, changefreq: 'monthly' });
  }

  const staticPages = [
    '/',
    '/carte-interactive',
    '/chronologie',
    '/evolution',
    '/historique',
    '/mentions-legales',
    '/plan-officiel',
    '/tableau-de-bord',
  ];
  for (const url of staticPages) {
    sitemap.write({ url, changefreq: 'monthly' });
  }

  sitemap.end();
  setResponseHeader(event, 'content-type', 'application/xml');
  return streamToPromise(sitemap);
});
