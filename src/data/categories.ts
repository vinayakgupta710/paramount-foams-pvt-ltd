import { Category } from '@/types';

export const categories: Category[] = [
  {
    slug: 'insulation-thermal',
    seoTitle: 'Thermal & Sound Insulation Foam, India | Paramount Foams',
    name: 'Thermal & Sound Insulation',
    description: 'Engineered XLPE foam solutions that manage heat, control noise, and meet fire-retardant requirements across HVAC, building, and industrial systems.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    intro: [
      'This is our range of XLPE insulation foam: thermal insulation foam and sound insulation foam built on one closed-cell cross-linked PE insulation platform. A single sheet does three jobs that would otherwise need three materials. It slows conductive heat transfer at 0.034 W/m·K, it blocks vapour so condensation never forms on the cold surface behind it, and it deadens structure-borne noise. On a chilled water line or a metal roof deck those three requirements always arrive together, which is why one material tends to beat three.',
      'The choice within this range comes down to where the insulation sits and what it has to survive. HVAC insulation for concealed duct and pipe runs takes bare foam or a foil facing. Exposed outdoor runs need a UV barrier film. Projects held to a fire specification need our fire-retardant foam grades, which carry BS 476 Part 7 Class 1 and BS 476 Part 6 Class O. Roof and under-deck work benefits most from a reflective aluminium facing, because on a metal building radiant gain, not conduction, is the dominant load.',
      'Every grade below is produced at our Sonipat plant and tested in house before it ships, with third-party validation from NABL-accredited laboratories against the standards a specifier is likely to be held to. If you are matching an existing specification or replacing an imported product, send us the datasheet and we will tell you which grade is the equivalent.',
    ],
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
    name: 'Sports & Leisure',
    description: 'XLPE foam mats and accessories engineered for consistent cushioning and performance across professional sport, water leisure, and fitness.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    intro: [
      'Sport and leisure products made from cross-linked polyethylene foam succeed or fail on two properties: consistent cushioning that does not compress permanently, and a closed cell structure that keeps water out. A mat that absorbs water gets heavy, gets cold, grows things, and delaminates. Closed-cell XPE simply does not take water on, which is why it outlasts the open-cell alternatives across camping, water leisure, and pitch construction.',
      'Density and construction do the rest. A camping mat needs to be light and packable, so it runs low density with an aluminium film backing to reflect body heat off the ground. A floating mat carries adult weight on water, so it is built as a three-layer tear-proof laminate rather than a single slab. A shock pad under artificial turf has to deliver measured energy return for years and survive the carpet being replaced over it.',
      'We supply this range on a B2B and OEM basis, with sizes, colours, and printing customised to the buyer. Certifications including SGS, CE, and REACH are held where the product and destination market require them.',
    ],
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
    intro: [
      'Foam intended for children is judged first on what is in it and second on how it performs. Our play mats are premium XPE foam with a PE film backing: odourless, non-toxic, and BPA free, with a closed cell surface that spills sit on top of rather than soak into. That last point is what keeps a mat hygienic through actual use rather than only on the day it arrives.',
      'Cushioning at 6 mm is enough to take the impact out of a fall onto a hard floor without making the surface unstable to crawl or walk on. Available in 120 x 150 cm, 150 x 180 cm, and 150 x 200 cm, the mats fold flat in about three seconds and store against a wall, which is the practical difference against a roll-up mat that has to be wrestled back into shape every time.',
      'For nurseries, schools, and retail buyers we supply wholesale with customised printing and colours. The folding mat brochure covers the current range in detail.',
    ],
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
