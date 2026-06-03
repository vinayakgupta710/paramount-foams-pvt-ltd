import { Category } from '@/types';

export const categories: Category[] = [
  {
    slug: 'insulation-thermal',
    name: 'Thermal & Sound Insulation',
    description: 'Engineered XLPE foam solutions that manage heat, control noise, and meet fire-retardant requirements across HVAC, building, and industrial systems.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    keywords: [
      'thermal insulation foam',
      'sound insulation foam',
      'acoustic foam',
      'XLPE insulation foam',
      'fire-retardant foam',
      'HVAC insulation',
      'cross-linked PE insulation',
    ],
  },
  /* No active products in this category
  {
    slug: 'construction-waterproofing',
    name: 'Construction & Waterproofing',
    description: 'Robust foam sheets for waterproofing, roofing, and floor underlayment in residential and commercial construction.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  */
  /* No active products in this category
  {
    slug: 'automotive-oem',
    name: 'Automotive & OEM',
    description: 'Precision-engineered thin foam sheets and rolls for automotive interiors, OEM assemblies, packaging, and industrial sealing applications.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
  },
  */
  /* No active products in this category
  {
    slug: 'adhesives-coatings',
    name: 'Adhesives & Coatings',
    description: 'High-performance synthetic rubber adhesives, UV-protective coatings, intumescent fire paints, and duct sealants for insulation and construction applications.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
  },
  */
  {
    slug: 'sports-fitness',
    name: 'Sports & Fitness',
    description: 'XLPE foam mats and accessories engineered for consistent cushioning and performance across professional sport, water leisure, and fitness.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    keywords: [
      'sports foam',
      'fitness foam mats',
      'XLPE sports mats',
      'foam mats',
      'leisure foam',
    ],
  },
  {
    slug: 'kids-education',
    name: 'Kids & Education',
    description: 'Safe, non-toxic foam mats engineered for cushioning and easy handling in learning environments, play areas, and the home.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    keywords: [
      'kids foam mats',
      'play mat',
      'educational foam',
      'non-toxic foam mats',
      'baby play mat',
    ],
  },
  /* No active products in this category (cow-mat deactivated 2026-05-17 during cygtefa alignment)
  {
    slug: 'agricultural',
    name: 'Agricultural',
    description: 'Durable foam mats designed to improve animal welfare and hygiene in livestock facilities.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
  },
  */
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
