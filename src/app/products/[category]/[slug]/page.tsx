import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, ArrowLeft, ArrowRight, FileDown } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Container } from '@/components/layout/Container';
import { ProductGallery } from '@/components/products/ProductGallery';
import { SpecTable } from '@/components/products/SpecTable';
import { ParameterTable } from '@/components/products/ParameterTable';
import { XpeIxpeTable } from '@/components/products/XpeIxpeTable';
import { SampleKitButton } from '@/components/sample-kit/SampleKitButton';
import { LaminationVisualizer } from '@/components/products/LaminationVisualizer';
import type { CoreId } from '@/data/laminations';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { getProductBySlug, getProductsByCategory } from '@/data/products';
import { getCategoryBySlug } from '@/data/categories';
import { getApplicationBySlug } from '@/data/applications';
import { getGuidesForProduct } from '@/data/guides';
import { RelatedGuides } from '@/components/guides/RelatedGuides';
import { products } from '@/data/products';
import { CategorySlug } from '@/types';
import { SITE_URL, SITE_NAME, pageMetadata } from '@/lib/site';
import { cn, stretchedLink, cardFocusRing } from '@/lib/utils';
import { quoteHref } from '@/lib/contact';

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

/** Products that are supplied faced or adhesive-backed, and their base core. */
const LAMINATION_CORE: Partial<Record<string, CoreId>> = {
  'xpe-foam': 'xpe',
  'peb-roof-insulation-foam': 'xpe',
  'ixpe-foam': 'ixpe',
  'ultra-thin-ixpe-foam': 'ixpe',
  'open-cell-foam': 'open-cell',
};

