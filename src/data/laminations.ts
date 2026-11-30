// Surface treatments the plant applies to the base foam. Used by the sample
// kit, the lamination visualizer, and the spec matrix filters, so the three
// always offer the same options. Property notes are limited to what the
// product pages already state; do not add performance figures here that are
// not published there.

export type FacingId = 'none' | 'alu-foil' | 'mpet' | 'alupet' | 'uv-film' | 'fabric';

export interface Facing {
  id: FacingId;
  label: string;
  /** Short note for the visualizer's spec summary. */
  note: string;
  /** Fill colour of the layer in the cross-section preview. */
  colour: string;
  /** Stripe pattern for metallic layers, so they read as foil in greyscale too. */
  metallic?: boolean;
}

export const FACINGS: Facing[] = [
  { id: 'none', label: 'No facing (bare foam)', note: 'Right for concealed duct and pipe runs.', colour: 'transparent' },
  {
    id: 'alu-foil',
    label: 'Pure aluminium foil',
    note: 'Reflects up to 95% of radiant heat and acts as a vapour barrier. The usual choice under a metal roof.',
    colour: '#cbd5e1',
    metallic: true,
  },
  {
    id: 'mpet',
    label: 'Metallised PET (MPET) film',
    note: 'Reflective metallised polyester facing.',
    colour: '#a5b4fc',
    metallic: true,
  },
  {
    id: 'alupet',
    label: 'Alupet (aluminium and PET laminate)',
    note: 'Aluminium and polyester laminate facing.',
    colour: '#94a3b8',
    metallic: true,
  },
  {
    id: 'uv-film',
    label: 'UV barrier film',
    note: 'For runs left exposed outdoors.',
    colour: '#fde68a',
  },
  {
    id: 'fabric',
    label: 'PE coated fabric',
    note: 'Adds durability and handling strength, as on our pool covers.',
    colour: '#93c5fd',
  },
];

export const ADHESIVE_NOTE =
  'Acrylic pressure-sensitive adhesive for direct, single-step application to sheet-metal ducts and panels.';
export const RELEASE_LINER_NOTE = 'Peel-off release liner protects the adhesive until installation.';

export type CoreId = 'xpe' | 'ixpe' | 'open-cell';

export const CORES: { id: CoreId; label: string; short: string; min: number; max: number; conductivity: string; colour: string }[] = [
  { id: 'xpe', label: 'XPE (chemically cross-linked)', short: 'XPE', min: 2, max: 100, conductivity: 'from 0.034 W/m·K', colour: '#e2e8f0' },
  { id: 'ixpe', label: 'IXPE (electron-beam cross-linked)', short: 'IXPE', min: 0.15, max: 80, conductivity: '0.038 to 0.095 W/m·K', colour: '#f1f5f9' },
  { id: 'open-cell', label: 'Open cell acoustic', short: 'open cell', min: 2, max: 100, conductivity: 'NRC 0.5 at 10 mm', colour: '#fef3c7' },
];

export function facingLabel(id: FacingId): string {
  return FACINGS.find((f) => f.id === id)?.label ?? id;
}
