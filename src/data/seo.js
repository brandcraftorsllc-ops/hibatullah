// Route metadata shared by the runtime SEO component and the prerender script.
import { site, faqs } from './site.js';

export const OG_IMAGE = '/icons/og-image.jpg';

const description = `Hibatullah Orphanage is a 501(c)(3) public charity caring for orphaned children in ${site.location}.`;

export const pages = {
  '/': {
    title: 'Hibatullah Orphanage | Cumilla, Bangladesh | 501(c)(3) Charity',
    description: `${description} Sponsor a child for $30 a month or give a one-time gift.`,
    ogTitle: 'Every child is a gift. Help us give them a home.',
    ogDescription: `${description} Donations are tax-deductible to the extent allowed by law.`,
    faqs,
  },
  '/about': {
    title: 'About Hibatullah Orphanage | Cumilla, Bangladesh | 501(c)(3)',
    description: `Learn about Hibatullah Orphanage, a 501(c)(3) public charity and fully residential home in ${site.location}.`,
    ogTitle: 'About Hibatullah Orphanage',
    ogDescription: `Our story, mission, values and daily life in ${site.location}.`,
    breadcrumb: 'About',
  },
  '/sponsor-an-orphan': {
    title: 'Sponsor an Orphan | Cumilla, Bangladesh | 501(c)(3) Charity',
    description: `Sponsor a child for $30 a month at Hibatullah Orphanage in ${site.location}, a 501(c)(3) public charity (EIN ${site.ein}).`,
    ogTitle: 'Sponsor a child for $30 a month',
    ogDescription: `Help provide boarding, meals and education at Hibatullah Orphanage in ${site.location}.`,
    breadcrumb: 'Sponsor an Orphan',
    faqs,
  },
  '/our-children': {
    title: 'Our Children | Cumilla, Bangladesh | 501(c)(3) Charity',
    description: `Meet the 70 resident children at Hibatullah Orphanage in ${site.location}, a 501(c)(3) public charity.`,
    ogTitle: 'Meet our children',
    ogDescription: `Life, learning and care at Hibatullah Orphanage in ${site.location}.`,
    breadcrumb: 'Our Children',
  },
};

export const notFound = {
  title: 'Page not found | Hibatullah Orphanage',
  description: `The page you are looking for does not exist. Hibatullah Orphanage is a 501(c)(3) public charity in ${site.location}.`,
  robots: 'noindex',
};

/** JSON-LD graph for a route. `origin` is the absolute site origin. */
export function structuredData(path, origin) {
  const page = pages[path];
  if (!page) return null;
  const url = origin ? origin + (path === '/' ? '/' : path) : null;
  const organizationId = origin ? `${origin}/#organization` : null;
  const org = {
    '@type': ['Organization', 'NGO'],
    ...(organizationId && { '@id': organizationId }),
    name: site.name,
    slogan: site.tagline,
    ...(origin && {
      url: `${origin}/`,
      logo: `${origin}/icons/apple-touch-icon.png`,
      image: `${origin}${OG_IMAGE}`,
    }),
    email: site.email,
    telephone: site.phoneE164,
    taxID: site.ein,
    nonprofitStatus: 'Nonprofit501c3',
    foundingDate: site.incorporatedIso,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cumilla',
      addressCountry: 'BD',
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
  const graph = [org];
  if (url) {
    graph.push({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@type': 'WebSite', '@id': `${origin}/#website`, name: site.name, url: `${origin}/` },
      about: { '@id': organizationId },
    });
  }
  if (page.breadcrumb && url) {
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
      mainEntity: page.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
