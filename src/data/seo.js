// Route metadata shared by the runtime SEO component and the prerender script.
import { site, facts, faqs } from './site.js';
import { programs } from './programs.js';

export const OG_IMAGE = '/icons/og-image.jpg';

const description = `${site.name} is a 501(c)(3) public charity caring for orphaned children in ${site.locationShort}.`;

export const pages = {
  '/': {
    title: `${site.name} | ${site.locationShort} | 501(c)(3) Charity`,
    description: `${description} Sponsor a child for $${facts.sponsorMonthly} a month or give a one-time gift.`,
    ogTitle: 'A child is waiting for someone like you.',
    ogDescription: `${description} Donations are tax-deductible to the extent allowed by law.`,
    faqs,
  },
  '/about': {
    title: `About ${site.name} | ${site.locationShort} | 501(c)(3)`,
    description: `Learn about ${site.fullName}, a 501(c)(3) public charity caring for orphans in ${site.location}.`,
    ogTitle: `About ${site.name}`,
    ogDescription: `Our story, mission, values and daily life in ${site.locationShort}.`,
    breadcrumb: 'About',
  },
  '/sponsor-an-orphan': {
    title: `Sponsor an Orphan | ${site.locationShort} | 501(c)(3) Charity`,
    description: `Sponsor a child for $${facts.sponsorMonthly} a month at ${site.name} in ${site.locationShort}, a 501(c)(3) public charity (EIN ${site.ein}).`,
    ogTitle: `Sponsor a child for $${facts.sponsorMonthly} a month`,
    ogDescription: `Help provide boarding, meals and education at ${site.name} in ${site.locationShort}.`,
    breadcrumb: 'Sponsor an Orphan',
    faqs,
  },
  '/our-children': {
    title: `Our Children | ${site.locationShort} | 501(c)(3) Charity`,
    description: `Meet the ${facts.children}+ resident children at ${site.name} in ${site.locationShort}, a 501(c)(3) public charity.`,
    ogTitle: 'Meet our children',
    ogDescription: `Life, learning and care at ${site.name} in ${site.locationShort}.`,
    breadcrumb: 'Our Children',
  },
  '/education': {
    title: `Education | ${site.locationShort} | 501(c)(3) Charity`,
    description: `Qur’an memorization, Islamic Tarbiyah and modern education at ${site.name} in ${site.locationShort}.`,
    ogTitle: 'Building leaders for Deen and Dunya',
    ogDescription: `Hifz, Islamic studies and modern academics for orphaned children at ${site.name}.`,
    breadcrumb: 'Education',
  },
  ...Object.fromEntries(
    programs.map((program) => [
      `/education/${program.slug}`,
      {
        title: `${program.name} | ${site.name}`,
        description: program.intro,
        ogTitle: `${program.name} at ${site.name}`,
        breadcrumb: program.name,
      },
    ]),
  ),
  '/founders-message': {
    title: `Founder’s Message | ${site.name}`,
    description: `A message from Shahnewaz Hossain, Founder & President of ${site.fullName}.`,
    ogTitle: 'A gift from Allah',
    ogDescription: `Why ${site.name} was founded — and an invitation to join this mission.`,
    breadcrumb: "Founder's Message",
  },
  '/trust': {
    title: `Trust & Accountability | ${site.name}`,
    description: `${site.name} is a U.S. 501(c)(3) public charity (EIN ${site.ein}). Give with confidence.`,
    ogTitle: 'Give with confidence',
    ogDescription: `Registered nonprofit status, tax-deductible giving and transparent stewardship at ${site.name}.`,
    breadcrumb: 'Trust & Accountability',
  },
  '/donate': {
    title: `Donate | ${site.locationShort} | 501(c)(3) Charity`,
    description: `Donate to ${site.name}. $${facts.sponsorMonthly} a month sponsors one child. Tax-deductible gifts processed securely.`,
    ogTitle: 'Be the reason a child smiles today',
    ogDescription: `Sponsor a child for $${facts.sponsorMonthly} a month or give any amount to ${site.name}.`,
    breadcrumb: 'Donate',
    faqs,
  },
  '/contact': {
    title: `Contact | ${site.name}`,
    description: `Contact ${site.contactName} at ${site.name}. Call ${site.phoneDisplay} or email ${site.email}.`,
    ogTitle: 'Contact Hibatullah Orphanage',
    ogDescription: `Get in touch about sponsorship, volunteering or questions about ${site.name}.`,
    breadcrumb: 'Contact',
  },
};

/** Upload page: not indexed, not in the sitemap. */
export const adminReports = {
  title: `Student progress reports | ${site.name}`,
  description: 'Add and remove student progress reports.',
  robots: 'noindex',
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
