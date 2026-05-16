import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';

const stats = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 17, suffix: '+', label: 'Product Variants' },
  { value: 500, suffix: '+', label: 'Satisfied Clients' },
  { value: 8, suffix: '+', label: 'Export Countries' },
];

export function StatsBar() {
  return (
    <section className="bg-white py-16 shadow-md">
      <Container size="content">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="font-heading text-4xl md:text-5xl font-bold text-primary-900 mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
