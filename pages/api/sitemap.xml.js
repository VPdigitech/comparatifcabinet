import { TOOLS, PAGES_CONFIG } from '../../data/tools';

export default function handler(req, res) {
  const base = 'https://comparatifcabinet.fr';
  const today = new Date().toISOString().split('T')[0];

  const pages = [
    { loc: '/', priority: '1.0', freq: 'weekly' },
    { loc: '/quiz/', priority: '0.9', freq: 'monthly' },
    { loc: '/about/', priority: '0.6', freq: 'monthly' },
    ...Object.keys(TOOLS).map(m => ({
      loc: `/meilleur-logiciel-${m}/`, priority: '0.9', freq: 'monthly',
    })),
    ...PAGES_CONFIG.filter(p => p.cluster === 'vs' || p.cluster === 'alternatives').map(p => ({
      loc: `/${p.slug}/`, priority: p.priority || '0.8', freq: 'monthly',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${base}${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', 's-maxage=86400');
  res.write(xml);
  res.end();
}
