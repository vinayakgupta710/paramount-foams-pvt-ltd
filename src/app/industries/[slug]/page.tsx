import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, XCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Container } from '@/components/layout/Container';
import { ProductGrid } from '@/components/products/ProductGrid';
import { ProductGallery } from '@/components/products/ProductGallery';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { getApplicationBySlug, applications } from '@/data/applications';
import { getProductsBySlugs } from '@/data/products';
import { getGuidesForApplication } from '@/data/guides';
import { RelatedGuides } from '@/components/guides/RelatedGuides';
import { SITE_URL, SITE_NAME, pageMetadata } from '@/lib/site';
import { quoteHref } from '@/lib/contact';
import { Button } from '@/components/ui/Button';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return applications.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = getApplicationBySlug(slug);
  if (!app) return {};
  return {
    title: app.name,
    description: app.description,
    ...pageMetadata({
      path: `/industries/${app.slug}`,
      title: `${app.name} | ${SITE_NAME}`,
      description: app.description,
      image: { url: app.image, alt: app.name },
    }),
  };
}

export default async function ApplicationDetailPage({ params }: Props) {
  const { slug } = await params;
  const app = getApplicationBySlug(slug);
  if (!app) notFound();

  const linkedProducts = getProductsBySlugs(app.linkedProductSlugs);
  const guidesForApp = getGuidesForApplication(app.slug);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE_URL}/industries/` },
      { '@type': 'ListItem', position: 3, name: app.name, item: `${SITE_URL}/industries/${app.slug}/` },
    ],
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 pt-24">
        <Container size="content" className="py-4">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-primary-700">Home</Link>
            <span>/</span>
            <Link href="/industries" className="hover:text-primary-700">Industries</Link>
            <span>/</span>
            <span className="text-primary-900 font-medium">{app.name}</span>
          </nav>
        </Container>
      </div>

      {/* Hero */}
      <section className="bg-white py-12">
        <Container size="content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Above the fold: LCP candidate, so it must paint without waiting
                for hydration. */}
            <ScrollReveal immediate>
              <ProductGallery
                image={app.image}
                gallery={app.gallery}
                alt={app.name}
              />
            </ScrollReveal>

            <ScrollReveal immediate>
              <div>
                <Badge variant="primary" className="mb-4">Industry</Badge>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 mb-4">
                  {app.name}
                </h1>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {app.description}
                </p>
                <Button href={quoteHref({ application: app.slug })} size="lg">
                  Request a quote for {app.name}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Use Cases */}
      <section className="bg-surface py-16">
        <Container size="prose">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">Use Cases</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {app.useCases.map((uc) => (
                <div key={uc} className="flex items-start gap-3 p-4 bg-white rounded-xl">
                  <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{uc}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Comparison */}
      {app.comparison && (
        <section className="bg-white py-16">
          <Container size="content">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Why XLPE Foam"
                title={app.comparison.title}
                align="left"
              />
            </ScrollReveal>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Alternative */}
              <ScrollReveal>
                <div className="h-full rounded-2xl border border-slate-200 bg-surface p-6">
                  <h3 className="font-heading font-semibold text-slate-500 text-lg mb-5">
                    {app.comparison.alternativeLabel}
                  </h3>
                  <ul className="space-y-4">
                    {app.comparison.alternativePoints.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-slate-400 mt-0.5 shrink-0" />
                        <span className="text-slate-500 text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
              {/* Ours */}
              <ScrollReveal delay={0.1}>
                <div className="h-full rounded-2xl border-2 border-primary-200 bg-primary-50/40 p-6">
                  <h3 className="font-heading font-semibold text-primary-900 text-lg mb-5">
                    {app.comparison.ourLabel}
                  </h3>
                  <ul className="space-y-4">
                    {app.comparison.ourPoints.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                        <span className="text-slate-700 text-sm font-medium">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>
      )}

      <RelatedGuides guides={guidesForApp} className="bg-white pt-4 pb-16" />

      {/* Recommended Solutions */}
      {linkedProducts.length > 0 && (
        <section className="bg-white py-16">
          <Container size="wide">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Recommended products"
                title={`Products for ${app.name}`}
                align="left"
              />
            </ScrollReveal>
            <div className="mt-10">
              <ProductGrid products={linkedProducts} />
            </div>
          </Container>
        </section>
      )}

      {/* Back */}
      <div className="bg-white py-8">
        <Container size="content">
          <Link href="/industries" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to all industries
          </Link>
        </Container>
      </div>
    </PageWrapper>
  );
}
