import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';

// The two cross-linking routes, which is the first real decision a specifier
// makes and the question we are most often asked at enquiry stage.
const routes = [
  {
    name: 'XPE, chemically cross-linked',
    summary:
      'A cross-linking agent and a foaming agent are extruded together and foamed continuously at high temperature. This is the workhorse route: the widest density range, the thickest sections, and the lowest cost per square metre.',
    facts: [
      'Density 25 to 120 kg/m³',
      'Thickness 2 to 12 mm single layer, to 100 mm laminated',
      'Width to 1600 mm',
      'Thermal conductivity from 0.034 W/m·K',
    ],
    href: '/solutions/insulation-thermal/xpe-foam',
    linkLabel: 'XPE and XLPE foam sheets and rolls',
  },
  {
    name: 'IXPE, electron-beam cross-linked',
    summary:
      'Cross-linking is done by electron beam rather than chemistry, which produces a finer and more uniform cell. That is what makes very thin gauges, tight thickness tolerances, and clean die-cutting possible.',
    facts: [
      'Density 25 to 330 kg/m³',
      'Thickness from 0.15 mm single layer',
      'Width 600 to 2400 mm',
      'Fine closed cell, precision die-cut ready',
    ],
    href: '/solutions/insulation-thermal/ixpe-foam',
    linkLabel: 'IXPE foam for thin-gauge and OEM work',
  },
];

// Descriptive anchor text pointing at the deep pages. Generic labels such as
// "Learn more" tell a search engine nothing about the page being linked to.
const selectionGuide = [
  {
    need: 'Cutting solar heat gain through a metal or PEB roof',
    href: '/solutions/insulation-thermal/thermal-duct-insulation-foam',
    label: 'foil-faced PEB roof insulation',
    detail: 'reflects up to 95% of radiant heat and stops condensation on the underside of the deck',
  },
  {
    need: 'Insulating chilled water lines and refrigerant pipework',
    href: '/solutions/insulation-thermal/pipe-insulation-foam',
    label: 'XLPE pipe insulation foam',
    detail: 'closed cell, so it will not wick moisture the way open-cell insulation does on cold lines',
  },
  {
    need: 'Meeting a strict fire specification on ducting or spandrel',
    href: '/solutions/insulation-thermal/oxide-acetete-foam',
    label: 'oxide-acetete foam',
    detail: 'BS 476 Part 7 Class 1, BS 476 Part 6 Class O, and a passed IMO smoke and toxicity index',
  },
  {
    need: 'Damping reverberation inside a plenum or enclosure',
    href: '/solutions/insulation-thermal/open-cell-foam',
    label: 'open cell acoustic foam',
    detail: 'absorbs sound rather than reflecting it, at NRC 0.5 for a 10 mm section',
  },
  {
    need: 'Lagging duct and pipe runs that stay exposed outdoors',
    href: '/solutions/insulation-thermal/ixpe-foam-tube-for-insulation',
    label: 'foil-faced foam tube',
    detail: 'UV barrier film or aluminium facing, with a vapour resistance factor of 12805',
  },
  {
    need: 'Adding cushioning where a normal foam is too thick to fit',
    href: '/solutions/insulation-thermal/ultra-thin-ixpe-foam',
    label: 'ultra thin IXPE foam',
    detail: '0.8 to 3 mm, for tape carriers, thin gaskets, and laminating onto film or fabric',
  },
];

export function MaterialExplainer() {
  return (
    <section className="bg-surface py-24">
      <Container size="content">
        <ScrollReveal>
          <SectionHeading
            eyebrow="The material"
            title="What cross-linked polyethylene foam actually is"
            subtitle="A closed-cell foam whose polymer chains are bonded into a three-dimensional network. That network is why it holds its shape under heat and load where ordinary polyethylene foam creeps, and why one sheet can insulate, waterproof, and deaden sound at the same time."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="mx-auto mt-10 max-w-3xl space-y-4 text-slate-600 leading-relaxed">
            <p>
              Because the cells are closed, water and vapour cannot travel through the sheet. That
              is what separates it from open-cell insulation on chilled water and refrigerant lines,
              where an insulant that absorbs moisture loses its thermal performance within a season
              and starts corroding the pipe underneath it. The same closed structure gives it a
              thermal conductivity from 0.034 W/m·K and a service window from -40 °C to +120 °C.
            </p>
            <p>
              Density is the lever that changes everything else. Foaming ratio sets density, and
              density sets hardness, tensile strength, and thermal conductivity together. A 28 kg/m³
              foam is soft, highly insulating, and right for duct wrap. A 125 kg/m³ foam is firm,
              carries tensile strength above 0.9 MPa, and is what gasketing and load-bearing
              cushioning need. Specifying the duty rather than the density is usually the faster
              route to the right grade.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {routes.map((route, i) => (
            <ScrollReveal key={route.name} delay={0.1 + i * 0.05}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="font-heading text-xl font-semibold text-primary-900">
                  {route.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{route.summary}</p>
                <ul className="mt-5 space-y-2">
                  {route.facts.map((fact) => (
                    <li key={fact} className="flex gap-2.5 text-sm text-slate-500">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-400" />
                      {fact}
                    </li>
                  ))}
                </ul>
                <Link
                  href={route.href}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary-700 hover:text-primary-900"
                >
                  {route.linkLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.15}>
          <div className="mx-auto mt-16 max-w-3xl">
            <h3 className="font-heading text-xl font-semibold text-primary-900">
              Choosing a grade by what the job has to do
            </h3>
            <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {selectionGuide.map((item) => (
                <div key={item.href} className="py-4">
                  <dt className="font-medium text-primary-900">{item.need}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Specify{' '}
                    <Link
                      href={item.href}
                      className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-900"
                    >
                      {item.label}
                    </Link>
                    , which {item.detail}.
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
