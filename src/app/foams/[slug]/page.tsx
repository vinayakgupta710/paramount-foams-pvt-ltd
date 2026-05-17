import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FoamPlaceholder } from '@/components/foams/FoamPlaceholder';
import { getFoamBySlug, foams } from '@/data/foams';
import { getApplicationsBySlugs } from '@/data/applications';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return foams.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const foam = getFoamBySlug(slug);
  if (!foam) return {};
  return {
    title: foam.name,
    description: foam.shortDescription,
  };
}

export default async function FoamDetailPage({ params }: Props) {
  const { slug } = await params;
  const foam = getFoamBySlug(slug);
  if (!foam) notFound();

  const linkedSlugs = Array.from(
    new Set(
      foam.applications
        .map((a) => a.applicationSlug)
        .filter((s): s is string => Boolean(s)),
    ),
  );
  const linkedApplications = getApplicationsBySlugs(linkedSlugs);

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative bg-gradient-hero pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <FoamPlaceholder foam={foam} variant="hero" />
        </div>
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        <Container size="prose" className="relative text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-4">
            Foam
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            {foam.name}
          </h1>
          <p className="text-primary-200 text-lg leading-relaxed">{foam.shortDescription}</p>
        </Container>
      </section>

      {/* Overview + Properties */}
      <section className="bg-white py-16">
        <Container size="content" className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-3">
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-6">Overview</h2>
            <p className="text-slate-600 text-base leading-relaxed">{foam.description}</p>

            {foam.properties.length > 0 && (
              <div className="mt-8 pt-8 border-t border-slate-100">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-700 mb-3">
                  Properties
                </p>
                <div className="flex flex-wrap gap-2">
                  {foam.properties.map((prop) => (
                    <span
                      key={prop}
                      className="inline-flex items-center bg-primary-50 text-primary-800 text-xs font-medium px-3 py-1.5 rounded-full"
                    >
                      {prop}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2 w-full">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-sm">
              {foam.image ? (
                <Image
                  src={foam.image}
                  alt={foam.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              ) : (
                <FoamPlaceholder foam={foam} variant="inline" />
              )}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Specifications */}
      <section className="bg-surface py-16">
        <Container size="content" className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-2 w-full order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-sm">
              {foam.image ? (
                <Image
                  src={foam.image}
                  alt={foam.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              ) : (
                <FoamPlaceholder foam={foam} variant="inline" />
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-3 order-1 lg:order-2">
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-6">
              Specifications
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-sm">
                <tbody>
                  {foam.specs.map((spec, i) => (
                    <tr key={spec.label} className={i % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                      <th className="text-left font-semibold text-primary-900 px-4 py-3 w-1/3 align-top">
                        {spec.label}
                      </th>
                      <td className="text-slate-600 px-4 py-3 align-top">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Key Features */}
      <section className="bg-white py-16">
        <Container size="content" className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-3">
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-6">Key Features</h2>
            <div className="grid grid-cols-1 gap-3">
              {foam.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 p-4 bg-surface rounded-xl">
                  <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2 w-full">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-sm">
              {foam.image ? (
                <Image
                  src={foam.image}
                  alt={foam.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              ) : (
                <FoamPlaceholder foam={foam} variant="inline" />
              )}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Applications strip */}
      <section className="bg-surface py-16">
        <Container size="content">
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-700 mb-4">
              Used Across
            </p>
            {linkedApplications.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {linkedApplications.map((app) => (
                  <Link
                    key={app.slug}
                    href={`/applications/${app.slug}`}
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary-100 text-sm font-medium text-primary-800 hover:border-primary-300 hover:bg-primary-50 transition-colors shadow-sm"
                  >
                    {app.name}
                    <ArrowUpRight className="w-3.5 h-3.5 text-primary-500 group-hover:text-primary-700 transition-colors" />
                  </Link>
                ))}
              </div>
            )}
          </ScrollReveal>
        </Container>
      </section>

      {/* Back */}
      <div className="bg-white py-8">
        <Container size="content">
          <Link
            href="/foams"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Foams
          </Link>
        </Container>
      </div>
    </PageWrapper>
  );
}
