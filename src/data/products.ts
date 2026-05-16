import { Product } from '@/types';

export const products: Product[] = [
  // ── Insulation & Thermal (Insulogy) ───────────────────────────────────────
  {
    id: 'p011',
    name: 'Oxide-Acetate Foam',
    slug: 'acco-isolate-acoustic',
    category: 'insulation-thermal',
    shortDescription: 'Open/closed-cell oxide-acetate foam with exceptional NRC ratings for acoustic insulation in walls, floors, D.G. rooms, and theatres.',
    description:
      'Acco Isolate Acoustic is our premium acoustic insulation solution based on oxide acetate foam technology. The exposed surface is open-cell for superior sound absorption while the pasting surface is closed-cell for structural integrity. It delivers outstanding noise reduction coefficients (NRC up to 0.86 at 35mm) and is used in HVAC ducts, D.G. rooms, theatres, and building partitions. Rated Class O and Class 1 under BS 476, and IMO MSC 307(88) compliant.',
    specs: [
      { label: 'Material', value: 'Oxide Acetate Foam' },
      { label: 'Thickness', value: '10mm – 50mm' },
      { label: 'Density', value: '30–40 kg/m³' },
      { label: 'NRC (10mm / 25mm / 35mm)', value: '0.50 / 0.84 / 0.86' },
      { label: 'Sound Transmission Loss', value: '47.1 dB @ 5000 Hz (10mm)' },
      { label: 'Temp Range', value: '-70°C to +100°C' },
      { label: 'Thermal Conductivity', value: '0.0328 W/m·K at 23°C' },
      { label: 'Fire Rating', value: 'Class O (BS 476 Pt 6) / Class 1 (BS 476 Pt 7)' },
    ],
    features: [
      'Open-cell exposed surface for high sound absorption (NRC up to 0.86)',
      'Closed-cell bonding surface, moisture and vapour resistant',
      'IMO MSC 307(88) smoke & toxicity compliant',
      'Zero mould, fungi, and bacteria growth',
      'CFC/HCFC free, UV resistant bare foam',
      'Easy to cut, shape, and install with adhesive',
    ],
    applicationSlugs: ['insulation', 'construction', 'automotive'],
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
      'Ultra-low thermal conductivity for superior energy efficiency',
      'Zero moisture uptake, no thermal degradation over time',
      'Flexible and easy to install around curves and corners',
      'Self-adhesive option available',
      'Compatible with Class O fire-rating facing',
    ],
    applicationSlugs: ['insulation', 'construction'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'p013',
    name: 'XLPE/XPE Chemically Cross-linked Foam Sheets & Rolls',
    slug: 'fr-xpe',
    category: 'insulation-thermal',
    shortDescription: 'Paramount FR-XPE: India\'s first indigenously manufactured chemically cross-linked closed-cell polyethylene foam for HVAC, duct insulation, automotive, and PEB applications.',
    description:
      'Paramount FR-XPE is our flagship fire-retardant chemically crosslinked closed-cell polyethylene insulation foam. XPE is produced by cross-linking hydrocarbon molecules tri-dimensionally, forming millions of independent, non-intercommunicating closed cells that entrap nitrogen gas. This unique cellular structure is what gives the material its outstanding thermal resistance: thermal conductivity remains low and constant for the entire lifetime of the installation, with no degradation from moisture. FR-XPE incorporates a halogen-free phosphorus/nitrogen fire-retardant system, making it self-extinguishing and non-dripping. Available in sheets, pipes, and rolls with optional factory-laminated aluminium foil, metalized foil, UV-laminated foil, or fibre glass cloth facings. It also delivers excellent sound insulation and vibration dampening. Rated Class O (BS 476 Pt 6) and Class 1 (BS 476 Pt 7).',
    specs: [
      { label: 'Material', value: 'Chemically Crosslinked XLPE Foam' },
      { label: 'Thickness', value: '3mm – 50mm' },
      { label: 'Density', value: '30 ±3 kg/m³' },
      { label: 'Thermal Conductivity', value: '0.034 W/m·K at 23°C; 0.0314 W/m·K at 40°C' },
      { label: 'Temp Range', value: '-40°C to +115°C' },
      { label: 'Fire Rating', value: 'Class O (BS 476 Pt 6) / Class 1 (BS 476 Pt 7)' },
      { label: 'Oxygen Index', value: '27.7% (ASTM D 2863)' },
      { label: 'Water Vapour Resistance (µ)', value: '12,805' },
      { label: 'Water Absorption', value: '0.0007 g/cm²' },
      { label: 'Flammability', value: 'Self-extinguishing, Non-Dripping (ASTM D 635)' },
      { label: 'Tensile Strength', value: '2.4 kg/cm² (MD) / 2.2 kg/cm² (CD)' },
    ],
    features: [
      'Halogen-free FR system: low smoke, non-dripping, self-extinguishing',
      'Factory-laminated aluminium foil, UV foil, or fibre glass cloth options',
      'Zero mould and bacteria growth (IS 3144:1992)',
      'CFC/HCFC free, RoHS compliant (no heavy metals)',
      'Available in sheets, rolls, and pre-formed pipe sections',
      'Suitable for chilled water, hot water, duct, and floor/wall insulation',
    ],
    applicationSlugs: ['insulation', 'construction', 'automotive', 'railway'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  /* Not in official product list
  {
    id: 'p014',
    name: 'Radiant Barrier Hybrid Reflective Insulation',
    slug: 'reflective-insulation',
    category: 'insulation-thermal',
    shortDescription: 'Three-layer hybrid XLPE foam with pure aluminium foil facing for radiant heat reflection in roofs, walls, and PEB structures.',
    description:
      'Our Radiant Barrier Hybrid Reflective Insulation is a three-layer construction: two outer layers of chemically crosslinked closed-cell XPE foam sandwiching a diamond-cut middle layer, all laminated with pure aluminium foil on both sides. The diamond-cut core creates trapped air pockets that enhance thermal resistance beyond standard reflective insulation. Independently fire-tested by CBRI Roorkee (Class O and Class 1), it delivers a Solar Reflectance Index of 83 and emissivity of just 0.07.',
    specs: [
      { label: 'Material', value: 'Three-layer XLPE Foam + Pure Aluminium Foil' },
      { label: 'Thickness', value: '20mm / 30mm / 50mm' },
      { label: 'Average Density', value: '20–25 kg/m³' },
      { label: 'Emissivity', value: '0.07' },
      { label: 'Solar Reflectance Index (SRI)', value: '83 (high wind, hc = 30 W/m²·K)' },
      { label: 'Solar Direct Reflectance', value: '0.7729' },
      { label: 'Thermal Transmittance (U-Value)', value: '1.113 W/m²·K @ 50mm' },
      { label: 'Thermal Resistance (R-Value)', value: '0.898 m²·K/W @ 50mm' },
      { label: 'Thermal Conductivity', value: '0.0408 W/m·K at 40°C' },
      { label: 'Temp Range', value: '-40°C to +115°C' },
      { label: 'Water Vapour Resistance (µ)', value: '12,805' },
      { label: 'Sound Transmission Loss', value: '51.7 dB at 5000 Hz (ISO 1014-2 / ASTM E-90)' },
      { label: 'Fire Rating', value: 'Class O (BS 476 Pt 6) / Class 1 (BS 476 Pt 7) - CBRI Approved' },
      { label: 'Oxygen Index', value: '27.7% (ASTM D 2863)' },
    ],
    features: [
      'Three-layer hybrid construction with air-entrapping diamond-cut core',
      'Solar Reflectance Index 83, dramatically cuts cooling loads in tropical climates',
      'Ultra-low emissivity (0.07) blocks radiant heat transfer',
      'CBRI-approved Class O and Class 1 fire rating',
      'Dual-purpose: thermal insulation + 51.7 dB sound transmission loss',
      'UV protected, puncture and tear resistant',
      'Moisture barrier, not affected by humidity or condensation',
      'Suitable for new and existing PEB (Pre-Engineered Building) structures',
    ],
    applicationSlugs: ['insulation', 'construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
  },
  */

  // ── Construction & Waterproofing ──────────────────────────────────────────
  /* Not in official product list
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
  */
  /* Not in official product list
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
  */
  /* Not in official product list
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
      'Ultra-thin profile, minimal floor height loss',
      'Compatible with underfloor heating systems',
    ],
    applicationSlugs: ['construction'],
    image: 'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=800&q=80',
  },
  */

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
      'Closed-cell structure, moisture and bacteria resistant',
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
      'Specifically designed for kabaddi, India\'s national sport, our mats meet Amateur Kabaddi Federation of India (AKFI) specifications. The high-resilience XLPE foam provides consistent performance across the full playing surface.',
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
      'Interlocking design, no adhesive needed',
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
      'Closed-cell, does not absorb urine or bacteria',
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
      'Non-toxic and phthalate-free, safe for infants',
      'Soft cushioning protects against falls',
      'Interlocking tiles, create any coverage area',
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
      'Water-resistant, suitable for bath play',
      'Available with alphabet/number prints',
      'Custom colour sets and branding for schools',
    ],
    applicationSlugs: ['kids-education'],
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80',
  },

  // ── New Insulation & Thermal Products ────────────────────────────────────
  {
    id: 'p018',
    name: 'XLPE Foam Tubes for Insulation',
    slug: 'xpe-pipe-insulation',
    category: 'insulation-thermal',
    shortDescription: 'Pre-formed chemically cross-linked XPE foam tubes for AC copper pipes and HVAC piping insulation systems.',
    description:
      'Our XPE Pipe Insulation consists of pre-formed closed-cell crosslinked polyethylene foam tubes designed to fit standard AC copper tubing and HVAC piping from 6mm (1/4") to 114mm (4.5") diameter. The factory-laminated UV-protection layer makes them suitable for outdoor installations, and the fire-retardant grade meets Class 1 (BS 476 Pt 7). Available in multiple thickness options and colours.',
    specs: [
      { label: 'Material', value: 'FR-grade XLPE Foam (closed cell)' },
      { label: 'Pipe Diameter Range', value: '6mm (1/4") to 114mm (4.5")' },
      { label: 'Insulation Thickness', value: '3mm – 50mm' },
      { label: 'Density', value: '30 ±3 kg/m³' },
      { label: 'Thermal Conductivity', value: '0.0314 W/m·K at 23°C; 0.034 W/m·K at 40°C' },
      { label: 'Temp Range', value: '-40°C to +115°C' },
      { label: 'Fire Rating', value: 'Class 1 (BS 476 Pt 7) - CBRI Approved' },
      { label: 'Water Vapour Resistance (µ)', value: '12,805' },
      { label: 'Oxygen Index', value: '27.7% (ASTM D 2863)' },
    ],
    features: [
      'Pre-formed sections for fast, waste-free installation on pipes and elbows',
      'Factory-laminated UV protection layer for outdoor use',
      'Available in multiple colours for system identification',
      'Fire-retardant grade (Class 1 BS 476 Pt 7)',
      'CFC/HCFC free, RoHS compliant',
      'Slit or unslit versions available for retrofit and new installations',
    ],
    applicationSlugs: ['insulation', 'construction', 'railway'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  /* Not in official product list
  {
    id: 'p019',
    name: 'NBR Elastomeric Foam',
    slug: 'nbr-elastomeric-foam',
    category: 'insulation-thermal',
    shortDescription: 'Flexible closed-cell elastomeric nitrile rubber foam for cold and hot water piping, HVAC condensation control.',
    description:
      'Our NBR (Nitrile Butadiene Rubber) Elastomeric Foam is a flexible closed-cell foam designed for thermal insulation and condensation control on cold water and chilled water piping systems, as well as hot water lines. Its soft, flexible nature makes it easier to install around complex pipe runs and fittings compared to rigid alternatives. Excellent resistance to mould and bacteria, with near-zero water absorption and a wide operating temperature range.',
    specs: [
      { label: 'Material', value: 'Closed-cell NBR Elastomeric Foam' },
      { label: 'Thermal Conductivity', value: '0.034 W/m·K at 24°C' },
      { label: 'Temp Range', value: '-40°C to +105°C (80°C with PSA)' },
      { label: 'Water Vapour Transmission', value: '1.56 × 10⁻⁹ g/m²·s·Pa' },
      { label: 'Water Absorption', value: '0.1% by volume' },
      { label: 'Compression Set (13mm)', value: '24.2%' },
      { label: 'Fire Rating', value: 'IMO MSC 307(88) compliant' },
      { label: 'Fungi Resistance', value: 'Zero growth' },
      { label: 'Bacteria Resistance', value: 'Excellent' },
    ],
    features: [
      'Soft and highly flexible, installs easily around bends and fittings',
      'Excellent condensation control on chilled water systems',
      'Near-zero water vapour transmission, prevents moisture ingress',
      'IMO compliant, suitable for marine and transit applications',
      'Zero mould and bacteria growth, hygienic for HVAC use',
      'Long technical life with stable thermal performance',
      'Available as sheets, rolls, and pre-formed pipe tubes',
    ],
    applicationSlugs: ['insulation', 'construction', 'railway', 'automotive'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  */
  {
    id: 'p020',
    name: 'Acoustic Insulation',
    slug: 'acoustic-noise-barrier',
    category: 'insulation-thermal',
    shortDescription: 'High-density flexible mass loaded acoustic insulation sheet for sound reduction in walls, floors, and industrial enclosures.',
    description:
      'Our Acoustic Noise Barrier Sheet is a solid flexible rubber-based noise barrier engineered for high sound attenuation. With a density of 1800–2100 kg/m³, it provides a Sound Transmission Class (STC) of 30 dB and a sound reduction index of 12–17 dB. It is Class O fire rated (BS 476 Pt 6 & 7) and is used to suppress noise in generators, compressors, machinery enclosures, railway coaches, road vehicles, and building partitions.',
    specs: [
      { label: 'Material', value: 'Flexible High-Density Rubber Composite' },
      { label: 'Density', value: '1800–2100 kg/m³' },
      { label: 'Thickness Options', value: '8mm / 13mm / 20mm / 25mm (±1.5mm)' },
      { label: 'Weight (13mm)', value: '5.45–5.75 kg/m²' },
      { label: 'Sound Transmission Class (STC)', value: '30 dB' },
      { label: 'Sound Reduction Index', value: '12–17 dB' },
      { label: 'Fire Rating', value: 'Class O (BS 476 Pt 6 & 7)' },
      { label: 'Color', value: 'Black' },
    ],
    features: [
      'High mass per unit area for superior sound barrier performance',
      'STC 30 dB, effective against airborne and impact noise',
      'Class O fire rated for use in commercial and transit applications',
      'Flexible and easy to cut, wrap around pipes, and install in panels',
      'Used in railway coaches, compressor rooms, and generator enclosures',
      'Can be combined with acoustic foam for barrier + absorber systems',
    ],
    applicationSlugs: ['insulation', 'construction', 'automotive', 'railway'],
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
  },

  // ── IXPE Irradiation Crosslinked PE Foam ─────────────────────────────────
  {
    id: 'p028',
    name: 'IXPE Irradiation Crosslinked PE Foam Sheets & Rolls',
    slug: 'ixpe-foam',
    category: 'insulation-thermal',
    shortDescription: 'Irradiation (electron beam) crosslinked PE foam sheets and rolls with fine uniform cell structure for high-performance insulation, packaging, and automotive applications.',
    description:
      'IXPE (Irradiation Crosslinked Polyethylene) foam is produced by crosslinking polyethylene using electron beam radiation rather than chemical crosslinking agents. This process creates a finer, more uniform closed-cell structure with superior consistency in density and mechanical properties compared to chemically crosslinked XLPE foam. Available in sheets and rolls, IXPE foam offers excellent thermal insulation, vibration dampening, chemical resistance, and a clean smooth surface finish. Widely used in electronics packaging, automotive interiors, sports equipment, medical devices, and premium insulation applications.',
    specs: [
      { label: 'Material', value: 'Irradiation Crosslinked Polyethylene (IXPE) Foam' },
      { label: 'Crosslinking Method', value: 'Electron beam (radiation) crosslinking' },
      { label: 'Thickness', value: '2mm – 50mm' },
      { label: 'Density', value: '20–100 kg/m³' },
      { label: 'Thermal Conductivity', value: '0.033–0.038 W/m·K' },
      { label: 'Temp Range', value: '-60°C to +120°C' },
      { label: 'Water Absorption', value: '< 0.01 g/cm²' },
      { label: 'Cell Structure', value: 'Fine, uniform closed-cell' },
      { label: 'Surface', value: 'Smooth, clean finish' },
    ],
    features: [
      'Finer, more uniform cell structure than chemically crosslinked XLPE foam',
      'Superior consistency in density and mechanical properties across the sheet',
      'Higher temperature resistance up to 120°C',
      'Excellent chemical resistance, suitable for harsh environments',
      'Clean smooth surface finish, ideal for visible or contact applications',
      'No chemical residue from crosslinking agents',
      'Available as sheets and rolls in custom thicknesses and densities',
    ],
    applicationSlugs: ['insulation', 'automotive', 'packaging-oem'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },

  // ── Automotive & OEM ──────────────────────────────────────────────────────
  /* Not in official product list
  {
    id: 'p021',
    name: 'Prothin Foam',
    slug: 'prothin-foam',
    category: 'automotive-oem',
    shortDescription: 'Ultra-thin closed-cell XLPE foam sheets (1–5mm) for automotive interiors, OEM assemblies, packaging, and door seals.',
    description:
      'Prothin Foam is our proprietary ultra-thin closed-cell foam formulation, available in 1mm to 5mm thickness. Its impermeable closed-cell structure makes it an ideal vapor barrier, thermal break, and impact absorber for OEM automotive applications, industrial packaging, and protective liners. The foam is easy to die-cut and thermoform, enabling complex shapes for door seals, hatch gaskets, padded protective clothing, and automotive liners.',
    specs: [
      { label: 'Material', value: 'Closed-cell XLPE Foam (Proprietary Formulation)' },
      { label: 'Thickness', value: '1mm – 5mm' },
      { label: 'Density', value: '35 ±3 kg/m³' },
      { label: 'Tensile Strength', value: '26.70 N/cm²' },
      { label: 'Elongation', value: '113%' },
      { label: 'Tear Strength', value: '9.91 N/cm' },
      { label: 'Compressive Strength', value: '6.5 N/cm²' },
      { label: 'Flammability (FMVSS 302)', value: '86 mm/min' },
      { label: 'Thermal Conductivity', value: '0.0328 W/m·K' },
      { label: 'Temp Range', value: '-40°C to +100°C' },
      { label: 'Water Absorption', value: '0.0008 g/cm²' },
      { label: 'Surface', value: 'Smooth' },
      { label: 'Available Colours', value: 'Grey / White / Black' },
    ],
    features: [
      'Ultra-thin 1–5mm range for space-constrained OEM assemblies',
      'Easy to die-cut and thermoform into complex shapes',
      'Excellent vapor barrier, impermeable closed-cell structure',
      'Meets FMVSS 302 automotive flammability standard',
      'RoHS compliant, CFC and HCFC free',
      'Sound absorption and thermal insulation in a single thin layer',
      'Custom colours and roll sizes for production-line supply',
    ],
    applicationSlugs: ['automotive', 'railway', 'packaging-oem'],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
  },
  */

  // ── Adhesives & Coatings ──────────────────────────────────────────────────
  /* Not in official product list
  {
    id: 'p022',
    name: 'ADHINS Contact Adhesive',
    slug: 'adhins-contact-adhesive',
    category: 'adhesives-coatings',
    shortDescription: 'High-strength synthetic rubber contact adhesive for bonding foam, insulation, rubber, vinyl, carpet, and laminate surfaces.',
    description:
      'ADHINS Contact Adhesive is our range of synthetic rubber-based contact adhesives engineered for bonding foam insulation, XPE sheets, rubber, cork, laminate, vinyl, carpet tiles, and synthetic leather. Available in three grades: Super (high-strength structural bonding), Grip (fast-drying low-viscosity for high-speed application), and Spray (rapid aerosol application for uneven or large surfaces). All grades are low-VOC and solvent-based for excellent tack and rapid bond strength.',
    specs: [
      { label: 'Type', value: 'Synthetic Rubber-Based Contact Adhesive' },
      { label: 'Grades Available', value: 'Super / Grip / Spray' },
      { label: 'Adhesion Strength (Super)', value: '11.69 kg/cm (tensile)' },
      { label: 'Peel Resistance (Super)', value: '1.91 kg/cm (10.70 lb/inch)' },
      { label: 'Fixture Time', value: '15 min (Super/Grip) / 2–5 min (Spray)' },
      { label: 'Curing Temp Range', value: '10°C to 60°C' },
      { label: 'Coverage (Super)', value: '3.8 m²/litre at 50 µm DFT' },
      { label: 'Coverage (Grip)', value: '7.7 m²/litre at 25 µm DFT' },
      { label: 'Pack Sizes', value: '1L / 5L / 30L' },
    ],
    features: [
      'Three grades for every bonding scenario: structural, high-speed, and spray',
      'Bonds foam, XPE insulation (above 15mm), rubber, vinyl, carpet, and laminate',
      'Low VOC formulation, safer for enclosed installation environments',
      'Excellent tack and rapid bond strength development',
      'Solvent-based for strong adhesion to non-porous surfaces',
      'Suitable for footwear industry, furniture, and general product assembly',
    ],
    applicationSlugs: ['insulation', 'construction', 'automotive'],
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
  },
  */
  /* Not in official product list
  {
    id: 'p023',
    name: 'ADHINS UV Coat',
    slug: 'adhins-uv-coat',
    category: 'adhesives-coatings',
    shortDescription: 'UV-resistant aqua synthetic resin coating for insulated pipes, ducts, roofs, and outdoor surfaces.',
    description:
      'ADHINS UV Coat is a high-quality aqua synthetic resin-based protective coating designed for exposed insulated piping, HVAC ducts, roofs, plastered walls, and storage tanks. It provides 100% UV A, B, and C blocking, acts as a vapor barrier, and is non-flammable with zero VOC content. Can be tinted to any colour and used on both new and existing PEB (Pre-Engineered Building) over-deck and under-deck structures.',
    specs: [
      { label: 'Type', value: 'Aqua Synthetic Resin Coating' },
      { label: 'Appearance', value: 'White (tintable to any colour)' },
      { label: 'Solids by Weight', value: '65 ±5%' },
      { label: 'Density', value: '1.5 ±0.1 g/cm³' },
      { label: 'Viscosity at 30°C', value: '30,000–50,000 CPS' },
      { label: 'Coverage', value: '1.5–1.8 m²/kg' },
      { label: 'Dry Time (Tack Free)', value: '4 hours' },
      { label: 'Service Temp Range', value: '-20°C to +110°C' },
      { label: 'UV Resistance (ASTM E 424)', value: '100% blocking - UV A, B & C' },
      { label: 'VOC Content (ASTM D3960)', value: 'Zero' },
      { label: 'Fire Rating', value: 'Class O (BS 476 Pt 6) / Class 1 (BS 476 Pt 7)' },
    ],
    features: [
      '100% UV A, B, and C blocking, protects insulation from solar degradation',
      'Zero VOC, safe for indoor and enclosed applications',
      'Excellent water resistance, non-hydrophobic vapor barrier',
      'Non-flammable with zero flash point up to boiling',
      'Fungal growth resistant (ASTM D 5590)',
      'Tintable to any colour for aesthetic or system-identification purposes',
      'Suitable for pipe insulation jacketing, duct coatings, and roofing',
    ],
    applicationSlugs: ['insulation', 'construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
  },
  */
  /* Not in official product list
  {
    id: 'p024',
    name: 'ADHINS Intumescent Fire Paint',
    slug: 'adhins-fire-paint',
    category: 'adhesives-coatings',
    shortDescription: 'Water-based intumescent fire-resistant paint providing up to 120 minutes fire protection for structural steel and ductwork.',
    description:
      'ADHINS Intumescent Fire Paint is a revolutionary water-based intumescent coating that provides up to 2 hours (120 minutes) fire resistance for structural steel, ductwork, electrical cables, drywall, and interior wood. The technology is licensed from CSIR-Central Building Research Institute (CBRI), Roorkee. When exposed to heat, the intumescent layer swells to form a low-conductivity char barrier that protects the substrate. Rated Class O (BS 476 Pt 6) and Class 1 (BS 476 Pt 7).',
    specs: [
      { label: 'Type', value: 'Water-Based Intumescent Fire Protection Coating' },
      { label: 'Colour', value: 'White' },
      { label: 'Density at 25°C', value: '1.404 g/ml (IS 101)' },
      { label: 'Dry Film Thickness (2 coats)', value: '251 µm' },
      { label: 'Surface Dry Time at 27°C', value: '0.5 hours' },
      { label: 'Hard Dry Time at 27°C', value: '8 hours' },
      { label: 'Recoat Time', value: '24 hours' },
      { label: 'Non-Volatile Content', value: '48.03% by mass' },
      { label: 'Fire Resistance', value: 'Up to 120 minutes (BS 476 Pt 20 & 22)' },
      { label: 'Fire Rating', value: 'Class O (BS 476 Pt 6) / Class 1 (BS 476 Pt 7)' },
    ],
    features: [
      'Up to 120 minutes fire resistance for structural steel and ductwork',
      'Water-based, low VOC, solvent-free, non-marine pollutant',
      'Technology from CSIR-CBRI Roorkee, government-certified formulation',
      'Applicable to mild steel, galvanised steel, stainless steel, and concrete',
      'Suitable for fire-rated ventilation, smoke exhaust, and kitchen exhaust ducts',
      'Non-hydrophobic, UV resistant, and fungal resistant',
      'Rapid drying for fast turnaround on construction sites',
    ],
    applicationSlugs: ['insulation', 'construction', 'automotive'],
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
  },
  */
  /* Not in official product list
  {
    id: 'p025',
    name: 'ADHINS Air-Seal Duct Sealant',
    slug: 'adhins-duct-sealant',
    category: 'adhesives-coatings',
    shortDescription: 'Food-grade water-based acrylic sealant for HVAC ductwork joints, construction gaps, and metal assembly sealing.',
    description:
      'ADHINS Air-Seal is a one-part water-based acrylic flexible sealant designed for sealing HVAC ductwork joints (low, medium, and high pressure), metal assembly joints, and construction gaps. It achieves ANSI/NSF-51 food-grade certification, making it suitable for use in commercial kitchens and food processing environments. Zero VOC, paintable, UV resistant, and crack resistant after curing. Compatible with concrete, wood, brick, stone, metal, and sanitary ware.',
    specs: [
      { label: 'Type', value: 'One-Part Water-Based Acrylic Sealant' },
      { label: 'Shore A Hardness', value: '45' },
      { label: 'Tensile Strength', value: '1.3 ±3% N/mm²' },
      { label: 'Movement Accommodation', value: '±10%' },
      { label: 'Application Temp', value: '-10°C to +90°C' },
      { label: 'Surface Dry', value: '0.5–1 hour' },
      { label: 'Hard Dry', value: '24 hours' },
      { label: 'VOC by Mass (ASTM D3960)', value: '0.018%' },
      { label: 'Food Grade', value: 'ANSI/NSF-51 certified' },
      { label: 'LEED Compliance', value: 'LEED 2009 EQ c4.1' },
    ],
    features: [
      'ANSI/NSF-51 food-grade certified, safe for kitchens and food facilities',
      'One-part ready-to-use, no mixing required',
      'Zero VOC, LEED 2009 EQ c4.1 compliant',
      'Excellent mould and mildew resistance when cured',
      'Paintable, UV resistant, and non-slumping',
      'Suitable for low, medium, and high-pressure HVAC ductwork',
      'Low shrinkage and excellent elasticity for long-term joint sealing',
    ],
    applicationSlugs: ['insulation', 'construction'],
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
  },
  */

  // ── Additional Kids & Education ───────────────────────────────────────────
  {
    id: 'p026',
    name: 'Baby Playmat',
    slug: 'baby-playmat',
    category: 'kids-education',
    shortDescription: 'Foldable non-toxic foam playmat for infants and toddlers: waterproof, anti-slip, and BPA-free.',
    description:
      'Our Baby Playmat is a foldable foam mat designed to provide a safe, cushioned surface for infants during crawling and early walking. Made from non-toxic, BPA and phthalate-free foam, it features a waterproof wipe-clean surface, anti-slip base, and insulating properties to protect babies from cold floors. The mat folds compactly for storage and comes with a carry bag, making it ideal for home, travel, and nursery use.',
    specs: [
      { label: 'Material', value: 'Non-toxic Closed-cell Foam' },
      { label: 'Open Size', value: '78" × 54" (approx. 200cm × 137cm)' },
      { label: 'Folded Size', value: '27" × 15" (approx. 69cm × 38cm)' },
      { label: 'Thickness', value: '0.4" (approx. 10mm)' },
      { label: 'Safety', value: 'Non-toxic, BPA-free, Phthalate-free' },
      { label: 'Surface', value: 'Cognitive print / Anti-slip' },
    ],
    features: [
      'BPA-free and phthalate-free, safe for infants and toddlers',
      'Waterproof and easy to wipe clean',
      'Super soft cushioning protects against bumps and falls',
      'Anti-slip surface keeps mat in place',
      'Folds compactly, includes storage/carry bag',
      'Insulating layer protects baby from cold floors',
      'Available in multiple designs with educational prints',
    ],
    applicationSlugs: ['kids-education'],
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&q=80',
  },

  // ── Additional Construction & Waterproofing ───────────────────────────────
  /* Not in official product list
  {
    id: 'p027',
    name: 'Corrugated Asphalt Roofing Sheet',
    slug: 'corrugated-asphalt-roofing-sheet',
    category: 'construction-waterproofing',
    shortDescription: 'Lightweight eco-friendly corrugated asphalt roofing sheets for residential, agricultural, and industrial structures.',
    description:
      'Our corrugated asphalt roofing sheets are made from bitumen-saturated organic fibres, offering a lightweight, rust-free, and eco-friendly alternative to metal or cement roofing. Suitable for all weather conditions with excellent thermal and sound resistance, they are available in Classic Profile (6×3 and 6½×3) and Big 6 profiles. Available with ridge caps and proprietary screws for a complete roofing system.',
    specs: [
      { label: 'Material', value: 'Bitumen-Saturated Organic Fibre' },
      { label: 'Standard Size (Classic)', value: '1830mm × 900mm / 2000mm × 900mm' },
      { label: 'Thickness', value: '2mm / 3mm' },
      { label: 'Corrugation Width', value: '91mm (Classic) / 96mm (Big 6)' },
      { label: 'Corrugation Height', value: '32mm (Classic) / 55mm (Big 6)' },
      { label: 'Weight', value: 'Significantly lighter than metal/concrete sheets' },
      { label: 'Available Colours', value: 'Terracotta Red, Military Green, Matte Brown' },
    ],
    features: [
      'Rust-free and rot-free, no painting or maintenance required',
      'Lightweight, reduces structural dead load and installation cost',
      'Excellent thermal insulation, reduces heat build-up inside structures',
      'Good sound attenuation, quieter than metal roofing in rain',
      'High wind resistance',
      'Eco-friendly and no health hazards during installation',
      'Complete system with ridge caps and proprietary fixing screws',
    ],
    applicationSlugs: ['construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  */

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
