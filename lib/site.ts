import type { Lang } from './lang';
import { withLang } from './lang';
import { EMAIL, FACEBOOK } from './contact';
import { FLAVOURS, SIZES, packImage, productName, type Flavour } from '../data/flavours';

/** The address the site really opens on; without www it redirects here */
export const SITE = 'https://www.jannahmarketing.lk';
export const pageUrl = (lang: Lang, path: string) => SITE + withLang(lang, path);

/** Every address search engines should know about */
export const PUBLIC_PATHS = ['/', ...FLAVOURS.map((f) => `/flavours/${f.id}`), '/distributors', '/about', '/contact'];
/** Real pages, but not for search results */
export const HIDDEN_PATHS = ['/privacy-policy', '/terms-of-service'];

// ---- Facts for search engines (schema.org)
const ORG = `${SITE}/#organization`;

export const organisation = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG,
      name: 'Jannah Marketing (Pvt) Ltd',
      alternateName: 'Sunstar',
      url: `${SITE}/`,
      logo: `${SITE}/icon-512.png`,
      foundingDate: '2023',
      email: EMAIL,
      telephone: '+94779077134',
      address: { '@type': 'PostalAddress', streetAddress: 'B293 Boliverian Village', addressLocality: 'Sainthamaruthu', addressRegion: 'Eastern Province', addressCountry: 'LK' },
      brand: { '@type': 'Brand', name: 'Sunstar' },
      sameAs: [FACEBOOK],
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Sunstar', alternateName: 'Jannah Marketing', publisher: { '@id': ORG }, inLanguage: ['en', 'si', 'ta'] },
  ],
};

// No prices on this site, so this is a page about a flavour: Google reports a Product without an offer as an error
export const flavourData = (f: Flavour, lang: Lang, description: string, homeName: string) => {
  const url = pageUrl(lang, `/flavours/${f.id}`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: productName(f),
        description,
        url,
        inLanguage: lang,
        image: SIZES.map((s) => SITE + packImage(f, s).src),
        about: { '@type': 'Brand', name: 'Sunstar' },
        publisher: { '@id': ORG },
        isPartOf: { '@id': `${SITE}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: homeName, item: pageUrl(lang, '/') },
          { '@type': 'ListItem', position: 2, name: f.name.join(' '), item: url },
        ],
      },
    ],
  };
};
