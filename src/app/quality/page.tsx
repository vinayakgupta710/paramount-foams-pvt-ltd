import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { qualityStandards, processSteps } from '@/data/quality';
import { ShieldCheck, FlaskConical, ArrowRight, Award } from 'lucide-react';

// Replace these with real certificate details when available.
// For each entry: add the actual image path to `image` (e.g. '/certificates/iso-9001.jpg')
// and update name, issuer, and year.
const certificates = [
  { name: 'ISO 9001:2015', issuer: 'Quality Management System', year: '2023', image: null },
  { name: 'BIS Certification', issuer: 'Bureau of Indian Standards - IS 12544', year: '2022', image: null },
  { name: 'UL 94 HF-1', issuer: 'Underwriters Laboratories - Fire Retardancy', year: '2023', image: null },
  { name: 'FMVSS 302', issuer: 'Federal Motor Vehicle Safety Standard', year: '2022', image: null },
];

export const metadata: Metadata = {
  title: 'Quality & Testing',
  description: 'Paramount Foams quality standards: IS 12544, ISO 844, ASTM D1621, UL 94, FMVSS 302. In-house and third-party testing for every product batch.',
};

export default function QualityPage() {
  const inHouse = qualityStandards.filter((s) => s.type === 'in-house');
  const thirdParty = qualityStandards.filter((s) => s.type === 'third-party');

  return (
    <>
      <PageHero
        eyebrow="Quality Assurance"
        title="Tested to International Standards"
        subtitle="Every Paramount Foams product batch is verified against rigorous in-house and third-party standards before leaving the factory."
      />

      {/* Process */}
      <section className="bg-white py-16">
        <Container size="content">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Process"
              title="Quality at Every Stage"
            />
          </ScrollReveal>
          <div className="mt-12 space-y-6">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 0.1}>
                <div className="flex gap-6 items-start bg-surface rounded-2xl p-6">
                  <div className="w-12 h-12 bg-primary-900 text-white rounded-xl flex items-center justify-center font-bold font-heading text-lg shrink-0">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-primary-900 text-lg mb-2">{step.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Standards */}
      <section className="bg-surface py-16">
        <Container size="content">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Standards"
              title="Standards We Test Against"
            />
          </ScrollReveal>

          {/* Third-party */}
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <FlaskConical className="w-5 h-5 text-primary-700" />
              <h3 className="font-heading font-semibold text-primary-900 text-lg">Third-Party / International Standards</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {thirdParty.map((std, i) => (
                <ScrollReveal key={std.code} delay={i * 0.08}>
                  <div className="bg-white rounded-xl p-5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Badge variant="primary" className="shrink-0 font-mono">{std.code}</Badge>
                      <div>
                        <h4 className="font-semibold text-primary-900 text-sm mb-1">{std.name}</h4>
                        <p className="text-slate-500 text-xs leading-relaxed">{std.description}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* In-house */}
          <div className="mt-10">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-5 h-5 text-primary-700" />
              <h3 className="font-heading font-semibold text-primary-900 text-lg">In-House QC Tests</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inHouse.map((std, i) => (
                <ScrollReveal key={std.code} delay={i * 0.08}>
                  <div className="bg-white rounded-xl p-5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Badge variant="accent" className="shrink-0">{std.code}</Badge>
                      <div>
                        <h4 className="font-semibold text-primary-900 text-sm mb-1">{std.name}</h4>
                        <p className="text-slate-500 text-xs leading-relaxed">{std.description}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Certificates */}
      <section className="bg-white py-16">
        <Container size="content">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Certifications"
              title="Our Certifications"
              subtitle="Independently verified compliance with national and international standards."
            />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert, i) => (
              <ScrollReveal key={cert.name} delay={i * 0.08}>
                <div className="bg-surface border border-slate-100 rounded-2xl p-6 flex flex-col items-center text-center gap-4 h-full">
                  {/* Certificate image - swap the placeholder once files are available */}
                  <div className="w-full aspect-[4/3] rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                    {cert.image ? (
                      // Once you have the image, replace the div above with:
                      // <Image src={cert.image} alt={cert.name} fill className="object-contain p-4" />
                      <span className="text-slate-400 text-xs">Certificate image</span>
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-slate-300">
                        <Award className="w-10 h-10" />
                        <span className="text-xs font-medium text-slate-400">Certificate coming soon</span>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-heading font-bold text-primary-900 text-sm">{cert.name}</p>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">{cert.issuer}</p>
                    <p className="text-slate-400 text-xs mt-1">{cert.year}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-primary-900 py-16">
        <Container size="prose" className="text-center">
          <ScrollReveal>
          <h2 className="font-heading text-2xl font-bold text-white mb-4">Need Test Reports?</h2>
          <p className="text-primary-200 mb-8 max-w-xl mx-auto">
            Need certifications, datasheets, or technical specs for your application? Get in touch and our team will share what's relevant for the product you're evaluating.
          </p>
          <Button href="/contact">
            Request Test Reports <ArrowRight className="w-4 h-4" />
          </Button>
        </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
