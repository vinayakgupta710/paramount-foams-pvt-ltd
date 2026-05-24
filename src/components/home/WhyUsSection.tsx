import { Shield, Award, Truck, Paintbrush } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';

const reasons = [
  {
    icon: Shield,
    title: 'Independently Tested',
    description:
      'Every product batch is tested by accredited laboratories against national and international standards including IS 12544, ASTM, BS 476, and UL, with density and thickness verified in-house before dispatch.',
  },
  {
    icon: Paintbrush,
    title: 'Custom Laser Branding',
    description:
      'We offer in-house laser-imprint technology for custom logos, patterns, and text on any foam product, ideal for branded sports equipment, yoga mats, and promotional items.',
  },
  {
    icon: Truck,
    title: 'Bulk B2B Supply',
    description:
      'Serving wholesalers, distributors, and institutional buyers with bulk order capability across sheets, rolls, pipes, and finished products. Competitive pricing with consistent lead times.',
  },
  {
    icon: Award,
    title: 'Among India\'s First XPE Manufacturers',
    description:
      'Incorporated in 2000, Paramount was one of the first homegrown manufacturers of Polyethylene Insulation for both thermal and sound insulation, with over 25 years of specialised XPE foam expertise across HVAC, automotive, PEB, defence, sports, and waterproofing.',
  },
];

export function WhyUsSection() {
  return (
    <section className="bg-white py-24">
      <Container size="content">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Why Paramount"
            title="Built on Quality, Trusted by Industry"
            subtitle="Four pillars that set us apart as India's preferred XLPE foam manufacturer."
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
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
