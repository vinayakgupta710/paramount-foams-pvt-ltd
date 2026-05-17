import { Product } from '@/types';

export const products: Product[] = [
  // ── Insulation & Thermal ──────────────────────────────────────────────────
  {
    id: 'p101',
    name: 'Flooring Underlay',
    slug: 'flooring-underlay',
    category: 'insulation-thermal',
    shortDescription:
      'Closed-cell LDPE foam underlayment for LVT, vinyl, SPC, WPC, PVC, and timber floors with acoustic, moisture, and impact protection.',
    description:
      'Our silent flooring underlay is a closed-cell polyethylene (LDPE) foam designed to sit beneath LVT, vinyl, SPC, WPC, PVC, and timber floor systems. It blocks impact noise, minimises sound transmission, and acts as a complete vapour barrier underfoot. Available laminated to flooring, laminated to a plastic backing, or as a standalone roll, with optional fire-retardant treatment. The surface can be supplied plain, embossed, or punched, and the material is anti-microbial, mould and mildew resistant, and fully recyclable.',
    specs: [
      { label: 'Material', value: 'Closed-cell Polyethylene (LDPE) Foam' },
      { label: 'Thickness', value: '0.5mm – 5mm' },
      { label: 'Width', value: '0.1m – 1.2m (customisable)' },
      { label: 'Density', value: '33.3 – 250 kg/m³' },
      { label: 'Surface Pattern', value: 'Plain, Embossed, or Punched' },
      { label: 'Colour', value: 'Black, Grey, or Customised' },
      { label: 'Compatible Floors', value: 'LVT, Vinyl, SPC, WPC, PVC, Timber' },
      { label: 'Configurations', value: 'Laminated to flooring, Laminated to plastic backing, Standalone roll' },
      { label: 'Certifications', value: 'SGS, CE, REACH, UL' },
    ],
    features: [
      'Reduces impact and airborne noise between floors',
      'Complete vapour barrier, protects flooring from sub-floor moisture',
      'Anti-microbial treatment, 100% mould and mildew resistant',
      'Optional fire-retardant grade available',
      '100% recyclable and environmentally friendly',
      'Thermal insulation and cushioning underfoot',
    ],
    applicationSlugs: ['construction', 'insulation'],
    image: '/products/flooring-underlay/ixpe-underlayment.jpg',
    gallery: [
      '/products/flooring-underlay/paramount-floor-underlay-495x400.jpg',
      '/products/flooring-underlay/paramount-ixpe-underlay-495x400.jpg',
      '/products/flooring-underlay/floor-underlayment-495x400.jpg',
      '/products/flooring-underlay/ixpe-underlay-paramount-495x400.jpg',
      '/products/flooring-underlay/ixpe-floor-underlayment-495x400.jpg',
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
      { label: 'Copper Tube Sizes', value: '1/4"–3/8", 1/4"–1/2", 3/8"–5/8", 1/2"–3/4"' },
      { label: 'Length', value: '3m – 1000m' },
      { label: 'Width', value: '1m – 1.2m (customisable)' },
      { label: 'Foam Colours', value: 'Grey, White, Pink' },
      { label: 'Fire Rating', value: 'Class B1' },
    ],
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

  // ── Sports & Fitness ──────────────────────────────────────────────────────
  {
    id: 'p103',
    name: 'Camping Pad',
    slug: 'camping-pad',
    category: 'sports-fitness',
    shortDescription:
      'Foldable IXPE/XPE foam mat with aluminium film backing: lightweight, waterproof, and thermally insulating for outdoor use.',
    description:
      'Our camping pad is a foldable waterproof foam mat built for the outdoors. The closed-cell foam blocks ground temperature and resists moisture, while the aluminium film backing reflects radiant heat back to the user. The egg-slot folding pattern improves air circulation between body and mat, and the compact folded size makes it easy to carry on hikes, beach trips, or to and from yoga class. The material stays flexible down to -50°C and is non-toxic and non-absorbent.',
    specs: [
      { label: 'Material', value: 'IXPE or XPE Foam with Aluminium Film Backing' },
      { label: 'Expanded Size', value: '183cm × 56cm × 1.8cm (72" × 22")' },
      { label: 'Folded Size', value: '56cm × 14cm × 14cm (22" × 5" × 5.5")' },
      { label: 'Weight', value: '420g (14 oz)' },
      { label: 'Low Temperature Limit', value: '-50°C (retains physical properties)' },
      { label: 'Colours', value: 'Customisable, two-tone designs available' },
      { label: 'Branding', value: 'Custom logos and prints on request' },
    ],
    features: [
      'Thermal insulation and moisture prevention from cold or damp ground',
      'Non-toxic, closed-pore foam, does not absorb water',
      'Lightweight folding design with egg-slot pattern for air flow',
      'Aluminium film backing reflects body heat',
      'Maintains performance at temperatures as low as -50°C',
      'Easy to wipe clean after outdoor use',
    ],
    applicationSlugs: ['sports' /*, 'wellness' DEACTIVATED 2026-05-17: not in cygtefa taxonomy */],
    image: '/products/camping-pad/paramount-Folding-type-mat.png',
    gallery: [
      '/products/camping-pad/ixpe-mats-logo.jpg',
      '/products/camping-pad/ixpe-foam-mats.jpg',
      '/products/camping-pad/ixpe-camping-pad-2.jpg',
      '/products/camping-pad/hiking-sleep-pad.jpg',
      '/products/camping-pad/Egg-shape-mat-2.jpg',
      '/products/camping-pad/more-details.jpg',
      '/products/camping-pad/xpe-foam-mats.jpg',
      '/products/camping-pad/tent-sleeping-pad-1.jpg',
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
      '/products/floating-mat/e61e6684-fbdc-4598-9d92-1-845x684.jpg',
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
      { label: 'Material', value: 'XPE Foam with PE Film Backing' },
      { label: 'Sizes', value: '150×180cm, 150×200cm, 180×200cm' },
      { label: 'Thickness Options', value: '0.8cm, 1.0cm, 1.5cm, 2.0cm' },
      { label: 'Safety', value: 'Odourless, Non-Toxic, BPA-Free' },
      { label: 'Certifications', value: 'EN71-1/2/3, ASTM F963, CPSIA' },
      { label: 'Branding', value: 'Custom logos available' },
    ],
    features: [
      'Folds in seconds for compact storage and travel',
      'Reversible design with cartoon illustrations on both sides',
      'Shock absorbing and thermally insulating',
      'Waterproof and tear resistant surface',
      'Non-toxic, odourless, BPA and phthalate free',
      'Suitable for kitchens, living rooms, bedrooms, camping, and picnics',
    ],
    applicationSlugs: [/* 'kids-education' DEACTIVATED 2026-05-17: not in cygtefa taxonomy */],
    image: '/products/play-mat/paramount-play-mats-1-845x684.jpg',
    gallery: [
      '/products/play-mat/paramount-play-mats-6-1.jpg',
      '/products/play-mat/paramount-play-mats-6-2.jpg',
      '/products/play-mat/qq-screenshot-20240411164432-1-845x684.jpg',
      '/products/play-mat/xpe-playmat-1-625x684.jpg',
      '/products/play-mat/xpe-playmat-2-625x684.jpg',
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
