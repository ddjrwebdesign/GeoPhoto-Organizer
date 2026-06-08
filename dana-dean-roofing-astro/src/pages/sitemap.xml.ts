import type { APIRoute } from 'astro';
import { getAllSlugs } from '../lib/wordpress';

const SITE_URL = 'https://www.danadeancoroofing.com';
const TODAY = new Date().toISOString().split('T')[0];

const coreServiceSlugs = [
  'roof-replacement',
  'roof-repair',
  'roof-inspection',
  'storm-damage',
  'commercial-roofing',
  'roof-maintenance',
];

const citySlugs = [
  'raleigh', 'cary', 'apex', 'wake-forest', 'clayton', 'garner',
  'fuquay-varina', 'holly-springs', 'knightdale', 'morrisville',
  'wendell', 'zebulon', 'angier', 'willow-spring', 'youngsville', 'durham',
];

function url(loc: string, changefreq: string, priority: string): string {
  return `  <url>
    <loc>${SITE_URL}${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export const GET: APIRoute = async () => {
  let serviceSlugs = coreServiceSlugs;
  let areaSlugs = citySlugs;

  try {
    const [wpServices, wpAreas] = await Promise.all([
      getAllSlugs('services'),
      getAllSlugs('service_areas'),
    ]);
    if (wpServices.length > 0) {
      serviceSlugs = [...new Set([...coreServiceSlugs, ...wpServices])];
    }
    if (wpAreas.length > 0) {
      areaSlugs = [...new Set([...citySlugs, ...wpAreas])];
    }
  } catch {
    // WordPress not available — use static fallbacks
  }

  const staticPages = [
    url('/', 'weekly', '1.0'),
    url('/projects', 'weekly', '0.7'),
    url('/blog', 'weekly', '0.7'),
    url('/about', 'monthly', '0.6'),
    url('/contact', 'monthly', '0.8'),
  ];

  const servicePages = serviceSlugs.map((s) =>
    url(`/services/${s}`, 'monthly', '0.9')
  );

  const areaPages = areaSlugs.map((a) =>
    url(`/service-area/${a}`, 'monthly', '0.9')
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticPages, ...servicePages, ...areaPages].join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
