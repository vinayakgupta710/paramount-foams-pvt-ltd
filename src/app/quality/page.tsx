import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { qualityStandards, processSteps } from '@/data/quality';
import { ShieldCheck, FlaskConical, CheckCircle2 } from 'lucide-react';
import { pageMetadata, SITE_NAME } from '@/lib/site';

const TITLE = 'Quality & Testing';
const DESCRIPTION =
  'Paramount Foams quality standards: RoHS 2015/863 PASS, BS 476 Part 6 Class 0, BS 476 Part 7 Class 1. NABL-accredited third-party test reports.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/quality',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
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


    </>
  );
}
