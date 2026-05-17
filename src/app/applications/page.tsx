import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ApplicationGrid } from '@/components/applications/ApplicationGrid';
import { applications } from '@/data/applications';

export const metadata: Metadata = {
  title: 'Applications',
  description: 'Discover how Paramount Foams cross-linked PE foam is used across construction, automotive, HVAC, foam tape, ESD, packaging, and sports and leisure.',
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Use Cases"
        title="Where Our Foam Works"
        subtitle="From construction and HVAC systems to automotive interiors, foam tape, ESD packaging, and sports and leisure, cross-linked PE foam is engineered for demanding real-world applications."
      />
      <section className="bg-surface py-16">
        <Container size="wide">
          <ApplicationGrid applications={applications} />
        </Container>
      </section>
    </>
  );
}
