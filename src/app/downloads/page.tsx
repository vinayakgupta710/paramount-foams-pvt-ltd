import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { SampleKitButton } from '@/components/sample-kit/SampleKitButton';
import { FileDown, BookOpen, FileText, ShieldCheck, ArrowRight } from 'lucide-react';
import { products } from '@/data/products';
import { pageMetadata, SITE_NAME } from '@/lib/site';
import { cn, stretchedLink, cardFocusRing } from '@/lib/utils';

const TITLE = 'Datasheets & Downloads';
const DESCRIPTION =
  'Download technical datasheets for every Paramount Foams XPE, XLPE and IXPE grade, the company catalogue, and the folding mat brochure.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/downloads',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
};

const brochures = [
  {
    title: 'Company Catalogue',
    description: 'Full overview of Paramount Foams: products, capabilities, and quality standards.',
    href: '/ParamountCatalog.pdf',
    icon: BookOpen,
  },
  {
    title: 'Folding Mat Brochure',
    description: 'The foldable XPE baby play mat range: sizes, prints, and packing.',
    href: '/FoldingMatBrochure.pdf',
    icon: FileText,
  },
];

const groups = [
  { title: 'Industrial and insulation datasheets', items: products.filter((p) => p.audience !== 'consumer') },
  { title: 'Consumer product datasheets', items: products.filter((p) => p.audience === 'consumer') },
];

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering resources"
        title="Datasheets & downloads"
        subtitle="A technical datasheet for every grade, ready to save as PDF and attach to a specification, plus our catalogues."
      />

      <section className="bg-surface py-16">
        <Container size="content" className="space-y-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {brochures.map((b) => (
              <ScrollReveal key={b.href}>
                <div className="bg-gradient-brand flex h-full flex-col justify-between gap-6 rounded-2xl p-8 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <b.icon className="h-10 w-10 shrink-0 text-white/80" aria-hidden="true" />
                    <div>
                      <h2 className="font-heading text-xl font-bold text-white">{b.title}</h2>
                      <p className="text-sm text-primary-200">{b.description}</p>
                    </div>
                  </div>
                  <Button
                    href={b.href}
                    variant="outline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap border-white text-white hover:bg-white hover:text-primary-900"
                  >
                    <FileDown className="h-4 w-4" /> Download PDF
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <ScrollReveal>
                <SectionHeading title={group.title} align="left" className="mb-8" />
              </ScrollReveal>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((p) => (
                  <li
                    key={p.slug}
                    className={cn(
                      'group relative flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md',
                      cardFocusRing
                    )}
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      <Image src={p.image} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <Link
                        href={`/products/${p.category}/${p.slug}/datasheet/`}
                        className={cn('block font-semibold text-primary-900 group-hover:text-primary-700', stretchedLink)}
                      >
                        {p.name}
                      </Link>
                      <span className="block text-xs text-slate-500">Technical datasheet, PDF</span>
                    </span>
                    <FileDown className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <ShieldCheck className="mb-4 h-8 w-8 text-primary-700" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-primary-900">Fire test certificates</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                BS 476 Part 6 (Class O), BS 476 Part 7 (Class 1), and RoHS results from
                NABL-accredited laboratories. Full reports are sent on request for a specific grade.
              </p>
              <Link
                href="/quality"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-800"
              >
                See the test results <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-2xl bg-primary-900 p-8 text-white">
              <h2 className="font-heading text-xl font-bold">Check the material in hand</h2>
              <p className="mt-2 text-sm leading-relaxed text-primary-200">
                Pick up to four grades, thicknesses, or facings and we will send a sample kit, so you
                can check cell uniformity, foil adhesion, and compression recovery before ordering.
              </p>
              <SampleKitButton className="mt-6" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
