import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ProductsCatalogue } from '@/components/products/ProductsCatalogue';
// import { ProductRecommender } from '@/components/products/ProductRecommender';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our complete range of XLPE foam products across sports, agricultural, kids, insulation, and construction categories.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Catalogue"
        title="Our Products"
        subtitle="Browse by category or filter to find the right foam solution for your application."
      />
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* <ProductRecommender /> */}
          <ProductsCatalogue />
        </div>
      </section>
    </>
  );
}
