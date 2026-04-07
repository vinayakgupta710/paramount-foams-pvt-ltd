import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/layout/PageHero';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Paramount Foams Pvt Ltd — 15+ years of XLPE foam manufacturing expertise, custom branding capability, and B2B wholesale supply.',
};

const values = [
  { title: 'Quality First', description: 'Every product is tested against IS 12544 and international standards before dispatch.' },
  { title: 'Customer Partnership', description: 'We work with wholesalers and institutions as long-term partners, not just transaction buyers.' },
  { title: 'Innovation', description: 'Continuous investment in formulation R&D and manufacturing technology keeps us ahead of the curve.' },
  { title: 'Integrity', description: 'Transparent pricing, honest lead times, and consistent quality — every order, every time.' },
];

// Replace src values with real photos when available.
// Recommended dimensions: 1200×800px, JPEG, <300 KB each.
const facilityPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80',
    alt: 'Factory exterior — Paramount Foams manufacturing plant',
    caption: 'Manufacturing Plant',
    span: 'col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    alt: 'XLPE foam extrusion line',
    caption: 'Extrusion Line',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    alt: 'Quality control and testing lab',
    caption: 'QC & Testing Lab',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80',
    alt: 'Foam sheet cutting and finishing',
    caption: 'Cutting & Finishing',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80',
    alt: 'Finished goods warehouse and dispatch',
    caption: 'Warehouse & Dispatch',
    span: '',
  },
];

const milestones = [
  { year: '2008', event: 'Founded in India as a small-scale XLPE foam converter.' },
  { year: '2012', event: 'Expanded into sports foam — launched first yoga mat and gym mat lines.' },
  { year: '2015', event: 'Invested in in-house laser imprint branding technology.' },
  { year: '2018', event: 'Launched FR-XPE for automotive and construction markets.' },
  { year: '2021', event: 'Expanded export operations to 8+ countries.' },
  { year: '2024', event: 'Launched new insulation product line: Thermo Isolate and Acco Isolate Acoustic.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="15+ Years of Foam Engineering"
        subtitle="From a small converter to India's trusted XLPE foam manufacturer — built on quality, trust, and technical expertise."
      />

      {/* Story */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="prose prose-lg text-slate-600 max-w-none">
              <p>
                Paramount Foams Pvt Ltd was established in India with a single purpose: to manufacture
                high-quality cross-linked polyethylene (XLPE) foam products that meet the demanding
                requirements of professional applications. Over 15 years, we have grown from a small
                foam converter into a recognised manufacturer supplying wholesale buyers across India
                and internationally.
              </p>
              <p>
                Our product range now spans 17+ variants across five categories — sports and fitness,
                agricultural, kids and education, thermal insulation, and construction and
                waterproofing. Every product is manufactured in our facility using quality raw
                materials and tested to national and international standards.
              </p>
              <p>
                A key differentiator is our in-house laser-imprint branding capability, which allows
                us to add custom logos, patterns, and text to any foam product — making us a preferred
                OEM partner for sports brands and institutional buyers.
              </p>
            </div>
          </ScrollReveal>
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
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[220px]">
            {facilityPhotos.map((photo, i) => (
              <ScrollReveal
                key={photo.caption}
                delay={i * 0.07}
                className={photo.span === 'col-span-2' ? 'col-span-2' : ''}
              >
                <div className="relative h-full rounded-2xl overflow-hidden group">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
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

      {/* Values */}
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <SectionHeading eyebrow="What We Stand For" title="Mission & Values" />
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
