import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { CheckCircle, Download, ArrowLeft, ArrowRight } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { SpecTable } from '@/components/products/SpecTable';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { getProductBySlug, getProductsByCategory } from '@/data/products';
import { getCategoryBySlug, categories } from '@/data/categories';
import { getApplicationBySlug } from '@/data/applications';
import { products } from '@/data/products';
import { CategorySlug } from '@/types';

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || product.category !== category) notFound();

  const cat = getCategoryBySlug(category);
  const relatedApps = product.applicationSlugs
    .map((s) => getApplicationBySlug(s))
    .filter(Boolean);

  const relatedProducts = getProductsByCategory(category as CategorySlug)
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <PageWrapper>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-primary-700">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary-700">Products</Link>
            <span>/</span>
            {cat && (
              <>
                <Link href={`/products/${cat.slug}`} className="hover:text-primary-700">{cat.name}</Link>
                <span>/</span>
              </>
            )}
            <span className="text-primary-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div>
                {cat && <Badge variant="primary" className="mb-4">{cat.name}</Badge>}
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 mb-4">
                  {product.name}
                </h1>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  <Button href="/contact" size="lg">
                    Request a Quote
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <Button href="/downloads" variant="outline" size="lg">
                    <Download className="w-5 h-5" />
                    Download Catalogue
                  </Button>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {product.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                      <span className="text-slate-600 text-sm">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">
              Technical Specifications
            </h2>
            <SpecTable specs={product.specs} />
          </ScrollReveal>
        </div>
      </section>

      {/* Applications */}
      {relatedApps.length > 0 && (
        <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">
                Applications
              </h2>
              <div className="flex flex-wrap gap-3">
                {relatedApps.map((app) => app && (
                  <Link
                    key={app.slug}
                    href={`/applications/${app.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-50 hover:bg-primary-100 text-primary-900 rounded-full text-sm font-medium transition-colors"
                  >
                    {app.name}
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-heading text-2xl font-bold text-primary-900">
                  More in {cat?.name}
                </h2>
                <Link
                  href={`/products/${category}`}
                  className="text-primary-600 text-sm font-semibold hover:text-primary-800 flex items-center gap-1"
                >
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.category}/${p.slug}`}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative h-40 overflow-hidden bg-slate-100">
                      <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="33vw" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-heading font-semibold text-primary-900 group-hover:text-primary-700">{p.name}</h3>
                      <p className="text-slate-500 text-sm mt-1 line-clamp-1">{p.shortDescription}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="bg-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/products" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to all products
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
