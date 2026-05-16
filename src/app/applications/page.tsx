import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ApplicationGrid } from '@/components/applications/ApplicationGrid';
import { applications } from '@/data/applications';

export const metadata: Metadata = {
  title: 'Applications',
  description: 'Discover how Paramount Foams XLPE products are used across sports, agriculture, insulation, construction, automotive, and more.',
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Use Cases"
        title="Where Our Foam Works"
        subtitle="From professional sports arenas to cold-chain logistics, XLPE foam is engineered for demanding real-world applications."
      />
      <section className="bg-surface py-16">
        <Container size="wide">
          <ApplicationGrid applications={applications} />
        </Container>
      </section>
    </>
  );
}
