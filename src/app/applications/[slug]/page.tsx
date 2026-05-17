import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Container } from '@/components/layout/Container';
import { ProductGrid } from '@/components/products/ProductGrid';
import { FoamGrid } from '@/components/foams/FoamGrid';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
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
      {/* Hero */}
      <section className="relative bg-gradient-hero pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src={app.image} alt={app.name} fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        <Container size="prose" className="relative text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-4">Application</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">{app.name}</h1>
          <p className="text-primary-200 text-lg leading-relaxed">{app.description}</p>
        </Container>
      </section>

      {/* Use Cases */}
      <section className="bg-white py-16">
        <Container size="prose">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">Use Cases</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {app.useCases.map((uc) => (
                <div key={uc} className="flex items-start gap-3 p-4 bg-surface rounded-xl">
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
        <section className="bg-surface py-16">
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
        <section className={`${linkedProducts.length > 0 ? 'bg-white' : 'bg-surface'} py-16`}>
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
