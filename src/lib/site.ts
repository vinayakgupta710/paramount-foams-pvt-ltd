import type { Metadata } from 'next';
import { SALES_EMAIL } from '@/lib/contact';

// Canonical, absolute base URL of the live site. Used for metadataBase
// (Open Graph / canonical resolution), the sitemap, and robots.txt.
// Keep this in sync with the domain the site is actually served from.
export const SITE_URL = 'https://foamparamount.com';

/** Registered company name, used in titles and structured data. */
export const SITE_NAME = 'Paramount Foams Pvt Ltd';

/**
 * Default social share image (Open Graph / Twitter), 1200x630. Used as the
 * sitewide fallback; product and application pages override it with their own
 * image in their generateMetadata.
 */
export const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Insulogy by Paramount, XPE / XLPE foam',
} as const;

// Brand and company terms we need to rank for. These used to be injected into
// a meta keywords tag on every page, which did nothing: search engines have
// ignored that tag for over a decade. The tag was removed on 21 Aug 2026.
//
// The list is kept because the terms themselves are still the goal. They now
// have to appear in page titles, headings, and body copy to have any effect.
// docs/seo-keywords.txt records the full inventory and which terms are still
// missing from the site's visible content.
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
 * Verified third-party profiles for this exact legal entity, used as schema.org
 * `sameAs`. This is what tells Google that a four-month-old domain and the
 * long-established directory listings are one business, so the company's
 * existing reputation attaches to this site.
 *
 * Only add a URL here once it has been confirmed to describe Paramount Foams
 * Pvt Ltd (CIN U25209DL2003PTC122105) and not a sibling group company such as
 * Paramount Intercontinental or Paramount Iron & Steel Works. A wrong entry
 * actively misleads search engines about who we are.
 *
 * Social profiles live in SOCIAL_PROFILES below and are folded into `sameAs`
 * automatically, so they do not need to be repeated here.
 *
 * TODO: add both Google Business Profile URLs here as soon as they are created
 * and verified. A LinkedIn *company* page is also still outstanding: the URL in
 * SOCIAL_PROFILES is a personal member profile (/in/), which is a weaker entity
 * signal than a /company/ page for an Organization. Swap it for the
 * linkedin.com/company/... URL once that page exists. The Facebook URL is the
 * page's public /p/ address; if a username is ever set on the page, use
 * facebook.com/<username> instead.
 */
export const COMPANY_PROFILES: string[] = [
  'https://www.indiamart.com/paramount-foams/',
  'https://www.zaubacorp.com/company/PARAMOUNT-FOAMS-PRIVATE-LIMITED/U25209DL2003PTC122105',
];

/**
 * Official social profiles, rendered as footer links and folded into the
 * Organization `sameAs` below. Kept in one place so the visible links and the
 * structured data can never disagree, which is the whole point of `sameAs`:
 * it only helps if Google can corroborate the link from the page itself.
 *
 * `label` doubles as the accessible name of the footer link and as the key
 * that picks the icon, so it has to match the icon map in Footer.tsx.
 */
export const SOCIAL_PROFILES: { label: string; href: string }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/insulogy/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/insulogy-by-paramount-58a156428/' },
  { label: 'Facebook', href: 'https://www.facebook.com/p/Insulogy-ByParamount-61593145947284/' },
];

/**
 * Build the canonical URL, Open Graph, and Twitter card block for a page.
 *
 * Two reasons this exists rather than each page hand-rolling its own:
 *
 * 1. Next merges metadata shallowly, so a page that sets only `openGraph.url`
 *    would drop siteName, locale, type, and images inherited from the root
 *    layout. The helper always returns a complete Open Graph object.
 * 2. Canonical URLs are the single most important tag on this site right now,
 *    because www and non-www both resolve. Centralising them means a page
 *    cannot ship without one.
 *
 * `path` is root-relative with a leading slash and no trailing slash ('' for
 * the home page). Next appends the trailing slash to match `trailingSlash: true`.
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
 * Organization structured data (schema.org JSON-LD). Rendered once sitewide
 * from the root layout so Google can attach the Paramount Insulation alias and
 * the Insulogy brand to a single business entity.
 *
 * Insulogy is a sub-brand of Paramount Foams, not another name for the
 * company, so it goes in `brand` rather than `alternateName`.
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
 * LocalBusiness structured data for each physical location (Sonipat factory and
 * Delhi office). Rendered on the contact page so Google can associate the
 * business with real addresses, which strengthens local and brand search.
 * Keep these addresses in sync with LocationsMap.tsx.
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
