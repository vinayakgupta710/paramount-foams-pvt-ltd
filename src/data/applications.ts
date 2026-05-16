import { Application } from '@/types';

export const applications: Application[] = [
  {
    id: 'a005',
    name: 'Thermal & Acoustic Insulation',
    slug: 'insulation',
    description:
      'XLPE and elastomeric foam\'s closed-cell structure gives it excellent thermal resistance and sound dampening properties, making it a versatile solution for building insulation, HVAC applications, and industrial noise control.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    linkedProductSlugs: ['acco-isolate-acoustic', 'thermo-isolate', 'fr-xpe', 'reflective-insulation', 'xpe-pipe-insulation', 'nbr-elastomeric-foam', 'acoustic-noise-barrier'],
    useCases: [
      'HVAC duct and pipe insulation',
      'Cold-room, chilled water, and refrigeration systems',
      'Partition wall and ceiling acoustic treatment',
      'Under-floor and over-deck insulation',
      'Industrial noise barriers and compressor/generator enclosures',
      'Fire-rated ductwork (ventilation, smoke exhaust, kitchen exhaust)',
    ],
  },
  {
    id: 'a006',
    name: 'Construction',
    slug: 'construction',
    description:
      'From foundation waterproofing to floor underlayment and fire-rated ductwork, our foam products and coatings play a critical role in modern construction, offering combined moisture, thermal, acoustic, and fire protection benefits.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    linkedProductSlugs: ['waterproofing-foam-sheet', 'roofing-sheet', 'floor-underlayment', 'corrugated-asphalt-roofing-sheet', 'acco-isolate-acoustic', 'thermo-isolate', 'reflective-insulation', 'adhins-contact-adhesive', 'adhins-uv-coat', 'adhins-fire-paint', 'adhins-duct-sealant'],
    useCases: [
      'Basement and retaining wall waterproofing',
      'Flat roof and PEB over-deck/under-deck insulation',
      'Floating floor underlayment',
      'Expansion joint filler and ductwork sealing',
      'Structural steel fire protection (up to 120 minutes)',
      'Perimeter insulation for slabs and thermal break applications',
    ],
  },
  {
    id: 'a008',
    name: 'Waterproofing',
    slug: 'waterproofing',
    description:
      'The inherently closed-cell nature of XLPE foam makes it a superior waterproofing material across a wide range of civil and building applications.',
    image: 'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=800&q=80',
    linkedProductSlugs: ['waterproofing-foam-sheet', 'roofing-sheet', 'reflective-insulation'],
    useCases: [
      'Below-grade foundation waterproofing',
      'Flat and low-pitch roof membranes',
      'Pond and water feature liners',
      'Bathroom and kitchen wet-area isolation',
      'Bridge expansion joints',
    ],
  },
  {
    id: 'a001',
    name: 'Sports & Athletics',
    slug: 'sports',
    description:
      'XLPE foam is the material of choice for professional sports surfaces worldwide. Its consistent density, resilience, and shock absorption make it ideal for competition and training environments.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    linkedProductSlugs: ['yoga-mat', 'gym-mat', 'wrestling-mat', 'kabaddi-mat', 'sports-flooring-mat', 'yoga-block', 'yoga-roller'],
    useCases: [
      'Competition wrestling and martial arts arenas',
      'Commercial and school gymnasiums',
      'Kabaddi and indoor court sports',
      'Weightlifting and CrossFit facilities',
      'Athletics warm-up and stretching areas',
    ],
  },
  {
    id: 'a002',
    name: 'Wellness & Yoga',
    slug: 'wellness',
    description:
      'The moisture-resistant, non-toxic properties of XLPE foam make it ideal for yoga studios, physiotherapy clinics, and home wellness spaces.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    linkedProductSlugs: ['yoga-mat', 'yoga-block', 'yoga-roller'],
    useCases: [
      'Yoga studios and meditation centres',
      'Physiotherapy and rehabilitation clinics',
      'Home wellness and stretching routines',
      'Pilates and barre studios',
      'Corporate wellness programmes',
    ],
  },
  {
    id: 'a003',
    name: 'Agriculture & Livestock',
    slug: 'agriculture',
    description:
      'In livestock management, foam matting significantly improves animal welfare, reduces veterinary costs, and boosts productivity by providing a hygienic, cushioned surface.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
    linkedProductSlugs: ['cow-mat'],
    useCases: [
      'Dairy cow stall matting',
      'Poultry house flooring',
      'Equine stable mats',
      'Livestock transport padding',
      'Veterinary examination tables',
    ],
  },
  {
    id: 'a004',
    name: 'Kids & Education',
    slug: 'kids-education',
    description:
      'Safe, non-toxic, and cushioning: XLPE foam products are widely used in early childhood education environments, playrooms, and paediatric care settings.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    linkedProductSlugs: ['kids-puzzle-mat', 'puzzle-block', 'baby-playmat'],
    useCases: [
      'Nursery and kindergarten play areas',
      'School gymnasium and PE rooms',
      'Indoor play centres',
      'Paediatric wards and play therapy',
      'Home playroom flooring',
    ],
  },
  {
    id: 'a007',
    name: 'Automotive',
    slug: 'automotive',
    description:
      'The automotive industry relies on fire-retardant XLPE and elastomeric foam for interior trim, under-bonnet insulation, door seals, and noise-vibration-harshness (NVH) management. Our thin-gauge Prothin Foam is especially suited to OEM die-cut and thermoformed components.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    linkedProductSlugs: ['fr-xpe', 'acco-isolate-acoustic', 'nbr-elastomeric-foam', 'prothin-foam', 'acoustic-noise-barrier'],
    useCases: [
      'Dashboard and door panel padding',
      'Engine compartment heat shields',
      'Floor and roof liner NVH insulation',
      'Door seals, hatch gaskets, and weatherstripping',
      'Battery pack thermal management (EV)',
      'Seat cushion backing and protective liners',
    ],
  },
  {
    id: 'a009',
    name: 'Railway & Transit',
    slug: 'railway',
    description:
      'Modern railway coaches and transit vehicles demand insulation and acoustic solutions that meet the most stringent fire, smoke, and toxicity standards. Our EN 45545-2 (HL3) rated and IMO-compliant products are engineered for rolling stock applications.',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80',
    linkedProductSlugs: ['fr-xpe', 'nbr-elastomeric-foam', 'xpe-pipe-insulation', 'acco-isolate-acoustic', 'acoustic-noise-barrier', 'prothin-foam'],
    useCases: [
      'AC duct and pipe insulation in railway coaches',
      'Heating, ventilation, and lavatory insulation',
      'Floor, wall, and roof thermal insulation',
      'Door seals and hatch seals',
      'Power pack and undercarriage noise suppression',
      'Interior acoustic treatment and road/rail noise reduction',
    ],
  },
  {
    id: 'a010',
    name: 'Packaging & OEM',
    slug: 'packaging-oem',
    description:
      'Closed-cell foam\'s impact absorption, moisture resistance, and die-cuttability make it the preferred choice for protective packaging, OEM assemblies, industrial gaskets, and custom-shaped protective components.',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80',
    linkedProductSlugs: ['prothin-foam', 'fr-xpe'],
    useCases: [
      'Protective packaging for electronics and fragile goods',
      'Custom die-cut OEM gaskets and seals',
      'Padded protective clothing and safety equipment liners',
      'Industrial vibration dampening pads',
      'Craft and hobby foam applications',
      'Load deflection and cushioning in shipping cases',
    ],
  },
];

export function getApplicationBySlug(slug: string): Application | undefined {
  return applications.find((a) => a.slug === slug);
}

export function getApplicationsBySlugs(slugs: string[]): Application[] {
  return slugs
    .map((slug) => applications.find((a) => a.slug === slug))
    .filter((a): a is Application => Boolean(a));
}
