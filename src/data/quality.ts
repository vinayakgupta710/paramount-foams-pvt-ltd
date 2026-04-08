import { QualityStandard, ProcessStep } from '@/types';

export const qualityStandards: QualityStandard[] = [
  {
    code: 'IS 12544',
    name: 'Indian Standard for Cellular Plastics',
    description: 'Bureau of Indian Standards specification for polyethylene foam products covering density, tensile strength, and elongation at break.',
    type: 'third-party',
  },
  {
    code: 'ISO 844',
    name: 'Rigid Cellular Plastics - Compression Testing',
    description: 'Standardised test method for determining compressive strength and modulus of rigid cellular plastics.',
    type: 'third-party',
  },
  {
    code: 'ASTM D1621',
    name: 'Compressive Properties of Rigid Cellular Plastics',
    description: 'ASTM standard for compressive properties widely referenced in North American and export market specifications.',
    type: 'third-party',
  },
  {
    code: 'ISO 1798',
    name: 'Flexible Cellular Polymeric Materials - Tensile Strength',
    description: 'Test method for determining tensile strength and elongation at break for flexible foam products.',
    type: 'third-party',
  },
  {
    code: 'UL 94',
    name: 'Standard for Flammability of Plastic Materials',
    description: 'Underwriters Laboratories flammability test used to classify materials for FR-XPE and automotive applications. Our FR-XPE achieves HF-1 classification.',
    type: 'third-party',
  },
  {
    code: 'FMVSS 302',
    name: 'Federal Motor Vehicle Safety Standard 302',
    description: 'US automotive flammability standard for interior materials. Required for automotive-grade FR-XPE foam supply.',
    type: 'third-party',
  },
  {
    code: 'In-House Density Test',
    name: 'Density Measurement (kg/m³)',
    description: 'Every production batch is weighed and dimensioned to verify density is within ±2 kg/m³ of specification before shipment.',
    type: 'in-house',
  },
  {
    code: 'In-House Thickness QC',
    name: 'Thickness Gauge Verification',
    description: 'Automated thickness gauging at multiple points across each sheet/roll ensures dimensional consistency to ±0.2mm tolerance.',
    type: 'in-house',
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
