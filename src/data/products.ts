import { Product } from '@/types';

export const products: Product[] = [
  // ── Thermal & Sound Insulation ────────────────────────────────────────────
  {
    id: 'p201',
    name: 'Insulogy by Paramount XPE/XLPE',
    slug: 'xpe-foam',
    category: 'insulation-thermal',
    shortDescription:
      'Closed-cell chemical crosslinked polyethylene foam (XPE) for thermal insulation, waterproofing, and sound insulation across HVAC, automotive, building and construction, and sports and leisure.',
    description:
      'Closed-cell chemical crosslinked polyethylene foam (XPE) is produced from low density polyethylene resin with a crosslinking agent and a foaming agent through continuous foaming at high temperature. XPE foam is chemically stable, difficult to decompose, odourless and flexible. It provides thermal insulation, waterproofing, and sound insulation along with shock absorption and thermal forming capability, and is used across HVAC and air conditioning, automotive, building and construction, and sports and leisure applications.',
    specs: [
      { label: 'Product Name', value: 'Cross-linked polyethylene foam' },
      { label: 'Material', value: 'LDPE (low density polyethylene)' },
      { label: 'Density', value: '25 to 300 kg/m³' },
      { label: 'Ratio Times', value: '3 to 40' },
      { label: 'Thickness', value: '2.0 to 15 mm (single layer) to 100 mm (multilayer)' },
      { label: 'Width', value: '600 to 2400 mm' },
      { label: 'Colour', value: 'Black, white, grey or customised' },
      { label: 'Shore hardness', value: '13 to 70°' },
      { label: 'Thermal conductivity', value: '0.040 to 0.095 W/m·K' },
      { label: 'Working temperature', value: '-40 °C to +80 °C (up to 120 °C for special specifications)' },
      { label: 'Function', value: 'Thermal insulation, waterproof and sound insulation' },
      { label: 'Application', value: 'HVAC & air conditioner, automotive, building and construction, sports & leisure etc.' },
      { label: 'Certifications', value: 'SGS, CE, REACH, UL' },
    ],
    parameterTable: {
      title: 'XPE Foam Technical Parameters by Foaming Ratio',
      caption: 'TD: Transverse direction. MD: Machine direction. Foaming ratio (×) drives the density/hardness window.',
      headers: ['5×', '8×', '10×', '15×', '20×', '25×', '30×', '35×'],
      rows: [
        { label: 'Density (kg/m³)', values: ['200 ± 30', '125 ± 15', '100 ± 10', '66.7 ± 8', '50 ± 6', '40 ± 4', '33.3 ± 3', '28.6 ± 2'] },
        { label: 'Shore hardness (°)', values: ['60–70', '50–60', '45–50', '35–45', '30–35', '25–30', '18–25', '13–18'] },
        { label: 'Tensile strength TD (MPa)', values: ['≥1.3', '≥0.9', '≥0.7', '≥0.5', '≥0.35', '≥0.3', '≥0.2', '≥0.15'] },
        { label: 'Tensile strength MD (MPa)', values: ['≥1.5', '≥1.0', '≥0.8', '≥0.6', '≥0.38', '≥0.35', '≥0.25', '≥0.2'] },
        { label: 'Elongation TD (%)', values: ['≥130', '≥125', '≥110', '≥100', '≥80', '≥80', '≥80', '≥70'] },
        { label: 'Elongation MD (%)', values: ['≥150', '≥125', '≥120', '≥110', '≥90', '≥90', '≥90', '≥80'] },
        { label: 'Tearing strength TD (kN/m)', values: ['≥9', '≥8', '≥6', '≥4', '≥2.5', '≥2', '≥1.5', '≥1.3'] },
        { label: 'Tearing strength MD (kN/m)', values: ['≥9', '≥8', '≥6', '≥4', '≥2.5', '≥2', '≥1.2', '≥1.2'] },
        { label: 'Compressed distortions @ 23°C ±2°C, 22h (%)', values: ['≤2', '≤3', '≤5', '≤7', '≤8', '≤9', '≤10', '≤11'] },
        { label: 'Dimension change TD @ 70°C ±2°C, 22h (%)', values: ['≤-4', '≤-4', '≤-4', '≤-4', '≤-6', '≤-6', '≤-6', '≤-6'] },
        { label: 'Dimension change MD @ 70°C ±2°C, 22h (%)', values: ['≤-6', '≤-6', '≤-6', '≤-6', '≤-8', '≤-8', '≤-8', '≤-8'] },
        { label: 'Water absorption @ 23°C ±2°C, 24h (g/cm²)', values: ['≤0.02', '≤0.02', '≤0.03', '≤0.03', '≤0.04', '≤0.04', '≤0.05', '≤0.05'] },
        { label: 'Thermal conductivity (W/m·K)', values: ['≤0.095', '≤0.084', '≤0.073', '≤0.065', '≤0.055', '≤0.049', '≤0.045', '≤0.040'] },
      ],
    },
    features: [
      'Uniform closed-cell structure with very low water uptake',
      'Wide density range tunable for cushioning or structural use',
      'Good thermoforming and die-cutting behaviour',
      'Chemically stable, odourless, and weather resistant',
      'Available in conductive, ESD, antibacterial, FR, and UV-resistant variants',
    ],
    applicationSlugs: ['insulation', 'automotive', 'construction', 'sports', 'foam-tape', 'packaging-oem'],
    image: '/foams/XPE-foams/paramount-xpe-foam-roll.png',
    gallery: [
      '/foams/XPE-foams/xpe-foam-5.jpg',
      '/foams/XPE-foams/xpe-foam-1.jpg',
      '/foams/XPE-foams/xpe-foam-2.jpg',
      '/foams/XPE-foams/xpe-foam-3-1.jpg',
      '/foams/XPE-foams/xpe-foam-4-1.jpg',
    ],
  },
  {
    id: 'p208',
    name: 'Closed-Cell Chemical Crosslinked Polyethylene Foam',
    slug: 'closed-cell-crosslinked-pe-foam',
    category: 'insulation-thermal',
    shortDescription:
      'Closed-cell chemical crosslinked polyethylene foam (XPE/XLPE) for thermal insulation, waterproofing, and sound insulation across HVAC, automotive, construction, and PEB.',
    description:
      'Closed-Cell Chemical Crosslinked Polyethylene Foam (XPE/XLPE) is manufactured by extruding LDPE resin, a crosslinking agent and foaming agent through a continuous oven at high temperature. The foam is chemically stable, difficult to decompose, odourless and flexible. Crosslinking the ethylene molecules tri-dimensionally provides very good mechanical strength and thermal insulation properties, and it is also made in flame-retardant grade and open-cell structure for sound insulation. It has very high moisture resistance, so it retains its insulation properties in a humid environment for a very long period without any additional moisture barrier, and it also provides excellent sound insulation and is capable of dampening vibrations.',
    specs: [
      { label: 'Product Name', value: 'Cross-linked polyethylene foam' },
      { label: 'Material', value: 'LDPE / EVA / TPE' },
      { label: 'Density Range', value: '25 to 120 kg/m³' },
      { label: 'Expansion Ratio', value: '8 to 35' },
      { label: 'Thickness', value: '2 to 12 mm (single layer) to 100 mm (multilayer)' },
      { label: 'Width', value: '1600 mm maximum' },
      { label: 'Colour', value: 'Black, white, grey or customised' },
      { label: 'Shore Hardness', value: '13 to 70° A' },
      { label: 'Thermal conductivity', value: '0.034 W/m·K' },
      { label: 'Working temperature', value: '-40 °C to +120 °C' },
      { label: 'Function', value: 'Thermal insulation, waterproof and sound insulation' },
      { label: 'Application', value: 'HVAC & air conditioner, automotive, building and construction, sports & leisure, PEB, shoes, mats, defence etc.' },
    ],
    features: [
      'Crosslinked closed-cell structure with very good mechanical strength and thermal insulation properties',
      'Also made in flame-retardant grade and open-cell structure for sound insulation',
      'Very high moisture resistance, retains insulation properties in a humid environment without any additional moisture barrier',
      'Provides excellent sound insulation and is capable of dampening vibrations',
      'Chemically stable, difficult to decompose, odourless and flexible',
    ],
    applicationSlugs: ['insulation', 'construction', 'peb', 'automotive', 'sports', 'foam-tape', 'packaging-oem'],
    image: '/foams/cross-linked/cross-linked-polyethylene-xlpe-foam.jpg',
    gallery: [
      '/foams/cross-linked/cross-linked-polyethylene-foam-xlpe.jpg.webp',
    ],
  },
  {
    id: 'p102',
    name: 'Insulated Foam Tube',
    slug: 'insulated-foam-tube',
    category: 'insulation-thermal',
    shortDescription:
      'Flexible closed-cell PE foam pipe insulation with corrugated IXPE outer skin for AC, HVAC, and industrial water lines.',
    description:
      'Our insulated foam tubing is a closed-cell cross-linked polyethylene insulation sleeve engineered for air conditioning systems, water piping, HVAC ductwork, and automotive AC lines. The construction pairs an EPE and IXPE foam core with a corrugated IXPE outer skin for abrasion resistance and easy handling. Class B1 fire rated, anti-UV, and heat resistant, with optional custom printing for system identification. Supplied in continuous lengths to suit any project from a single coil through to bulk reels.',
    specs: [
      { label: 'Material', value: 'PE Foam (EPE + IXPE) with IXPE Corrugated Hard Skin' },
      { label: 'Insulation Thickness', value: '8mm – 10mm' },
      { label: 'Copper Tube Sizes', value: '1/4"–3/8", 1/4"–1/2", 3/8"–5/8", 3/8"–3/4", 1/2"–3/4"' },
      { label: 'Length', value: '3m – 1000m' },
      { label: 'Foam Colours', value: 'Grey, White, Pink' },
      { label: 'Density', value: '30 ± 3 kg/m³' },
      { label: 'Working temperature', value: '-40 °C to +115 °C' },
      { label: 'Thermal conductivity', value: '0.0314 W/m·K at 23 °C; 0.034 W/m·K at 40 °C' },
      { label: 'Water vapour resistance (μ)', value: '12805' },
      { label: 'Oxygen index', value: '27.7% (ASTM D 2863)' },
      { label: 'Fire rating', value: 'Class B1; BS 476 Part 7 Class 1' },
      { label: 'RoHS', value: 'Passed (Directive 2002/95/EC)' },
      { label: 'CFC / HCFC', value: 'Zero' },
    ],
    parameterTable: {
      title: 'Pipe Insulation Sizes (Inner Diameter)',
      caption: 'Sizes shown by nominal copper tube OD. Custom IDs available on request.',
      headers: ['Inches', 'mm'],
      rows: [
        { label: '1/4"', values: ['1/4"', '6 mm'] },
        { label: '3/8"', values: ['3/8"', '10 mm'] },
        { label: '1/2"', values: ['1/2"', '13 mm'] },
        { label: '5/8"', values: ['5/8"', '16 mm'] },
        { label: '3/4"', values: ['3/4"', '19 mm'] },
        { label: '7/8"', values: ['7/8"', '22 mm'] },
        { label: '1"', values: ['1"', '25 mm'] },
        { label: '1 1/8"', values: ['1 1/8"', '28 mm'] },
        { label: '1 1/4"', values: ['1 1/4"', '34 mm'] },
        { label: '1 3/8"', values: ['1 3/8"', '35 mm'] },
        { label: '1 5/8"', values: ['1 5/8"', '42 mm'] },
        { label: '1 7/8"', values: ['1 7/8"', '48 mm'] },
        { label: '2 1/8"', values: ['2 1/8"', '54 mm'] },
        { label: '2 3/8"', values: ['2 3/8"', '60 mm'] },
        { label: '2 5/8"', values: ['2 5/8"', '67 mm'] },
        { label: '3"', values: ['3"', '76 mm'] },
        { label: '3 1/8"', values: ['3 1/8"', '80 mm'] },
        { label: '3 1/2"', values: ['3 1/2"', '89 mm'] },
        { label: '4"', values: ['4"', '102 mm'] },
        { label: '4 1/2"', values: ['4 1/2"', '114 mm'] },
      ],
    },
    features: [
      'Low thermal conductivity and very low water absorption',
      'Soundproofing and noise dampening properties',
      'Anti-UV and heat resistant outer skin',
      'Simple, fast installation around copper tubing and fittings',
      'Customisable print and colour for system identification',
      'Suited to HVAC, construction, industrial, and automotive AC systems',
    ],
    applicationSlugs: ['insulation', 'construction', 'automotive'],
    image: '/products/insulated-foam-tube/AC-pipe-7-800x630.jpg',
    gallery: [
      '/products/insulated-foam-tube/AC-pipe-1.jpg',
      '/products/insulated-foam-tube/AC-pipe-2.jpg',
      '/products/insulated-foam-tube/AC-pipe-4.jpg',
      '/products/insulated-foam-tube/AC-pipe-5.jpg',
      '/products/insulated-foam-tube/AC-pipe-6.jpg',
      '/products/insulated-foam-tube/air-conditioner-pipe-foam-1-800x630.webp',
    ],
  },
  {
    id: 'p202',
    name: 'IXPE Foam',
    slug: 'ixpe-foam',
    category: 'insulation-thermal',
    shortDescription:
      'Electron-beam cross-linked polyethylene foam with a finer cell structure and smoother surface than chemically cross-linked grades.',
    description:
      'IXPE foam is produced by irradiating an LDPE sheet with an electron beam before foaming. The physical crosslink network gives a finer, more uniform cell structure, a smoother surface finish, and improved tensile and tear strength compared with chemically cross-linked XPE. It is waterproof and moisture-proof, dimensionally stable, easy to laminate, and accepts adhesives cleanly, which makes it the preferred grade for thin sheets, flooring underlayment, and any application that needs a clean, consistent surface for downstream converting.',
    specs: [
      { label: 'Base polymer', value: 'LDPE, electron-beam cross-linked' },
      { label: 'Cell structure', value: 'Fine closed cell' },
      { label: 'Density', value: '25 to 330 kg/m³' },
      { label: 'Thickness', value: '0.15 to 15 mm single layer, up to 80 mm laminated' },
      { label: 'Width', value: '600 to 2400 mm' },
      { label: 'Shore hardness', value: '13 to 70' },
      { label: 'Thermal conductivity', value: '0.038 to 0.095 W/m·K' },
      { label: 'Working temperature', value: '-40 °C to 80 °C (120 °C on special grades)' },
      { label: 'Colours', value: 'Black, white, grey, custom' },
    ],
    features: [
      'Finer, more uniform cell structure than chemically cross-linked grades',
      'Smooth surface suited to lamination and adhesive backing',
      'Improved tensile and tear strength at low gauges',
      'Available in flame-retardant and conductive variants',
      'Consistent gauge tolerance across wide rolls',
    ],
    applicationSlugs: ['construction', 'insulation', 'automotive', 'sports', 'foam-tape', 'packaging-oem'],
    image: '/foams/IXPE-foam/ixpe-foam-e1626160053291.jpg',
    gallery: [
      '/foams/IXPE-foam/IXPE00_22_001_0018-1.jpg',
      '/foams/IXPE-foam/IXPE00_22_001_0018-4.jpg',
      '/foams/IXPE-foam/IXPE00_22_001_0018-5.jpg',
    ],
  },
  {
    id: 'p203',
    name: 'Ultra Thin IXPE Foam',
    slug: 'ultra-thin-ixpe-foam',
    category: 'insulation-thermal',
    shortDescription:
      'IXPE film as thin as 0.15 mm, engineered for adhesive tapes, consumer electronics, and medical converting.',
    description:
      'Ultra Thin IXPE is the same electron-beam cross-linked polyethylene chemistry as our standard IXPE, processed down to film gauges as thin as 0.15 mm. At these thicknesses the foam behaves as a soft, conformable membrane that is waterproof, moisture-proof, and shock absorbing while remaining die-cuttable into precise shapes. It is aging and chemical-corrosion resistant, takes adhesives cleanly, and is widely used as the carrier layer inside foam tapes and as a thin gasket between display, battery, and PCB assemblies.',
    specs: [
      { label: 'Base polymer', value: 'LDPE, electron-beam cross-linked' },
      { label: 'Cell structure', value: 'Fine closed cell' },
      { label: 'Density', value: '25 to 330 kg/m³' },
      { label: 'Foaming ratio (Times)', value: '2 to 40' },
      { label: 'Film thickness', value: '0.15, 0.2, 0.3 mm (down to 0.1 mm on request)' },
      { label: 'Foam thickness', value: '0.5 to 3 mm' },
      { label: 'Width', value: '600 to 2400 mm' },
      { label: 'Shore hardness', value: '15 to 65° (≤ 3 mm)' },
      { label: 'Thermal conductivity', value: '0.040 to 0.095 W/m·K' },
      { label: 'Working temperature', value: '-40 °C to +80 °C (up to 120 °C on special grades)' },
      { label: 'Function', value: 'Thermal insulation, waterproof, sound insulation, shock absorption, thermal forming, conductive / anti-static variants' },
      { label: 'Certifications', value: 'SGS, CE, REACH, UL' },
    ],
    parameterTable: {
      title: 'Ultra Thin IXPE Foam Technical Parameters by Foaming Ratio',
      caption: 'TD: Transverse direction. MD: Machine direction. Shore hardness band depends on sheet thickness (above and below 3 mm).',
      headers: ['5×', '8×', '10×', '15×', '20×', '25×', '30×', '35×'],
      rows: [
        { label: 'Density (kg/m³)', values: ['200 ± 30', '125 ± 15', '100 ± 10', '66.7 ± 8', '50 ± 6', '40 ± 4', '33.3 ± 3', '28.6 ± 2'] },
        { label: 'Shore hardness ≥ 3 mm (°)', values: ['60–70', '50–60', '45–50', '35–45', '30–35', '25–30', '18–25', '13–18'] },
        { label: 'Shore hardness < 3 mm (°)', values: ['55–65', '45–55', '35–45', '25–35', '20–25', '20–25', '15–20', '15–20'] },
        { label: 'Tensile strength TD (MPa)', values: ['≥1.3', '≥0.9', '≥0.7', '≥0.5', '≥0.4', '≥0.3', '≥0.2', '≥0.15'] },
        { label: 'Tensile strength MD (MPa)', values: ['≥1.5', '≥1.0', '≥0.8', '≥0.6', '≥0.5', '≥0.4', '≥0.25', '≥0.2'] },
        { label: 'Elongation TD (%)', values: ['≥200', '≥150', '≥130', '≥130', '≥130', '≥110', '≥110', '≥100'] },
        { label: 'Elongation MD (%)', values: ['≤220', '≥170', '≥150', '≥150', '≥150', '≥120', '≥120', '≥110'] },
        { label: 'Tearing strength TD (kN/m)', values: ['≥9', '≥8', '≥6', '≥4', '≥2.5', '≥2', '≥1.5', '≥1.3'] },
        { label: 'Tearing strength MD (kN/m)', values: ['≥9', '≥8', '≥6', '≥4', '≥2.5', '≥2', '≥1.2', '≥1.2'] },
        { label: 'Compressed distortions @ 23°C ±2°C, 22h (%)', values: ['≤2', '≤3', '≤5', '≤7', '≤8', '≤9', '≤10', '≤11'] },
        { label: 'Dimension change TD @ 70°C ±2°C, 22h (%)', values: ['≤-4', '≤-4', '≤-4', '≤-4', '≤-6', '≤-6', '≤-6', '≤-6'] },
        { label: 'Dimension change MD @ 70°C ±2°C, 22h (%)', values: ['≤-6', '≤-6', '≤-6', '≤-6', '≤-8', '≤-8', '≤-8', '≤-8'] },
        { label: 'Water absorption @ 23°C ±2°C, 24h (g/cm²)', values: ['≤0.02', '≤0.02', '≤0.03', '≤0.03', '≤0.04', '≤0.04', '≤0.05', '≤0.05'] },
        { label: 'Thermal conductivity (W/m·K)', values: ['≤0.095', '≤0.084', '≤0.073', '≤0.065', '≤0.055', '≤0.049', '≤0.045', '≤0.040'] },
      ],
    },
    features: [
      'Ultra-thin gauges from 0.15 mm with consistent tolerance',
      'High closed-cell content keeps adhesive on the surface',
      'Conformable and easily die-cut into complex shapes',
      'Available in flame-retardant (UL 94 HF-1), anti-static, and antibacterial variants',
      'Compatible with acrylic, rubber, and silicone PSAs',
    ],
    applicationSlugs: ['foam-tape', 'packaging-oem', 'insulation'],
    image: '/foams/ultra-thin-IXPE-foam/ixpe-thin-sheet-495x400.jpg',
    gallery: [
      '/foams/ultra-thin-IXPE-foam/thin-foam-sheet.jpg',
      '/foams/ultra-thin-IXPE-foam/black-foam-roll.jpg',
      '/foams/ultra-thin-IXPE-foam/1.5mm-foam-e1626164307243.jpg',
      '/foams/ultra-thin-IXPE-foam/0.5mm-foam-e1626164214999.jpg',
      '/foams/ultra-thin-IXPE-foam/0.4mm-foam-e1626226481171.jpg',
    ],
  },
  {
    id: 'p204',
    name: 'Thermal & Duct Insulation Foam',
    slug: 'thermal-duct-insulation-foam',
    category: 'insulation-thermal',
    shortDescription:
      'Foil-faced XPE or IXPE foam for building thermal insulation and HVAC duct wrapping, with self-adhesive variants for sheet metal ductwork.',
    description:
      'Our combined thermal and duct insulation foam pairs a closed-cell XPE or IXPE core with a reflective aluminium foil facing on one or both sides, available with a pressure-sensitive adhesive backing for direct application onto sheet metal HVAC ducts. The core blocks conductive and convective heat transfer while the foil reflects up to 97 percent of radiant heat, giving a thin, flexible insulation layer that also serves as a vapour barrier, controls surface condensation, and dampens duct-borne noise. The same construction works for over-deck and under-deck roof insulation, wall and partition insulation in industrial sheds and warehouses, pre-engineered building envelopes, and chilled or hot water pipe cladding. Class A and Class B fire ratings are available, the material is dust-free, fibre-free, and odourless, and self-adhesive variants cut single-step installation time on duct runs.',
    specs: [
      { label: 'Construction', value: 'XPE or IXPE core with aluminium foil facing; optional PSA backing for ducts' },
      { label: 'Radiant reflectance', value: 'Up to 95 percent' },
      { label: 'Density', value: '28 to 300 kg/m³ (standard 33.3 ± 3)' },
      { label: 'Thickness', value: '1 to 15 mm single layer, up to 60 mm laminated' },
      { label: 'Width', value: '1.0 to 1.6 m' },
      { label: 'Length', value: '15 to 50 m per roll' },
      { label: 'Service temperature', value: 'Up to 80 °C' },
      { label: 'Fire rating', value: 'Class A and Class B available' },
      { label: 'Colours', value: 'Grey, black, white core; foil or coated foil facing' },
    ],
    features: [
      'High radiant heat reflectance from foil facing',
      'Closed-cell core blocks conductive and convective heat transfer',
      'Optional self-adhesive backing for fast single-step duct installation',
      'Acts as a vapour and moisture barrier, prevents condensation and mould',
      'Reduces duct-borne noise and rumble',
      'Dust-free, fibre-free, odourless, and easy to cut',
    ],
    applicationSlugs: ['insulation', 'construction'],
    image: '/foams/thermal-insulation-foam/Double-foil-foam-6.jpg',
    gallery: [
      '/foams/thermal-insulation-foam/Double-foil-foam-2.jpg',
      '/foams/thermal-insulation-foam/Double-foil-foam-3.jpg',
      '/foams/thermal-insulation-foam/Double-foil-foam-4.jpg',
      '/foams/thermal-insulation-foam/Double-foil-foam-5-800x630.jpg',
      '/foams/thermal-insulation-foam/Double-foil-foam-1.jpg',
      '/foams/duct-insulation-foam/thermal-insulation-foam-845x684.jpg',
      '/foams/duct-insulation-foam/Duct-Insulation-foam-2.jpg',
      '/foams/duct-insulation-foam/Duct-Insulation-foam-3.jpg',
      '/foams/duct-insulation-foam/Duct-Insulation-foam-1.jpg',
      '/foams/duct-insulation-foam/cell-foam4.jpg',
      '/foams/duct-insulation-foam/cell-foam5.jpg',
    ],
  },
  {
    id: 'p205',
    name: 'Pipe Insulation Foam',
    slug: 'pipe-insulation-foam',
    category: 'insulation-thermal',
    shortDescription:
      'Pre-formed XLPE foam tubes for refrigeration, air-conditioning, and hot and cold water piping.',
    description:
      'Pipe insulation foam is a pre-formed cross-linked polyethylene tube sized to fit standard refrigerant, water, and air-conditioning lines. The closed-cell wall is waterproof and acts as its own vapour barrier, so chilled lines stay dry on the outside and hot lines stay hot down the run, with low thermal conductivity holding losses to a minimum. Tubes are light, soft, dust-free, easy to cut and install, and odourless. They are available with a longitudinal slit for retrofit and can be supplied with an aluminium foil jacket where radiant heat or UV exposure is a concern.',
    specs: [
      { label: 'Construction', value: 'XLPE foam tube, optional aluminium foil jacket' },
      { label: 'Density', value: '28 to 300 kg/m³ (standard 33.3 ± 3)' },
      { label: 'Wall thickness', value: '10, 15, 20, 25, 30, 35, 40, 50 mm' },
      { label: 'Pipe ID range', value: '6.3 to 88.9 mm' },
      { label: 'Working temperature', value: '-40 °C to 80 °C' },
      { label: 'Fire rating', value: 'Class A and Class B available' },
      { label: 'Length', value: 'Cut to customer requirement' },
      { label: 'Colours', value: 'Grey, black, white' },
    ],
    features: [
      'Sized to standard copper and steel pipe diameters',
      'Closed-cell wall acts as built-in vapour barrier',
      'Available with self-seal longitudinal slit for retrofit',
      'Optional foil jacket for UV and radiant heat exposure',
      'Low thermal conductivity reduces energy loss across the run',
    ],
    applicationSlugs: ['insulation'],
    image: '/foams/pipe-insulation/paramount-xlpe-Insulation-pipe.jpg',
    gallery: [
      '/foams/pipe-insulation/xlpe-Pipe-insulation-1.jpg',
      '/foams/pipe-insulation/xlpe-Pipe-insulation-2.jpg',
      '/foams/pipe-insulation/xlpe-Pipe-insulation-3-845x684.webp',
      '/foams/pipe-insulation/xlpe-Pipe-insulation-4.jpg',
      '/foams/pipe-insulation/xlpe-Pipe-insulation-5.jpg',
    ],
  },
  {
    id: 'p206',
    name: 'Open Cell Polyolefin Foam',
    slug: 'open-cell-foam',
    category: 'insulation-thermal',
    shortDescription:
      'Lightweight open-cell polyolefin foam engineered for sound absorption and NVH control in HVAC, transit, and electronics.',
    description:
      'Open cell polyolefin foam is a low-density cross-linked polyethylene with an interconnected cell structure that traps and dissipates sound energy. Unlike closed-cell foams that reflect sound, the porous network absorbs it across a broad frequency range, which makes this grade the preferred acoustic liner in HVAC plenums, high-speed train interiors, and electronic enclosures. It is lightweight, eco-friendly, chemical-corrosion resistant, low in thermal conductivity, laminatable, and die-cuttable, and it carries a UL 94 HF-1 flame rating for use in regulated environments.',
    specs: [
      { label: 'Base polymer', value: 'LDPE, cross-linked, open cell' },
      { label: 'Density', value: '25 to 33 kg/m³ (GB/T 6343-2009)' },
      { label: 'Thickness', value: '4 to 10 mm single layer, up to 100 mm multilayer' },
      { label: 'Width', value: '600 to 1800 mm, custom on request' },
      { label: 'Shore hardness', value: '12 to 25°' },
      { label: 'Thermal conductivity', value: '0.038 to 0.045 W/m·K (GB/T 10294-2008, ≤ 0.04)' },
      { label: 'Working temperature', value: '-50 °C to +80 °C' },
      { label: 'Peel strength', value: '0.56 kN/m (GB/T 7122-1996)' },
      { label: 'Sound absorption coefficient', value: '0.6 (GB/T 20247-2006)' },
      { label: 'Flame retardant grade', value: 'UL 94 HF-1 (GB/T 8410-2006); EN 45545-2 HL2' },
      { label: 'Certifications', value: 'SGS, CE, REACH, RoHS' },
    ],
    features: [
      'High porosity for broadband sound absorption',
      'Very light weight at low density',
      'Low thermal conductivity for combined acoustic and thermal use',
      'Laminatable with foil, film, or fabric facings',
      'Die-cuttable into headliners, panels, and gaskets',
    ],
    applicationSlugs: ['insulation', 'automotive', 'construction', 'packaging-oem'],
    image: '/foams/open-cell-foam/open-cell-foam.jpg',
    gallery: [
      '/foams/open-cell-foam/open-cell-pe-foam-1.jpg',
      '/foams/open-cell-foam/open-cell-pe-foam-2-1-495x400.jpg',
      '/foams/open-cell-foam/open-cell-pe-foam-3-1.webp',
      '/foams/open-cell-foam/open-cell-pe-foam-blue-1.jpg',
      '/foams/open-cell-foam/open-cell-pe-foam-blue-2.jpg',
    ],
  },
  {
    id: 'p207',
    name: 'Oxide-Acetete Foam',
    slug: 'oxide-acetete-foam',
    category: 'insulation-thermal',
    shortDescription:
      'Soft, flame-retardant insulation foam blending the mechanical strength of XLPE with the softness of nitrile rubber, for hot and chilled water piping, HVAC ducting, glass spandrel, and under-deck roofing.',
    description:
      'Oxide-acetete foam is specially developed for extra softness, high flame retardance, and weather resistance. The blend combines the mechanical strength of XLPE with the softness of nitrile rubber, producing a closed-cell, soft, and flexible insulation that performs as both a thermal and an acoustic barrier across a wide service window from -40 to +120 °C. It is UV resistant, naturally resists fungal, bacterial, and mould growth, and meets stringent fire-safety standards including BS 476 Part 7 Class 1 surface spread of flame, BS 476 Part 6 Class O fire propagation, and the IMO MSC 307(88) smoke and toxicity index. Typical applications include hot and cold chilled water piping, HVAC ducting, glass spandrel insulation, and under-deck RCC and metallic roofing.',
    specs: [
      { label: 'Material', value: 'Oxide-acetete foam (XLPE + nitrile rubber blend)' },
      { label: 'Physical appearance', value: 'Soft and flexible' },
      { label: 'Colour', value: 'Black' },
      { label: 'Density', value: '30 ± 3 kg/m³' },
      { label: 'Service temperature', value: '-40 °C to +120 °C' },
      { label: 'Thermal conductivity', value: '0.032 W/m·K at 23 °C (IS 3346/1980)' },
      { label: 'Surface spread of flame', value: 'Class 1 (BS 476 Part 7)' },
      { label: 'Fire propagation index', value: 'Class O (BS 476 Part 6)' },
      { label: 'Smoke and toxicity index', value: 'Passed (IMO MSC 307(88) 2010, Annex 1, Part 2)' },
      { label: 'UV resistance', value: 'Negative impact, bare foam is UV resistant' },
      { label: 'Fungal resistance', value: 'Negative, no growth (ASTM G-21)' },
      { label: 'Bacterial resistance', value: 'Negative, no growth (ASTM G-22)' },
      { label: 'Mould growth', value: 'Negative, no growth (IS 3144:1992)' },
      { label: 'Water absorption', value: '0.0007 g/cm² (JIS K6767-1999)' },
      { label: 'Water vapour transmission', value: '1.51 × 10⁻⁴ (ASTM E96-2022, 23 °C and 50% RH, 30 days)' },
      { label: 'CFC / HCFC', value: 'Free' },
      { label: 'RoHS', value: 'Passed (lead, cadmium, mercury, hexavalent chromium, PBB, PBDE, DEHP, BBP, DBP, DIBP)' },
    ],
    features: [
      'Soft and flexible, retains mechanical strength of XLPE',
      'Wide service window from -40 °C to +120 °C',
      'BS 476 Part 7 Class 1 and BS 476 Part 6 Class O fire ratings',
      'Marine-grade smoke and toxicity performance (IMO MSC 307(88))',
      'Naturally resistant to fungus, bacteria, and mould',
      'UV resistant in bare-foam form, suitable for exposed runs',
      'CFC and HCFC free, RoHS compliant',
    ],
    applicationSlugs: ['insulation', 'construction'],
    image: '/foams/oxide-acetota-foam/oxide-acetate-duct-and-pipe-insulation-sheet.jpg',
    gallery: [
      '/foams/oxide-acetota-foam/acco-isolate-insulation-sheet.jpg',
    ],
  },

  // ── Sports & Fitness ──────────────────────────────────────────────────────
  {
    id: 'p103',
    name: 'Camping Mat',
    slug: 'camping-mat',
    category: 'sports-fitness',
    shortDescription:
      'Foldable IXPE/XPE foam mat with aluminium film backing: lightweight, waterproof, and thermally insulating for outdoor use.',
    description:
      'Our camping mat is a foldable waterproof foam mat built for the outdoors. The closed-cell foam blocks ground temperature and resists moisture, while the aluminium film backing reflects radiant heat back to the user. The egg-slot folding pattern improves air circulation between body and mat, and the compact folded size makes it easy to carry on hikes, beach trips, or to and from yoga class. The material stays flexible down to -50°C and is non-toxic and non-absorbent.',
    specs: [
      { label: 'Material', value: 'IXPE or XPE Foam with Aluminium Film Backing' },
      { label: 'Expanded Size', value: '183cm × 56cm × 1.8cm (72" × 22")' },
      { label: 'Folded Size', value: '56cm × 14cm × 14cm (22" × 5" × 5.5")' },
      { label: 'Weight', value: '420g (14 oz)' },
      { label: 'Low Temperature Limit', value: '-50°C (retains physical properties)' },
      { label: 'Colours', value: 'Customisable, two-tone designs available' },
    ],
    features: [
      'Thermal insulation and moisture prevention from cold or damp ground',
      'Non-toxic, closed-pore foam, does not absorb water',
      'Lightweight folding design with egg-slot pattern for air flow',
      'Aluminium film backing reflects body heat',
      'Maintains performance at temperatures as low as -50°C',
      'Easy to wipe clean after outdoor use',
    ],
    applicationSlugs: ['sports'],
    image: '/products/camping-mat/paramount-camping-mat.jpg',
    gallery: [
      '/products/camping-mat/camping-mat-9.jpg',
      '/products/camping-mat/camping-mat-6.jpg',
      '/products/camping-mat/camping-mat-12.jpg',
      '/products/camping-mat/camping-mat-2.jpg',
      '/products/camping-mat/camping-mat-3.jpg',
      '/products/camping-mat/camping-mat-4.jpg',
      '/products/camping-mat/camping-mat-5.jpg',
      '/products/camping-mat/camping-mat-7.jpg',
      '/products/camping-mat/camping-mat-8.jpg',
      '/products/camping-mat/camping-mat-11.jpg',
      '/products/camping-mat/camping-mat-13.jpg',
      '/products/camping-mat/camping-mat-14.jpg',
      '/products/camping-mat/camping-mat-15.jpg',
      '/products/camping-mat/camping-mat-16.jpg',
      '/products/camping-mat/camping-mat-10.jpg',
    ],
  },
  {
    id: 'p104',
    name: 'Floating Mat',
    slug: 'floating-mat',
    category: 'sports-fitness',
    shortDescription:
      'Three-layer ECO XPE foam water flotation pad with rolling pillow, anchor rope, and tear-proof construction.',
    description:
      'Our floating mat is a three-layer cross-linked polyethylene (ECO XPE) flotation pad engineered for water parks, lakes, pools, beaches, and open water. The tear-proof closed-cell foam does not absorb water and resists deformation, while the integrated rolling pillow provides head and neck support. Each mat ships with storage straps and a 3-metre tie-down rope for anchoring. Sizes range from single-person 1.8m mats up to 5.5m group mats for shared use.',
    specs: [
      { label: 'Material', value: 'ECO XPE Foam (3-layer tear-proof construction)' },
      { label: 'Thickness', value: '3.3cm' },
      { label: 'Single/Small Sizes', value: '1.8×0.6m, 1.8×0.9m, 2.2×0.9m, 2.6×0.9m' },
      { label: 'Multi-person Sizes', value: '2.2×1.8m, 2.4×1.8m, 2.7×1.8m, 3.5×1.8m, 5.5×1.8m' },
      { label: 'Colours', value: 'Customisable' },
      { label: 'Certifications', value: 'SGS, CE, REACH' },
      { label: 'Included Accessories', value: 'Storage straps + 3m anchor rope' },
    ],
    features: [
      'Three-layer XPE foam, tear-proof and dimensionally stable',
      'Non-toxic and odourless construction',
      'Integrated rolling pillow for neck and head support',
      'Anchor rope and storage straps included for portability',
      'Does not absorb water, easy to clean after use',
      'Suitable for water parks, lakes, pools, beaches, and ocean settings',
    ],
    applicationSlugs: ['sports' /*, 'wellness' DEACTIVATED 2026-05-17: not in cygtefa taxonomy */],
    image: '/products/floating-mat/41-845x684.jpg',
    gallery: [
      '/products/floating-mat/7-1.jpg',
      '/products/floating-mat/2213990271610-0-cib-1.jpg',
      '/products/floating-mat/2207841248049-0-cib-1.jpg',
      '/products/floating-mat/2213990271610-2-1.jpg',
      '/products/floating-mat/2213990271610-1.jpg',
      '/products/floating-mat/e61e6684-fbdc-4598-9d92-1.jpg',
      '/products/floating-mat/OsZvmU1NlQVOxhlr3-1.jpg',
    ],
  },
  {
    id: 'p105',
    name: 'Shock Pad',
    slug: 'shock-pad',
    category: 'sports-fitness',
    shortDescription:
      'Closed-cell chemically cross-linked XPE foam underlay for artificial turf: shock absorption, drainage, and long service life.',
    description:
      'Our shock pad is a chemically cross-linked polyethylene foam designed as the underlay for artificial turf installations. It combines low moisture permeability with high buoyancy, delivering reliable shock absorption and improved ball rebound on synthetic sports fields. The closed-cell structure is waterproof, resists mould and bacteria, and drains well between layers. Sheets can be sized to project dimensions to cut waste and installation time, and a standard field can typically be laid in a single day.',
    specs: [
      { label: 'Material', value: 'Chemical Cross-linked Polyethylene (XPE) Foam' },
      { label: 'Cell Structure', value: 'Closed-cell' },
      { label: 'Sizing', value: 'Customisable to field dimensions' },
      { label: 'Service Life', value: 'Extended; reusable across replacements' },
      { label: 'Installation Time', value: 'Standard field in approximately one day' },
    ],
    features: [
      'Superior shock absorption and consistent ball rebound',
      'Reduces injury severity from falls on artificial turf',
      'Closed-cell, waterproof, with excellent drainage',
      'Resistant to mould, rot, bacteria, and mildew',
      'Resists thermal expansion and cold shrinkage',
      'Lightweight, reusable, and weather resistant during install',
    ],
    applicationSlugs: ['sports'],
    image: '/products/shock-pad/Foam-Shock-pad.jpg',
    gallery: [
      '/products/shock-pad/Artificial-turf-shock-pad-1.jpg',
    ],
  },
  {
    id: 'p106',
    name: 'Pool Cover',
    slug: 'pool-cover',
    category: 'sports-fitness',
    shortDescription:
      'Three-layer XPE foam thermal blanket for swimming pools: reduces evaporation, retains heat, and blocks UV.',
    description:
      'Our pool cover is an XPE foam thermal blanket built to conserve heat, cut evaporation, and reduce chemical loss in swimming pools. The three-layer construction laminates cross-linked polyethylene foam with a PE coated fabric facing and a UV-stabilised outer surface. It is lightweight, anti-slip, and resistant to bacteria and fungus, and blocks debris from entering the water during non-use. Designed for outdoor operation across a -20°C to +40°C temperature window.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XPE) Foam with PE Coated Fabric' },
      { label: 'Thickness', value: '3mm or 7mm' },
      { label: 'Width', value: '1.5m' },
      { label: 'Standard Roll Length', value: '100m' },
      { label: 'Thermal Conductivity', value: '0.040 W/m·K' },
      { label: 'Operating Temperature', value: '-20°C to +40°C' },
      { label: 'Colour', value: 'Blue, Black, or Customised' },
    ],
    features: [
      'Cuts evaporation and indoor humidity from pool surfaces',
      'Retains heat for energy savings and lower chemical use',
      'UV stabilised with anti-aging and anti-corrosion treatment',
      'Water resistant, bacteria and fungus resistant',
      'Lightweight and easy to deploy or roll back',
      'Anti-slip surface keeps the cover in place',
    ],
    applicationSlugs: ['sports'],
    image: '/products/pool-mat/IMG_7372.jpg',
    gallery: [
      '/products/pool-mat/IMG_9560-1.jpg',
      '/products/pool-mat/P2.jpg',
      '/products/pool-mat/P6.jpg',
      '/products/pool-mat/p4-845x633.png',
      '/products/pool-mat/P4-1.jpg',
      '/products/pool-mat/p1-845x662.png',
      '/products/pool-mat/p3.png',
    ],
  },

  // ── Kids & Education ──────────────────────────────────────────────────────
  {
    id: 'p107',
    name: 'Play Mat',
    slug: 'play-mat',
    category: 'kids-education',
    shortDescription:
      'Foldable XPE foam play mat for babies and children: reversible cartoon prints, waterproof, tear-resistant, and BPA-free.',
    description:
      'Our XPE foam play mat is a foldable, lightweight floor mat designed for babies and toddlers. Premium XPE foam gives shock absorption and thermal insulation underfoot, and the PE film backing makes the surface waterproof and tear resistant. The mat folds in roughly three seconds for storage and reverses to show different cartoon illustrations on each side. Odourless, non-toxic, and certified to international toy safety standards, it suits home use, camping trips, and picnics.',
    specs: [
      { label: 'Material', value: 'Premium XPE Foam with PE Film Backing' },
      { label: 'Available sizes', value: '150×180cm, 150×200cm, 180×200cm' },
      { label: 'Thickness options', value: '0.8 cm, 1.0 cm, 1.5 cm, 2.0 cm' },
      { label: 'Folding storage time', value: 'Foldable in 3 seconds' },
      { label: 'Safety', value: 'Odourless, non-toxic, BPA-free' },
      { label: 'Certifications', value: 'EN71-1/2/3, ASTM F963, CPSIA' },
    ],
    parameterTable: {
      title: 'Play Mat Size and Thickness Options',
      caption: 'Folding mats pack flat in three seconds; rolling-up mats coil for compact transport. Custom design and size on request.',
      headers: ['Size (W × L)', 'Thickness'],
      rows: [
        { label: 'Folding mat', values: ['150 × 200 cm', '1.0 cm'] },
        { label: 'Folding mat', values: ['150 × 200 cm', '1.5 cm'] },
        { label: 'Folding mat', values: ['180 × 200 cm', '0.8 cm'] },
        { label: 'Folding mat', values: ['180 × 200 cm', '1.0 cm'] },
        { label: 'Folding mat', values: ['180 × 200 cm', '1.5 cm'] },
        { label: 'Rolling-up mat', values: ['150 × 150 cm', '1.0 cm'] },
        { label: 'Rolling-up mat', values: ['180 × 150 cm', '1.5 cm'] },
        { label: 'Rolling-up mat', values: ['180 × 150 cm', '2.0 cm'] },
        { label: 'Rolling-up mat', values: ['180 × 200 cm', '1.0 cm'] },
        { label: 'Rolling-up mat', values: ['180 × 200 cm', '1.5 cm'] },
        { label: 'Rolling-up mat', values: ['180 × 200 cm', '2.0 cm'] },
      ],
    },
    features: [
      'Foldable in 3 seconds for compact storage and travel',
      'Available as a foldable mat or a rolling-up mat',
      'Reversible design with cartoon illustrations on both sides',
      'Shock absorbing and thermally insulating',
      'Waterproof and tear resistant surface',
      'Non-toxic, odourless, BPA and phthalate free',
      'Suitable for kitchens, living rooms, bedrooms, camping, and picnics',
    ],
    applicationSlugs: [],
    image: '/products/play-mat/paramount-play-mat.jpg',
    gallery: [
      '/products/play-mat/play-mat-13.jpg',
      '/products/play-mat/play-mat-16.jpg',
      '/products/play-mat/play-mat-2.jpg',
      '/products/play-mat/play-mat-3.jpg',
      '/products/play-mat/play-mat-4.jpg',
      '/products/play-mat/play-mat-5.jpg',
      '/products/play-mat/play-mat-6.jpg',
      '/products/play-mat/play-mat-7.jpg',
      '/products/play-mat/play-mat-8.jpg',
      '/products/play-mat/play-mat-9.jpg',
      '/products/play-mat/play-mat-10.jpg',
      '/products/play-mat/play-mat-11.jpg',
      '/products/play-mat/play-mat-12.jpg',
      '/products/play-mat/play-mat-14.jpg',
      '/products/play-mat/play-mat-15.jpg',
    ],
  },

  /* ─────────────────────────────────────────────────────────────────────────
   * LEGACY CATALOGUE deactivated 2026-05-17 during cygtefa.com alignment.
   * Each entry below is preserved as an individual block-comment for
   * reference. Cross-linked polyolefin foam raw materials (XPE, IXPE, IXPP,
   * ESD, etc.) live separately on /foams via src/data/foams.ts.
   * ──────────────────────────────────────────────────────────────────────── */

  /* DEACTIVATED p011: Oxide-Acetate Foam (insulation-thermal)
     slug: acco-isolate-acoustic
     Premium oxide acetate acoustic insulation with NRC up to 0.86, Class O
     BS 476 Pt 6, used in HVAC ducts, D.G. rooms, theatres, and partitions. */

  /* DEACTIVATED p012: Thermo Isolate (insulation-thermal)
     slug: thermo-isolate
     High-performance XLPE thermal insulation foam for HVAC ducts, pipes,
     and cold-chain applications, 10mm-100mm, 0.033-0.038 W/m·K. */

  /* DEACTIVATED p013: XLPE/XPE Chemically Cross-linked Foam Sheets & Rolls
     slug: fr-xpe (insulation-thermal)
     Paramount FR-XPE fire-retardant chemically crosslinked closed-cell PE
     foam, Class O BS 476 Pt 6, used in HVAC, duct insulation, automotive,
     and PEB applications. */

  /* Not in official product list (already inactive)
     p014: Radiant Barrier Hybrid Reflective Insulation
     slug: reflective-insulation (insulation-thermal) */

  /* Not in official product list (already inactive)
     p015: Waterproofing Foam Sheet
     slug: waterproofing-foam-sheet (construction-waterproofing) */

  /* Not in official product list (already inactive)
     p016: Roofing Sheet
     slug: roofing-sheet (construction-waterproofing) */

  /* Not in official product list (already inactive)
     p017: Floor Underlayment
     slug: floor-underlayment (construction-waterproofing) */

  /* DEACTIVATED p001: Yoga Mat (sports-fitness)
     slug: yoga-mat
     Closed-cell XLPE yoga mat 4/6/8mm, 28-32 kg/m³, non-slip textured. */

  /* DEACTIVATED p002: Gym Mat (sports-fitness)
     slug: gym-mat
     Heavy-duty XLPE gym mat 10/15/20mm, 35-45 kg/m³, up to 500 kg/m². */

  /* DEACTIVATED p003: Wrestling Mat (sports-fitness)
     slug: wrestling-mat
     Competition-grade XLPE wrestling mat 30/40mm, UWW spec, PVC cover. */

  /* DEACTIVATED p004: Kabaddi Mat (sports-fitness)
     slug: kabaddi-mat
     Regulation AKFI-compliant kabaddi mat 13m × 10m, 20/25mm. */

  /* DEACTIVATED p005: Sports Flooring Mat (sports-fitness)
     slug: sports-flooring-mat
     Interlocking XLPE flooring tiles 100×100cm, 10/12/20mm. */

  /* DEACTIVATED p006: Yoga Block (sports-fitness)
     slug: yoga-block
     High-density XLPE yoga block 23×15×10cm, 55-65 kg/m³, bevelled edges. */

  /* DEACTIVATED p007: Yoga Roller (sports-fitness)
     slug: yoga-roller
     High-density XLPE foam roller 30cm × Ø15cm, 60-70 kg/m³. */

  /* DEACTIVATED p008: Cow Mat (agricultural)
     slug: cow-mat
     Anti-fatigue XLPE livestock mat 120×180cm, 15/20/25mm, 800 kg/m². */

  /* DEACTIVATED p009: Kids Puzzle Mat (kids-education)
     slug: kids-puzzle-mat
     Interlocking XLPE puzzle tiles 60×60cm, 10/12mm, phthalate-free. */

  /* DEACTIVATED p010: Puzzle Block (kids-education)
     slug: puzzle-block
     XLPE foam building blocks 10/15/20cm cubes, EN71 compliant. */

  /* DEACTIVATED p018: XLPE Foam Tubes for Insulation (insulation-thermal)
     slug: xpe-pipe-insulation
     Pre-formed FR-grade XLPE foam tubes, 6mm-114mm pipe range, Class 1. */

  /* Not in official product list (already inactive)
     p019: NBR Elastomeric Foam
     slug: nbr-elastomeric-foam (insulation-thermal) */

  /* DEACTIVATED p020: Acoustic Insulation (insulation-thermal)
     slug: acoustic-noise-barrier
     Flexible mass-loaded acoustic barrier, 1800-2100 kg/m³, STC 30 dB. */

  /* Not in official product list (already inactive)
     p021: Prothin Foam
     slug: prothin-foam (automotive-oem) */

  /* Not in official product list (already inactive)
     p022: ADHINS Contact Adhesive
     slug: adhins-contact-adhesive (adhesives-coatings) */

  /* Not in official product list (already inactive)
     p023: ADHINS UV Coat
     slug: adhins-uv-coat (adhesives-coatings) */

  /* Not in official product list (already inactive)
     p024: ADHINS Intumescent Fire Paint
     slug: adhins-fire-paint (adhesives-coatings) */

  /* Not in official product list (already inactive)
     p025: ADHINS Air-Seal Duct Sealant
     slug: adhins-duct-sealant (adhesives-coatings) */

  /* DEACTIVATED p026: Baby Playmat (kids-education)
     slug: baby-playmat
     Foldable non-toxic foam playmat 200×137cm, 10mm, BPA-free. */

  /* Not in official product list (already inactive)
     p027: Corrugated Asphalt Roofing Sheet
     slug: corrugated-asphalt-roofing-sheet (construction-waterproofing) */

  /* DEACTIVATED p028: IXPE Irradiation Crosslinked PE Foam Sheets & Rolls
     slug: ixpe-foam (insulation-thermal)
     Electron-beam crosslinked PE foam, 2-50mm, 20-100 kg/m³, -60 to +120°C.
     NOTE: now represented as a raw material on /foams (src/data/foams.ts). */

  // Full prior product data (descriptions, specs, features) is preserved in
  // git history; see commit ce8bdef and earlier for the previous catalogue.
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
