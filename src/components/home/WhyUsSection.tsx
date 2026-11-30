import { Award, Leaf, Handshake } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';

const reasons = [
  {
    icon: Award,
    title: 'Performance Through Innovation',
    description:
      'Over 25 years of XPE foam development goes into every grade we make, engineered for consistent density, low thermal conductivity, and dependable performance across demanding applications.',
  },
  {
    icon: Leaf,
    title: 'Sustainable & Efficient Solutions',
    description:
      'Our Insulogy insulation range is manufactured using a sustainable process that recycles 100% of production waste, and is free of HCFCs and CFCs. The closed-cell foam cuts energy losses across HVAC, building and industrial systems.',
  },
  {
    icon: Handshake,
    title: 'Partnership Built on Trust',
    description:
      'We supply wholesalers, distributors, and institutional buyers in the form of sheets, rolls, pipes and finished products, made to the specification each customer gives us, at competitive prices and with shorter lead times.',
  },
];

export function WhyUsSection() {
  return (
    <section className="bg-white py-24">
      <Container size="content">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Why Paramount Foams"
            title="Three pillars behind every material we ship"
            subtitle="What manufacturers and distributors across India rely on when they specify Paramount foam and our Insulogy insulation range."
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="flex gap-5 p-6 rounded-2xl border border-slate-100 hover:border-primary-100 hover:shadow-md transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary-700" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-primary-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
