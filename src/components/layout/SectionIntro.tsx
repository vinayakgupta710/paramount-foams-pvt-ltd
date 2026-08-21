import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface SectionIntroProps {
  eyebrow?: string;
  heading: string;
  /** The one-sentence lead. Sits directly under the heading, centred. */
  lead: string;
  /**
   * Supporting prose. Laid out in two columns from md up, because a single
   * 1440px-wide column of body copy is unreadable and a single narrow column
   * of four stacked paragraphs reads as a wall.
   */
  body?: string[];
  className?: string;
}

/**
 * A designed lead-in for a page that is otherwise a grid of cards.
 *
 * Hub and category pages need real prose on them to rank for anything, but
 * prose dropped straight above a card grid reads as filler. This gives that
 * copy the same eyebrow, heading, and rhythm as every other section on the
 * site, and breaks the supporting paragraphs into columns so the page still
 * scans.
 */
export function SectionIntro({ eyebrow, heading, lead, body, className }: SectionIntroProps) {
  return (
    <div className={className}>
      <ScrollReveal>
        <SectionHeading eyebrow={eyebrow} title={heading} subtitle={lead} />
      </ScrollReveal>

      {body && body.length > 0 && (
        <ScrollReveal delay={0.05}>
          <div className="mx-auto mt-10 grid max-w-5xl gap-x-12 gap-y-5 text-slate-500 leading-relaxed md:grid-cols-2">
            {body.map((para) => (
              <p key={para.slice(0, 40)}>{para}</p>
            ))}
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
