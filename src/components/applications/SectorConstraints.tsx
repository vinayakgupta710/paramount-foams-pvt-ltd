import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

// One material, but a different property dominates in each sector. That is the
// actual reason the grade changes, so it is worth stating as a comparison
// rather than burying it in a paragraph.
const sectors = [
  {
    sector: 'Construction and PEB',
    constraint: 'Radiant heat through the roof deck',
    detail:
      'On a metal building, radiant gain beats conduction, so a foil facing does more than added thickness. Foil-faced sheet fixed under or over the deck.',
  },
  {
    sector: 'HVAC',
    constraint: 'Condensation on cold surfaces',
    detail:
      'Vapour resistance and closed-cell integrity matter more than raw thickness. An insulant that wicks moisture fails within a season on chilled water.',
  },
  {
    sector: 'Automotive',
    constraint: 'Weight and thin gauge',
    detail:
      'Every gram and millimetre is contested, which pushes the specification toward electron-beam cross-linked IXPE and away from thicker chemical grades.',
  },
  {
    sector: 'Packaging and ESD',
    constraint: 'Static charge, not just cushioning',
    detail:
      'The foam has to protect the part without generating or holding a charge, so conductive and anti-static grades replace the standard formulation.',
  },
  {
    sector: 'Foam tape',
    constraint: 'Surface and die-cut consistency',
    detail:
      'Converters care about web uniformity above all else, because an inconsistent sheet wastes material on every single run.',
  },
  {
    sector: 'Sports and leisure',
    constraint: 'Durability in water',
    detail:
      'Closed cell means it will not take on water, get heavy, or delaminate, and cushioning has to resist taking a permanent set over years.',
  },
];

export function SectorConstraints() {
  return (
    <section className="bg-white py-20">
      <Container size="content">
        <ScrollReveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
              How specification changes
            </p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-primary-900 md:text-4xl">
              One material, a different problem in every sector
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              The same closed-cell cross-linked polyethylene ends up in a warehouse roof, a car door
              panel, an electronics tray, and a pool cover. Which of its properties matters most is
              what changes, and that is what changes the grade we supply.
            </p>
          </div>
        </ScrollReveal>

        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s, i) => (
            <ScrollReveal key={s.sector} delay={i * 0.05} className="bg-white p-8">
              <dt>
                <span className="block font-heading text-lg font-bold text-primary-900">
                  {s.sector}
                </span>
                <span className="mt-1.5 block text-sm font-medium text-accent-dark">
                  {s.constraint}
                </span>
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-slate-500">{s.detail}</dd>
            </ScrollReveal>
          ))}
        </dl>

        <ScrollReveal delay={0.2}>
          <p className="mt-10 max-w-3xl text-slate-500 leading-relaxed">
            Each application below sets out what its sector demands, which grade meets it, and where
            the material sits in the assembly. If your use case is not listed it is very likely still
            within range, so send us the operating conditions and the standard you work to.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
