import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ProductsCatalogue } from '@/components/products/ProductsCatalogue';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our complete range of 17+ XLPE foam products across 5 categories — sports, agricultural, kids, insulation, and construction.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Catalogue"
        title="17+ XLPE Foam Products"
        subtitle="Filter by category to find the right foam solution for your application."
      />
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ProductsCatalogue />
        </div>
      </section>
    </>
  );
}
