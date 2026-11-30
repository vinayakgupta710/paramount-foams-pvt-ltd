import { Application } from '@/types';

// Applications list aligned to cygtefa.com (the OEM whose foam catalogue we
// represent in India). Order and copy follow cygtefa's published taxonomy:
// Construction, Automotive, HVAC Systems, Foam Tape, ESD Solutions, Packaging,
// Sports & Leisure. Five legacy entries that are not part of the cygtefa
// taxonomy are preserved below as block comments for future use.

export const applications: Application[] = [
  {
    id: 'a006',
    name: 'Construction',
    slug: 'construction',
    summary: 'Heat, water and sound insulation for roofs, walls and floors in one layer.',
    dominantConstraint: 'Heat, water and sound in one layer',
    description:
      'A single closed-cell sheet of cross-linked PE foam delivers thermal insulation, waterproofing, and sound control at once, which makes it a dependable material across modern construction and home-appliance assemblies. The same foam works from roof and wall systems through to floating floors and artificial-turf shock pads, keeping buildings quieter, drier, and more energy efficient.',
    image: '/applications/construction/construction-1-1.jpg',
    gallery: [
      '/applications/construction/alu-foam-underlayment.jpg',
      '/applications/construction/building-floor.jpg',
      '/applications/construction/building-wall.jpg',
      '/applications/construction/paramount-Foam-Shock-pad.png',
      '/applications/construction/construction-2.jpg',
      '/applications/construction/floor-underlayment.jpg',
      '/applications/construction/foam-underlayment-1.jpg',
      '/applications/construction/foam-underlayment.jpg',
      '/applications/construction/pe-underlayment.jpg',
    ],
    linkedProductSlugs: ['xpe-foam-tube-for-insulation', 'xpe-foam', 'ixpe-foam', 'peb-roof-insulation-foam'],
    keywords: [
      'foam for construction',
      'construction insulation foam',
      'building insulation foam',
      'floor underlayment foam',
      'roof insulation foam',
      'XLPE foam for construction',
      'acoustic floor insulation',
      'floating floor insulation',
    ],
    useCases: [
      'Roof and air reflective insulation',
      'Building wall insulation',
      'Floating floor slab shock absorption and sound insulation',
      'Leak-proof and moisture-proof floor mats',
      'Artificial turf shock pads',
      'Impact and airborne sound insulation',
      'Corrugated steel sheet insulation',
    ],
  },
  {
    id: 'a013',
    name: 'PEB & Metal Buildings',
    slug: 'peb',
    summary: 'Foil-faced XLPE that cuts solar heat and stops condensation under metal roofs.',
    dominantConstraint: 'Radiant heat through the roof deck',
    description:
      'Pre-engineered building insulation has one dominant job: stopping solar heat coming through the roof sheet. PEB structures, factories, warehouses, and logistics sheds gain and lose heat fast through their metal roof and wall panels, so metal building insulation belongs on the envelope rather than inside it. Our XLPE foam for PEB roofs is used as warehouse roof insulation and factory shed insulation across the industrial belt. This metal roof insulation foam is a closed-cell cross-linked polyethylene sheet laminated with a reflective aluminium foil facing, fixed under or over the metal deck to cut solar heat ingress, lower the cooling load, and stop condensation forming on the underside of the roof. The same foam works behind wall cladding to reduce thermal transmission through the building envelope, while the closed-cell structure dampens rain drumming and ambient noise. The result is a cooler, quieter, more energy-efficient working space that installs fast in long, low-waste rolls.',
    image: '/applications/peb/solutions-peb-roof.jpg',
    gallery: [
      '/applications/peb/peb-wall.jpg',
      '/applications/peb/Untitled-design-19.jpg',
    ],
    linkedProductSlugs: ['peb-roof-insulation-foam', 'oxide-acetete-foam', 'xpe-foam', 'ixpe-foam'],
    keywords: [
      'PEB insulation',
      'pre-engineered building insulation',
      'metal building insulation',
      'metal roof insulation foam',
      'roof underdeck insulation',
      'warehouse roof insulation',
      'factory shed insulation',
      'XLPE foam for PEB',
    ],
    useCases: [
      'Roof underdeck insulation below a single metal sheet',
      'Roof overdeck insulation between double-skin metal sheets',
      'External wall and cladding insulation',
      'Factory, warehouse, and logistics shed roofing',
      'Industrial sheds and cold-storage building envelopes',
      'Solar heat and condensation control under metal roofing',
      'Rain-noise and ambient acoustic damping',
    ],
    comparison: {
      title: 'XLPE Foam vs Roofing Bubble Sheet',
      alternativeLabel: 'Roofing Bubble Sheet',
      alternativePoints: [
        'Air-filled bubbles for insulation',
        'Lower R-value (thermal resistance)',
        'Susceptible to punctures',
        'Not durable in extreme weather conditions',
      ],
      ourLabel: 'XLPE Foam Insulation Sheet',
      ourPoints: [
        'Closed-cell structure for better insulation',
        'Higher R-value (thermal resistance)',
        'Resistant to punctures and tears',
        'Better moisture resistance',
      ],
    },
  },
  {
    id: 'a007',
    name: 'Automotive',
    slug: 'automotive',
    summary: 'Lightweight foam for NVH control in door panels, headliners and floor mats.',
    dominantConstraint: 'Thin gauge and weight',
    description:
      'Across the automotive industry, foam earns its place by delivering NVH (noise, vibration, harshness) control and weight reduction in a single component. Our cross-linked polyolefin foams go into door panels, air ducts, headliners, sunvisors, sealing tape, and floor mats, helping manufacturers hit lightweighting targets while improving acoustic and thermal comfort inside the cabin.',
    image: '/applications/automotive/automotive-2.jpg',
    gallery: [
      '/applications/automotive/automotive-2-1.jpg',
      '/applications/automotive/car-floor-mats.jpg',
      '/applications/automotive/automotive-3-1.jpg',
      '/applications/automotive/automotive-4.jpg',
    ],
    linkedProductSlugs: ['xpe-foam-tube-for-insulation', 'xpe-foam', 'ixpe-foam', 'open-cell-foam'],
    keywords: [
      'automotive foam',
      'automotive NVH foam',
      'car interior foam',
      'headliner foam',
      'automotive insulation foam',
      'cross-linked polyolefin automotive foam',
      'door panel foam',
      'automotive acoustic foam',
    ],
    useCases: [
      'Interior door and trim panels',
      'Air ducts and HVAC routing',
      'Roof, headliner, and pillar material',
      'Floor mats and load-floor padding',
      'Sealing tape and weatherstripping',
      'Sunvisor padding and overhead trim',
    ],
  },
  {
    id: 'a005',
    name: 'HVAC Systems',
    slug: 'hvac',
    summary: 'Closed-cell insulation that stops condensation on ducts, AC and chilled pipes.',
    dominantConstraint: 'Condensation on cold surfaces',
    description:
      'With its low thermal conductivity, cross-linked polyolefin foam is a natural fit for HVAC systems. It insulates air ducts and large-diameter air-conditioning pipes against both heat loss and noise, wraps hot and cold water lines around the building, and uses its closed-cell wall to stop surface condensation while holding energy losses down across the whole run.',
    image: '/applications/hvac/Air-Conditioning-thermal-insulation-foam-3.jpg',
    gallery: [
      '/applications/hvac/Air-Conditioning-thermal-insulation-foam.jpg',
      '/applications/hvac/Air-Conditioning-thermal-insulation-foam-2.jpg',
      '/applications/hvac/central-air-conditioning-pipe-cladding.jpg',
      '/applications/hvac/Hot-and-cold-water-pipe-cladding.jpg',
    ],
    linkedProductSlugs: ['xpe-foam-tube-for-insulation', 'xpe-foam', 'ixpe-foam', 'peb-roof-insulation-foam', 'pipe-insulation-foam', 'open-cell-foam'],
    keywords: [
      'HVAC insulation foam',
      'AC duct insulation',
      'air conditioning insulation foam',
      'HVAC pipe insulation',
      'duct insulation foam',
      'thermal insulation foam for HVAC',
      'AC pipe insulation',
    ],
    useCases: [
      'AC pipe insulation for small and large-diameter copper lines',
      'Air conditioning panel insulation',
      'Air duct thermal and acoustic insulation',
      'Hot and cold water pipe cladding',
      'Central air conditioning pipework cladding',
      'Building perimeter and plant-room piping insulation',
    ],
  },
  {
    id: 'a011',
    name: 'Foam Tape',
    slug: 'foam-tape',
    summary: 'A stable, uniform foam carrier for industrial, automotive and medical tapes.',
    dominantConstraint: 'A consistent web, every run',
    description:
      'Closed-cell polyethylene foam makes a stable, heat-insulating carrier for adhesive tapes used across building, automotive, and industrial sectors. One foam chemistry carries through industrial, electronic, and medical-grade tapes, and can be supplied in a flame-retardant grade when codes or specifications call for it.',
    image: '/applications/foam-tape/foam-tape-2.jpg',
    gallery: [
      '/applications/foam-tape/application-foam-tape-2.jpg',
      '/applications/foam-tape/foam-tape-3.jpg',
      '/applications/foam-tape/foam-tape-4.jpg',
      '/applications/foam-tape/foam-tape-5.jpg',
      '/applications/foam-tape/foam-tape-6.jpg',
    ],
    linkedProductSlugs: ['xpe-foam', 'ixpe-foam', 'ultra-thin-ixpe-foam'],
    keywords: [
      'foam tape',
      'PE foam tape',
      'double-sided foam tape',
      'adhesive foam tape',
      'foam tape carrier',
      'industrial foam tape',
      'automotive foam tape',
    ],
    useCases: [
      'Building and construction sealing tapes',
      'Automotive trim, gasket, and mounting tapes',
      'Industrial bonding and double-sided assembly tapes',
      'Electronic device foam tapes for displays and batteries',
      'Medical-grade skin-contact foam tapes',
      'Flame-retardant tape grades for regulated assemblies',
    ],
  },
  {
    id: 'a012',
    name: 'ESD Solutions',
    slug: 'esd-solution',
    summary: 'Anti-static conductive IXPE that cushions electronics in storage and transit.',
    dominantConstraint: 'Static charge, not just cushioning',
    description:
      'Static-sensitive electronics need a cushion that guards against impact and electrostatic discharge at the same time. Our conductive IXPE grade is permanently anti-static, environmentally friendly, and odourless, and it supports glue-free heat-bonded processing, which makes it a dependable choice for protecting components, boards, and devices in storage and transit.',
    image: '/applications/esd-solution/esd-1.jpg',
    gallery: [
      '/applications/esd-solution/esd-2.jpg',
      '/applications/esd-solution/esd-3.jpg',
      '/applications/esd-solution/esd-4.jpg',
      '/applications/esd-solution/esd-5.jpg',
    ],
    linkedProductSlugs: [],
    keywords: [
      'ESD foam',
      'anti-static foam',
      'conductive IXPE foam',
      'ESD packaging foam',
      'static dissipative foam',
      'electronics ESD foam',
      'anti-static IXPE foam',
    ],
    useCases: [
      'ESD packaging for semiconductors and ICs',
      'Conductive IXPE foam liners and trays',
      'Anti-static device trays and inserts',
      'Static-controlled component protection in transit',
      'Glue-free heat-bonded ESD assemblies',
      'ESD foam inserts for shipping cases',
    ],
  },
  {
    id: 'a010',
    name: 'Packaging',
    slug: 'packaging-oem',
    summary: 'Shock-absorbing foam inserts, cushioning and cap gaskets for fragile goods.',
    dominantConstraint: 'Cushioning that survives the journey',
    description:
      'The shock absorption of closed-cell PE foam makes it a reliable packing material for delicate, fragile, electronic, medical, heavyweight, and high-value goods. The same foam can be die-cut or moulded into cap gaskets where a seal is needed, so one material serves as both protective cushioning and a functional seal in a single assembly.',
    image: '/applications/packaging/packing-main.jpg',
    gallery: [
      '/applications/packaging/packing-1.jpg',
      '/applications/packaging/packing-2.jpg',
      '/applications/packaging/packing-3.jpg',
      '/applications/packaging/packing-4.jpg',
      '/applications/packaging/QQ20200925085118.jpg',
    ],
    linkedProductSlugs: ['xpe-foam', 'ixpe-foam', 'ultra-thin-ixpe-foam', 'open-cell-foam'],
    keywords: [
      'packaging foam',
      'protective packaging foam',
      'foam inserts',
      'PE foam packaging',
      'cushioning foam',
      'die-cut foam packaging',
      'electronics packaging foam',
    ],
    useCases: [
      'General protective packing for fragile and high-value goods',
      'Foam inserts for electronics and precision instruments',
      'Tool box foam organisation and custom cavities',
      'Medical device and sensitive equipment packaging',
      'Heavyweight equipment cushioning and load deflection',
      'Cap-gasket sealing applications',
    ],
  },
  {
    id: 'a001',
    name: 'Sports & Leisure',
    slug: 'sports',
    summary: 'Water-resistant foam for camping mats, floating mats, shock pads and pool covers.',
    dominantConstraint: 'Durability in water',
    description:
      'The uniform cell structure of soft XPE and IXPE foam, set in a cross-linked network, delivers consistent shock absorption while keeping the firmness a finished product needs to perform. That balance carries across camping and water sports through to play and sleep mats.',
    image: '/applications/sport-liesure/floating-mat-3.jpg',
    gallery: [
      '/applications/sport-liesure/floating-mat-.jpg',
      '/applications/sport-liesure/floating-mat-2.jpg',
      '/applications/sport-liesure/floating-mat.jpg',
      '/applications/sport-liesure/shock-pad.jpg',
      '/applications/sport-liesure/artificial-grass.jpg',
      '/applications/sport-liesure/artificial-grass-2.jpg',
      '/applications/sport-liesure/army-mat.jpg',
      '/applications/sport-liesure/army-mat-2.jpg',
      '/applications/sport-liesure/foam-mattress.jpg',
      '/applications/sport-liesure/foam-mattress-2.jpg',
      '/applications/sport-liesure/application-foam-mattress-4.jpg',
      '/applications/sport-liesure/application-foam-mattress-5.jpg',
      '/applications/sport-liesure/surfboard.jpg',
      '/applications/sport-liesure/surfboard-2.jpg',
      '/applications/sport-liesure/archery.jpg',
      '/applications/sport-liesure/Foam-shose.png',
    ],
    linkedProductSlugs: ['camping-mat', 'floating-mat', 'shock-pad', 'pool-cover', 'xpe-foam', 'ixpe-foam'],
    keywords: [
      'sports foam',
      'sports and leisure foam',
      'XPE sports foam',
      'foam mats',
      'leisure foam products',
      'shock absorbing sports foam',
    ],
    useCases: [
      'Camping pads and hiking mats',
      'Army and sleeping mats',
      'Floating pool mats and pool covers',
      'Shock pads for artificial grass',
      'Play mats and sport mats',
      'Surfboards, archery equipment, and foam shoes',
    ],
  },

  /* ─────────────────────────────────────────────────────────────────────────
   * DEACTIVATED 2026-05-17 during cygtefa.com alignment.
   * The five entries below are not part of cygtefa's published taxonomy.
   * Preserved verbatim so they can be restored if the catalogue expands.
   * ──────────────────────────────────────────────────────────────────────── */

  /* DEACTIVATED a008: Waterproofing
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
     } */

  /* DEACTIVATED a002: Wellness & Yoga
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
     } */

  /* DEACTIVATED a003: Agriculture & Livestock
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
     } */

  /* DEACTIVATED a004: Kids & Education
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
     } */

  /* DEACTIVATED a009: Railway & Transit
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
     } */
];

export function getApplicationBySlug(slug: string): Application | undefined {
  return applications.find((a) => a.slug === slug);
}

export function getApplicationsBySlugs(slugs: string[]): Application[] {
  return slugs
    .map((slug) => applications.find((a) => a.slug === slug))
    .filter((a): a is Application => Boolean(a));
}
