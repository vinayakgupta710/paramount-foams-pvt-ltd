import { RawMaterial } from '@/types';

export const rawMaterials: RawMaterial[] = [
  {
    id: 'rm001',
    name: 'Base Resin',
    chemicalName: 'Low-Density / Linear Low-Density Polyethylene (LDPE / LLDPE)',
    role: 'Primary polymer matrix',
    description:
      'The backbone of XLPE foam. We source high-grade LDPE and LLDPE resins that provide the ideal melt-flow index for consistent foam expansion. The resin grade is selected based on the target density, flexibility, and mechanical performance of the finished product.',
  },
  {
    id: 'rm002',
    name: 'Chemical Blowing Agent',
    chemicalName: 'Azodicarbonamide (ADCA)',
    role: 'Foam cell formation',
    description:
      'ADCA decomposes at precisely controlled temperatures to release nitrogen gas, forming the uniform closed-cell structure that gives XLPE foam its characteristic properties. Decomposition temperature and particle size are tightly controlled to achieve target cell size and density.',
  },
  {
    id: 'rm003',
    name: 'Crosslinking Agent',
    chemicalName: 'Dicumyl Peroxide (DCP) or Silane-based systems',
    role: 'Network formation — thermal and mechanical stability',
    description:
      'Crosslinking creates covalent bonds between polyethylene chains, transforming linear PE into a three-dimensional network. This is what gives XLPE foam its superior temperature resistance, resilience, and dimensional stability compared to non-crosslinked PE foam.',
  },
  {
    id: 'rm004',
    name: 'Fire Retardant Additives',
    chemicalName: 'Halogen-free phosphorus/nitrogen synergist system',
    role: 'Flame retardancy for FR-XPE grade',
    description:
      'Our FR-XPE product line uses a halogen-free intumescent FR additive package that meets UL 94 HF-1 and FMVSS 302 requirements. The halogen-free system minimises toxic smoke generation in the event of fire — an important consideration for automotive and building applications.',
  },
  {
    id: 'rm005',
    name: 'Colorants & Masterbatch',
    chemicalName: 'PE-carrier pigment masterbatch',
    role: 'Colour and UV stability',
    description:
      'We use PE-carrier masterbatch pigments that are fully compatible with the XLPE matrix and do not interfere with crosslinking or blowing agent decomposition. UV-stabiliser masterbatch is included in products intended for outdoor or long-term indoor light exposure.',
  },
];
