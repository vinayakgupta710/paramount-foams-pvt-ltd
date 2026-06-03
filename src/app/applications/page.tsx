import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ApplicationGrid } from '@/components/applications/ApplicationGrid';
import { applications } from '@/data/applications';
import { BRAND_KEYWORDS, buildKeywords } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Applications',
  description: 'Discover how Paramount Foams cross-linked PE foam is used across construction, automotive, HVAC, foam tape, ESD, packaging, and sports and leisure.',
  keywords: buildKeywords(
    ['foam applications', 'construction insulation foam', 'automotive foam', 'HVAC insulation foam', 'foam tape', 'ESD foam', 'packaging foam', 'PEB insulation', 'sports foam'],
    BRAND_KEYWORDS,
  ),
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Use Cases"
        title="Engineered for the way each sector works"
        subtitle="Across construction and HVAC, automotive interiors, foam tape, ESD packaging, and sport, our cross-linked PE foam is engineered to perform under real-world demands."
      />
      <section className="bg-surface py-16">
        <Container size="wide">
          <ApplicationGrid applications={applications} />
        </Container>
      </section>
    </>
  );
}
