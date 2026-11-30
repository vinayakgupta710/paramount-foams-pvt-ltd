import { Product } from '@/types';

export const products: Product[] = [
  // ── Thermal & Sound Insulation ────────────────────────────────────────────
  {
    id: 'p201',
    // The name is the H1 and the anchor text of every card and footer link to
    // this page, so it carries the terms buyers type ("XPE insulation", "XLPE
    // insulation", "XLPE foam") rather than leading with the brand alone.
    name: 'Insulogy XPE/XLPE Foam Insulation',
    slug: 'xpe-foam',
    quickSpec: '25 to 120 kg/m³, 2 to 100 mm',
    seoTitle: 'XPE & XLPE Foam Insulation Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'What is the difference between XPE and XLPE foam?',
        answer:
          'They are the same material described two ways. XLPE is the general name for cross-linked polyethylene foam, and XPE is the chemically cross-linked route to it, where a cross-linking agent and a foaming agent are extruded and foamed continuously at high temperature. IXPE is the alternative route, cross-linked by electron beam instead of chemistry, which gives a finer cell and lets us go much thinner.',
      },
      {
        question: 'What density should I specify for my application?',
        answer:
          'Our XPE runs from 25 to 120 kg/m3, set by the foaming ratio. Lower densities around 28 to 33 kg/m3 give the softest hand and the best thermal numbers, down to 0.034 W/m.K, which suits duct wrap and under-deck insulation. Higher densities from 100 to 125 kg/m3 give tensile strength above 0.9 MPa and Shore hardness in the 50 to 60 range, which is what gasketing and structural cushioning need. Send us the duty and we will recommend the ratio.',
      },
      {
        question: 'What thickness and width can you supply?',
        answer:
          'Single layer runs 2 to 12 mm, and laminating takes that up to 100 mm. Maximum width is 1600 mm. Anything wider than a single web is produced as a laminated build-up.',
      },
      {
        question: 'Do you supply flame-retardant, ESD, or antibacterial grades?',
        answer:
          'Yes. Conductive, ESD, antibacterial, flame-retardant, and UV-resistant variants are all available on the same base foam. Tell us which standard you are being held to and we will quote the matching grade.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'XPE and XLPE foam insulation in sheets and rolls: closed-cell cross-linked polyethylene foam for thermal insulation, waterproofing, and sound control across HVAC, automotive, building and construction, and sports and leisure.',
    description:
      'Our flagship XPE and XLPE foam insulation is sold under Insulogy, the insulation brand of Paramount Foams, and made at our own plant in Sonipat. It is produced from low-density polyethylene resin with a cross-linking agent and a foaming agent, foamed continuously at high temperature for a uniform closed-cell structure. The result is chemically stable, odourless, and flexible, and resists decomposition over a long service life. In a single material it delivers thermal insulation, waterproofing, and sound control, along with shock absorption and thermal-forming capability, which is why it is specified across HVAC and air conditioning, automotive, defence, building and construction, sports and leisure, shoes, and mats.',
    specs: [
      { label: 'Product Name', value: 'Cross-linked polyethylene foam' },
      { label: 'Material', value: 'LDPE (low density polyethylene) and EVA' },
      { label: 'Density', value: '25 to 120 kg/m³' },
      { label: 'Ratio Times', value: '8 to 35' },
      { label: 'Thickness', value: '2 to 12 mm (single layer) to 100 mm (multilayer)' },
      { label: 'Width', value: '1600 mm maximum' },
      { label: 'Colour', value: 'Black, white, grey or customised' },
      { label: 'Shore hardness', value: '13 to 70° A' },
      { label: 'Thermal conductivity', value: '0.034 W/m·K' },
      { label: 'Working temperature', value: '-40 °C to +120 °C' },
      { label: 'Function', value: 'Thermal insulation, waterproof and sound insulation' },
      { label: 'Application', value: 'HVAC & air conditioner, automotive, defence, building and construction, sports & leisure, shoes, mats etc.' },
    ],
    parameterTable: {
      title: 'XPE Foam Technical Parameters by Foaming Ratio',
      caption: 'TD: Transverse direction. MD: Machine direction. Foaming ratio (×) drives the density/hardness window.',
      headers: ['8×', '10×', '15×', '20×', '22×', '30×', '35×'],
      rows: [
        { label: 'Density (kg/m³)', values: ['125 ± 15', '100 ± 10', '66 ± 8', '50 ± 6', '40 ± 4', '33 ± 3', '28 ± 2'] },
        { label: 'Shore hardness (°)', values: ['50–60', '45–50', '35–45', '30–35', '25–30', '18–25', '13–18'] },
        { label: 'Tensile strength TD (MPa)', values: ['≥0.9', '≥0.7', '≥0.5', '≥0.35', '≥0.3', '≥0.2', '≥0.15'] },
        { label: 'Tensile strength MD (MPa)', values: ['≥1.0', '≥0.8', '≥0.6', '≥0.38', '≥0.35', '≥0.25', '≥0.2'] },
        { label: 'Elongation TD (%)', values: ['≥125', '≥110', '≥100', '≥80', '≥80', '≥80', '≥70'] },
        { label: 'Elongation MD (%)', values: ['≥125', '≥120', '≥110', '≥90', '≥90', '≥90', '≥80'] },
        { label: 'Tearing strength TD (kN/m)', values: ['≥8', '≥6', '≥4', '≥2.5', '≥2', '≥1.5', '≥1.3'] },
        { label: 'Tearing strength MD (kN/m)', values: ['≥8', '≥6', '≥4', '≥2.5', '≥2', '≥1.2', '≥1.2'] },
        { label: 'Compressed distortions @ 23°C ±2°C, 22h (%)', values: ['≥3', '≤5', '≤7', '≤8', '≤9', '≤10', '≤11'] },
        { label: 'Dimension change TD @ 70°C ±2°C, 22h (%)', values: ['≥-4', '≤-4', '≤-4', '≤-6', '≤-6', '≤-6', '≤-6'] },
        { label: 'Dimension change MD @ 70°C ±2°C, 22h (%)', values: ['≤-6', '≤-6', '≤-6', '≤-8', '≤-8', '≤-8', '≤-8'] },
        { label: 'Water absorption @ 23°C ±2°C, 24h (g/cm²)', values: ['≤0.02', '≤0.03', '≤0.03', '≤0.04', '≤0.04', '≤0.05', '≤0.05'] },
        { label: 'Thermal conductivity (W/m·K)', values: ['≤0.084', '≤0.073', '≤0.065', '≤0.055', '≤0.049', '≤0.035', '≤0.034'] },
      ],
    },
    features: [
      'Uniform closed-cell structure with very low water uptake',
      'Wide density range tunable for cushioning or structural use',
      'Good thermoforming and die-cutting behaviour',
      'Chemically stable, odourless, and weather resistant',
      'Available in conductive, ESD, antibacterial, FR, and UV-resistant variants',
    ],
    applicationSlugs: ['hvac', 'automotive', 'construction', 'sports', 'foam-tape', 'packaging-oem'],
    keywords: [
      'Insulogy XPE',
      'Insulogy XLPE',
      'Insulogy by Paramount XPE/XLPE',
      'XPE insulation',
      'XLPE insulation',
      'XPE foam',
      'XLPE foam',
      'closed-cell PE foam',
      'chemically cross-linked polyethylene foam',
      'XPE foam roll',
      'XLPE foam sheet',
      'thermal insulation foam',
      'acoustic insulation foam',
      'waterproofing foam',
      'HVAC insulation foam',
    ],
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
    id: 'p102',
    name: 'XPE/XLPE Foam Tube for Insulation',
    slug: 'xpe-foam-tube-for-insulation',
    quickSpec: '3 to 35 mm wall, Class O',
    seoTitle: 'XPE Foam Pipe Insulation Tubes, India | Paramount Foams',
    faqs: [
      {
        question: 'What insulation thickness is available on the foam tube?',
        answer:
          '3 mm to 35 mm, in lengths from 2 m and cut to whatever the job requires.',
      },
      {
        question: 'What facings can the tube be supplied with?',
        answer:
          'XPE/XLPE foam laminated with a UV barrier film, metallised film, aluminium foil, or Alupet. The facing is chosen by where the run sits: foil for radiant heat and vapour, UV barrier film for exposed outdoor runs.',
      },
      {
        question: 'Does it meet fire safety requirements for building services?',
        answer:
          'Yes. Class 1 surface spread of flame to BS 476 Part 7 and Class O fire propagation to BS 476 Part 6, with an oxygen index of 27.7 percent to ASTM D 2863. It is RoHS compliant and contains zero CFCs and HCFCs.',
      },
      {
        question: 'How well does it resist condensation?',
        answer:
          'Water vapour resistance factor is 12805, which is high enough for chilled water and refrigerant lines where stopping vapour drive is the whole point. Thermal conductivity is 0.0314 W/m.K at 23 degrees C.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'Flexible closed-cell PE foam pipe insulation with a corrugated XPE/XLPE outer skin, engineered for AC, HVAC, and industrial water lines.',
    description:
      'Our XPE/XLPE foam tube for insulation is a closed-cell cross-linked polyethylene sleeve engineered for air-conditioning systems, water piping, HVAC ductwork, and automotive AC lines. It pairs an EPE and XPE/XLPE foam core with a corrugated XPE/XLPE outer skin for abrasion resistance and easy handling, and is Class B1 fire rated, anti-UV, and heat resistant, with optional custom printing for system identification. We supply it in continuous lengths to suit any project, from a single coil through to bulk reels.',
    specs: [
      { label: 'Material', value: 'XPE/XLPE Foam Laminated with UV Barrier Film/Met Foil/Alu Foil/Alupet Foil' },
      { label: 'Insulation Thickness', value: '3mm – 35mm' },
      { label: 'Length', value: '2m to customer requirements' },
      { label: 'Foam Colours', value: 'Grey, White, or can be customised' },
      { label: 'Density', value: '30 ± 3 kg/m³' },
      { label: 'Working temperature', value: '-40 °C to +115 °C' },
      { label: 'Thermal conductivity', value: '0.0314 W/m·K at 23 °C; 0.034 W/m·K at 40 °C' },
      { label: 'Water vapour resistance (μ)', value: '12805' },
      { label: 'Oxygen index', value: '27.7% (ASTM D 2863)' },
      { label: 'Fire rating', value: 'Class 1 as per BS476 Part-7; Class O as per BS476 Part 6' },
      { label: 'RoHS', value: 'Passed (Directive 2002/95/EC)' },
      { label: 'CFC / HCFC', value: 'Zero' },
    ],
    features: [
      'Low thermal conductivity and very low water absorption',
      'Soundproofing and noise dampening properties',
      'Anti-UV and heat resistant outer skin',
      'Simple, fast installation around copper tubing and fittings',
      'Customisable print and colour for system identification',
      'Suited to HVAC, construction, industrial, and automotive AC systems',
    ],
    applicationSlugs: ['hvac', 'construction', 'automotive'],
    keywords: [
      'IXPE foam tube',
      'AC pipe insulation',
      'air conditioner pipe insulation foam',
      'HVAC pipe insulation',
      'copper tube insulation',
      'PE foam pipe insulation',
      'corrugated IXPE tube',
      'refrigerant pipe insulation',
      'AC copper pipe insulation sleeve',
    ],
    image: '/solutions/ixpe-foam-tube-for-insulation/AC-pipe-7-800x630.jpg',
    gallery: [
      '/solutions/ixpe-foam-tube-for-insulation/AC-pipe-1.jpg',
      '/solutions/ixpe-foam-tube-for-insulation/AC-pipe-2.jpg',
      '/solutions/ixpe-foam-tube-for-insulation/AC-pipe-4.jpg',
      '/solutions/ixpe-foam-tube-for-insulation/AC-pipe-5.jpg',
      '/solutions/ixpe-foam-tube-for-insulation/AC-pipe-6.jpg',
      '/solutions/ixpe-foam-tube-for-insulation/air-conditioner-pipe-foam-1-800x630.webp',
    ],
  },
  {
    id: 'p202',
    name: 'IXPE Foam',
    slug: 'ixpe-foam',
    quickSpec: 'From 0.15 mm, up to 2400 mm wide',
    seoTitle: 'IXPE Foam Manufacturer in India | Paramount Foams',
    faqs: [
      {
        question: 'How thin can IXPE foam be made?',
        answer:
          'Down to 0.15 mm single layer. Electron-beam cross-linking produces a much finer, more uniform cell than the chemical route, which is what makes that thickness possible while keeping the sheet die-cuttable and dimensionally stable.',
      },
      {
        question: 'What is the widest roll you produce?',
        answer:
          '600 to 2400 mm. The wide end matters for automotive headliners and large-format laminating, where a seam in the middle of the part is not acceptable.',
      },
      {
        question: 'What service temperature does IXPE tolerate?',
        answer:
          'Standard grades run -40 to 80 degrees C. Special grades extend to 120 degrees C. Confirm the peak temperature with us before specifying, since the top of that window depends on the grade and on how long the exposure lasts.',
      },
      {
        question: 'Why choose IXPE over chemically cross-linked XPE?',
        answer:
          'Choose IXPE when you need thin gauge, a fine surface finish, tight thickness tolerance, or a wide roll. Choose XPE when you need thick sections, the widest density range, or the lowest cost per square metre. For most thermal insulation work XPE is the right answer; for automotive interiors and precision die-cut parts, IXPE usually is.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'Electron-beam cross-linked polyethylene foam engineered for a finer cell structure and smoother surface than chemically cross-linked grades.',
    description:
      'IXPE foam is produced by irradiating an LDPE sheet with an electron beam before foaming. This physical cross-link network produces a finer, more uniform cell structure, a smoother surface, and higher tensile and tear strength than chemically cross-linked XPE. It is waterproof and moisture-proof, dimensionally stable, easy to laminate, and accepts adhesives cleanly, which makes it the preferred grade for thin sheets, flooring underlayment, and any job that needs a clean, consistent surface for downstream converting.',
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
    applicationSlugs: ['construction', 'hvac', 'automotive', 'sports', 'foam-tape', 'packaging-oem'],
    keywords: [
      'IXPE foam',
      'irradiation cross-linked polyethylene foam',
      'electron-beam cross-linked foam',
      'IXPE foam sheet',
      'IXPE foam roll',
      'fine-cell PE foam',
      'flooring underlayment foam',
      'laminating foam',
    ],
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
    quickSpec: '0.8 to 3 mm tape and gasket carrier',
    seoTitle: 'Ultra Thin IXPE Foam Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'How thin is ultra thin IXPE foam?',
        answer:
          '0.8 to 3 mm, at densities from 25 to 200 kg/m3 and foaming ratios of 5 to 35. Maximum width is 1500 mm.',
      },
      {
        question: 'What is it typically used for?',
        answer:
          'Applications where a conventional foam is simply too thick to fit: adhesive tape carriers, thin gaskets, display and electronics cushioning, automotive trim, and laminating onto fabric or film where the foam must add cushioning without adding bulk.',
      },
      {
        question: 'Can it be laminated or die-cut?',
        answer:
          'Yes. The fine, uniform closed-cell structure from electron-beam cross-linking is what makes clean die-cutting possible at this gauge, and the sheet laminates to films, foils, and fabrics.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'IXPE film is engineered for adhesive tapes, consumer electronics, and medical converting.',
    description:
      'Ultra Thin IXPE uses the same electron-beam cross-linked polyethylene chemistry as our standard IXPE, processed down to film gauges. At these thicknesses the foam behaves as a soft, conformable membrane that stays waterproof, moisture-proof, and shock absorbing while die-cutting cleanly into precise shapes. It resists ageing and chemical corrosion, takes adhesives cleanly, and is widely used as the carrier layer inside foam tapes and as a thin gasket between display, battery, and PCB assemblies.',
    specs: [
      { label: 'Base polymer', value: 'Irradiated Cross linked Polyethylene Foam' },
      { label: 'Density', value: '25 to 200 kg/m³' },
      { label: 'Foaming ratio (Times)', value: '5 to 35' },
      { label: 'Foam thickness', value: '0.8 to 3 mm' },
      { label: 'Width', value: 'Maximum 1500 mm' },
      { label: 'Thermal conductivity', value: '0.033 W/m·K' },
      { label: 'Working temperature', value: '-40 °C to +120 °C' },
    ],
    parameterTable: {
      title: 'Ultra Thin IXPE Foam Technical Parameters by Foaming Ratio',
      caption: 'TD: Transverse direction. MD: Machine direction. Shore hardness band depends on sheet thickness (above and below 3 mm).',
      headers: ['5×', '8×', '10×', '15×', '20×', '25×', '30×', '35×'],
      rows: [
        { label: 'Density (kg/m³)', values: ['200 ± 30', '125 ± 15', '100 ± 10', '66.7 ± 8', '50 ± 6', '40 ± 4', '33.3 ± 3', '28.6 ± 2'] },
        { label: 'Shore hardness < 3 mm Thick', values: ['60–70', '50–60', '45–50', '35–45', '30–35', '25–30', '18–25', '13–18'] },
        { label: 'Shore hardness < 3 mm Thin', values: ['55–65', '45–55', '35–45', '25–35', '20–25', '20–25', '15–20', '15–20'] },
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
        { label: 'Thermal conductivity (W/m·K)', values: ['≤0.095', '≤0.084', '≤0.073', '≤0.065', '≤0.055', '≤0.049', '≤0.040', '≤0.033'] },
      ],
    },
    features: [
      'High closed-cell content keeps adhesive on the surface',
      'Conformable and easily die-cut into complex shapes',
      'Compatible with acrylic, rubber, and silicone PSAs',
      'Applications include foam tapes, under floor tiles, automative, defence and packaging',
    ],
    applicationSlugs: ['foam-tape', 'packaging-oem', 'hvac'],
    keywords: [
      'ultra thin IXPE foam',
      'thin IXPE film',
      '0.15mm IXPE foam',
      'thin PE foam sheet',
      'foam tape carrier',
      'die-cut foam gasket',
      'electronics foam gasket',
      'display and battery foam gasket',
    ],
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
    name: 'Roof Thermal Insulation/PEB Roof Insulation',
    slug: 'peb-roof-insulation-foam',
    quickSpec: 'Foil faced, up to 95% radiant reflectance',
    seoTitle: 'PEB Roof Insulation Foam, India | Paramount Foams',
    faqs: [
      {
        question: 'How much heat does foil-faced roof insulation actually reflect?',
        answer:
          'The aluminium foil facing reflects up to 95 percent of radiant heat. On a PEB or metal roof, radiant gain through the deck is the dominant load, which is why a reflective facing does more here than added thickness alone.',
      },
      {
        question: 'What thickness should I specify for a PEB roof?',
        answer:
          'Single layer runs 3 to 12 mm and laminated build-ups go to 100 mm. For most industrial sheds a 6 to 10 mm foil-faced sheet under the deck handles both the radiant load and the condensation risk. Send us the roof build-up and climate zone and we will size it.',
      },
      {
        question: 'Does it stop condensation on the underside of the roof?',
        answer:
          'That is one of its main jobs. The closed-cell core plus the foil facing forms a vapour barrier, so warm moist air inside the building does not reach the cold metal deck and drip back down.',
      },
      {
        question: 'What facings are available?',
        answer:
          'Aluminium foil, Alupet, and Metpet, over an XPE/XLPE core at 25 +/- 3 kg/m3. Colours are grey, black, white, or customised, in widths to 1500 mm.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'Foil-faced XPE or IXPE foam engineered for building thermal insulation and HVAC duct wrapping, with self-adhesive variants for sheet-metal ductwork.',
    description:
      'Our combined thermal and duct insulation foam is built around a closed-cell XPE/XLPE core with a reflective aluminium foil facing on one or both sides, available with a pressure-sensitive adhesive backing for direct application onto sheet-metal HVAC ducts. The core blocks conductive and convective heat transfer while the foil reflects up to 95 percent of radiant heat, giving a thin, flexible insulation layer that also serves as a vapour barrier, controls surface condensation, and dampens duct-borne noise. The same construction works for over-deck and under-deck roof insulation, wall and partition insulation in industrial sheds and warehouses, pre-engineered building envelopes, and chilled or hot water pipe cladding. The material is dust-free, fibre-free, and odourless, and self-adhesive variants cut single-step installation time on duct runs.',
    specs: [
      { label: 'Construction', value: 'XPE/XLPE core with aluminium foil/alupet foil & metpet foil' },
      { label: 'Radiant reflectance', value: 'Up to 95 percent' },
      { label: 'Density', value: '25 ± 3 kg/m³' },
      { label: 'Thickness', value: '3 to 12 mm single layer, up to 100 mm laminated' },
      { label: 'Width', value: 'Max 1500mm, can be customised' },
      { label: 'Colours', value: 'Grey, black, white or customised' },
    ],
    features: [
      'High radiant heat reflectance from foil facing',
      'Closed-cell core blocks conductive and convective heat transfer',
      'Optional self-adhesive backing for fast single-step duct installation',
      'Acts as a vapour and moisture barrier, prevents condensation and mould',
      'Reduces duct-borne noise and rumble',
      'Dust-free, fibre-free, odourless, and easy to cut',
    ],
    applicationSlugs: ['hvac', 'construction'],
    keywords: [
      'thermal insulation foam',
      'duct insulation foam',
      'foil-faced XPE foam',
      'aluminium foil foam insulation',
      'HVAC duct wrap',
      'reflective insulation foam',
      'roof insulation foam',
      'self-adhesive duct insulation',
    ],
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
    quickSpec: 'Pipe ID 6.3 to 88.9 mm',
    seoTitle: 'Pipe Insulation Foam Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'What pipe sizes do you cover?',
        answer:
          'Internal diameters from 6.3 to 88.9 mm, with wall thicknesses of 10, 15, 20, 25, 30, 35, 40, and 50 mm. Lengths are cut to requirement.',
      },
      {
        question: 'Do I need the aluminium foil jacket?',
        answer:
          'Specify it for exposed runs, outdoor runs, and anywhere the insulation needs mechanical or UV protection. Concealed indoor runs generally do not need it. The jacket also adds a radiant barrier and improves the vapour seal.',
      },
      {
        question: 'Is it suitable for chilled water lines?',
        answer:
          'Yes. The closed-cell structure resists moisture ingress, which is the failure mode that destroys open-cell insulation on cold lines. Working range is -40 to 80 degrees C.',
      },
      {
        question: 'What fire ratings are available?',
        answer:
          'Class A and Class B grades are both produced. Tell us which standard the project is being certified against and we will supply the matching grade with test documentation.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'Pre-formed XLPE foam tubes engineered for refrigeration, air-conditioning, and hot and cold water piping.',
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
    applicationSlugs: ['hvac'],
    keywords: [
      'pipe insulation foam',
      'XLPE pipe insulation',
      'pre-formed foam tube',
      'chilled water pipe insulation',
      'refrigeration pipe insulation',
      'hot and cold water pipe insulation',
      'closed-cell pipe insulation',
    ],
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
    name: 'Open Cell Acoustic Foam',
    slug: 'open-cell-foam',
    quickSpec: 'NRC 0.5 at 10 mm, UL HF-1',
    seoTitle: 'Open Cell Acoustic Foam Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'How does open cell acoustic foam differ from your closed-cell grades?',
        answer:
          'Closed-cell foam reflects sound and blocks heat and water. Open cell foam does the opposite with sound: the interconnected pores let sound energy in and dissipate it. Use closed cell to keep noise out of a space, and open cell to stop a space from reverberating.',
      },
      {
        question: 'What sound absorption can I expect?',
        answer:
          'NRC 0.5 at 10 mm thickness, across a broad frequency range. Thicker sections absorb more, particularly at lower frequencies.',
      },
      {
        question: 'Where is it normally installed?',
        answer:
          'HVAC plenums, high-speed train interiors, and electronic enclosures are the common ones, anywhere an acoustic liner has to be lightweight, laminatable, and die-cuttable. It is flame retardant to UL HF-1 and passes aging tests.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'Lightweight open-cell acoustic foam engineered for sound absorption and NVH control in HVAC, transit, and electronics.',
    description:
      'Open cell acoustic foam is an oxide-acetete foam with an interconnected cell structure that traps and dissipates sound energy. Unlike closed-cell foams that reflect sound, the porous network absorbs it across a broad frequency range, which makes this grade the preferred acoustic liner in HVAC plenums, high-speed train interiors, and electronic enclosures. It is lightweight, eco-friendly, chemical-corrosion resistant, low in thermal conductivity, laminatable, and die-cuttable.',
    specs: [
      { label: 'Material', value: 'Open Cell Oxide-Acetete Foam' },
      { label: 'Density', value: '30 ~ 40 kg/m³' },
      { label: 'Thickness', value: '2 to 10 mm single layer, to 100 mm multilayer' },
      { label: 'Width', value: 'Maximum 1500mm' },
      { label: 'Working temperature', value: '-40 °C to +120 °C' },
      { label: 'Sound absorption coefficient', value: 'NRC-0.5 for 10 mm thickness' },
      { label: 'Flame retardant grade', value: 'UL HF-1' },
      { label: 'Aging test', value: 'Pass' },
    ],
    features: [
      'High porosity for broadband sound absorption',
      'Very light weight at low density',
      'Low thermal conductivity for combined acoustic and thermal use',
      'Laminatable with foil, film, or fabric facings',
      'Die-cuttable into headliners, panels, and gaskets',
    ],
    applicationSlugs: ['hvac', 'automotive', 'construction', 'packaging-oem'],
    keywords: [
      'open cell polyolefin foam',
      'open cell PE foam',
      'open-cell polyethylene foam',
      'acoustic foam',
      'sound absorption foam',
      'sound absorbing foam',
      'NVH foam',
      'open-cell acoustic liner',
    ],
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
    quickSpec: 'Soft, Class O and Class 1 fire rated',
    seoTitle: 'Oxide-Acetete Foam Manufacturer, India | Paramount Foams',
    faqs: [
      {
        question: 'What is oxide-acetete foam made from?',
        answer:
          'A blend that combines the mechanical strength of XLPE with the softness of nitrile rubber. The result is a closed-cell foam that is noticeably softer and more flexible than standard XPE while still working as both a thermal and an acoustic barrier.',
      },
      {
        question: 'What fire ratings does it carry?',
        answer:
          'Class 1 surface spread of flame to BS 476 Part 7, Class O fire propagation to BS 476 Part 6, and a passed smoke and toxicity index under IMO MSC 307(88), which is the marine standard. That combination is what gets it onto projects with strict fire specifications.',
      },
      {
        question: 'Can it be used outdoors or in humid environments?',
        answer:
          'Yes. Bare foam is UV resistant, water absorption is negligible, and it tests negative for fungal growth to ASTM G-21, bacterial growth to ASTM G-22, and mould growth to IS 3144:1992.',
      },
      {
        question: 'What are the typical applications?',
        answer:
          'Hot and cold chilled water piping, HVAC ducting, glass spandrel insulation, and under-deck RCC and metallic roofing. Service window is -40 to +120 degrees C at 30 to 40 kg/m3, with thermal conductivity of 0.034 W/m.K at 23 degrees C.',
      },
    ],
    category: 'insulation-thermal',
    shortDescription:
      'Soft, flame-retardant insulation foam blending the mechanical strength of XLPE with the softness of nitrile rubber, for hot and chilled water piping, HVAC ducting, glass spandrel, and under-deck roofing.',
    description:
      'Oxide-acetete foam is specially developed for extra softness, high flame retardance, and weather resistance. The blend combines the mechanical strength of XLPE with the softness of nitrile rubber, producing a closed-cell, soft, and flexible insulation that performs as both a thermal and an acoustic barrier across a wide service window from -40 to +120 °C. It is UV resistant, naturally resists fungal, bacterial, and mould growth, and meets stringent fire-safety standards including BS 476 Part 7 Class 1 surface spread of flame, BS 476 Part 6 Class O fire propagation, and the IMO MSC 307(88) smoke and toxicity index. Typical applications include hot and cold chilled water piping, HVAC ducting, glass spandrel insulation, and under-deck RCC and metallic roofing.',
    specs: [
      { label: 'Material', value: 'Oxide-acetete foam' },
      { label: 'Physical appearance', value: 'Soft and flexible' },
      { label: 'Colour', value: 'Black or can be customised' },
      { label: 'Density', value: '30 ~ 40 kg/m³' },
      { label: 'Service temperature', value: '-40 °C to +120 °C' },
      { label: 'Thermal conductivity', value: '0.034 W/m·K at 23 °C' },
      { label: 'Surface spread of flame', value: 'Class 1 (BS 476 Part 7)' },
      { label: 'Fire propagation index', value: 'Class O (BS 476 Part 6)' },
      { label: 'Smoke and toxicity index', value: 'Passed' },
      { label: 'UV resistance', value: 'Negative impact, bare foam is UV resistant' },
      { label: 'Fungal resistance', value: 'Negative, no growth (ASTM G-21)' },
      { label: 'Bacterial resistance', value: 'Negative, no growth (ASTM G-22)' },
      { label: 'Mould growth', value: 'Negative, no growth (IS 3144:1992)' },
      { label: 'Water absorption', value: 'Negligible' },
      { label: 'CFC / HCFC', value: 'Free' },
      { label: 'RoHS', value: 'Passed' },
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
    applicationSlugs: ['hvac', 'construction'],
    // "Oxide acetate" is a copyrighted name that we cannot use in our own
    // copy, so the product name, the visible text, and the URL slug all use
    // the deliberate "acetete" variant. This is intentional: do not "correct"
    // it. Keywords still cover the hyphenated and unhyphenated spellings so
    // buyers searching the term they know can still find the page.
    keywords: [
      'oxide acetate foam',
      'oxide-acetate foam',
      'oxide acetate',
      'oxide-acetate',
      'oxide acetate insulation',
      'oxide-acetate insulation',
      'oxide acetate insulation foam',
      'oxide-acetate insulation foam',
      'oxide acetete foam',
      'oxide-acetete foam',
      'XLPE nitrile rubber foam',
      'soft flame-retardant insulation foam',
      'Class O insulation foam',
      'glass spandrel insulation',
      'under-deck roof insulation foam',
    ],
    image: '/foams/oxide-acetota-foam/oxide-acetete-duct-and-pipe-insulation-sheet.jpg',
    gallery: [
      '/foams/oxide-acetota-foam/acco-isolate-insulation-sheet.jpg',
    ],
  },

  // ── Sports & Leisure ──────────────────────────────────────────────────────
  {
    id: 'p103',
    name: 'XPE Camping Mat',
    slug: 'camping-mat',
    quickSpec: 'Foldable, 420 g',
    audience: 'consumer',
    seoTitle: 'XPE Foam Camping Mat Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'How compact does the camping mat pack down?',
        answer:
          'From 183 x 56 x 1.8 cm expanded to 56 x 14 x 14 cm folded, at 420 g. It folds in a concertina rather than rolling, so it packs flat against a pack rather than as a cylinder.',
      },
      {
        question: 'How cold can it be used in?',
        answer:
          'It retains its physical properties down to -50 degrees C. The closed-cell foam does not absorb ground moisture, which is what actually keeps you warm: a wet mat conducts heat away no matter how thick it is.',
      },
      {
        question: 'What does the aluminium film backing do?',
        answer:
          'It reflects body heat back up rather than letting it sink into the ground, and it adds a moisture barrier on the ground-facing side.',
      },
      {
        question: 'Do you supply these for private label or bulk export?',
        answer:
          'Yes. Colours are customisable including two-tone designs, and we supply on a B2B and OEM basis. Contact us with your volumes and specification.',
      },
    ],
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
    keywords: [
      'camping mat',
      'foam camping mat',
      'foldable camping mat',
      'IXPE camping mat',
      'XPE camping mat',
      'waterproof camping mat',
      'insulated sleeping mat',
      'aluminium film camping mat',
    ],
    image: '/solutions/camping-mat/paramount-camping-mat.jpg',
    gallery: [
      '/solutions/camping-mat/camping-mat-9.jpg',
      '/solutions/camping-mat/camping-mat-6.jpg',
      '/solutions/camping-mat/camping-mat-12.jpg',
      '/solutions/camping-mat/camping-mat-2.jpg',
      '/solutions/camping-mat/camping-mat-3.jpg',
      '/solutions/camping-mat/camping-mat-4.jpg',
      '/solutions/camping-mat/camping-mat-5.jpg',
      '/solutions/camping-mat/camping-mat-7.jpg',
      '/solutions/camping-mat/camping-mat-8.jpg',
      '/solutions/camping-mat/camping-mat-11.jpg',
      '/solutions/camping-mat/camping-mat-13.jpg',
      '/solutions/camping-mat/camping-mat-14.jpg',
      '/solutions/camping-mat/camping-mat-15.jpg',
      '/solutions/camping-mat/camping-mat-16.jpg',
      '/solutions/camping-mat/camping-mat-10.jpg',
    ],
  },
  {
    id: 'p104',
    name: 'Floating Mat',
    slug: 'floating-mat',
    quickSpec: 'Three-layer tear-proof XPE',
    audience: 'consumer',
    seoTitle: 'Foam Floating Mat Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'What sizes does the floating mat come in?',
        answer:
          'Single and small formats from 1.8 x 0.6 m up to 2.6 x 0.9 m, and multi-person formats from 2.2 x 1.8 m up to 5.5 x 1.8 m. Thickness is 3.3 cm throughout.',
      },
      {
        question: 'Will it tear or delaminate in use?',
        answer:
          'It is built as a three-layer tear-proof XPE construction rather than a single foam slab, which is what stops the surface splitting under repeated boarding and dragging.',
      },
      {
        question: 'What certifications does it hold?',
        answer:
          'SGS, CE, and REACH.',
      },
      {
        question: 'What is included with the mat?',
        answer:
          'Storage straps and a 3 m anchor rope.',
      },
    ],
    category: 'sports-fitness',
    shortDescription:
      'Three-layer ECO XPE foam water flotation pad with rolling pillow, anchor rope, and tear-proof construction.',
    description:
      'Our floating mat is a three-layer cross-linked polyethylene (ECO XPE) flotation pad engineered for water parks, lakes, pools, beaches, and open water. The tear-proof closed-cell foam does not absorb water and resists deformation, while the integrated rolling pillow provides head and neck support. Each mat ships with storage straps and a 3-metre tie-down rope for anchoring. Sizes range from single-person 1.8m mats up to 5.5m group mats for shared use.',
    // DEACTIVATED 2026-06-05: technical specs table removed from floating mat per request.
    specs: [
      // { label: 'Material', value: 'ECO XPE Foam (3-layer tear-proof construction)' },
      // { label: 'Thickness', value: '3.3cm' },
      // { label: 'Single/Small Sizes', value: '1.8×0.6m, 1.8×0.9m, 2.2×0.9m, 2.6×0.9m' },
      // { label: 'Multi-person Sizes', value: '2.2×1.8m, 2.4×1.8m, 2.7×1.8m, 3.5×1.8m, 5.5×1.8m' },
      // { label: 'Colours', value: 'Customisable' },
      // { label: 'Certifications', value: 'SGS, CE, REACH' },
      // { label: 'Included Accessories', value: 'Storage straps + 3m anchor rope' },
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
    keywords: [
      'floating mat',
      'foam floating mat',
      'water floating pad',
      'XPE floating mat',
      'lake floating mat',
      'pool floating mat',
      'three-layer floating mat',
    ],
    image: '/solutions/floating-mat/41-845x684.jpg',
    gallery: [
      '/solutions/floating-mat/7-1.jpg',
      '/solutions/floating-mat/2213990271610-0-cib-1.jpg',
      '/solutions/floating-mat/2207841248049-0-cib-1.jpg',
      '/solutions/floating-mat/2213990271610-2-1.jpg',
      '/solutions/floating-mat/2213990271610-1.jpg',
      '/solutions/floating-mat/e61e6684-fbdc-4598-9d92-1.jpg',
      '/solutions/floating-mat/OsZvmU1NlQVOxhlr3-1.jpg',
    ],
  },
  {
    id: 'p105',
    name: 'Shock Pad',
    slug: 'shock-pad',
    quickSpec: 'Artificial turf underlay',
    seoTitle: 'Artificial Turf Shock Pad Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'What does a shock pad do under artificial turf?',
        answer:
          'It provides the controlled energy return and impact attenuation the surface needs, so the turf carpet itself does not have to. Because it is a separate closed-cell XPE layer, it stays in place when the carpet is replaced.',
      },
      {
        question: 'Can it be reused when the turf is replaced?',
        answer:
          'Yes, and that is a large part of its value. Service life extends across multiple carpet replacements, so the pad is amortised over several turf cycles rather than one.',
      },
      {
        question: 'How long does installation take?',
        answer:
          'A standard field is typically laid in about a day. Sizing is customised to the field dimensions before it ships, so there is minimal cutting on site.',
      },
    ],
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
    keywords: [
      'shock pad',
      'artificial turf shock pad',
      'artificial grass shock pad',
      'XPE shock pad',
      'foam shock pad',
      'turf underlay foam',
      'sports field shock pad',
    ],
    image: '/solutions/shock-pad/Foam-Shock-pad.jpg',
    gallery: [
      '/solutions/shock-pad/Artificial-turf-shock-pad-1.jpg',
    ],
  },
  {
    id: 'p106',
    name: 'Pool Cover',
    slug: 'pool-cover',
    quickSpec: '3 or 7 mm, 100 m rolls',
    audience: 'consumer',
    seoTitle: 'XPE Foam Pool Cover Manufacturer | Paramount Foams',
    faqs: [
      {
        question: 'How does a foam pool cover reduce running costs?',
        answer:
          'Most of a heated pool\'s losses are evaporation from the surface. A closed-cell XPE cover with a thermal conductivity of 0.040 W/m.K stops evaporation overnight, which cuts both heating energy and water and chemical top-up.',
      },
      {
        question: 'What thickness and roll size do you supply?',
        answer:
          '3 mm or 7 mm, 1.5 m wide, in standard 100 m rolls. The foam is bonded to a PE coated fabric for durability and handling.',
      },
      {
        question: 'What temperature range does it tolerate?',
        answer:
          '-20 to +40 degrees C, in blue, black, or a customised colour.',
      },
    ],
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
    keywords: [
      'pool cover',
      'foam pool cover',
      'thermal pool blanket',
      'XPE pool cover',
      'swimming pool cover foam',
      'solar pool cover',
      'insulated pool cover',
    ],
    image: '/solutions/pool-mat/IMG_7372.jpg',
    gallery: [
      '/solutions/pool-mat/IMG_9560-1.jpg',
      '/solutions/pool-mat/P2.jpg',
      '/solutions/pool-mat/P6.jpg',
      '/solutions/pool-mat/p4-845x633.png',
      '/solutions/pool-mat/P4-1.jpg',
      '/solutions/pool-mat/p1-845x662.png',
      '/solutions/pool-mat/p3.png',
    ],
  },

  // ── Kids & Education ──────────────────────────────────────────────────────
  {
    id: 'p107',
    // The printed catalogue sells this one product as "Baby Floor Mat / Baby
    // Play Mat / Folding Mat / Crawling Mat", and those are the terms buyers
    // search, so they lead the name, title, and opening copy. The camping mat
    // also folds, but this page is the one that owns "foldable mat".
    name: 'Foldable XPE Baby Play Mat',
    slug: 'play-mat',
    quickSpec: 'Foldable, BPA free',
    audience: 'consumer',
    seoTitle: 'Foldable Baby Play Mat Manufacturer, India | Paramount Foams',
    faqs: [
      {
        question: 'Is the play mat safe for babies and toddlers?',
        answer:
          'It is odourless, non-toxic, and BPA free. The XPE foam is closed cell, so spills sit on the surface and wipe off rather than soaking in and harbouring anything.',
      },
      {
        question: 'What sizes and thickness are available?',
        answer:
          '120 x 150 cm, 150 x 180 cm, and 150 x 200 cm, at 6 mm thick, in premium XPE foam with a PE film backing.',
      },
      {
        question: 'How easily does it store?',
        answer:
          'It folds flat in about three seconds and stands against a wall or slides under furniture, which is the practical difference against a roll-up mat that has to be fought back into shape.',
      },
      {
        question: 'Do you supply play mats wholesale?',
        answer:
          'Yes, on a B2B and OEM basis, with customisable printing and colours. See the folding mat brochure or contact us with your volumes.',
      },
    ],
    category: 'kids-education',
    shortDescription:
      'Foldable baby play mat in XPE foam, also sold as a folding mat, baby floor mat, or crawling mat: reversible cartoon prints, waterproof, tear-resistant, and BPA-free.',
    description:
      'Our foldable baby play mat, also known as a folding mat, baby floor mat, or crawling mat, is a lightweight XPE foam floor mat designed for babies and toddlers. Premium XPE foam gives shock absorption and thermal insulation underfoot, and the PE film backing makes the surface waterproof and tear resistant. The mat folds in roughly three seconds for storage and reverses to show different cartoon illustrations on each side. Odourless, non-toxic, and certified to international toy safety standards, it suits home use, camping trips, and picnics.',
    specs: [
      { label: 'Material', value: 'Premium XPE Foam with PE Film Backing' },
      { label: 'Available sizes', value: '120x150cm, 150×180cm, 150×200cm' },
      { label: 'Thickness options', value: '6mm' },
      { label: 'Folding storage time', value: 'Foldable in 3 seconds' },
      { label: 'Safety', value: 'Odourless, non-toxic, BPA-free' },
    ],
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
    keywords: [
      'play mat',
      'baby play mat',
      'baby playmat',
      'foldable mat',
      'folding mat',
      'baby floor mat',
      'crawling mat',
      'kids foam play mat',
      'XPE play mat',
      'foldable play mat',
      'non-toxic play mat',
      'BPA-free play mat',
      'reversible play mat',
    ],
    image: '/solutions/play-mat/paramount-play-mat.jpg',
    gallery: [
      '/solutions/play-mat/play-mat-13.jpg',
      '/solutions/play-mat/play-mat-16.jpg',
      '/solutions/play-mat/play-mat-2.jpg',
      '/solutions/play-mat/play-mat-3.jpg',
      '/solutions/play-mat/play-mat-4.jpg',
      '/solutions/play-mat/play-mat-5.jpg',
      '/solutions/play-mat/play-mat-6.jpg',
      '/solutions/play-mat/play-mat-7.jpg',
      '/solutions/play-mat/play-mat-8.jpg',
      '/solutions/play-mat/play-mat-9.jpg',
      '/solutions/play-mat/play-mat-10.jpg',
      '/solutions/play-mat/play-mat-11.jpg',
      '/solutions/play-mat/play-mat-12.jpg',
      '/solutions/play-mat/play-mat-14.jpg',
      '/solutions/play-mat/play-mat-15.jpg',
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
