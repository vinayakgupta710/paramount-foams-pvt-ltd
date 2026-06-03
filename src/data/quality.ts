import { QualityStandard, ProcessStep } from '@/types';

export const qualityStandards: QualityStandard[] = [
  {
    code: 'RoHS 2015/863',
    name: 'Restriction of Hazardous Substances',
    description: 'European Directive (EU) 2015/863 Annex II, recasting 2011/65/EU. Tested for lead, cadmium, mercury, hexavalent chromium, PBB, PBDE, and the phthalates DBP, DEHP, DIBP, and BBP.',
    type: 'third-party',
    result: 'PASS',
    accredited: true,
  },
  {
    code: 'BS 476 Part 6',
    name: 'Fire Propagation (1989+A1 2009)',
    description: 'Measures how much a material contributes to fire growth as a fire propagation index. Our XLPE foam recorded an index of 3.48 against the I < 12 limit, with every sub-index below 6, achieving Class 0.',
    type: 'third-party',
    result: 'Class 0 (Index 3.48)',
    accredited: true,
  },
  {
    code: 'BS 476 Part 7',
    name: 'Surface Spread of Flame (1997)',
    description: 'Classifies the surface spread of flame across a material. Our XLPE foam recorded no flame spread, achieving Class 1.',
    type: 'third-party',
    result: 'Class 1 (No flame spread)',
    accredited: true,
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Raw Material Inspection',
    description: 'Incoming resin, blowing agent, and additive batches are tested for melt-flow index, moisture content, and purity before being admitted to production.',
  },
  {
    step: 2,
    title: 'Compound Mixing & Extrusion',
    description: 'Resin, blowing agent, crosslinking agent, and masterbatch are precision-weighed and compounded in a twin-screw extruder. Melt temperature and pressure are monitored continuously.',
  },
  {
    step: 3,
    title: 'Crosslinking & Foaming',
    description: 'The extruded sheet passes through a controlled-temperature oven where crosslinking and foam expansion occur simultaneously. Cell size and density are determined at this stage.',
  },
  {
    step: 4,
    title: 'Finished Product Testing & Dispatch',
    description: 'Every batch is tested for density, thickness, and visual defects. Third-party samples are sent to accredited laboratories for mechanical and flammability testing on a scheduled basis.',
  },
];
