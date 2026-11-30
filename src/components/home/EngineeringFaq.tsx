import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

// Questions specifiers ask before they ask about a product. These are
// deliberately different from the per-product FAQs (which carry their own
// FAQPage markup), so no question is marked up on two pages.
//
// Answers are built only from facts published elsewhere on the site. There is
// no minimum-order or lead-time answer because neither is published yet.
export const ENGINEERING_FAQS: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: 'Which fire standards has your foam been tested to?',
    answer:
      'Our XLPE foam is tested by NABL-accredited laboratories to BS 476 Part 6, where it recorded a fire propagation index of 3.48 and achieved Class O, and to BS 476 Part 7, where it recorded no flame spread and achieved Class 1. If your project names a different standard, tell us at enquiry and we will confirm which grade and test report applies.',
    link: { href: '/quality', label: 'See the test results' },
  },
  {
    question: 'How do I work out the insulation thickness I need?',
    answer:
      'Thermal resistance is thickness divided by thermal conductivity, so at 0.034 W/m·K every 10 mm of XPE adds about 0.29 m²K/W. On a metal roof the reflective foil facing usually matters more than extra thickness, because radiant heat is the dominant load. Our calculator gives a starting thickness and roll count; send us the roof or duct build-up and we will confirm it.',
    link: { href: '/tools/insulation-calculator', label: 'Open the thickness calculator' },
  },
  {
    question: 'What facings and laminations can you supply?',
    answer:
      'Aluminium foil, Alupet, metallised PET film, and UV barrier film, on one or both faces, with an optional pressure-sensitive adhesive backing for direct application to sheet metal. The facing is chosen by where the foam sits: foil for radiant heat and vapour, UV film for exposed outdoor runs, bare foam for concealed runs.',
    link: { href: '/products/insulation-thermal/peb-roof-insulation-foam', label: 'Foil-faced roof and duct insulation' },
  },
  {
    question: 'Can you match an imported product or an existing specification?',
    answer:
      'Usually, yes. Widths, densities, colours, and facings are made to order at our Sonipat plant. Send us the datasheet you are working from and we will tell you which of our grades is the equivalent, or tell you plainly if we do not have one.',
  },
  {
    question: 'Can I see and test the material before ordering?',
    answer:
      'Yes. Request a sample kit with up to four grades, thicknesses, or facings and we will confirm dispatch. Most buyers check cell uniformity, foil adhesion, and compression recovery on the actual swatch before committing to a roll order.',
  },
  {
    question: 'How quickly do you respond to an enquiry?',
    answer:
      'Within 24 hours. For urgent orders, WhatsApp or a phone call to +91 92170 02767 is the fastest route.',
  },
];

export function EngineeringFaq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ENGINEERING_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <section className="bg-white py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container size="content">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div>
            <SectionHeading
              eyebrow="Engineering FAQ"
              title="Questions we answer before the quote"
              subtitle="Straight answers on fire ratings, thickness, facings, and samples."
              align="left"
            />
          </div>

          {/* Plain <details>, so every answer is in the static HTML and works
              without JavaScript. */}
          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-2">
            {ENGINEERING_FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 marker:content-none">
                  <h3 className="text-base font-semibold text-primary-900">{faq.question}</h3>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary-600 transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 pr-8 leading-relaxed text-slate-600">{faq.answer}</p>
                {faq.link && (
                  <Link
                    href={faq.link.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-800"
                  >
                    {faq.link.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
