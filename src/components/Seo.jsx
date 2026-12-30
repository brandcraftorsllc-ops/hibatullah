import { useEffect } from 'react';
import { OG_IMAGE, adminReports, notFound, pages, structuredData } from '../data/seo.js';

const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (content == null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Page-level <head> management (title, description, canonical, Open Graph,
 * Twitter, JSON-LD). Updates existing tags in place so nothing is duplicated;
 * the same data is baked into the static HTML at build time for crawlers.
 */
export default function Seo({ path }) {
  useEffect(() => {
    const page = pages[path] || (path === '/admin/reports' ? adminReports : notFound);
    const origin = SITE_URL || window.location.origin;
    const url = origin + (path === '/' ? '/' : path || window.location.pathname);
    const image = origin + OG_IMAGE;

    document.title = page.title;
    upsertMeta('name', 'description', page.description);
    upsertMeta('name', 'robots', page.robots || null);
    upsertMeta('property', 'og:title', page.ogTitle || page.title);
    upsertMeta('property', 'og:description', page.ogDescription || page.description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:site_name', 'Hibatullah Orphanage');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', page.ogTitle || page.title);
    upsertMeta('name', 'twitter:description', page.ogDescription || page.description);
    upsertMeta('name', 'twitter:image', image);
    if (pages[path]) upsertLink('canonical', url);

    const ldId = 'ld-json';
    document.getElementById(ldId)?.remove();
    const data = structuredData(path, origin);
    if (data) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = ldId;
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
    }
  }, [path]);

  return null;
}
