import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/layout/PageHero';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Paramount Foams Pvt Ltd: India\'s first indigenous manufacturer of XPE Polyethylene Insulation, incorporated in 2000. 25+ years of XLPE foam manufacturing expertise across 7 product categories, Insulogy thermal insulation, ADHINS coatings, and B2B wholesale supply across India and 8+ countries.',
};

const values = [
  { title: 'Quality First', description: 'Every batch is tested against IS 12544, ISO 844, ASTM D1621, BS 476, and other international standards. Third-party lab verification available on request.' },
  { title: 'Customer Partnership', description: 'We work with wholesalers, OEM manufacturers, and institutional buyers as long-term partners, with consistent lead times and dedicated account support.' },
  { title: 'Innovation', description: 'From our Insulogy thermal insulation sub-brand to fire protection coatings developed in collaboration with CSIR-CBRI Roorkee, we invest continuously in R&D and formulation technology.' },
  { title: 'Integrity', description: 'Transparent pricing, honest lead times, and consistent quality: every order, every time. What we quote is what you receive.' },
];

// Replace src values with real photos when available.
// Recommended dimensions: 1200×800px, JPEG, <300 KB each.
const facilityPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80',
    alt: 'Paramount Foams manufacturing plant',
    caption: 'Manufacturing Plant',
    // Top-left: occupies 2 columns × 2 rows (the hero tile)
    gridClass: 'col-start-1 col-span-2 row-start-1 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    alt: 'XLPE foam extrusion line',
    caption: 'Extrusion Line',
    // Top-right
    gridClass: 'col-start-3 row-start-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    alt: 'Quality control and testing lab',
    caption: 'QC & Testing Lab',
    // Middle-right
    gridClass: 'col-start-3 row-start-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80',
    alt: 'Foam sheet cutting and finishing',
    caption: 'Cutting & Finishing',
    // Bottom-left: single tile
    gridClass: 'col-start-1 row-start-3',
  },
  {
    src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80',
    alt: 'Finished goods warehouse and dispatch',
    caption: 'Warehouse & Dispatch',
    // Bottom-right: spans 2 columns
    gridClass: 'col-start-2 col-span-2 row-start-3',
  },
];

