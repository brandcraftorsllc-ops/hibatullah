// Page metadata. Titles/descriptions/OG text are taken from the reference site.
// Used at runtime by <Seo> and at build time by scripts/prerender-head.js.
import { site, homeFaqs, sponsorFaqs } from './site.js';

export const OG_IMAGE = '/icons/og-image.jpg';

export const pages = {
  '/': {
    title: 'Hibatullah Orphanage · Sponsor an orphan, give with dignity',
    description:
      'Hibatullah Orphanage gives orphaned children a safe home, daily meals, school, Islamic education and love in Chicago, Illinois. Sponsor an orphan, give Zakat or Sadaqah Jariyah.',
    ogTitle: 'Hibatullah Orphanage · Every child is a gift',
    ogDescription:
      'A home of care, faith and education for orphaned children. Sponsor an orphan or give Zakat, Sadaqah and Sadaqah Jariyah.',
    faqs: homeFaqs,
  },
  '/about': {
    title: 'About Hibatullah Orphanage · Faith, love and education',
    description:
      'Hibatullah Orphanage in Chicago, Illinois cares for orphaned children with faith, love and education: meals, Islamic studies, school support, healthcare and a safe home.',
    ogTitle: 'About Hibatullah Orphanage',
    ogDescription: 'Our story, mission, vision and values, and the daily life of the children in our care.',
    breadcrumb: 'About',
  },
  '/sponsor-an-orphan': {
    title: 'Sponsor an Orphan · Hibatullah Orphanage',
    description:
      'Sponsor an orphan monthly and cover their meals, Islamic education, school fees, clothing and healthcare. Choose one child, two children or a custom amount.',
    ogTitle: 'Sponsor an Orphan · Hibatullah Orphanage',
    ogDescription: 'Change a life, every month. Monthly sponsorship covers food, school, clothing and care.',
    breadcrumb: 'Sponsor an Orphan',
    faqs: sponsorFaqs,
  },
};

export const notFound = {
  title: 'Page not found · Hibatullah Orphanage',
  description: 'The page you are looking for does not exist.',
  robots: 'noindex',
};

/** JSON-LD graph for a route. `origin` is the absolute site origin. */
export function structuredData(path, origin) {
  const page = pages[path];
  if (!page) return null;
  const url = origin + (path === '/' ? '/' : path);
  const org = {
    '@type': 'NGO',
    '@id': `${origin}/#organization`,
    name: site.name,
    slogan: site.tagline,
    url: `${origin}/`,
    logo: `${origin}/icons/apple-touch-icon.png`,
    image: `${origin}${OG_IMAGE}`,
    email: site.email,
    telephone: site.phoneE164,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chicago',
      addressRegion: 'IL',
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      name: site.contactName,
      telephone: site.phoneE164,
      email: site.email,
      contactType: 'customer support',
      areaServed: 'US',
    },
  };
  const graph = [
    org,
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@type': 'WebSite', '@id': `${origin}/#website`, name: site.name, url: `${origin}/` },
      about: { '@id': `${origin}/#organization` },
    },
  ];
  if (page.breadcrumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: page.breadcrumb, item: url },
      ],
    });
  }
  if (page.faqs) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