export async function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  // `seoTitle` replaces the layout's `%s | Paramount Foams Pvt Ltd` template
  // outright, so a page whose display name leads with the brand can still lead
  // its title with the term buyers search. Products without one keep the
  // template. `product.name` stays the display string everywhere on the page.
  const shareTitle = product.seoTitle ?? `${product.name} | ${SITE_NAME}`;
  return {
    title: product.seoTitle ? { absolute: product.seoTitle } : product.name,
    description: product.shortDescription,
    ...pageMetadata({
      path: `/products/${product.category}/${product.slug}`,
      title: shareTitle,
      description: product.shortDescription,
      image: { url: product.image, alt: product.name },
    }),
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

  const guidesForProduct = getGuidesForProduct(product.slug);

  const relatedProducts = getProductsByCategory(category as CategorySlug)
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  // No Product structured data on purpose. Google only accepts a Product node
  // that carries a price (in `offers`), a review, or an aggregate rating, and
  // every grade here is quoted to order with no reviews on the site. The
  // priceless Offer this page used to emit was reported in Search Console as an
  // invalid item under both Product snippets and Merchant listings ("Either
  // price or priceSpecification.price should be specified"). Re-add it only
  // with a real published price, never a placeholder.
  const faqJsonLd = product.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: product.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
    : null;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products/` },
      ...(cat
        ? [{ '@type': 'ListItem', position: 3, name: cat.name, item: `${SITE_URL}/products/${cat.slug}/` }]
        : []),
      {
        '@type': 'ListItem',
        position: cat ? 4 : 3,
        name: product.name,
        item: `${SITE_URL}/products/${product.category}/${product.slug}/`,
      },
    ],
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 pt-24">
        <Container size="content" className="py-4">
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
        </Container>
      </div>

      {/* Hero */}
      <section className="bg-white py-12">
        <Container size="content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Above the fold: the gallery image is the LCP element here, so it
                must not wait on hydration to become visible. */}
            <ScrollReveal immediate>
              <ProductGallery
                image={product.image}
                gallery={product.gallery}
                alt={product.name}
              />
            </ScrollReveal>

            <ScrollReveal immediate>
              <div>
                {cat && <Badge variant="primary" className="mb-4">{cat.name}</Badge>}
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 mb-4">
                  {product.name}
                </h1>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  <Button href={quoteHref({ product: product.slug })} size="lg">
                    Request a Quote
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <Button
                    href={`/products/${product.category}/${product.slug}/datasheet/`}
                    size="lg"
                    variant="outline"
                  >
                    <FileDown className="w-5 h-5" />
                    Datasheet (PDF)
                  </Button>
                </div>
                <div className="-mt-5 mb-8">
                  <SampleKitButton
                    product={product.slug}
                    variant="outline"
                    label="Request a sample"
                    className="border-0 px-0 py-1 text-sm text-primary-600 underline-offset-4 hover:bg-transparent hover:text-primary-800 hover:underline"
                  />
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
        </Container>
      </section>

      {/* Specs */}
      {(product.specs.length > 0 || product.parameterTable) && (
        <section className="bg-surface py-16">
          <Container size="content">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">
                Technical Specifications
              </h2>
              {product.specs.length > 0 && (
                <div className="max-w-3xl mx-auto">
                  <SpecTable specs={product.specs} />
                </div>
              )}
              {product.parameterTable && (
                <div className="mt-8">
                  <ParameterTable table={product.parameterTable} />
                </div>
              )}
              {(product.slug === 'xpe-foam' || product.slug === 'ixpe-foam') && (
                <div className="mt-12">
                  <h3 className="font-heading text-xl font-bold text-primary-900 mb-6">
                    XPE vs IXPE comparison
                  </h3>
                  <XpeIxpeTable />
                </div>
              )}
            </ScrollReveal>
          </Container>
        </section>
      )}

      {/* Lamination builder, for the grades that are supplied faced or
          adhesive-backed. */}
      {LAMINATION_CORE[product.slug] && (
        <section className="bg-white py-16">
          <Container size="content">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-2">
                Build your lamination
              </h2>
              <p className="text-slate-600 mb-8 max-w-3xl">
                Toggle the facings and backing to see the cross-section and what each layer does,
                then send the build straight to the quote form.
              </p>
              <LaminationVisualizer
                product={product.slug}
                productName={product.name}
                defaultCore={LAMINATION_CORE[product.slug]!}
              />
            </ScrollReveal>
          </Container>
        </section>
      )}

      {/* Applications */}
      {relatedApps.length > 0 && (
        <section className="bg-white py-16">
          <Container size="content">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">
                Industries
              </h2>
              <div className="flex flex-wrap gap-3">
                {relatedApps.map((app) => app && (
                  <Link
                    key={app.slug}
                    href={`/industries/${app.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-50 hover:bg-primary-100 text-primary-900 rounded-full text-sm font-medium transition-colors"
                  >
                    {app.name}
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </Container>
        </section>
      )}

      {/* Sits under the Applications pills in the same white band, so it only
          needs its own top padding when that section is absent. */}
      <RelatedGuides
        guides={guidesForProduct}
        className={relatedApps.length > 0 ? 'bg-white pb-16' : 'bg-white py-16'}
      />

      {/* Common questions. Plain <details> so the answers are in the initial
          HTML and readable with JavaScript disabled, which matters both for
          crawlers and for buyers on poor connections. */}
      {product.faqs && product.faqs.length > 0 && (
        <section className="bg-white pb-16 pt-4">
          <Container size="content">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">
                Common questions about {product.name}
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {product.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 list-none font-medium text-primary-900 marker:content-none">
                      <h3 className="text-base font-semibold">{faq.question}</h3>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary-600 transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 pr-8 text-slate-600 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </ScrollReveal>
          </Container>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-surface py-16">
          <Container size="wide">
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
                  <article
                    key={p.id}
                    className={cn(
                      'group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1',
                      cardFocusRing
                    )}
                  >
                    <div className="relative h-40 overflow-hidden bg-slate-100">
                      <Image src={p.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="33vw" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-heading font-semibold text-primary-900 group-hover:text-primary-700">
                        <Link href={`/products/${p.category}/${p.slug}`} className={stretchedLink}>
                          {p.name}
                        </Link>
                      </h3>
                      <p className="text-slate-500 text-sm mt-1 line-clamp-1">{p.shortDescription}</p>
                    </div>
                  </article>
                ))}
              </div>
            </ScrollReveal>
          </Container>
        </section>
      )}

      {/* Back link */}
      <div className="bg-white py-8">
        <Container size="content">
          <Link href="/products" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to all products
          </Link>
        </Container>
      </div>
    </PageWrapper>
  );
}
