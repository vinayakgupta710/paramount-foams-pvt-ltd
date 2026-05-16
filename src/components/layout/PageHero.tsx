import { cn } from '@/lib/utils';
import { Container } from '@/components/layout/Container';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function PageHero({ eyebrow, title, subtitle, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        'bg-gradient-hero pt-32 pb-20',
        className
      )}
    >
      <Container size="prose" className="text-center">
        {eyebrow && (
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-primary-200 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
