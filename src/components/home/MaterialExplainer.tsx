import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';
import { XpeIxpeTable } from '@/components/products/XpeIxpeTable';

// The two cross-linking routes. This is the first real decision a specifier
// makes and the question we field most often at enquiry stage. The figures
// used to be two bullet lists; they are now one table so the same property
// can be read across both materials.
const routes = [
  {
    name: 'Choose XPE when',
    summary:
      'You need thick sections, duct or roof insulation, or the lowest cost per square metre. It is the workhorse.',
    href: '/products/insulation-thermal/xpe-foam',
    linkLabel: 'XPE and XLPE foam insulation sheets and rolls',
  },
  {
    name: 'Choose IXPE when',
    summary:
      'You need thin gauge, a fine surface finish, tight thickness tolerance, clean die-cutting, or a roll wider than 1600 mm.',
    href: '/products/insulation-thermal/ixpe-foam',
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
            title="XPE vs IXPE: one foam, two ways to make it"
            subtitle="Cross-linking locks the polymer chains into a three-dimensional network. That is what stops our foam creeping under heat and load, and why one sheet insulates, waterproofs, and deadens sound at the same time."
          />
        </ScrollReveal>

        <ScrollReveal className="mt-14">
          <XpeIxpeTable />
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {routes.map((route, i) => (
            <ScrollReveal
              key={route.name}
              delay={i * 0.08}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-8"
            >
              <h3 className="font-heading text-lg font-bold text-primary-900">{route.name}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{route.summary}</p>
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
