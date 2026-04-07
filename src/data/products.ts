import { Product } from '@/types';

export const products: Product[] = [
  // ── Insulation & Thermal (Insulogy) ───────────────────────────────────────
  {
    id: 'p011',
    name: 'Acco Isolate Acoustic',
    slug: 'acco-isolate-acoustic',
    category: 'insulation-thermal',
    shortDescription: 'Closed-cell XLPE acoustic insulation for noise reduction in walls, floors, and ceilings.',
    description:
      'Acco Isolate Acoustic is our premium acoustic insulation solution using cross-linked polyethylene foam. Its closed-cell structure provides excellent sound dampening across a broad frequency range, making it ideal for residential, commercial, and industrial noise control.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '5mm – 50mm' },
      { label: 'Sheet Size', value: '1m × 2m (customisable)' },
      { label: 'Density', value: '30–45 kg/m³' },
      { label: 'Sound Absorption', value: 'NRC 0.45–0.65' },
      { label: 'Temp Range', value: '-40°C to +80°C' },
    ],
    features: [
      'Closed-cell for moisture and vapour resistance',
      'Broad-spectrum sound dampening',
      'Easy to cut, shape, and install',
      'Compatible with adhesive and mechanical fixing',
      'Available with FSK (foil-scrim-kraft) facing',
    ],
    applicationSlugs: ['insulation', 'construction'],
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
  },
  {
    id: 'p012',
    name: 'Thermo Isolate',
    slug: 'thermo-isolate',
    category: 'insulation-thermal',
    shortDescription: 'High-performance XLPE thermal insulation foam for HVAC ducts, pipes, and cold-chain applications.',
    description:
      'Thermo Isolate is engineered for demanding thermal management applications. Its low thermal conductivity makes it ideal for HVAC duct insulation, chilled-water pipework, and cold-storage panels. The closed-cell structure eliminates the moisture uptake issues common with open-cell alternatives.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '10mm – 100mm' },
      { label: 'Thermal Conductivity', value: '0.033–0.038 W/m·K' },
      { label: 'Density', value: '25–40 kg/m³' },
      { label: 'Temp Range', value: '-50°C to +90°C' },
      { label: 'Water Vapour Transmission', value: 'µ > 10,000' },
    ],
    features: [
      'Ultra-low thermal conductivity — superior energy efficiency',
      'Zero moisture uptake — no thermal degradation over time',
      'Flexible and easy to install around curves and corners',
      'Self-adhesive option available',
      'Compatible with Class O fire-rating facing',
    ],
    applicationSlugs: ['insulation', 'construction'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'p013',
    name: 'FR-XPE',
    slug: 'fr-xpe',
    category: 'insulation-thermal',
    shortDescription: 'Fire-retardant cross-linked polyethylene foam meeting UL 94 and FMVSS 302 standards.',
    description:
      'FR-XPE is our fire-retardant grade XLPE foam, incorporating halogen-free FR additives to meet stringent automotive, construction, and electronics flame retardancy requirements. It self-extinguishes when the flame source is removed.',
    specs: [
      { label: 'Material', value: 'FR-grade XLPE Foam' },
      { label: 'Thickness', value: '3mm – 50mm' },
      { label: 'Density', value: '28–50 kg/m³' },
      { label: 'Flame Standard', value: 'UL 94 HF-1 / FMVSS 302' },
      { label: 'LOI', value: '≥ 28%' },
      { label: 'Temp Range', value: '-40°C to +90°C' },
    ],
    features: [
      'Halogen-free FR system — low smoke toxicity',
      'Self-extinguishing per UL 94 HF-1',
      'Meets automotive FMVSS 302 requirement',
      'Maintains mechanical performance after FR treatment',
      'Available in rolls and sheets with custom facing',
    ],
    applicationSlugs: ['insulation', 'automotive'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    id: 'p014',
    name: 'Reflective Insulation',
    slug: 'reflective-insulation',
    category: 'insulation-thermal',
    shortDescription: 'XLPE foam with aluminium foil facing for radiant heat reflection in roofs and walls.',
    description:
      'Our reflective insulation combines XLPE foam\'s thermal resistance with a highly reflective aluminium foil facing to block radiant heat transfer. It is widely used in roofing, wall cavities, and under-floor insulation in tropical climates.',
    specs: [
      { label: 'Material', value: 'XLPE Foam + ALU Foil' },
      { label: 'Thickness', value: '3mm / 5mm / 8mm / 10mm' },
      { label: 'Facing', value: 'Double-sided aluminium foil' },
      { label: 'Reflectivity', value: '≥ 97%' },
      { label: 'R-Value', value: 'Up to R-4.0 (assembly)' },
      { label: 'Temp Range', value: '-40°C to +100°C' },
    ],
    features: [
      '≥97% radiant heat reflectivity',
      'Reduces cooling loads significantly in tropical buildings',
      'Lightweight and easy to install with staples or tape',
      'Moisture barrier — zero water absorption',
      'Double-sided and single-sided variants',
    ],
    applicationSlugs: ['insulation', 'construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
  },

  // ── Construction & Waterproofing ──────────────────────────────────────────
  {
    id: 'p015',
    name: 'Waterproofing Foam Sheet',
    slug: 'waterproofing-foam-sheet',
    category: 'construction-waterproofing',
    shortDescription: 'Closed-cell XLPE foam sheets for waterproofing basements, tunnels, and wet areas.',
    description:
      'Our waterproofing foam sheets leverage the inherently closed-cell nature of XLPE foam to provide a reliable moisture barrier in construction applications. They are used behind retaining walls, under slabs, and in wet-area wall assemblies.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '3mm – 30mm' },
      { label: 'Sheet Size', value: '1m × 2m / 1.2m × 2.4m' },
      { label: 'Density', value: '30–45 kg/m³' },
      { label: 'Water Absorption', value: '< 0.1% by volume' },
      { label: 'Compressive Strength', value: '80–150 kPa at 25% strain' },
    ],
    features: [
      'Virtually zero water absorption (closed-cell)',
      'Excellent compressive creep resistance',
      'Compatible with bituminous and cementitious waterproofing',
      'Resistant to soil gases and radon diffusion',
      'UV stable for temporary exposure during construction',
    ],
    applicationSlugs: ['construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'p016',
    name: 'Roofing Sheet',
    slug: 'roofing-sheet',
    category: 'construction-waterproofing',
    shortDescription: 'Lightweight XLPE foam roofing sheets for thermal and waterproofing protection.',
    description:
      'Our XLPE roofing sheets provide a combined thermal insulation and waterproofing layer for flat and low-pitch roofs. Their lightweight nature reduces structural dead load while the reflective option significantly cuts solar heat gain.',
    specs: [
      { label: 'Material', value: 'XLPE Foam (± reflective facing)' },
      { label: 'Thickness', value: '10mm / 15mm / 20mm / 25mm' },
      { label: 'Width', value: '1m / 1.2m (roll form)' },
      { label: 'Density', value: '28–40 kg/m³' },
      { label: 'Thermal Conductivity', value: '0.035–0.040 W/m·K' },
      { label: 'UV Resistance', value: 'UV-stabilised surface' },
    ],
    features: [
      'Combined thermal + waterproofing in single layer',
      'Much lighter than traditional insulation boards',
      'Reflective variant cuts solar heat gain by up to 60%',
      'Easy to roll out and fix with adhesive or mechanical fasteners',
      'Cuts cleanly with standard utility knife',
    ],
    applicationSlugs: ['construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    id: 'p017',
    name: 'Floor Underlayment',
    slug: 'floor-underlayment',
    category: 'construction-waterproofing',
    shortDescription: 'XLPE foam underlayment for laminate, engineered wood, and vinyl flooring installations.',
    description:
      'Our XLPE floor underlayment provides a smooth, stable base for floating floor installations. It combines moisture protection, thermal comfort, and sound dampening in a single thin layer, meeting the requirements of leading flooring manufacturers.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '2mm / 3mm / 5mm' },
      { label: 'Width', value: '1m (roll form)' },
      { label: 'Roll Length', value: '10m / 25m / 50m' },
      { label: 'Compressive Strength', value: '60–100 kPa at 25% strain' },
      { label: 'Impact Sound Reduction', value: 'ΔLw 14–18 dB' },
    ],
    features: [
      'Moisture barrier protects floating floor from sub-floor damp',
      'Reduces impact sound transmission (14–18 dB)',
      'Adds thermal comfort underfoot',
      'Ultra-thin profile — minimal floor height loss',
      'Compatible with underfloor heating systems',
    ],
    applicationSlugs: ['construction'],
    image: 'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=800&q=80',
  },

  // ── Sports & Fitness ──────────────────────────────────────────────────────
  {
    id: 'p001',
    name: 'Yoga Mat',
    slug: 'yoga-mat',
    category: 'sports-fitness',
    shortDescription: 'Premium closed-cell XLPE yoga mat with non-slip texture and excellent cushioning.',
    description:
      'Our XLPE yoga mat delivers the perfect balance of grip, cushioning, and durability. The closed-cell structure repels moisture and prevents bacterial growth, making it ideal for daily practice. Available in custom thicknesses and colours with laser-imprint branding.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '4mm / 6mm / 8mm' },
      { label: 'Standard Size', value: '60cm × 180cm' },
      { label: 'Density', value: '28–32 kg/m³' },
      { label: 'Temperature Range', value: '-40°C to +70°C' },
      { label: 'Surface', value: 'Textured non-slip' },
    ],
    features: [
      'Closed-cell structure — moisture and bacteria resistant',
      'Excellent cushioning for joint protection',
      'Lightweight and easy to roll/carry',
      'Custom colour and laser-imprint branding available',
      'Eco-friendly, non-toxic materials',
    ],
    applicationSlugs: ['sports', 'wellness'],
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
  },
  {
    id: 'p002',
    name: 'Gym Mat',
    slug: 'gym-mat',
    category: 'sports-fitness',
    shortDescription: 'Heavy-duty XLPE gym mat providing superior shock absorption for weightlifting and floor exercises.',
    description:
      'Designed for commercial gyms and training centres, our gym mats withstand heavy equipment loads and high foot traffic. The high-density XLPE core absorbs impact effectively while the textured surface ensures safe footing.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '10mm / 15mm / 20mm' },
      { label: 'Standard Size', value: '100cm × 200cm' },
      { label: 'Density', value: '35–45 kg/m³' },
      { label: 'Load Capacity', value: 'Up to 500 kg/m²' },
      { label: 'Surface', value: 'Diamond-pattern non-slip' },
    ],
    features: [
      'High-density core for heavy equipment support',
      'Superior shock absorption reduces injury risk',
      'Interlocking edge option available',
      'Easy to clean and disinfect',
      'Custom sizes and branding on request',
    ],
    applicationSlugs: ['sports'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    id: 'p003',
    name: 'Wrestling Mat',
    slug: 'wrestling-mat',
    category: 'sports-fitness',
    shortDescription: 'Competition-grade XLPE wrestling mat meeting international standards for impact absorption.',
    description:
      'Our wrestling mats are manufactured to meet international competition standards. High-density XLPE foam provides optimal impact absorption while the smooth vinyl-covered surface ensures consistent performance for training and competition.',
    specs: [
      { label: 'Material', value: 'XLPE Foam Core' },
      { label: 'Thickness', value: '30mm / 40mm' },
      { label: 'Standard Size', value: '10m × 10m (customisable)' },
      { label: 'Density', value: '45–55 kg/m³' },
      { label: 'Standard', value: 'UWW / National Federation spec' },
      { label: 'Cover', value: 'PVC coated canvas' },
    ],
    features: [
      'Meets international wrestling federation specifications',
      'High-density foam for maximum impact protection',
      'Modular panel construction for easy installation',
      'Wipe-clean PVC surface',
      'Custom circle and zone markings available',
    ],
    applicationSlugs: ['sports'],
    image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80',
  },
  {
    id: 'p004',
    name: 'Kabaddi Mat',
    slug: 'kabaddi-mat',
    category: 'sports-fitness',
    shortDescription: 'Regulation kabaddi mats with official court markings for training and competition.',
    description:
      'Specifically designed for kabaddi — India\'s national sport — our mats meet Amateur Kabaddi Federation of India (AKFI) specifications. The high-resilience XLPE foam provides consistent performance across the full playing surface.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '20mm / 25mm' },
      { label: 'Standard Size', value: '13m × 10m' },
      { label: 'Density', value: '40–50 kg/m³' },
      { label: 'Standard', value: 'AKFI specification' },
      { label: 'Marking', value: 'Regulation court lines' },
    ],
    features: [
      'AKFI-compliant dimensions and specifications',
      'High-resilience foam for dynamic gameplay',
      'Pre-printed court boundary markings',
      'Modular design for easy transport and storage',
      'Indoor and outdoor variants available',
    ],
    applicationSlugs: ['sports'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
  },
  {
    id: 'p005',
    name: 'Sports Flooring Mat',
    slug: 'sports-flooring-mat',
    category: 'sports-fitness',
    shortDescription: 'Versatile interlocking XLPE flooring for multi-purpose sports halls and training areas.',
    description:
      'Our interlocking sports flooring mats create seamless, professional surfaces for multi-purpose sports halls, school gymnasiums, and commercial fitness centres. The interlocking jigsaw edge allows for custom coverage areas with no gap installation.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '10mm / 12mm / 20mm' },
      { label: 'Tile Size', value: '100cm × 100cm' },
      { label: 'Density', value: '35–45 kg/m³' },
      { label: 'Edge', value: 'Interlocking jigsaw' },
      { label: 'Surface', value: 'Smooth / textured options' },
    ],
    features: [
      'Interlocking design — no adhesive needed',
      'Covers any area shape and size',
      'Reduces noise and vibration transmission',
      'Resistant to sweat, moisture, and common cleaning agents',
      'Available in a wide range of colours',
    ],
    applicationSlugs: ['sports'],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
  },
  {
    id: 'p006',
    name: 'Yoga Block',
    slug: 'yoga-block',
    category: 'sports-fitness',
    shortDescription: 'Firm yet lightweight XLPE yoga block for balance support and deepening stretches.',
    description:
      'Precision-cut from high-density XLPE foam, our yoga blocks provide reliable support for all levels of practitioners. The closed-cell foam construction ensures they remain firm under load while the smooth surface is gentle on skin.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Standard Size', value: '23cm × 15cm × 10cm' },
      { label: 'Density', value: '55–65 kg/m³' },
      { label: 'Weight', value: '~150g' },
      { label: 'Surface', value: 'Smooth, skin-friendly' },
      { label: 'Edges', value: 'Bevelled for comfort' },
    ],
    features: [
      'High-density for reliable load-bearing support',
      'Moisture-resistant closed-cell construction',
      'Bevelled edges for comfortable gripping',
      'Custom colours and laser-imprint branding',
      'Non-toxic, eco-friendly materials',
    ],
    applicationSlugs: ['sports', 'wellness'],
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80',
  },
  {
    id: 'p007',
    name: 'Yoga Roller',
    slug: 'yoga-roller',
    category: 'sports-fitness',
    shortDescription: 'High-density XLPE foam roller for myofascial release and muscle recovery.',
    description:
      'Our XLPE foam rollers are precision-moulded for consistent density throughout, ensuring reliable myofascial release and muscle recovery. Suitable for physiotherapy clinics, gyms, and home wellness routines.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Dimensions', value: '30cm × ⌀15cm (customisable)' },
      { label: 'Density', value: '60–70 kg/m³' },
      { label: 'Surface', value: 'Smooth / grid-textured' },
      { label: 'Load Capacity', value: 'Up to 120 kg' },
      { label: 'Core', value: 'Solid or hollow options' },
    ],
    features: [
      'Consistent high-density for effective deep-tissue work',
      'Retains shape under repeated use',
      'Moisture-resistant and easy to clean',
      'Grid-textured variant for targeted trigger-point relief',
      'Custom branding and packaging available',
    ],
    applicationSlugs: ['sports', 'wellness'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
  },

  // ── Agricultural ──────────────────────────────────────────────────────────
  {
    id: 'p008',
    name: 'Cow Mat',
    slug: 'cow-mat',
    category: 'agricultural',
    shortDescription: 'Durable anti-fatigue XLPE cow mats that improve livestock comfort and hygiene.',
    description:
      'Our cow mats are engineered to reduce leg and hoof stress in dairy cattle, leading to improved milk yield and animal welfare outcomes. The closed-cell XLPE foam resists absorption of urine and manure, making it far more hygienic than rubber alternatives.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '15mm / 20mm / 25mm' },
      { label: 'Standard Size', value: '120cm × 180cm' },
      { label: 'Density', value: '40–50 kg/m³' },
      { label: 'Load Capacity', value: 'Up to 800 kg/m²' },
      { label: 'Surface', value: 'Anti-slip ribbed pattern' },
    ],
    features: [
      'Closed-cell — does not absorb urine or bacteria',
      'Anti-fatigue cushioning reduces hoof and joint stress',
      'Significantly lighter than rubber mats (easier to clean)',
      'UV and weather resistant for outdoor use',
      'Long service life of 8–10 years',
    ],
    applicationSlugs: ['agriculture'],
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80',
  },

  // ── Kids & Education ──────────────────────────────────────────────────────
  {
    id: 'p009',
    name: 'Kids Puzzle Mat',
    slug: 'kids-puzzle-mat',
    category: 'kids-education',
    shortDescription: 'Colourful interlocking XLPE puzzle mats for safe, cushioned play and learning areas.',
    description:
      'Our kids puzzle mats combine safety with fun. The interlocking jigsaw design allows parents and teachers to create any play area shape. All materials are non-toxic, phthalate-free, and meet international toy safety standards.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Thickness', value: '10mm / 12mm' },
      { label: 'Tile Size', value: '60cm × 60cm' },
      { label: 'Density', value: '28–35 kg/m³' },
      { label: 'Safety', value: 'Non-toxic, phthalate-free' },
      { label: 'Edge Pieces', value: 'Included' },
    ],
    features: [
      'Non-toxic and phthalate-free — safe for infants',
      'Soft cushioning protects against falls',
      'Interlocking tiles — create any coverage area',
      'Wipe-clean surface',
      'Available in alphabet, number, and animal print designs',
    ],
    applicationSlugs: ['kids-education'],
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&q=80',
  },
  {
    id: 'p010',
    name: 'Puzzle Block',
    slug: 'puzzle-block',
    category: 'kids-education',
    shortDescription: 'Soft XLPE foam building blocks for sensory play and early learning.',
    description:
      'Our foam puzzle blocks develop fine motor skills and spatial reasoning in young children. The lightweight, impact-absorbing XLPE foam ensures safe stacking and building activities. Available in primary colours and educational print options.',
    specs: [
      { label: 'Material', value: 'XLPE Foam' },
      { label: 'Block Sizes', value: '10cm / 15cm / 20cm cubes' },
      { label: 'Density', value: '30–38 kg/m³' },
      { label: 'Safety', value: 'EN71 compliant' },
      { label: 'Surface', value: 'Smooth, printed or plain' },
      { label: 'Set Options', value: '6-piece / 12-piece sets' },
    ],
    features: [
      'Soft enough to be safe, firm enough to stack',
      'EN71 toy safety standard compliant',
      'Water-resistant — suitable for bath play',
      'Available with alphabet/number prints',
      'Custom colour sets and branding for schools',
    ],
    applicationSlugs: ['kids-education'],
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80',
  },

];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return products.filter((p) => slugs.includes(p.slug));
}
