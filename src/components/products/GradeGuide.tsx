import { Ruler, Flame, Layers } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

// Numbered because this genuinely is a sequence: thickness rules out one
// manufacturing route before fire rating or facing is worth discussing.
const questions = [
  {
    step: '01',
    icon: Ruler,
    label: 'Thickness',
    title: 'How thin does it have to be?',
    body: 'This decides the manufacturing route before anything else does. Chemically cross-linked XPE runs 2 to 12 mm in a single layer and laminates up to 100 mm. Electron-beam cross-linked IXPE starts at 0.15 mm, with a finer cell and tighter thickness tolerance, which is what thin gaskets and precision die-cut parts need.',
  },
  {
    step: '02',
    icon: Flame,
    label: 'Temperature and fire',
    title: 'What standard are you held to?',
    body: 'Service window runs from -40 °C to +120 °C across the range, but the grades carrying BS 476 Part 7 Class 1 for surface spread of flame and BS 476 Part 6 Class O for fire propagation are a subset of it. If your specification names a fire rating, say so at enquiry and we will quote from that subset rather than the full catalogue.',
  },
  {
    step: '03',
    icon: Layers,
    label: 'Facing',
    title: 'Where will it actually sit?',
    body: 'Bare foam is right for concealed duct and pipe runs. Aluminium foil belongs anywhere radiant heat or vapour drive is the real problem, which on a metal roof is most of the load. A UV barrier film is for anything left exposed outdoors. The facing is chosen by the location, not by the foam.',
  },
];

export function GradeGuide() {
  return (
    <section className="bg-white py-20">
      <Container size="content">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Choosing a grade"
            title="Three questions decide the grade"
            subtitle="Every product below starts from the same closed-cell cross-linked polyethylene and is then tuned to a duty, which is why this catalogue of XPE foam products and XLPE foam products is organised by what the foam has to do rather than by product name."
          />
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-3 md:divide-y-0 md:divide-x">
          {questions.map((q, i) => (
            <ScrollReveal key={q.step} delay={i * 0.08} className="flex flex-col gap-5 p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary-50">
                  <q.icon className="h-6 w-6 text-primary-700" />
                </div>
                <span className="font-heading text-2xl font-bold text-slate-200">{q.step}</span>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
                  {q.label}
                </p>
                <h3 className="mb-3 font-heading text-xl font-bold text-primary-900">{q.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{q.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-slate-500 leading-relaxed">
            Density follows from those three answers rather than leading them. Foaming ratio sets
            density, and density moves hardness, tensile strength, and thermal conductivity together,
            from a soft 28 kg/m³ duct wrap to a 125 kg/m³ gasketing grade. Tell us the application,
            the operating temperature, and the standard, and we will name the grade rather than
            asking you to work back from a spec sheet.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
