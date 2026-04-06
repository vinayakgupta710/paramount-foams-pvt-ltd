import { Application } from '@/types';

export const applications: Application[] = [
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
      'Safe, non-toxic, and cushioning — XLPE foam products are widely used in early childhood education environments, playrooms, and paediatric care settings.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    linkedProductSlugs: ['kids-puzzle-mat', 'puzzle-block'],
    useCases: [
      'Nursery and kindergarten play areas',
      'School gymnasium and PE rooms',
      'Indoor play centres',
      'Paediatric wards and play therapy',
      'Home playroom flooring',
    ],
  },
  {
    id: 'a005',
    name: 'Thermal & Acoustic Insulation',
    slug: 'insulation',
    description:
      'XLPE foam\'s closed-cell structure gives it excellent thermal resistance and sound dampening properties, making it a versatile solution for building insulation and HVAC applications.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    linkedProductSlugs: ['acco-isolate-acoustic', 'thermo-isolate', 'fr-xpe', 'reflective-insulation'],
    useCases: [
      'HVAC duct and pipe insulation',
      'Cold-room and refrigeration panels',
      'Partition wall acoustic treatment',
      'Under-floor and ceiling insulation',
      'Industrial noise barriers',
    ],
  },
  {
    id: 'a006',
    name: 'Construction',
    slug: 'construction',
    description:
      'From foundation waterproofing to floor underlayment, XLPE foam plays a critical role in modern construction, offering combined moisture, thermal, and acoustic benefits in a single product.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    linkedProductSlugs: ['waterproofing-foam-sheet', 'roofing-sheet', 'floor-underlayment', 'acco-isolate-acoustic', 'thermo-isolate', 'reflective-insulation'],
    useCases: [
      'Basement and retaining wall waterproofing',
      'Flat roof insulation and waterproofing',
      'Floating floor underlayment',
      'Expansion joint filler',
      'Perimeter insulation for slabs',
    ],
  },
  {
    id: 'a007',
    name: 'Automotive',
    slug: 'automotive',
    description:
      'The automotive industry relies on fire-retardant XLPE foam for interior trim, under-bonnet insulation, and noise-vibration-harshness (NVH) management.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    linkedProductSlugs: ['fr-xpe', 'acco-isolate-acoustic'],
    useCases: [
      'Dashboard and door panel padding',
      'Engine compartment heat shields',
      'Floor and roof liner NVH insulation',
      'Seat cushion backing',
      'Battery pack thermal management (EV)',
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
];

export function getApplicationBySlug(slug: string): Application | undefined {
  return applications.find((a) => a.slug === slug);
}
