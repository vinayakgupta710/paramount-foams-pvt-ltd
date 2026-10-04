import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';

// The two cross-linking routes. This is the first real decision a specifier
// makes and the question we field most often at enquiry stage.
const routes = [
  {
    name: 'XPE, chemically cross-linked',
    summary:
      'The workhorse. Widest density range, thickest sections, and the lowest cost per square metre.',
    facts: [
      'Density 25 to 120 kg/m³',
      '2 to 12 mm single layer, 100 mm laminated',
      'Width to 1600 mm',
      'From 0.034 W/m·K',
    ],
    href: '/solutions/insulation-thermal/xpe-foam',
    linkLabel: 'XPE and XLPE foam insulation sheets and rolls',
  },
  {
    name: 'IXPE, electron-beam cross-linked',
    summary:
      'Finer cell and tighter tolerance. This is the one for thin gauge, clean die-cutting, and wide rolls.',
    facts: [
      'Density 25 to 330 kg/m³',
      'From 0.15 mm single layer',
      'Width 600 to 2400 mm',
      'Fine closed cell, die-cut ready',
    ],
    href: '/solutions/insulation-thermal/ixpe-foam',
    linkLabel: 'IXPE foam for thin-gauge work',
  },
];

export function MaterialExplainer() {
  return (
    <section className="bg-surface py-20">
      <Container size="content">
        <ScrollReveal>
          <SectionHeading
            eyebrow="The material"
            title="One foam, two ways to make it"
            subtitle="Cross-linking locks the polymer chains into a three-dimensional network. That is what stops our foam creeping under heat and load, and why one sheet insulates, waterproofs, and deadens sound at the same time."
          />
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2 md:divide-y-0 md:divide-x">
          {routes.map((route, i) => (
            <ScrollReveal key={route.name} delay={i * 0.08} className="flex flex-col gap-5 p-10">
              <div>
                <h3 className="mb-3 font-heading text-xl font-bold text-primary-900">
                  {route.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">{route.summary}</p>
              </div>

              <ul className="space-y-2">
                {route.facts.map((fact) => (
                  <li key={fact} className="flex gap-2.5 text-sm text-slate-500">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    {fact}
                  </li>
                ))}
              </ul>

              <Link
                href={route.href}
                className="group mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3"
              >
                {route.linkLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
