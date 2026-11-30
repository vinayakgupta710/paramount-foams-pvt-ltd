import { Guide } from '@/types';

// Plain-language guides. Problem guides are written for buyers who describe
// what is going wrong rather than naming a material; comparison guides are for
// buyers weighing XLPE against something they already know. Both follow the
// rest of the site's voice: plain, specific, and honest about where another
// material is the better choice.
//
// Every figure for our own products here must match src/data/products.ts and
// the printed catalogue. Figures for other materials are stated as typical
// ranges, never as test results.

export const guides: Guide[] = [
  // ── Problem guides ────────────────────────────────────────────────────────
  {
    slug: 'roof-heat-insulation',
    kind: 'problem',
    title: 'Roof heat insulation for tin sheds, warehouses and PEB buildings',
    seoTitle: 'Tin Shed & Warehouse Roof Heat Insulation | Paramount Foams',
    description:
      'Why tin and metal roofs make sheds so hot, how foil-faced XLPE foam insulation cuts the heat and stops condensation, and which thickness to choose.',
    image: '/applications/peb/solutions-peb-roof.jpg',
    shortAnswer: [
      'Most of the heat under a metal roof is radiated down from the hot sheet, not carried by the air. Fans move hot air around; they do nothing about radiation.',
      'A foil-faced XLPE foam sheet fixed under or between the roof sheets reflects up to 95 percent of that radiant heat, and its closed-cell core slows the heat that gets through.',
      'The same layer stops condensation dripping from the underside of the sheet and quietens rain on the roof.',
      'For most industrial sheds a 6 to 10 mm foil-faced sheet is enough. Go thicker where the space below is air-conditioned.',
    ],
    intro: [
      'On a summer afternoon a bare tin or metal roof sheet gets far hotter than the air around it, often well above 60 °C. That hot sheet then behaves like a heater facing downwards: it radiates heat onto everything beneath it, people, machines and stock included. This is why a shed can feel hotter than the open yard outside, and why adding fans rarely helps much.',
      'The fix is a layer between the sheet and the space that does three things at once: reflects the radiant heat, slows the heat conducted through, and keeps moist air off the cold sheet at night. A foil-faced, closed-cell XLPE foam sheet does all three, which is why it is so widely used under the roofs of PEB buildings, warehouses and factory sheds across India.',
    ],
    steps: [
      {
        label: 'Reflect',
        title: 'Stop the radiant heat first',
        body: 'Radiation is the largest part of the load under a metal roof, so the facing matters more than the thickness. An aluminium foil facing reflects up to 95 percent of radiant heat, but only when it faces an air gap. Foil pressed tight against a hot surface conducts heat like any other metal.',
      },
      {
        label: 'Resist',
        title: 'Slow what gets through',
        body: 'The closed-cell XLPE core slows the heat the foil does not stop. Thermal conductivity is around 0.034 W/m·K, and because every cell is sealed the foam does not take on water, so it keeps that value through the monsoon instead of losing it.',
      },
      {
        label: 'Seal',
        title: 'Keep moisture off the cold sheet',
        body: 'On cool nights, or above an air-conditioned space, the roof sheet drops below the dew point of the air under it, and water condenses and drips. Foam and foil together form a vapour barrier. Tape every joint so the barrier is continuous; a gap is where the drip starts.',
      },
    ],
    sections: [
      {
        heading: 'Under-deck or over-deck?',
        paragraphs: [
          'Under-deck insulation is fixed beneath the existing roof sheets. It is the usual choice for a building that is already standing, because nothing on the roof has to come off.',
          'Over-deck insulation sits between the purlins and the roof sheet, or between the two skins of a double-skin roof. It suits new buildings and re-roofing, when the sheets are coming off anyway.',
          'Both work. The choice is about whether the roof is already on.',
        ],
      },
      {
        heading: 'Choosing thickness and facing',
        paragraphs: [
          'Single-layer sheets run from 3 to 12 mm, and laminated builds go up to 100 mm. The right answer depends on what is under the roof.',
        ],
        points: [
          'Godowns, workshops and naturally ventilated sheds: 6 to 10 mm, foil faced.',
          'Air-conditioned and cold-chain buildings: thicker, because every unit of heat that comes through the roof is heat the cooling plant then has to remove.',
          'Double-sided foil where there is an air space on both sides of the insulation, such as between the skins of a double-skin roof.',
          'A fire-retardant grade wherever the building specification names a fire rating. Our FR grades carry BS 476 Part 7 Class 1 and BS 476 Part 6 Class O.',
        ],
      },
      {
        heading: 'What roof insulation will not do',
        paragraphs: [
          'It will not make a shed cooler than the air outside. Insulation slows heat; it does not remove it. What it does is stop the roof adding its own heat on top, and on a metal building that is most of the heat people feel.',
          'Ventilation still matters. Hot air that collects under the roof needs a way out, through ridge vents or wall louvres. Insulation and ventilation work best together.',
        ],
      },
      {
        heading: 'Why closed-cell foam rather than the alternatives',
        paragraphs: [
          'Thermocol, glass wool and bubble foil are all used under roofs in India, and each has its place. The difference shows up after a few monsoons: open structures take on moisture, and wet insulation stops insulating. Closed-cell XLPE does not absorb water, does not shed fibres, and has no bubbles to flatten. The comparisons linked below go through each one.',
        ],
      },
    ],
    productSlugs: ['peb-roof-insulation-foam', 'xpe-foam', 'oxide-acetete-foam'],
    applicationSlugs: ['peb', 'construction'],
    relatedSlugs: ['xlpe-vs-bubble-insulation', 'xlpe-vs-thermocol', 'stop-condensation'],
    faqs: [
      {
        question: 'How do I reduce heat in a tin shed?',
        answer:
          'Insulate under the roof sheet with a foil-faced closed-cell foam, and give the hot air under the roof a way out. The insulation stops the sheet radiating heat down onto the space, which is where most of the heat comes from. Ventilation clears what builds up.',
      },
      {
        question: 'Can roof insulation be fitted without removing the roof?',
        answer:
          'Yes. Under-deck insulation is fixed beneath the existing sheets, so the roof stays on.',
      },
      {
        question: 'Will it reduce the noise of rain on a metal roof?',
        answer:
          'Yes, noticeably. The foam damps the drumming of the sheet as well as insulating it, though it will not make a metal roof as quiet as a concrete slab.',
      },
      {
        question: 'Does roof insulation lose performance over time?',
        answer:
          'Not from moisture, which is what usually ruins roof insulation. The cells in XLPE foam are closed, so it does not soak up water from humid air or condensation, and it keeps its insulating value through the monsoon instead of degrading.',
      },
    ],
    keywords: [
      'roof heat insulation',
      'how to reduce heat in tin shed',
      'tin shed insulation',
      'heat insulation sheet for roof',
      'warehouse roof insulation',
      'PEB roof insulation',
      'metal roof insulation',
      'under deck insulation',
    ],
  },
  {
    slug: 'ac-pipe-insulation',
    kind: 'problem',
    title: 'AC pipe insulation: stopping drips, sweating and lost cooling',
    seoTitle: 'AC Pipe Insulation: Stop Drips & Sweating | Paramount Foams',
    description:
      'Why AC copper pipes drip and sweat, why both lines need insulating, and how to choose a closed-cell foam tube that keeps working indoors and outdoors.',
    image: '/solutions/ixpe-foam-tube-for-insulation/AC-pipe-7-800x630.jpg',
    shortAnswer: [
      'A split AC has two copper lines between the indoor and outdoor units. Both need insulating, each in its own tube.',
      'The larger line runs cold. Without good insulation, moisture in the air condenses on it, drips onto walls and floors, and some of the cooling is lost before it reaches the room.',
      'Use a closed-cell foam tube sized to the pipe. Open-cell foam soaks up the very condensation it is meant to stop.',
      'Outdoors, the tube needs a UV-resistant skin or facing, or sunlight breaks the foam down.',
    ],
    intro: [
      'Water dripping from an AC pipe is almost never a leak. It is condensation. The suction line carries refrigerant back to the outdoor unit far colder than the room air, and humid air touching it turns to water, exactly as it does on the outside of a cold glass.',
      'Insulation stops that by keeping the air off the cold copper. It only works if the insulation stays dry, fits the pipe without gaps, and survives where it is installed. Most AC pipe problems come from getting one of those three wrong.',
    ],
    steps: [
      {
        label: 'Fit',
        title: 'Size the tube to the pipe',
        body: 'The tube should slide over the copper with no air gap and no stretching. Too loose and humid air travels along the gap; too tight and the wall thins and splits at the bends.',
      },
      {
        label: 'Seal',
        title: 'Close every joint',
        body: 'Butt joints, slits, and the ends at the indoor and outdoor units are where condensation starts. Tape them so the insulation is continuous from one unit to the other.',
      },
      {
        label: 'Protect',
        title: 'Cover what the sun can reach',
        body: 'Outdoor runs need a UV-resistant surface. Bare foam left in direct sun becomes brittle and cracks, and cracked insulation lets moisture straight in. Our foam tube has an anti-UV outer skin for exactly this reason.',
      },
    ],
    sections: [
      {
        heading: 'Why the pipe sweats',
        paragraphs: [
          'Air always holds some water vapour. Cool it below a certain temperature, its dew point, and the vapour condenses. On a humid day in Mumbai, Chennai or Kolkata the dew point can sit in the mid twenties °C, and an AC suction line runs far colder than that, so any exposed copper will sweat continuously.',
          'The same thing happens inside walls and false ceilings, where a slow drip goes unnoticed until it stains the plaster.',
        ],
      },
      {
        heading: 'Closed cell versus open cell',
        paragraphs: [
          'Cheap pipe insulation is often an open-cell foam that feels soft and spongy. It insulates well when new and dry, but its cells are connected, so condensation that forms on the pipe wicks into the foam and stays there. A wet sleeve conducts heat, drips anyway, and holds moisture against the copper.',
          'Closed-cell XLPE foam is different: each cell is sealed, so water cannot travel through it. Our foam tube has a water vapour resistance factor of 12805, which is what stops moisture reaching the copper in the first place.',
        ],
      },
      {
        heading: 'How thick should AC pipe insulation be?',
        paragraphs: [
          'Thicker insulation is needed where the line runs colder, the run is longer, or the air is more humid. Home and office split units use thinner tubes than the chilled water lines of a central plant.',
          'Our foam tube is made from 3 to 35 mm wall thickness. Tell us the pipe size, where it runs and which city it is in, and we will recommend a thickness.',
        ],
      },
      {
        heading: 'Fire safety in commercial buildings',
        paragraphs: [
          'In offices, malls and hospitals the pipe insulation often has to meet a fire specification. Our foam tube carries Class 1 surface spread of flame to BS 476 Part 7 and Class O fire propagation to BS 476 Part 6, and contains no CFCs or HCFCs.',
        ],
      },
    ],
    productSlugs: ['xpe-foam-tube-for-insulation', 'pipe-insulation-foam', 'oxide-acetete-foam'],
    applicationSlugs: ['hvac'],
    relatedSlugs: ['stop-condensation', 'xlpe-vs-glass-wool'],
    faqs: [
      {
        question: 'Why is water dripping from my AC pipe?',
        answer:
          'Because the cold copper line is cooling the air around it below its dew point, and the moisture in that air is condensing. It means the insulation is missing, damaged, wet, or has a gap. A closed-cell tube with the joints taped stops it.',
      },
      {
        question: 'Do both AC copper pipes need insulation?',
        answer:
          'Yes, and each in its own tube rather than both in one. The larger line runs cold and is the one that sweats; insulating the two separately also stops them exchanging heat along the run.',
      },
      {
        question: 'Can the same insulation be used outdoors?',
        answer:
          'Only if it has a UV-resistant skin or facing. Our foam tube has an anti-UV outer skin; plain foam left in direct sun degrades.',
      },
      {
        question: 'What about chilled water pipes in large buildings?',
        answer:
          'The same principle at a larger scale. Pre-formed pipe insulation foam covers pipe diameters from 6.3 to 88.9 mm with wall thicknesses up to 50 mm, with an aluminium foil jacket for exposed runs.',
      },
    ],
    keywords: [
      'AC pipe insulation',
      'AC copper pipe insulation',
      'AC pipe cover',
      'AC pipe dripping water',
      'AC pipe sweating',
      'split AC pipe insulation',
      'refrigerant pipe insulation',
    ],
  },
  {
    slug: 'stop-condensation',
    kind: 'problem',
    title: 'Why your roof, duct or pipe is dripping water, and how to stop it',
    seoTitle: 'Stop Roof & Duct Condensation Dripping | Paramount Foams',
    description:
      'Water dripping from a metal roof, AC duct or chilled water pipe is usually condensation, not a leak. Why it happens and how closed-cell insulation stops it.',
    image: '/foams/duct-insulation-foam/Duct-Insulation-foam-2.jpg',
    shortAnswer: [
      'If water appears on the underside of a roof, duct or pipe when it has not rained, it is almost certainly condensation, not a leak.',
      'It happens when a surface is colder than the dew point of the air around it. Resealing the roof or the joints will not stop it.',
      'The cure is a continuous layer of closed-cell insulation that keeps humid air away from the cold surface, with every joint sealed.',
      'Ventilation helps by lowering humidity, but on its own it rarely stops the drip.',
    ],
    intro: [
      'Condensation is the same thing you see on a cold bottle taken out of the fridge. Air carries water vapour, and when it touches a surface colder than its dew point, some of that vapour turns back into water. In a building, the cold surface is usually a metal roof sheet at night, an air-conditioning duct, or a chilled water pipe.',
      'It is easy to mistake for a leak, and a lot of money is spent resealing roofs and pipe joints that were never leaking. The giveaway is timing: condensation appears on cool mornings, or whenever the cooling is running, whether or not it has rained.',
    ],
    steps: [
      {
        label: 'Find',
        title: 'Find the cold surface',
        body: 'Look at when the water appears. Early-morning drips under a metal roof point to the sheet. Drips only while the AC runs point to a duct, a pipe, or the indoor unit.',
      },
      {
        label: 'Cover',
        title: 'Insulate it completely',
        body: 'Wrap the cold surface in closed-cell insulation so humid air cannot reach it. Coverage matters more than thickness: a thick layer with gaps will still drip at every gap.',
      },
      {
        label: 'Seal',
        title: 'Make the barrier continuous',
        body: 'Tape joints, seams and ends, and seal around hangers and supports, which are the classic weak points on ducts and pipes.',
      },
    ],
    sections: [
      {
        heading: 'Metal roofs',
        paragraphs: [
          'A metal sheet loses heat quickly to a clear night sky and can drop below the temperature of the air beneath it. Moist air rising from people, stock or wet floors then condenses on its underside and drips back down: wet goods in a warehouse, corroded equipment in a factory.',
          'A foil-faced XLPE foam layer under the sheet keeps that air off the metal. Our roof heat insulation guide covers thickness and fixing.',
        ],
      },
      {
        heading: 'AC ducts',
        paragraphs: [
          'Supply ducts carry air well below room temperature, often through warm, humid ceiling voids. Poorly insulated sheet-metal ducts sweat along their whole length, and the water ends up on the false ceiling. Duct insulation with a self-adhesive backing goes straight onto the sheet metal, and its foil facing completes the vapour barrier.',
        ],
      },
      {
        heading: 'Chilled water and refrigerant pipes',
        paragraphs: [
          'Pipes are the hardest case because they run colder than ducts, continuously. They need a pre-formed closed-cell pipe section of the right wall thickness, with the slit and butt joints sealed. Our pipe insulation foam and foam tube both act as their own vapour barrier, which is what makes them suitable for chilled lines.',
        ],
      },
      {
        heading: 'Why open-cell and fibrous insulation struggle here',
        paragraphs: [
          'Glass wool and open-cell foams insulate well while they are dry. On a cold surface they do not stay dry: vapour passes into them, condenses inside, and the wet insulation conducts heat and drips. They can be used on cold surfaces only behind a separate vapour barrier that is perfectly sealed and stays that way. Closed-cell XLPE foam is its own vapour barrier.',
        ],
      },
    ],
    productSlugs: ['peb-roof-insulation-foam', 'pipe-insulation-foam', 'xpe-foam-tube-for-insulation', 'oxide-acetete-foam'],
    applicationSlugs: ['hvac', 'peb'],
    relatedSlugs: ['roof-heat-insulation', 'ac-pipe-insulation', 'xlpe-vs-glass-wool'],
    faqs: [
      {
        question: 'How do I know if it is condensation or a leak?',
        answer:
          'Watch when it happens. Condensation appears on cool mornings or while cooling equipment runs, regardless of rain, and the water is clean. A leak follows rain and usually brings dirt or rust staining with it.',
      },
      {
        question: 'Will an exhaust fan or dehumidifier fix it?',
        answer:
          'In a small, closed room it can reduce it by lowering the humidity. In a warehouse or factory shed the volume of air is too large, and insulating the cold surface is the practical fix.',
      },
      {
        question: 'What thickness of insulation stops condensation?',
        answer:
          'It depends on how cold the surface gets and how humid the air is, so the same pipe needs more insulation in a humid coastal city than in a dry inland one. Send us the surface temperature, or the equipment it serves, and the location, and we will size it.',
      },
    ],
    keywords: [
      'condensation on metal roof',
      'water dripping from roof sheet',
      'duct sweating',
      'pipe sweating',
      'stop condensation',
      'chilled water pipe condensation',
    ],
  },
  {
    slug: 'soundproofing-foam',
    kind: 'problem',
    title: 'Soundproofing with foam: what it can and cannot do',
    seoTitle: 'Soundproofing Foam Guide for Rooms & Ducts | Paramount Foams',
    description:
      'Foam stops echo inside a room very well and noise coming through a wall very poorly. How to tell which problem you have, and which foam to use for it.',
    image: '/foams/open-cell-foam/open-cell-foam.jpg',
    shortAnswer: [
      'There are two different noise problems, and foam solves only one of them well.',
      'Echo and boom inside a room are fixed by absorbing sound. Open-cell acoustic foam does this; our 10 mm grade has an NRC of 0.5.',
      'Noise coming through a wall, floor or door is fixed by mass and airtightness. Lightweight foam alone will not stop it.',
      'Closed-cell XPE foam helps with noise that travels as vibration: footfall through floors, rain drumming on metal roofs, and rumble in ducts.',
    ],
    intro: [
      'Most people looking for soundproofing foam want one of two things: a room that sounds less echoey, or a room that lets less noise in or out. They sound similar, but they are opposite jobs, and the material that does one well does the other badly.',
      'Foam is light. That makes it very good at absorbing sound inside a space and very poor at blocking sound passing through a partition, which takes weight. Knowing which problem you have saves money on material that cannot work.',
    ],
    steps: [
      {
        label: 'Diagnose',
        title: 'Inside the room, or through the wall?',
        body: 'If the room sounds harsh, boomy or echoey to the people in it, the problem is inside. If you can hear the next room, the street or a generator, the noise is coming through.',
      },
      {
        label: 'Absorb',
        title: 'For echo, add absorption',
        body: 'Line part of the walls or ceiling with open-cell acoustic foam. You rarely need to cover every surface; treating a share of them makes most of the difference.',
      },
      {
        label: 'Block',
        title: 'For noise through, add mass and seal gaps',
        body: 'Heavier walls and doors, and sealing every gap, are what stop transmitted noise. Foam has a role here, decoupling layers and damping vibration, but it does not block sound by itself.',
      },
    ],
    sections: [
      {
        heading: 'Open-cell foam for echo',
        paragraphs: [
          'Sound energy enters the connected pores of open-cell foam and is lost there as a tiny amount of heat. That is why it is used as an acoustic liner in HVAC plenums, train interiors and equipment enclosures.',
          'Our open cell acoustic foam has an NRC of 0.5 at 10 mm thickness, is flame retardant to UL HF-1, and can be laminated or die-cut to shape. Thicker sections absorb more, especially at low frequencies.',
        ],
      },
      {
        heading: 'Closed-cell foam for impact and vibration',
        paragraphs: [
          'Closed-cell XPE and IXPE foams go under floating floors to cut footfall noise, under metal roofs to damp rain drumming, and inside ducts to quieten rumble. Here the foam isolates and damps a vibrating surface, which is a different job from absorbing sound in the air, and it adds thermal insulation at the same time.',
        ],
      },
      {
        heading: 'Duct and AC noise',
        paragraphs: [
          'Noise carried along a duct is a mix of fan noise travelling through the air and vibration in the sheet metal. Lining or wrapping the duct with foam treats both, and the same layer usually doubles as the thermal insulation and condensation barrier the duct needs anyway.',
        ],
      },
      {
        heading: 'Generator rooms and heavy machinery',
        paragraphs: [
          'DG sets and large plant produce loud, low-frequency noise. Foam is useful inside an acoustic enclosure as the absorbing lining, but the enclosure itself needs real mass to contain the noise. If you are dealing with a generator, plan the enclosure first and the lining second.',
        ],
      },
    ],
    productSlugs: ['open-cell-foam', 'xpe-foam', 'oxide-acetete-foam', 'ixpe-foam'],
    applicationSlugs: ['construction', 'hvac', 'automotive'],
    relatedSlugs: ['xlpe-vs-glass-wool', 'roof-heat-insulation'],
    faqs: [
      {
        question: 'Will acoustic foam soundproof my room from the neighbours?',
        answer:
          'Not on its own. Foam reduces echo inside your room but does little to stop sound passing through walls. For that you need mass, such as a heavier wall or an added board layer, and every gap sealed.',
      },
      {
        question: 'What does NRC 0.5 mean?',
        answer:
          'The Noise Reduction Coefficient is the average share of sound a material absorbs across the main speech frequencies, from 0 for none to 1 for all. At 0.5, our 10 mm open-cell foam absorbs about half the sound energy that reaches it.',
      },
      {
        question: 'Is acoustic foam a fire risk?',
        answer:
          'Any foam will burn in a large enough fire, so in buildings the grade matters. Our open cell acoustic foam is flame retardant to UL HF-1, and our closed-cell FR grades carry BS 476 Part 7 Class 1 and BS 476 Part 6 Class O.',
      },
    ],
    keywords: [
      'soundproofing foam',
      'soundproofing sheet for room',
      'acoustic foam for room',
      'noise reduction foam',
      'sound insulation foam',
      'DG room soundproofing',
      'duct noise insulation',
    ],
  },

  // ── Comparison guides ─────────────────────────────────────────────────────
  {
    slug: 'xlpe-vs-bubble-insulation',
    kind: 'comparison',
    title: 'XLPE foam vs bubble insulation for roofs',
    seoTitle: 'XLPE Foam vs Bubble Insulation for Roofs | Paramount Foams',
    description:
      'Bubble insulation and foil-faced XLPE foam look alike on the roll but behave differently under a roof. An honest comparison of heat, durability, fire and cost.',
    image: '/foams/thermal-insulation-foam/Double-foil-foam-6.jpg',
    shortAnswer: [
      'Both reflect radiant heat through their foil facing, so on day one under a well-ventilated roof the difference can be small.',
      'XLPE foam adds a solid closed-cell core that resists conducted heat and holds its thickness. A bubble layer is thin, and its bubbles can flatten or burst during fixing and over time.',
      'XLPE is available in fire-retardant grades rated to BS 476, and in thicknesses up to 100 mm.',
      'Bubble insulation is cheaper upfront. For a temporary or low-budget structure it can be enough; for a building meant to last, XLPE foam is the better buy.',
    ],
    intro: [
      'Air bubble insulation, sold as bubble foil or bubble sheet, is a layer of plastic bubble film laminated between aluminium foils. Foil-faced XLPE foam is a solid sheet of closed-cell cross-linked polyethylene with the same kind of foil on one or both sides. On the roll they look similar and both are sold as roof insulation, but they do not do the job equally well.',
      'Both rely on the foil to reflect radiant heat, and the foil works equally well on either. The difference is what sits behind it, and how it holds up after years under a hot roof.',
    ],
    comparison: {
      ourLabel: 'foil-faced XLPE foam',
      theirLabel: 'bubble insulation',
      rows: [
        { label: 'Core', ours: 'Solid closed-cell cross-linked polyethylene foam', theirs: 'Air bubble film, usually one or two layers' },
        { label: 'Radiant heat', ours: 'Reflects up to 95% through the foil facing', theirs: 'Similar reflection through its foil facing' },
        { label: 'Conducted heat', ours: 'Foam core around 0.034 W/m·K, 3 to 12 mm single layer, up to 100 mm laminated', theirs: 'Thin bubble layer adds limited resistance; relies mainly on the foil and an air gap' },
        { label: 'Holding its shape', ours: 'Keeps its thickness through fixing and handling', theirs: 'Bubbles can puncture or flatten during fixing and over time' },
        { label: 'Moisture', ours: 'Closed cells do not absorb water', theirs: 'Film is waterproof; punctures reduce its performance' },
        { label: 'Fire', ours: 'FR grades: BS 476 Part 7 Class 1, Part 6 Class O', theirs: 'Varies by product; check the datasheet' },
        { label: 'Rain noise', ours: 'Damps the drumming of metal sheets', theirs: 'Limited damping' },
        { label: 'Upfront cost', ours: 'Higher', theirs: 'Lower' },
      ],
      chooseTheirs: [
        'The structure is temporary or short-life',
        'Budget decides it and the roof is well ventilated',
        'There is a generous air gap for the foil to work against',
      ],
      chooseOurs: [
        'The building is meant to last',
        'The space below is air-conditioned, cold storage, or holds sensitive stock',
        'Condensation or rain noise is part of the problem',
        'The building specification names a fire rating',
      ],
    },
    sections: [
      {
        heading: 'How each one actually insulates',
        paragraphs: [
          'Under a metal roof most of the heat arrives as radiation, and both products answer that with a low-emissivity foil surface. That is why bubble insulation works at all, and also why it needs an air gap: foil pressed directly against a hot sheet conducts heat rather than reflecting it.',
          'The rest of the load is heat conducted straight through, and here the core matters. A sealed layer of closed-cell foam resists conduction across its full thickness. A bubble layer is thin film and pockets of air, and it is only as good as its bubbles are intact.',
        ],
      },
      {
        heading: 'What happens after a few years',
        paragraphs: [
          'Roof insulation is installed once and expected to work for the life of the building. The weak point of bubble insulation is the bubbles: they can be crushed by fixings and wire mesh during installation, punctured during maintenance, and flattened under heat and load. A foam sheet has nothing to deflate, so it keeps the thickness it was installed at.',
        ],
      },
      {
        heading: 'Fire and compliance',
        paragraphs: [
          'Commercial and industrial buildings often specify a fire rating for roof insulation. Our fire-retardant XLPE grades carry BS 476 Part 7 Class 1 for surface spread of flame and BS 476 Part 6 Class O for fire propagation. Bubble products vary, so check the datasheet of any product you are comparing.',
        ],
      },
      {
        heading: 'Cost, honestly',
        paragraphs: [
          'Bubble insulation is cheaper per square metre, and we will not pretend otherwise. The comparison that matters is cost over the life of the roof: what each saves in cooling and comfort, and whether it is still doing that after several summers. For a structure meant to stand for years, that comparison usually favours foam.',
        ],
      },
    ],
    productSlugs: ['peb-roof-insulation-foam', 'xpe-foam'],
    applicationSlugs: ['peb', 'construction'],
    relatedSlugs: ['roof-heat-insulation', 'xlpe-vs-thermocol', 'xlpe-vs-glass-wool'],
    faqs: [
      {
        question: 'Is bubble insulation the same as XLPE foam?',
        answer:
          'No. Bubble insulation is air bubble film between foils. XLPE foam is a solid closed-cell foam sheet. Both can carry the same foil facing, which is why they look alike.',
      },
      {
        question: 'Which is better for a PEB roof?',
        answer:
          'Foil-faced XLPE foam, for most permanent buildings. It handles the radiant load as well as bubble insulation does, adds a solid insulating core, damps rain noise, and is available in fire-rated grades.',
      },
      {
        question: 'Is XLPE foam fitted the same way as bubble insulation?',
        answer:
          'Largely, yes. It comes in rolls and goes in the same positions, under the deck or between the purlins and the sheet.',
      },
    ],
    keywords: [
      'bubble insulation',
      'bubble insulation vs XLPE',
      'air bubble insulation sheet',
      'bubble foil insulation',
      'roofing bubble sheet',
    ],
  },
  {
    slug: 'xlpe-vs-thermocol',
    kind: 'comparison',
    title: 'XLPE foam vs thermocol (EPS) insulation',
    seoTitle: 'XLPE Foam vs Thermocol (EPS) Insulation | Paramount Foams',
    description:
      'Thermocol and XLPE foam insulate about equally well when new and dry. Where they differ is moisture, durability, flexibility and fire. A plain comparison.',
    image: '/foams/XPE-foams/xpe-foam-2.jpg',
    shortAnswer: [
      'When new and dry, both insulate about equally well per millimetre.',
      'Thermocol is rigid and cheap, which suits flat, enclosed, dry jobs such as sandwich panels and cold-room walls.',
      'XLPE foam is flexible, closed cell and does not crumble, which suits roofs, pipes, ducts, and anywhere moisture, movement or handling is involved.',
      'Standard thermocol melts and drips in a fire. Our fire-retardant XLPE grades carry BS 476 Class 1 and Class O ratings.',
    ],
    intro: [
      'Thermocol is the everyday Indian name for expanded polystyrene, or EPS: the white, rigid, beaded board used for packaging, false ceilings, cold rooms and, often, roof insulation. XLPE foam is a flexible closed-cell cross-linked polyethylene sheet. Both are lightweight plastic foams and both insulate well, so the choice comes down to where they are going.',
      'When new and dry, a good EPS board and XLPE foam have similar thermal conductivity, in the region of 0.03 to 0.04 W/m·K. The differences show up in handling, moisture, fire, and how each one ages.',
    ],
    comparison: {
      ourLabel: 'XLPE foam',
      theirLabel: 'thermocol (EPS)',
      rows: [
        { label: 'Material', ours: 'Cross-linked polyethylene, closed cell', theirs: 'Expanded polystyrene beads fused into board' },
        { label: 'Form', ours: 'Flexible sheets, rolls and pre-formed tubes', theirs: 'Rigid boards and moulded shapes' },
        { label: 'Thermal conductivity (new, dry)', ours: 'Around 0.034 W/m·K', theirs: 'Around 0.03 to 0.04 W/m·K, by density' },
        { label: 'Moisture', ours: 'Closed cells; negligible water absorption', theirs: 'Can take on water between the beads over time' },
        { label: 'Durability', ours: 'Tough and resilient; does not crumble', theirs: 'Brittle; dents, crumbles and sheds beads' },
        { label: 'Curves, pipes and ducts', ours: 'Wraps around them', theirs: 'Has to be cut or moulded to fit' },
        { label: 'Fire', ours: 'FR grades: BS 476 Part 7 Class 1, Part 6 Class O', theirs: 'Melts and drips unless a fire-retardant grade' },
        { label: 'Upfront cost', ours: 'Higher', theirs: 'Lower' },
      ],
      chooseTheirs: [
        'You need a rigid, flat board, such as a sandwich panel core',
        'The insulation will be fully enclosed and kept dry',
        'Lowest material cost is the priority',
      ],
      chooseOurs: [
        'It goes under a roof, around a pipe, or on a duct',
        'Moisture, condensation or humidity is present',
        'It will be handled, walked on, vibrated or left exposed',
        'A fire rating is specified',
      ],
    },
    sections: [
      {
        heading: 'Under a roof',
        paragraphs: [
          'Thermocol has long been used under roofs and in false ceilings because it is cheap and easy to find. Under a metal roof it has two problems. Plain thermocol does not reflect radiant heat, which is most of the load, and as a rigid board it is hard to fit to profiled sheets without leaving gaps, which become hot spots and condensation points. Foil-faced XLPE comes in rolls that follow the roof and seal at the joints.',
        ],
      },
      {
        heading: 'On pipes and ducts',
        paragraphs: [
          'Thermocol pipe sections exist, but they are brittle and need a separate vapour barrier on chilled lines. Closed-cell XLPE tube and pipe sections slide on, follow bends, and act as their own vapour barrier.',
        ],
      },
      {
        heading: 'How each one ages',
        paragraphs: [
          'EPS does not rot, but it is brittle: it dents, crumbles at the edges and sheds beads when handled or vibrated, and over long periods in damp conditions it can take on moisture between the beads. XLPE foam is cross-linked, which is what makes it tough and resilient, and its closed cells keep water out.',
        ],
      },
      {
        heading: 'Cost',
        paragraphs: [
          'Thermocol is usually the cheaper material, and for a rigid, dry, enclosed application it is often the right one. We would rather you use it there than pay for properties you do not need. Where moisture, movement or fire is in the picture, XLPE foam earns its price.',
        ],
      },
    ],
    productSlugs: ['xpe-foam', 'peb-roof-insulation-foam', 'pipe-insulation-foam'],
    applicationSlugs: ['construction', 'hvac'],
    relatedSlugs: ['xlpe-vs-glass-wool', 'xlpe-vs-bubble-insulation', 'roof-heat-insulation'],
    faqs: [
      {
        question: 'Is thermocol good for roof insulation?',
        answer:
          'It insulates, but under a metal roof it is not the best choice: plain thermocol does not reflect radiant heat, it is hard to fit to profiled sheets without gaps, and it is brittle. Foil-faced XLPE foam addresses all three.',
      },
      {
        question: 'What is thermocol made of?',
        answer:
          'Expanded polystyrene, or EPS: polystyrene beads expanded with steam and fused into blocks and boards. Thermocol was a trade name that became the everyday word for it in India.',
      },
      {
        question: 'Which lasts longer, thermocol or XLPE foam?',
        answer:
          'Where there is moisture, movement or handling, XLPE foam. It is cross-linked and closed cell, so it does not crumble or take on water. In a dry, enclosed, static application, both last well.',
      },
    ],
    keywords: [
      'XLPE vs thermocol',
      'thermocol insulation',
      'thermocol vs XLPE foam',
      'EPS vs XLPE',
      'thermocol for roof insulation',
    ],
  },
  {
    slug: 'xlpe-vs-glass-wool',
    kind: 'comparison',
    title: 'XLPE foam vs glass wool insulation',
    seoTitle: 'XLPE Foam vs Glass Wool Insulation | Paramount Foams',
    description:
      'Glass wool and XLPE foam both insulate well but suit different jobs. Moisture, fire, temperature, handling and sound, compared honestly.',
    image: '/foams/duct-insulation-foam/thermal-insulation-foam-845x684.jpg',
    shortAnswer: [
      'Glass wool tolerates far higher temperatures and is non-combustible in most grades. For hot equipment, or where a non-combustible material is required, use it.',
      'Glass wool absorbs airborne sound better than closed-cell foam, which makes it a good acoustic infill in partitions and ceilings.',
      'XLPE foam is closed cell, so it does not absorb water and is its own vapour barrier. Wet glass wool loses much of its insulating value, so on cold or damp surfaces it needs a perfectly sealed vapour barrier.',
      'XLPE foam sheds no fibres and needs no protective gear to handle, which matters in homes, food plants, clean rooms and exposed ceilings.',
    ],
    intro: [
      'Glass wool is a mat of fine glass fibres, sold as rolls and slabs and used in false ceilings, partitions, ducts and hot equipment. XLPE foam is a closed-cell cross-linked polyethylene sheet. Both are good insulators, and each is clearly better than the other at some things.',
      'In short: glass wool wins on heat resistance, fire and sound absorption. XLPE foam wins on moisture, cleanliness and handling. Which of those your job needs decides it.',
    ],
    comparison: {
      ourLabel: 'XLPE foam',
      theirLabel: 'glass wool',
      rows: [
        { label: 'Material', ours: 'Closed-cell cross-linked polyethylene foam', theirs: 'Fine glass fibres bonded into a mat' },
        { label: 'Thermal conductivity', ours: 'Around 0.034 W/m·K', theirs: 'Around 0.03 to 0.04 W/m·K, by density' },
        { label: 'Water and humidity', ours: 'Closed cells; does not absorb water', theirs: 'Absorbs moisture; needs a sealed vapour barrier on cold surfaces' },
        { label: 'Service temperature', ours: 'Up to 120 °C', theirs: 'Much higher; suits hot equipment and exhaust ducts' },
        { label: 'Fire', ours: 'FR grades: BS 476 Part 7 Class 1, Part 6 Class O', theirs: 'Non-combustible in most grades' },
        { label: 'Sound', ours: 'Damps vibration and impact noise', theirs: 'Absorbs airborne sound well' },
        { label: 'Handling', ours: 'No fibres; no protective gear needed', theirs: 'Fibres irritate skin, eyes and airways; gloves and masks needed' },
        { label: 'Holding its shape', ours: 'Resilient; springs back after compression', theirs: 'Compresses and sags if crushed or wet' },
      ],
      chooseTheirs: [
        'Surfaces run above 120 °C',
        'A non-combustible material is required',
        'You need acoustic infill inside dry partitions or ceilings',
      ],
      chooseOurs: [
        'The surface is cold, so condensation is a risk',
        'The air is humid, or the insulation could get wet',
        'Fibres are unacceptable: homes, food, pharma, clean rooms',
        'The insulation is exposed and needs a clean, finished surface',
      ],
    },
    sections: [
      {
        heading: 'On cold surfaces',
        paragraphs: [
          'This is where the two differ most. On a chilled water pipe, an AC duct or a metal roof at night, water vapour moves towards the cold surface. It passes straight into glass wool and condenses inside it, and wet glass wool insulates poorly and drips. Glass wool can still be used there, but only behind a vapour barrier that is perfectly sealed and stays that way. Closed-cell XLPE foam is its own vapour barrier, so the insulation and the barrier are the same layer.',
        ],
      },
      {
        heading: 'On hot surfaces and in fire-critical areas',
        paragraphs: [
          'Glass wool handles temperatures well beyond the 120 °C limit of polyethylene foam, so it is the right material for hot equipment and exhaust ducts. It is also non-combustible in most grades. If your specification calls for a non-combustible material, use glass wool or another mineral fibre. Where a BS 476 rated material is acceptable, our fire-retardant XLPE grades carry Part 7 Class 1 and Part 6 Class O.',
        ],
      },
      {
        heading: 'Handling and cleanliness',
        paragraphs: [
          'Glass wool fibres irritate skin, eyes and airways, so installers need gloves, long sleeves and masks, and damaged insulation can shed fibres into the space. XLPE foam is fibre-free and dust-free. That matters in homes, offices, food and pharmaceutical facilities, and anywhere the insulation is left exposed.',
        ],
      },
      {
        heading: 'Sound',
        paragraphs: [
          'Glass wool is the better sound absorber of the two, which is why it is used as infill in partitions and acoustic ceilings. Closed-cell XLPE reflects more sound than it absorbs, but it is good at damping vibration and impact noise. For airborne absorption in our own range, see our open cell acoustic foam.',
        ],
      },
    ],
    productSlugs: ['xpe-foam', 'pipe-insulation-foam', 'peb-roof-insulation-foam', 'open-cell-foam'],
    applicationSlugs: ['hvac', 'construction'],
    relatedSlugs: ['stop-condensation', 'xlpe-vs-thermocol', 'soundproofing-foam'],
    faqs: [
      {
        question: 'Is glass wool better than XLPE foam?',
        answer:
          'For hot surfaces, non-combustible requirements and sound absorption, yes. For cold surfaces, humid conditions, exposed finishes, and anywhere fibres are a problem, XLPE foam is the better material.',
      },
      {
        question: 'Can glass wool be used for AC duct insulation?',
        answer:
          'It is used, with a foil vapour barrier that has to be continuous and well sealed, because any break lets moisture into the wool. Closed-cell foam avoids that dependency because the foam itself is the barrier.',
      },
      {
        question: 'Is XLPE foam safe to handle?',
        answer:
          'Yes. It is fibre-free, dust-free and odourless, and needs no protective equipment beyond what you would use for any cutting work.',
      },
    ],
    keywords: [
      'XLPE vs glass wool',
      'glass wool insulation',
      'glass wool vs XLPE foam',
      'duct insulation glass wool alternative',
    ],
  },
  {
    slug: 'xpe-vs-epe-foam',
    kind: 'comparison',
    title: 'XPE vs EPE foam: what is the difference?',
    seoTitle: 'XPE vs EPE Foam: What Is the Difference? | Paramount Foams',
    description:
      'EPE and XPE are both polyethylene foams, but only XPE is cross-linked. What that changes for strength, heat, insulation and cost, and when to use each.',
    image: '/foams/XPE-foams/xpe-foam-1.jpg',
    shortAnswer: [
      'EPE is not cross-linked. It is softer and cheaper, and ideal for packaging and short-life cushioning.',
      'XPE is cross-linked, which gives it finer and more uniform cells, higher strength, better heat resistance, and steadier insulation over the years.',
      'For insulation, flooring underlay, mats and anything expected to last, choose XPE. For protecting goods in transit, EPE is usually enough.',
      'IXPE is XPE cross-linked by electron beam instead of chemistry, for thinner gauges and a finer surface.',
    ],
    intro: [
      'EPE and XPE are both polyethylene foams and can look almost identical on the roll. The difference is one step in how they are made. EPE, expanded polyethylene, is foamed without cross-linking. XPE is chemically cross-linked as it foams, which locks the polymer chains into a three-dimensional network.',
      'That one step changes almost everything that matters in use: how fine and even the cells are, how strong the foam is, how much heat it can take, and how well it holds its shape and insulating value over years.',
    ],
    comparison: {
      ourLabel: 'XPE foam',
      theirLabel: 'EPE foam',
      rows: [
        { label: 'Cross-linked', ours: 'Yes, chemically', theirs: 'No' },
        { label: 'Cell structure', ours: 'Fine, uniform closed cells', theirs: 'Larger, less uniform closed cells' },
        { label: 'Strength and tear resistance', ours: 'Higher', theirs: 'Lower' },
        { label: 'Recovery after compression', ours: 'Springs back; low permanent set', theirs: 'Takes a permanent set under sustained load' },
        { label: 'Heat resistance', ours: 'Service to around 120 °C', theirs: 'Softens at lower temperatures' },
        { label: 'Thermal insulation', ours: 'Around 0.034 W/m·K, stable over years', theirs: 'Insulates when new; not made for long-term duty' },
        { label: 'Typical uses', ours: 'Insulation, underlay, mats, automotive, tapes', theirs: 'Packaging, cushioning, protective sheets' },
        { label: 'Upfront cost', ours: 'Higher', theirs: 'Lower' },
      ],
      chooseTheirs: [
        'You are protecting goods in transit or storage',
        'The foam has a short working life',
        'Lowest cost per square metre matters most',
      ],
      chooseOurs: [
        'It is insulation for a building, pipe or duct',
        'It will carry load or be walked on, as in mats and underlay',
        'It will see heat, sun, or years of service',
        'You need consistent thickness and density for converting or lamination',
      ],
    },
    sections: [
      {
        heading: 'What cross-linking changes',
        paragraphs: [
          'Polyethylene chains are long and slippery. Left alone, they slide past each other when warmed or loaded, which is why EPE softens with heat and slowly takes a set under weight. Cross-linking ties the chains together at points along their length. The foam that results is tougher, recovers its shape, tolerates higher temperatures, and has a finer, more even cell that insulates consistently.',
        ],
      },
      {
        heading: 'For insulation',
        paragraphs: [
          'Insulation is expected to work for the life of a building or system, often under hot roofs or on cold pipes. XPE keeps its structure and its thermal conductivity, around 0.034 W/m·K, through that service. EPE will insulate when it is new, but it is not made for long-term duty under heat and load.',
        ],
      },
      {
        heading: 'For packaging',
        paragraphs: [
          'Here EPE is often the sensible choice. A carton insert or protective wrap needs to cushion a product for weeks, not years, and EPE does that at lower cost. XPE earns its place in packaging where the foam is reused, needs a precise die-cut, or has to meet a specific requirement such as anti-static. Our range is cross-linked; if a job is better served by EPE, we will tell you.',
        ],
      },
      {
        heading: 'XPE, XLPE and IXPE',
        paragraphs: [
          'XLPE is the general name for cross-linked polyethylene foam, and XPE is the chemically cross-linked route to it, so in practice the two names describe the same material. IXPE is cross-linked by electron beam instead, which gives an even finer cell and allows thicknesses down to 0.15 mm.',
        ],
      },
    ],
    productSlugs: ['xpe-foam', 'ixpe-foam', 'ultra-thin-ixpe-foam'],
    applicationSlugs: ['packaging-oem', 'construction'],
    relatedSlugs: ['xlpe-vs-thermocol', 'xlpe-vs-bubble-insulation'],
    faqs: [
      {
        question: 'Is EPE foam the same as XPE foam?',
        answer:
          'No. Both are polyethylene foams, but XPE is cross-linked and EPE is not. That makes XPE stronger, more heat resistant, and better at holding its shape and insulating value.',
      },
      {
        question: 'Is XPE better than EPE?',
        answer:
          'For insulation, mats, underlay and anything long-lived, yes. For short-life packaging and cushioning, EPE does the job at lower cost.',
      },
      {
        question: 'Is XLPE the same as XPE?',
        answer:
          'In practice, yes. XLPE is the general term for cross-linked polyethylene foam; XPE refers to the chemically cross-linked version, which is what most XLPE foam is.',
      },
    ],
    keywords: [
      'XPE vs EPE',
      'EPE foam',
      'EPE vs XPE foam',
      'difference between EPE and XPE',
      'EPE foam sheet',
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getGuidesBySlugs(slugs: string[]): Guide[] {
  return slugs.map((s) => getGuideBySlug(s)).filter((g): g is Guide => Boolean(g));
}

export function getGuidesForProduct(productSlug: string): Guide[] {
  return guides.filter((g) => g.productSlugs.includes(productSlug));
}

export function getGuidesForApplication(applicationSlug: string): Guide[] {
  return guides.filter((g) => g.applicationSlugs.includes(applicationSlug));
}
