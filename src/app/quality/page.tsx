import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { qualityStandards, processSteps } from '@/data/quality';
import { ShieldCheck, FlaskConical, CheckCircle2 } from 'lucide-react';
import { BRAND_KEYWORDS, buildKeywords } from '@/lib/site';

// Certificates section is currently hidden; restore the `certificates` array,
// the `Award` import, and the commented JSX in QualityPage when real images are ready.

export const metadata: Metadata = {
  title: 'Quality & Testing',
  description: 'Paramount Foams quality standards: RoHS 2015/863 PASS, BS 476 Part 6 Class 0, BS 476 Part 7 Class 1. NABL-accredited third-party test reports.',
  keywords: buildKeywords(
    ['foam quality standards', 'foam testing', 'NABL accredited foam testing', 'RoHS compliant foam', 'BS 476 Part 6 Class 0', 'BS 476 Part 7 Class 1', 'fire propagation index', 'surface spread of flame', 'fire-retardant foam testing'],
    BRAND_KEYWORDS,
  ),
};

export default function QualityPage() {
  const thirdParty = qualityStandards.filter((s) => s.type === 'third-party');

  return (
    <>
      <PageHero
        eyebrow="Quality Assurance"
        title="Performance you can verify"
        subtitle="Every Paramount Foams batch is checked in-house and validated by NABL-accredited laboratories against international standards before it leaves the factory."
      />

      {/* Process */}
      {/* Standards */}
      <section className="bg-white py-16">
        <Container size="content">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Standards"
              title="NABL-Accredited Standards We Test Against"
            />
          </ScrollReveal>

          {/* Third-party */}
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <FlaskConical className="w-5 h-5 text-primary-700" />
              <h3 className="font-heading font-semibold text-primary-900 text-lg">Third-Party / International Standards</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {thirdParty.map((std, i) => (
                <ScrollReveal key={std.code} delay={i * 0.08}>
                  <div className="bg-surface rounded-xl p-5 shadow-sm h-full">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Badge variant="primary" className="font-mono">{std.code}</Badge>
                      {std.result && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3 h-3" />
                          {std.result}
                        </span>
                      )}
                    </div>
                    <h4 className="font-semibold text-primary-900 text-sm mb-1">{std.name}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{std.description}</p>
                    {std.accredited && (
                      <p className="mt-2 text-[11px] font-medium text-primary-700">NABL-accredited test report</p>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal>
            <div className="mt-10 flex items-start gap-3 rounded-xl border border-primary-100 bg-surface p-5">
              <ShieldCheck className="w-5 h-5 text-primary-700 shrink-0 mt-0.5" />
              <p className="text-slate-500 text-xs leading-relaxed">
                Third-party testing is carried out by NABL-accredited laboratories, including Spectro Analytical Labs (part of Eurofins Scientific). RoHS and the BS 476 Part 6 and Part 7 fire results above are taken directly from accredited test reports.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-surface py-16">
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
                <div className="flex gap-6 items-start bg-white rounded-2xl p-6">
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

      {/* Certificates - hidden until real certificate images are available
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
                  <div className="w-full aspect-[4/3] rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                    {cert.image ? (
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
      */}

    </>
  );
}
