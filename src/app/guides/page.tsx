import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CTAStrip } from '@/components/home/CTAStrip';
import { GuideCard } from '@/components/guides/GuideCard';
import { guides } from '@/data/guides';
import { pageMetadata } from '@/lib/site';

const TITLE = 'Insulation Guides & Material Comparisons | Paramount Foams';
const DESCRIPTION =
  'Plain guides to roof heat, AC pipe insulation, condensation and soundproofing, and honest comparisons of XLPE foam with bubble, thermocol, glass wool and EPE.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...pageMetadata({ path: '/guides', title: TITLE, description: DESCRIPTION }),
};

const groups = [
  {
    kind: 'problem' as const,
    eyebrow: 'Solve a problem',
    title: 'Start from what is going wrong',
    subtitle:
      'A hot shed, a dripping pipe, a noisy room. Each guide explains why it happens and what actually fixes it.',
    background: 'bg-white',
  },
  {
    kind: 'comparison' as const,
    eyebrow: 'Compare materials',
    title: 'How XLPE foam compares',
    subtitle:
      'Every material on these pages is the right choice somewhere. These comparisons say where, including when it is not ours.',
    background: 'bg-surface',
  },
];

export default function GuidesPage() {
  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Insulation, explained plainly"
        subtitle="Straight answers to what buyers actually ask: why a shed is so hot, why a pipe drips, and how XLPE foam compares with the materials you already know."
      />

      {groups.map((group) => (
        <section key={group.kind} className={`${group.background} py-20`}>
          <Container size="wide">
            <ScrollReveal>
              <SectionHeading
                eyebrow={group.eyebrow}
                title={group.title}
                subtitle={group.subtitle}
                align="left"
              />
            </ScrollReveal>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {guides
                .filter((g) => g.kind === group.kind)
                .map((guide, i) => (
                  <ScrollReveal key={guide.slug} delay={i * 0.06} className="h-full">
                    <GuideCard guide={guide} />
                  </ScrollReveal>
                ))}
            </div>
          </Container>
        </section>
      ))}

      <CTAStrip />
    </>
  );
}
