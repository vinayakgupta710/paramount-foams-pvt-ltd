import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface SectionIntroProps {
  eyebrow?: string;
  heading: string;
  /** The one-sentence lead. Sits directly under the heading, centred. */
  lead: string;
  /** Supporting prose, in two columns from md up. */
  body?: string[];
  className?: string;
}

/** A lead-in section of prose for hub and category pages that are otherwise a grid of cards. */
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
