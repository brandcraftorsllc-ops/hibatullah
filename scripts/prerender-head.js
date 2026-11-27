// After `vite build`: writes dist/about/index.html and dist/sponsor-an-orphan/index.html
// (and updates dist/index.html) with route-specific <title>, meta, canonical,
// Open Graph/Twitter tags and JSON-LD, so crawlers and link previews get the
// right metadata without executing JavaScript. Also writes sitemap.xml + robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { OG_IMAGE, pages, structuredData } from '../src/data/seo.js';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/$/, '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headFor(route) {
  const p = pages[route];
  const ogTitle = p.ogTitle || p.title;
  const ogDesc = p.ogDescription || p.description;
  const abs = (u) => (SITE_URL ? SITE_URL + u : u);
  const url = abs(route === '/' ? '/' : route);
  const tags = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    SITE_URL && `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(ogTitle)}" />`,
    `<meta property="og:description" content="${esc(ogDesc)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Hibatullah Orphanage" />`,
    SITE_URL && `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(abs(OG_IMAGE))}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(ogTitle)}" />`,
    `<meta name="twitter:description" content="${esc(ogDesc)}" />`,
    `<meta name="twitter:image" content="${esc(abs(OG_IMAGE))}" />`,
  ];
  if (SITE_URL) {
    const ld = JSON.stringify(structuredData(route, SITE_URL)).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json" id="ld-json">${ld}</script>`);
  }
  return tags.filter(Boolean).join('\n    ');
}

const marker = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
if (!marker.test(template)) throw new Error('SEO markers not found in dist/index.html');

for (const route of Object.keys(pages)) {
  const html = template.replace(marker, `<!--seo:start-->\n    ${headFor(route)}\n    <!--seo:end-->`);
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`head → ${path.relative(dist, out)}`);
}

if (SITE_URL) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(pages)
    .map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  console.log('sitemap.xml + robots.txt written');
} else {
  fs.writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
  console.warn('SITE_URL not set: canonical URLs, og:url, JSON-LD and sitemap.xml were skipped.');
}
