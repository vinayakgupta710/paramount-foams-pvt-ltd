import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Guide } from '@/types';

interface RelatedGuidesProps {
  guides: Guide[];
  className?: string;
}

// Chip links from product and application pages to the guides that cover
// them, in the same pill style as the Applications links on a product page.
// The anchor text is the guide title, which is also what tells search engines
// what the guide is about.
export function RelatedGuides({ guides, className = 'bg-white py-16' }: RelatedGuidesProps) {
  if (guides.length === 0) return null;

  return (
    <section className={className}>
      <Container size="content">
        <ScrollReveal>
          <h2 className="mb-8 font-heading text-2xl font-bold text-primary-900">Guides</h2>
          <div className="flex flex-wrap gap-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-5 py-2.5 text-sm font-medium text-primary-900 transition-colors hover:bg-primary-100"
              >
                {guide.title}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
