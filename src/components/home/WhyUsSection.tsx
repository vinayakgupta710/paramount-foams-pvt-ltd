import { Shield, Award, Truck, Paintbrush } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const reasons = [
  {
    icon: Shield,
    title: 'ISO-Tested Quality',
    description:
      'Every batch is tested against IS 12544, ISO 844, ASTM D1621, and other international standards. Third-party lab verification available on request.',
  },
  {
    icon: Paintbrush,
    title: 'Custom Laser Branding',
    description:
      'We offer in-house laser-imprint technology for custom logos, patterns, and text on any foam product, ideal for branded sports equipment and promotional items.',
  },
  {
    icon: Truck,
    title: 'Bulk B2B Supply',
    description:
      'Serving wholesalers, distributors, and institutional buyers with bulk order capability, consistent lead times, and competitive pricing for large volumes.',
  },
  {
    icon: Award,
    title: '25+ Years of Expertise',
    description:
      'Incorporated in 2000, Paramount Foam Pvt Ltd brings over two decades of specialised XLPE foam manufacturing knowledge, ensuring every product meets the performance requirements of its application.',
  },
];

export function WhyUsSection() {
  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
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
      </div>
    </section>
  );
}
