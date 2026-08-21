import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface ProseIntroProps {
  /** Optional heading. Omit on pages where the PageHero already provides one. */
  heading?: string;
  paragraphs: string[];
  className?: string;
}

/**
 * A block of long-form copy above a grid of cards.
 *
 * Hub and category pages used to be a hero plus a grid, which left almost no
 * indexable text on the page: card titles duplicate the destination pages and
 * say nothing a search engine can rank the hub itself for. This is where the
 * copy that helps a buyer choose actually lives.
 */
export function ProseIntro({ heading, paragraphs, className }: ProseIntroProps) {
  if (paragraphs.length === 0) return null;

  return (
    <ScrollReveal className={className}>
      <div className="max-w-3xl">
        {heading && (
          <h2 className="font-heading text-2xl font-bold text-primary-900 mb-4">{heading}</h2>
        )}
        <div className="space-y-4 text-slate-600 leading-relaxed">
          {paragraphs.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}
