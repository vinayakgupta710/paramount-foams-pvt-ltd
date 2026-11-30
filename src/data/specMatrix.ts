import type { FacingId } from '@/data/laminations';

// Structured, filterable specs for the industrial range, used by the spec
// matrix and the comparison drawer on /products. Every number is copied from
// the product's own spec table in src/data/products.ts; where a product page
// publishes no figure, the field is left undefined and the matrix shows
// "On request" rather than guessing. Update the two files together.
//
// Consumer products are not in the matrix: buyers do not compare a play mat
// against a duct wrap on density and fire rating.

export type FireTag = 'class-o' | 'class-1' | 'b1' | 'class-a-b' | 'ul-hf1' | 'fr-grade';
export type LaminationTag = Exclude<FacingId, 'none'> | 'self-adhesive';

export const FIRE_LABELS: Record<FireTag, string> = {
  'class-o': 'Class O (BS 476 Part 6)',
  'class-1': 'Class 1 (BS 476 Part 7)',
  b1: 'Class B1',
  'class-a-b': 'Class A / Class B',
  'ul-hf1': 'UL HF-1',
  'fr-grade': 'FR grade on request',
};

export const LAMINATION_LABELS: Record<LaminationTag, string> = {
  'alu-foil': 'Aluminium foil',
  mpet: 'Metallised PET',
  alupet: 'Alupet',
  'uv-film': 'UV barrier film',
  fabric: 'Fabric',
  'self-adhesive': 'Self-adhesive',
};

export interface MatrixEntry {
  slug: string;
  densityMin: number;
  densityMax: number;
  thicknessMin?: number;
  thicknessMax?: number;
  /** Shown instead of the thickness range when the product is a tube. */
  thicknessLabel?: string;
  widthMax?: number;
  conductivity?: string;
  tempMin?: number;
  tempMax?: number;
  tempNote?: string;
  cell: 'closed' | 'open';
  fire: FireTag[];
  laminations: LaminationTag[];
}

export const SPEC_MATRIX: MatrixEntry[] = [
  {
    slug: 'xpe-foam',
    densityMin: 25,
    densityMax: 120,
    thicknessMin: 2,
    thicknessMax: 100,
    widthMax: 1600,
    conductivity: '0.034 W/m·K',
    tempMin: -40,
    tempMax: 120,
    cell: 'closed',
    fire: ['fr-grade'],
    laminations: ['alu-foil', 'mpet', 'uv-film', 'self-adhesive'],
  },
  {
    slug: 'ixpe-foam',
    densityMin: 25,
    densityMax: 330,
    thicknessMin: 0.15,
    thicknessMax: 80,
    widthMax: 2400,
    conductivity: '0.038 to 0.095 W/m·K',
    tempMin: -40,
    tempMax: 80,
    tempNote: '120 °C on special grades',
    cell: 'closed',
    fire: ['fr-grade'],
    laminations: ['alu-foil', 'mpet', 'self-adhesive'],
  },
  {
    slug: 'ultra-thin-ixpe-foam',
    densityMin: 25,
    densityMax: 200,
    thicknessMin: 0.8,
    thicknessMax: 3,
    widthMax: 1500,
    conductivity: '0.033 W/m·K',
    tempMin: -40,
    tempMax: 120,
    cell: 'closed',
    fire: [],
    laminations: ['alu-foil', 'mpet', 'fabric', 'self-adhesive'],
  },
  {
    slug: 'peb-roof-insulation-foam',
    densityMin: 22,
    densityMax: 28,
    thicknessMin: 3,
    thicknessMax: 100,
    widthMax: 1500,
    cell: 'closed',
    fire: [],
    laminations: ['alu-foil', 'alupet', 'mpet', 'self-adhesive'],
  },
  {
    slug: 'xpe-foam-tube-for-insulation',
    densityMin: 27,
    densityMax: 33,
    thicknessMin: 3,
    thicknessMax: 35,
    thicknessLabel: '3 to 35 mm wall',
    conductivity: '0.0314 W/m·K at 23 °C',
    tempMin: -40,
    tempMax: 115,
    cell: 'closed',
    fire: ['class-o', 'class-1', 'b1'],
    laminations: ['uv-film', 'mpet', 'alu-foil', 'alupet'],
  },
  {
    slug: 'pipe-insulation-foam',
    densityMin: 28,
    densityMax: 300,
    thicknessMin: 10,
    thicknessMax: 50,
    thicknessLabel: '10 to 50 mm wall, pipe ID 6.3 to 88.9 mm',
    tempMin: -40,
    tempMax: 80,
    cell: 'closed',
    fire: ['class-a-b'],
    laminations: ['alu-foil'],
  },
  {
    slug: 'oxide-acetete-foam',
    densityMin: 30,
    densityMax: 40,
    conductivity: '0.034 W/m·K at 23 °C',
    tempMin: -40,
    tempMax: 120,
    cell: 'closed',
    fire: ['class-o', 'class-1'],
    laminations: [],
  },
  {
    slug: 'open-cell-foam',
    densityMin: 30,
    densityMax: 40,
    thicknessMin: 2,
    thicknessMax: 100,
    widthMax: 1500,
    conductivity: 'NRC 0.5 at 10 mm (acoustic)',
    tempMin: -40,
    tempMax: 120,
    cell: 'open',
    fire: ['ul-hf1'],
    laminations: ['alu-foil', 'mpet', 'fabric'],
  },
];

export function formatRange(min?: number, max?: number, unit = ''): string {
  if (min === undefined || max === undefined) return 'On request';
  return `${min} to ${max}${unit ? ` ${unit}` : ''}`;
}
