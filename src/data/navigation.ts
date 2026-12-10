import { products } from '@/data/products';
import { applications } from '@/data/applications';
import type { Product } from '@/types';

// Structure of the Products mega-menu, with consumer mats listed apart from the
// industrial range. Old /solutions and /applications URLs are 301-redirected
// in public/.htaccess.

const bySlug = (slugs: string[]): Product[] =>
  slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

/** Base foams, by how they are made. */
export const MATERIAL_PRODUCTS = bySlug([
  'xpe-foam',
  'ixpe-foam',
  'ultra-thin-ixpe-foam',
  'open-cell-foam',
  'oxide-acetete-foam',
]);

/** Finished insulation formats and sports infrastructure. */
export const FORMAT_PRODUCTS = bySlug([
  'peb-roof-insulation-foam',
  'xpe-foam-tube-for-insulation',
  'pipe-insulation-foam',
  'shock-pad',
]);

/** Retail and consumer products, listed apart from the industrial range. */
export const CONSUMER_PRODUCTS = products.filter((p) => p.audience === 'consumer');

export const INDUSTRY_LINKS = applications.map((a) => ({
  label: a.name,
  href: `/industries/${a.slug}`,
}));

export const RESOURCE_LINKS = [
  { label: 'Datasheets & catalogues', href: '/downloads', description: 'Printable spec sheets for every grade' },
  { label: 'Fire test standards', href: '/quality', description: 'BS 476 Part 6 and Part 7, RoHS' },
  { label: 'Selection & installation guides', href: '/guides', description: 'Roof heat, AC pipes, condensation' },
  { label: 'Insulation thickness calculator', href: '/tools/insulation-calculator', description: 'Size thickness and roll count' },
];

export function productHref(p: Product): string {
  return `/products/${p.category}/${p.slug}`;
}
