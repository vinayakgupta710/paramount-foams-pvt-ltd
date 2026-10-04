import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ProductGrid } from '@/components/products/ProductGrid';
import { SectionIntro } from '@/components/layout/SectionIntro';
import { getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { categories } from '@/data/categories';
import { CategorySlug } from '@/types';
import { pageMetadata, SITE_NAME } from '@/lib/site';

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
  // See the note on seoTitle in the product page: it replaces the title
  // template rather than feeding it, and leaves `cat.name` as the display string.
  const shareTitle = cat.seoTitle ?? `${cat.name} | ${SITE_NAME}`;
  return {
    title: cat.seoTitle ? { absolute: cat.seoTitle } : cat.name,
    description: cat.description,
    ...pageMetadata({
      path: `/solutions/${cat.slug}`,
      title: shareTitle,
      description: cat.description,
    }),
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
      <section className="bg-surface py-16">
        <Container size="wide">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-900 text-sm font-medium mb-10 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            All Solutions
          </Link>
          {cat.intro && cat.intro.length > 0 && (
            <SectionIntro
              eyebrow={`About ${cat.name}`}
              heading={`Specifying ${cat.name.toLowerCase()} foam`}
              lead={cat.intro[0]}
              body={cat.intro.slice(1)}
              className="mb-16"
            />
          )}

          <ProductGrid products={categoryProducts} />
        </Container>
      </section>
    </>
  );
}
