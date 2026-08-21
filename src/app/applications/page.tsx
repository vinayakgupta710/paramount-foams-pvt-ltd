import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ApplicationGrid } from '@/components/applications/ApplicationGrid';
import { SectorConstraints } from '@/components/applications/SectorConstraints';
import { applications } from '@/data/applications';
import { pageMetadata, SITE_NAME } from '@/lib/site';

const TITLE = 'Applications';
const DESCRIPTION =
  'Discover how Paramount Foams cross-linked PE foam is used across construction, automotive, HVAC, foam tape, ESD, packaging, and sports and leisure.';


export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/applications',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Use Cases"
        title="Engineered for the way each sector works"
        subtitle="Across construction and HVAC, automotive interiors, foam tape, ESD packaging, and sport, our cross-linked PE foam is engineered to perform under real-world demands."
      />
      <SectorConstraints />

      <section className="bg-surface py-16">
        <Container size="wide">
          <ApplicationGrid applications={applications} />
        </Container>
      </section>
    </>
  );
}
