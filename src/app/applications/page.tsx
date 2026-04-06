import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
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
        subtitle="From professional sports arenas to cold-chain logistics — XLPE foam is engineered for demanding real-world applications."
      />
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ApplicationGrid applications={applications} />
        </div>
      </section>
    </>
  );
}
