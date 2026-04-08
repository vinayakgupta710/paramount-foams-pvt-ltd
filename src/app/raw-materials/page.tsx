import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { rawMaterials } from '@/data/rawMaterials';
import { Beaker, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Raw Materials',
  description: 'Learn about the raw materials used in XLPE foam manufacturing   base resin, blowing agents, crosslinking agents, FR additives, and colorants.',
};

const processSteps = [
  { step: 1, title: 'Compounding', description: 'Resins and additives are precision-blended in twin-screw extruders.' },
  { step: 2, title: 'Crosslinking', description: 'Peroxide or silane-based agents form the three-dimensional network that defines XLPE.' },
  { step: 3, title: 'Foaming', description: 'Controlled decomposition of ADCA creates uniform closed cells at precise temperatures.' },
  { step: 4, title: 'Calibration & Finishing', description: 'Sheets are calibrated to thickness, slit, and finished according to specification.' },
];

export default function RawMaterialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="From Resin to Finished Foam"
        subtitle="Understanding the raw materials behind XLPE foam   the chemistry that drives performance."
      />

      {/* Process overview */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              eyebrow="The Process"
              title="How XLPE Foam is Made"
              subtitle="Four controlled stages transform raw polymer into the high-performance foam products Paramount Foams is known for."
            />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 0.1}>
                <div className="relative bg-surface rounded-2xl p-6">
                  <div className="w-10 h-10 bg-primary-900 text-white rounded-xl flex items-center justify-center font-bold font-heading mb-4">
                    {s.step}
                  </div>
                  <h3 className="font-heading font-semibold text-primary-900 mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>
                  {i < processSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-primary-300" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Raw materials */}
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Ingredients"
              title="Key Raw Materials"
              subtitle="Every component in our formulation is selected for purity, consistency, and performance."
            />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {rawMaterials.map((mat, i) => (
              <ScrollReveal key={mat.id} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                      <Beaker className="w-5 h-5 text-primary-700" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-primary-900 mb-1">{mat.name}</h3>
                      <p className="text-xs text-slate-400 mb-1 font-mono">{mat.chemicalName}</p>
                      <p className="text-accent-dark text-xs font-semibold mb-3">{mat.role}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{mat.description}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