const milestones = [
  { year: '2000', event: 'Paramount Foam Pvt Ltd incorporated on 14th February 2000, registered with Dy. Registrar of Companies, N.C.T. of Delhi and Haryana. Manufacturing operations commenced at 0-1 and 0-1A, Industrial Area, Sonepat, Haryana, under Director Ajay Gupta (MTech, University of Sheffield). Became the first Indian company to indigenously manufacture XPE Polyethylene Insulation.' },
  { year: '2008', event: 'Expanded the foam product range with a dedicated sports and fitness line, introducing yoga mats, gym mats, and play mats for institutional and wholesale buyers.' },
  { year: '2012', event: 'Grew the sports range further with professional wrestling mats, kabaddi mats, and sports flooring systems for institutional buyers across India.' },
  { year: '2015', event: 'Invested in in-house laser-imprint branding technology, enabling custom OEM logos and patterns on any foam product.' },
  { year: '2018', event: 'Launched FR-XPE fire-retardant foam for automotive and construction markets, achieving Class O (BS 476) and CBRI approval.' },
  { year: '2021', event: 'Expanded export operations to 8+ countries and introduced the Radiant Barrier Hybrid Reflective Insulation for PEB structures.' },
  { year: '2023', event: 'Launched the Insulogy sub-brand, a dedicated range of advanced thermal and acoustic insulation products including Thermo Isolate, Acco Isolate Acoustic, NBR Elastomeric Foam, and XPE Pipe Insulation.' },
  { year: '2024', event: 'Introduced the ADHINS product line: synthetic rubber adhesives, UV-protective coatings, intumescent fire paint (CSIR-CBRI technology), and food-grade duct sealant.' },
  { year: '2025', event: 'Added IXPE Irradiation Crosslinked foam to the product range, expanded into Automotive & OEM with Prothin Foam, and Railway & Transit applications with EN 45545-2 and IMO-compliant insulation solutions. Now 9 official product lines across 7 categories.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="India's Original XPE Pioneer"
        subtitle="Incorporated on 14th February 2000, Paramount Foam Pvt Ltd became the first Indian company to indigenously manufacture Polyethylene Insulation for thermal and sound insulation, operating from Sonepat, Haryana."
      />

      {/* Who we are */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 mb-6">
              Pioneers of XPE foam in India.
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Paramount Foam Pvt Ltd is the first Indian company to indigenously manufacture
              Polyethylene Insulation for both thermal and sound insulation. Founded in 2000 at our
              state-of-the-art facility in Sonepat, Haryana, we produce Paramount FR-XPE: a
              cross-linked closed-cell polyethylene foam where millions of independent, non-intercommunicating
              cells trap nitrogen gas, giving the material its outstanding thermal resistance,
              moisture barrier, and vibration-dampening properties that remain stable for the lifetime
              of the installation. From sheets, rolls, and pre-formed pipes to yoga mats, baby play
              mats, and sports flooring, every product is engineered, tested, and certified before
              it leaves our facility.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-surface py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">

            {/* Pillar 1: Made in India */}
            <ScrollReveal className="p-10 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">Local Manufacturing</p>
                <h3 className="font-heading text-xl font-bold text-primary-900 mb-3">
                  Made in India. Made for India.
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Our factory at 0-1 and 0-1A, Industrial Area, Sonepat, Haryana is entirely
                  home-grown. We handle everything in-house: from indigenous compound formation right
                  through to finished product. Shorter lead times, lower freight costs, and products
                  engineered for Indian conditions including extreme heat, high humidity, and monsoon
                  moisture.
                </p>
              </div>
            </ScrollReveal>

            {/* Pillar 2: Quality & testing */}
            <ScrollReveal delay={0.1} className="p-10 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">Quality</p>
                <h3 className="font-heading text-xl font-bold text-primary-900 mb-3">
                  <span className="text-primary-600">Paramount</span> quality. Independently certified.
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Every product is tested by accredited independent laboratories against national and
                  international standards. When a certificate appears on our product sheet, it has
                  been earned.
                </p>
              </div>
            </ScrollReveal>

            {/* Pillar 3: Sustainability & innovation */}
            <ScrollReveal delay={0.2} className="p-10 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">Sustainability and Innovation</p>
                <h3 className="font-heading text-xl font-bold text-primary-900 mb-3">
                  Better materials. Lighter footprint.
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Paramount FR-XPE is CFC/HCFC-free, RoHS compliant, and built to outlast conventional
                  insulation materials. The closed-cell structure means insulation properties are
                  retained for the life of the product, eliminating the thermal degradation that
                  affects open-cell and fibre-based alternatives.
                </p>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Facility"
              title="Inside the Factory"
              subtitle="A look at the manufacturing plant, machinery, and processes behind every Paramount Foams product."
            />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-3 auto-rows-[220px] gap-3">
            {facilityPhotos.map((photo, i) => (
              <ScrollReveal
                key={photo.caption}
                delay={i * 0.07}
                className={photo.gridClass}
              >
                <div className="relative h-full rounded-2xl overflow-hidden group">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-white text-xs font-semibold tracking-wide">
                    {photo.caption}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <SectionHeading eyebrow="Purpose" title="Mission & Vision" />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="bg-primary-900 text-white p-8 rounded-2xl h-full">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-300 mb-3">Mission</p>
                <p className="text-white/90 leading-relaxed">
                  It is our mission, the basis of our existence, to successfully develop, produce and sell
                  high-quality Paramount FR-XPE contributing to a better quality of life and a healthy environment.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-surface border border-slate-200 p-8 rounded-2xl h-full">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Vision</p>
                <p className="text-slate-600 leading-relaxed">
                  Our customers acknowledge us as the leading producer and partner when it comes to
                  Paramount FR-XPE both in terms of performance and the environment.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <SectionHeading eyebrow="What We Stand For" title="Our Values" />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="flex gap-4 bg-white p-6 rounded-2xl shadow-sm">
                  <CheckCircle className="w-6 h-6 text-primary-600 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-heading font-semibold text-primary-900 mb-1">{v.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <SectionHeading eyebrow="Our Journey" title="Company Milestones" align="left" />
          </ScrollReveal>
          <div className="mt-12 relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-primary-100" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <ScrollReveal key={m.year} delay={i * 0.08}>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-primary-900 text-white flex items-center justify-center text-xs font-bold shrink-0 z-10">
                      {m.year.slice(2)}
                    </div>
                    <div className="pt-2">
                      <span className="text-accent font-bold text-sm">{m.year}</span>
                      <p className="text-slate-600 mt-1">{m.event}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
