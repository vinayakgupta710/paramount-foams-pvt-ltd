import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ProductGrid } from '@/components/products/ProductGrid';
import { getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { categories } from '@/data/categories';
import { CategorySlug } from '@/types';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const categoryProducts = getProductsByCategory(category as CategorySlug);

  return (
    <>
      <PageHero
        eyebrow={cat.name}
        title={cat.name}
        subtitle={cat.description}
      />
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ProductGrid products={categoryProducts} />
        </div>
      </section>
    </>
  );
}
