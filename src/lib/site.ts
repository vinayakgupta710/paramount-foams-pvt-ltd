import type { Metadata } from 'next';
import { SALES_EMAIL } from '@/lib/contact';

// Base URL of the live site, used for canonical URLs, the sitemap, and robots.txt.
export const SITE_URL = 'https://foamparamount.com';

/** Registered company name, used in titles and structured data. */
export const SITE_NAME = 'Paramount Foams Pvt Ltd';

/** Default 1200x630 social share image. Product and application pages use their own. */
export const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Insulogy by Paramount, XPE / XLPE foam',
} as const;

// Brand terms to rank for. Not rendered: a term only counts when it appears in
// a page's title, headings, or text. See docs/seo-keywords.txt.
export const BRAND_KEYWORDS: string[] = [
  'Insulogy',
  'Insulogy foam',
  'Insulogy insulation',
  'Insulogy by Paramount',
  'Insulogy XPE',
  'Insulogy XLPE',
  'Paramount Foams',
  'Paramount Foams Pvt Ltd',
  'Paramount Insulation',
  'Paramount XPE',
  'Paramount XLPE',
  'Paramount foam manufacturer',
  'XLPE foam manufacturer India',
  'XPE foam manufacturer India',
  'cross-linked polyethylene foam',
  'foam manufacturer India',
  'foam manufacturer Delhi',
  'foam manufacturer Sonipat',
  'made in India foam',
];


/**
 * Verified third-party profiles for this legal entity, used as schema.org
 * `sameAs`. Only add a URL once it is confirmed to describe Paramount Foams Pvt
 * Ltd (CIN U25209DL2003PTC122105), not a sibling group company such as
 * Paramount Intercontinental. Social profiles are added from SOCIAL_PROFILES.
 *
 * TODO: add both Google Business Profile URLs once they are verified, and swap
 * the personal LinkedIn profile in SOCIAL_PROFILES for a company page once one
 * exists.
 */
export const COMPANY_PROFILES: string[] = [
  'https://www.indiamart.com/paramount-foams/',
  'https://www.zaubacorp.com/company/PARAMOUNT-FOAMS-PRIVATE-LIMITED/U25209DL2003PTC122105',
];

/**
 * Social profiles, shown as footer links and added to the Organization `sameAs`.
 * `label` also picks the footer icon, so it must match the icon map in Footer.tsx.
 */
export const SOCIAL_PROFILES: { label: string; href: string }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/insulogy/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/insulogy-by-paramount-58a156428/' },
  { label: 'Facebook', href: 'https://www.facebook.com/p/Insulogy-ByParamount-61593145947284/' },
];

/**
 * Canonical URL, Open Graph, and Twitter card block for a page. Next merges
 * metadata shallowly, so this always returns a complete Open Graph object.
 * `path` starts with a slash and has no trailing slash ('' for the home page).
 */
export function pageMetadata(opts: {
  path: string;
  title: string;
  description: string;
  image?: { url: string; alt: string };
}): Pick<Metadata, 'alternates' | 'openGraph' | 'twitter'> {
  const { path, title, description, image } = opts;
  const url = `${SITE_URL}${path}/`.replace(/([^:])\/\/+/g, '$1/');
  const og = image
    ? [{ url: image.url, alt: image.alt, width: 1200, height: 630 }]
    : [OG_IMAGE];

  return {
    alternates: { canonical: path || '/' },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: og,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: og.map((i) => i.url),
    },
  };
}

/**
 * Organization JSON-LD, rendered sitewide from the root layout. Insulogy is a
 * sub-brand, not another name for the company, so it goes in `brand`, not
 * `alternateName`.
 */
export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: ['Paramount Foams', 'Paramount Insulation'],
  brand: {
    '@type': 'Brand',
    name: 'Insulogy',
    alternateName: 'Insulogy by Paramount',
  },
  url: SITE_URL,
  sameAs: [...COMPANY_PROFILES, ...SOCIAL_PROFILES.map((p) => p.href)],
  logo: `${SITE_URL}/paramount-foams-logo.png`,
  description:
    "One of India's first homegrown XPE/XLPE foam manufacturers, incorporated in 2000. Precision-engineered cross-linked polyethylene foam for thermal and acoustic insulation across HVAC, construction, automotive, packaging, and sport.",
  foundingDate: '2000',
  areaServed: 'IN',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
    addressRegion: 'Haryana',
    addressLocality: 'Sonipat',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-92170-02767',
    email: SALES_EMAIL,
    contactType: 'sales',
    areaServed: 'IN',
  },
} as const;

/**
 * LocalBusiness JSON-LD for the Sonipat factory and Delhi office, rendered on
 * the contact page. Keep these addresses in sync with src/data/locations.ts.
 */
export const LOCATIONS_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#factory`,
    name: `${SITE_NAME}, Manufacturing Unit`,
    parentOrganization: { '@type': 'Organization', name: SITE_NAME },
    url: SITE_URL,
    image: `${SITE_URL}/paramount-foams-logo.png`,
    telephone: '+91-92170-02767',
    email: SALES_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'O1 and O1A, Industrial Area',
      addressLocality: 'Sonipat',
      addressRegion: 'Haryana',
      postalCode: '131001',
      addressCountry: 'IN',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#office`,
    name: `${SITE_NAME}, Delhi Office`,
    parentOrganization: { '@type': 'Organization', name: SITE_NAME },
    url: SITE_URL,
    image: `${SITE_URL}/paramount-foams-logo.png`,
    telephone: '+91-92170-02767',
    email: SALES_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '350, SF, Tarun Enclave, Pitampura',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110034',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.justdial.com/jdmart/Delhi/Paramount-Foams-Pvt-Ltd-Kali-Mata-Mandir-Pitampura/011PXX11-XX11-171114205637-Q3C8_BZDET',
    ],
  },
] as const;
