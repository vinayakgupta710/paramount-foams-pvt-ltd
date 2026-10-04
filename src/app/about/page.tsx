import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CheckCircle } from 'lucide-react';
import { pageMetadata, SITE_NAME } from '@/lib/site';

// This page is about the company, not the products. It used to describe itself
// as an "XPE and XLPE foam manufacturer" in its description and an H2, and
// Search Console showed it outranking the XPE/XLPE product page for "xpe foam
// manufacturer". Product terms belong on product pages; here they are links
// to those pages, so this page passes its relevance on instead of competing.
const TITLE = 'About Us';
const DESCRIPTION =
  'Paramount Foams Pvt Ltd was incorporated in 2000 and was among the first companies to make cross-linked polyethylene foam in India. Our story, our Sonipat plant, and the Insulogy brand.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/about',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
};

const inlineLink = 'text-primary-600 underline underline-offset-2 hover:text-primary-800';

const values = [
  { title: 'Quality First', description: 'We build consistency into every grade of foam we make, so performance stays dependable from the first roll to the thousandth. What you specify is what you receive.' },
  { title: 'Customer Partnership', description: 'We treat wholesalers, OEM manufacturers, and institutional buyers as long-term partners, with spec guidance, consistent lead times, and dedicated account support.' },
  { title: 'Innovation', description: 'From our Insulogy thermal insulation sub-brand to fire protection coatings, we invest continuously in R&D and formulation technology.' },
  { title: 'Integrity', description: 'Transparent pricing, honest lead times, and consistent performance: every order, every time. What we quote is what you receive.' },
];

