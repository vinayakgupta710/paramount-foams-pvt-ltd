import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { GuideStep } from '@/types';

interface GuideStepsProps {
  steps: GuideStep[];
}

// The numbered three-panel layout from the solutions page GradeGuide, so a
// "how to fix it" sequence looks the same wherever it appears on the site.
export function GuideSteps({ steps }: GuideStepsProps) {
  return (
    <div className="mt-14 grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-3 md:divide-y-0 md:divide-x">
      {steps.map((step, i) => (
        <ScrollReveal key={step.title} delay={i * 0.08} className="flex flex-col gap-5 p-10">
          <span className="font-heading text-2xl font-bold text-slate-200">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
              {step.label}
            </p>
            <h3 className="mb-3 font-heading text-xl font-bold text-primary-900">{step.title}</h3>
            <p className="text-sm leading-relaxed text-slate-500">{step.body}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
