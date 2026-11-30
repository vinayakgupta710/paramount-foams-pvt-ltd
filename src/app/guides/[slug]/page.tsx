import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ProductGrid } from '@/components/products/ProductGrid';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CTAStrip } from '@/components/home/CTAStrip';
import { GuideCard, GUIDE_KIND_LABEL } from '@/components/guides/GuideCard';
import { GuideSteps } from '@/components/guides/GuideSteps';
import { ComparisonTable } from '@/components/guides/ComparisonTable';
import { guides, getGuideBySlug, getGuidesBySlugs } from '@/data/guides';
import { getProductsBySlugs } from '@/data/products';
import { SITE_URL, pageMetadata } from '@/lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: { absolute: guide.seoTitle },
    description: guide.description,
    ...pageMetadata({
      path: `/guides/${guide.slug}`,
      title: guide.seoTitle,
      description: guide.description,
      image: { url: guide.image, alt: guide.title },
    }),
  };
}

const sentenceStart = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const products = getProductsBySlugs(guide.productSlugs);
  const related = getGuidesBySlugs(guide.relatedSlugs);
  const url = `${SITE_URL}/guides/${guide.slug}/`;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides/` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: url },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        eyebrow={GUIDE_KIND_LABEL[guide.kind]}
        title={guide.title}
        subtitle={guide.description}
      />

      {/* The answer comes first. Someone who searched a question should get it
          in the first screen, and Google lifts exactly this kind of block into
          its answer boxes. The reasoning follows for anyone who wants it. */}
      <section className="bg-white py-16">
        <Container size="prose">
          <Link
            href="/guides"
            className="group mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-primary-900"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All guides
          </Link>

          <ScrollReveal immediate>
            <div className="rounded-2xl border-2 border-primary-200 bg-primary-50/40 p-6 md:p-8">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-accent">
                The short answer
              </p>
              <ul className="space-y-4">
                {guide.shortAnswer.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                    <span className="leading-relaxed text-slate-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <div className="mt-10 space-y-5 text-lg leading-relaxed text-slate-600">
            {guide.intro.map((para) => (
              <p key={para.slice(0, 40)}>{para}</p>
            ))}
          </div>
        </Container>
      </section>

      {guide.steps && guide.steps.length > 0 && (
        <section className="bg-surface py-20">
          <Container size="content">
            <ScrollReveal>
              <SectionHeading eyebrow="How to fix it" title="What actually works" />
            </ScrollReveal>
            <GuideSteps steps={guide.steps} />
          </Container>
        </section>
      )}

      {guide.comparison && (
        <section className="bg-surface py-20">
          <Container size="content">
            <ScrollReveal>
              <SectionHeading
                eyebrow="At a glance"
                title={`${sentenceStart(guide.comparison.ourLabel)} and ${guide.comparison.theirLabel}, side by side`}
                className="mb-14"
              />
            </ScrollReveal>
            <ComparisonTable comparison={guide.comparison} />
          </Container>
        </section>
      )}

      <section className="bg-white py-16">
        <Container size="prose" className="space-y-12">
          {guide.sections.map((section) => (
            <ScrollReveal key={section.heading}>
              <h2 className="mb-4 font-heading text-2xl font-bold text-primary-900 md:text-3xl">
                {section.heading}
              </h2>
              <div className="space-y-4 leading-relaxed text-slate-600">
                {section.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
              {section.points && section.points.length > 0 && (
                <ul className="mt-5 space-y-3">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-slate-600">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </ScrollReveal>
          ))}
        </Container>
      </section>

      {products.length > 0 && (
        <section className="bg-surface py-16">
          <Container size="wide">
            <ScrollReveal>
              <SectionHeading eyebrow="From our range" title="Products for this job" align="left" />
            </ScrollReveal>
            <div className="mt-10">
              <ProductGrid products={products} />
            </div>
          </Container>
        </section>
      )}

      {/* Plain <details>, as on the product pages, so the answers are in the
          initial HTML and readable without JavaScript. */}
      <section className="bg-white py-16">
        <Container size="content">
          <ScrollReveal>
            <h2 className="mb-8 font-heading text-2xl font-bold text-primary-900">
              Common questions
            </h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {guide.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium text-primary-900 marker:content-none">
                    <h3 className="text-base font-semibold">{faq.question}</h3>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary-600 transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 pr-8 leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-surface py-16">
          <Container size="wide">
            <ScrollReveal>
              <SectionHeading eyebrow="Keep reading" title="Related guides" align="left" />
            </ScrollReveal>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTAStrip />
    </>
  );
}