const facilityPhotos = [
  {
    src: '/paramount-factory/2Z9A6422.webp',
    alt: 'Paramount Foams manufacturing plant',
    caption: 'Manufacturing Plant',
    gridClass: 'col-start-1 col-span-2 row-start-1 row-span-2',
  },
  {
    src: '/paramount-factory/2Z9A6427.webp',
    alt: 'XPE foam extrusion line',
    caption: 'Extrusion Line',
    gridClass: 'col-start-3 row-start-1',
  },
  {
    src: '/paramount-factory/030_2Z9A6436.webp',
    alt: 'Foam processing on the production floor',
    caption: 'Foam Processing',
    gridClass: 'col-start-3 row-start-2',
  },
  {
    src: '/paramount-factory/032_2Z9A6437.webp',
    alt: 'Paramount Foams production floor',
    caption: 'Production Floor',
    gridClass: 'col-start-1 row-start-3',
  },
  {
    src: '/paramount-factory/033_2Z9A6439.webp',
    alt: 'Finished XPE foam rolls in the warehouse',
    caption: 'Finished Rolls',
    gridClass: 'col-start-2 row-start-3',
  },
  {
    src: '/paramount-factory/2Z9A6446.webp',
    alt: 'Quality inspection on the factory floor',
    caption: 'Quality Inspection',
    gridClass: 'col-start-3 row-start-3',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="India's Original XPE Pioneer"
        subtitle="Paramount Foam Pvt Ltd became one of the first homegrown manufacturers of polyethylene insulation for thermal and acoustic insulation, engineering foam from our own plant in Sonipat, Haryana."
      />

      {/* Who we are */}
      <section className="bg-white py-20">
        <Container size="content" className="text-center">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 mb-6">
              The company behind Insulogy, since 2000.
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed text-justify">
              Mr. Ajay Gupta (MSC. MEngg. in Polymer science & Technology from University of Sheffield, UK), is the
              first person to introduce and manufacture Crosslinked Polyethylene Foams in India. Paramount Foams Pvt. Ltd.
              has now started{' '}
              <Link href="/solutions/insulation-thermal/xpe-foam" className={inlineLink}>
                Insulogy Brand XPE/XLPE foam
              </Link>{' '}
              for Thermal & Sound Insulation.
              
              Insulogy (Insulation + Technology) by Paramount is Crosslinked Closed cell Polyethylene foam produced by 
              crosslinking the Ethylene molecules TRI-Dimensionally thus providing very good mechanical strength and 
              thermal Insulation properties. It is also made in Flame Retardant Grade and open cell structure for sound 
              Insulation.
              
              Insulogy XPE/XLPE by Paramount has very high moisture resistance so it retains its Insulation properties 
              in humid environment for a very long period without any additional moisture barrier. Insulogy XPE/XLPE 
              by Paramount also provides excellent sound Insulation and capable of dampening vibrations.    

              It is specified across HVAC, automotive, PEB structures, defence, sports, and waterproofing. 
              From sheets, rolls, and{' '}
              <Link href="/solutions/insulation-thermal/pipe-insulation-foam" className={inlineLink}>
                pre-formed pipes
              </Link>{' '}
              to{' '}
              <Link href="/solutions/sports-fitness/camping-mat" className={inlineLink}>
                camping mats
              </Link>
              ,{' '}
              <Link href="/solutions/kids-education/play-mat" className={inlineLink}>
                baby play mats
              </Link>
              , and sports flooring, every product
              is engineered and made at our own plant in Sonipat.
            </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Three pillars */}
      <section className="bg-surface py-20">
        <Container size="content">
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
                  Our plant at Sonipat, Haryana is entirely home-grown, and we control the process
                  end to end, from compound formulation right through to finished product, with
                  optional metalized foil, aluminium foil, UV barrier film, and adhesive-coated
                  finishes. The result is shorter lead times, lower freight cost, and foam engineered
                  for Indian conditions, from extreme heat and high humidity to monsoon moisture.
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
                  <span className="text-primary-600">Paramount</span> quality, built in.
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Quality is built into the formulation and the process, not bolted on at the end.
                  We engineer every grade to perform dependably across the demanding conditions it is
                  specified for, from HVAC and automotive to construction and sports.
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
                  Insulogy by Paramount XPE/XLPE is CFC and HCFC free, RoHS compliant, and engineered
                  to outlast conventional insulation materials. Its closed-cell structure holds its
                  insulating performance for the life of the product, avoiding the thermal degradation
                  that affects open-cell and fibre-based alternatives, so systems keep running
                  efficiently for longer.
                </p>
              </div>
            </ScrollReveal>

          </div>
        </Container>
      </section>

      {/* Facility */}
      <section className="bg-surface py-16">
        <Container size="wide">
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
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16">
        <Container size="content">
          <ScrollReveal>
            <SectionHeading eyebrow="Purpose" title="Mission & Vision" />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="bg-primary-900 text-white p-8 rounded-2xl h-full">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-300 mb-3">Mission</p>
                <p className="text-white/90 leading-relaxed">
                  It is our mission, the basis of our existence, to successfully develop, produce and sell
                  high-quality Insulogy by Paramount XPE/XLPE contributing to a better quality of life and a healthy environment.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-surface border border-slate-200 p-8 rounded-2xl h-full">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Vision</p>
                <p className="text-slate-600 leading-relaxed">
                  Our customers acknowledge us as the leading producer and partner when it comes to
                  Insulogy by Paramount XPE/XLPE both in terms of performance and the environment.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-surface py-16">
        <Container size="content">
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
        </Container>
      </section>

      {/* Where we are */}
      <section className="bg-white py-20">
        <Container size="content" className="text-center">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 mb-6">
                Made in Sonipat. Supplied across India.
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed text-justify">
                Our plant sits in the industrial belt of Sonipat, Haryana, and the company is
                registered out of Pitampura in New Delhi. Everything we sell is made there, on our
                own lines, rather than imported and relabelled. That is the whole reason we can hold
                a specification: when a customer comes back two years later for the same grade, we
                are still the ones making it.

                Most of our work is with wholesalers, distributors, OEM manufacturers, and HVAC
                contractors, in bulk sheets, rolls, pre-formed pipe sections, and finished products.
                Widths, densities, colours, and facings are made to order. If you are replacing an
                imported product or matching a spec someone else wrote, send us the datasheet. We
                will tell you which of our grades is the equivalent, or tell you honestly if we do
                not have one.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
