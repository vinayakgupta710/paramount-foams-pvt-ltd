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

// Brand and company keywords that belong on every page. These cover the
// Insulogy sub-brand and the common ways B2B buyers search for us, so that
// brand queries (Insulogy, Paramount Insulation, Paramount XPE) resolve to us
// rather than to similarly named foam companies.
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
 * Merge keyword groups into a single list, trimming blanks and removing
 * case-insensitive duplicates while preserving first-seen order. Pass the
 * page-specific keywords first so they lead, followed by BRAND_KEYWORDS.
 */
export function buildKeywords(...groups: (string[] | undefined)[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const group of groups) {
    if (!group) continue;
    for (const raw of group) {
      const kw = raw.trim();
      if (!kw) continue;
      const key = kw.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(kw);
    }
  }
  return out;
}

/**
 * Organization structured data (schema.org JSON-LD). Rendered once sitewide
 * from the root layout so Google can attach the Insulogy and Paramount
 * Insulation aliases to a single business entity.
 */
export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: ['Paramount Foams', 'Paramount Insulation', 'Insulogy'],
  url: SITE_URL,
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
    email: 'cmoasaf@foamparamount.com',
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
    name: `${SITE_NAME} — Manufacturing Unit`,
    parentOrganization: { '@type': 'Organization', name: SITE_NAME },
    url: SITE_URL,
    image: `${SITE_URL}/paramount-foams-logo.png`,
    telephone: '+91-92170-02767',
    email: 'cmoasaf@foamparamount.com',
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
    name: `${SITE_NAME} — Delhi Office`,
    parentOrganization: { '@type': 'Organization', name: SITE_NAME },
    url: SITE_URL,
    image: `${SITE_URL}/paramount-foams-logo.png`,
    telephone: '+91-92170-02767',
    email: 'cmoasaf@foamparamount.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '350, SF, Tarun Enclave, Pitampura',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110034',
      addressCountry: 'IN',
    },
  },
] as const;
