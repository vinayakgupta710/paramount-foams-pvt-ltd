import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Container } from '@/components/layout/Container';
import { ProductGrid } from '@/components/products/ProductGrid';
import { FoamGrid } from '@/components/foams/FoamGrid';
import { ProductGallery } from '@/components/products/ProductGallery';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { getApplicationBySlug, applications } from '@/data/applications';
import { getProductsBySlugs } from '@/data/products';
import { getFoamsByApplicationSlug } from '@/data/foams';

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
  };
}

export default async function ApplicationDetailPage({ params }: Props) {
  const { slug } = await params;
  const app = getApplicationBySlug(slug);
  if (!app) notFound();

  const linkedProducts = getProductsBySlugs(app.linkedProductSlugs);
  const relatedFoams = getFoamsByApplicationSlug(app.slug);

  return (
    <PageWrapper>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 pt-24">
        <Container size="content" className="py-4">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-primary-700">Home</Link>
            <span>/</span>
            <Link href="/applications" className="hover:text-primary-700">Applications</Link>
            <span>/</span>
            <span className="text-primary-900 font-medium">{app.name}</span>
          </nav>
        </Container>
      </div>

      {/* Hero */}
      <section className="bg-white py-12">
        <Container size="content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <ProductGallery
                image={app.image}
                gallery={app.gallery}
                alt={app.name}
              />
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div>
                <Badge variant="primary" className="mb-4">Application</Badge>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 mb-4">
                  {app.name}
                </h1>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {app.description}
                </p>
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

      {/* Recommended Products */}
      {linkedProducts.length > 0 && (
        <section className="bg-white py-16">
          <Container size="wide">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Recommended Products"
                title="Products for This Application"
                align="left"
              />
            </ScrollReveal>
            <div className="mt-10">
              <ProductGrid products={linkedProducts} />
            </div>
          </Container>
        </section>
      )}

      {/* Related Foam Materials */}
      {relatedFoams.length > 0 && (
        <section className={`${linkedProducts.length > 0 ? 'bg-surface' : 'bg-white'} py-16`}>
          <Container size="wide">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Related Materials"
                title="Foams used in this application"
                align="left"
              />
            </ScrollReveal>
            <div className="mt-10">
              <FoamGrid foams={relatedFoams} />
            </div>
          </Container>
        </section>
      )}

      {/* Back */}
      <div className="bg-white py-8">
        <Container size="content">
          <Link href="/applications" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Applications
          </Link>
        </Container>
      </div>
    </PageWrapper>
  );
}
