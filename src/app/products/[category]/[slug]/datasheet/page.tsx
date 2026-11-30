import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { SpecTable } from '@/components/products/SpecTable';
import { ParameterTable } from '@/components/products/ParameterTable';
import { SaveAsPdfButton } from '@/components/products/SaveAsPdfButton';
import { Button } from '@/components/ui/Button';
import { products, getProductBySlug } from '@/data/products';
import { getCategoryBySlug } from '@/data/categories';
import { getApplicationsBySlugs } from '@/data/applications';
import { locations } from '@/data/locations';
import { PHONE_DISPLAY, SALES_EMAIL, quoteHref } from '@/lib/contact';
import { SITE_NAME } from '@/lib/site';

// A printable, single-sheet technical datasheet for each product, linked from
// the product page and the Downloads hub. Buyers save it as a PDF from the
// print dialog. It repeats the product page's spec content, so it is kept out
// of search results (noindex) and out of the sitemap; the product page is the
// page that should rank.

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
    title: `${product.name} Technical Datasheet`,
    description: `Technical datasheet for ${product.name}: specifications, test parameters, and features.`,
    robots: { index: false, follow: true },
  };
}

// Build date, printed on the sheet so a saved PDF shows which revision it is.
const ISSUED = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

export default async function DatasheetPage({ params }: Props) {
  const { category, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || product.category !== category) notFound();

  const cat = getCategoryBySlug(category);
  const apps = getApplicationsBySlugs(product.applicationSlugs);
  const productHref = `/products/${product.category}/${product.slug}`;

  return (
    <div className="bg-surface pt-24 pb-16 print:bg-white print:p-0">
      <Container size="content" className="print:max-w-none print:px-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href={productHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to {product.name}
          </Link>
          <div className="flex flex-wrap gap-3">
            <SaveAsPdfButton product={product.slug} />
            <Button href={quoteHref({ product: product.slug })} variant="outline">
              Request a quote
            </Button>
          </div>
        </div>

        <article className="mx-auto max-w-[210mm] rounded-2xl bg-white p-8 shadow-sm sm:p-12 print:max-w-none print:rounded-none print:p-0 print:shadow-none">
          <header className="flex items-start justify-between gap-6 border-b-2 border-primary-900 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-dark">
                Technical datasheet
              </p>
              <h1 className="mt-2 font-heading text-2xl font-bold text-primary-900 sm:text-3xl">
                {product.name}
              </h1>
              {cat && <p className="mt-1 text-sm text-slate-500">{cat.name}</p>}
            </div>
            <Image
              src="/paramount-foams-logo.png"
              alt={SITE_NAME}
              width={140}
              height={51}
              className="h-12 w-auto shrink-0"
            />
          </header>

          <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3 print:grid-cols-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 sm:col-span-1">
              <Image src={product.image} alt={product.name} fill sizes="240px" className="object-cover" />
            </div>
            <p className="text-sm leading-relaxed text-slate-700 sm:col-span-2 print:col-span-2">
              {product.description}
            </p>
          </section>

          {product.specs.length > 0 && (
            <section className="mt-8 break-inside-avoid">
              <h2 className="mb-3 font-heading text-lg font-bold text-primary-900">Specifications</h2>
              <SpecTable specs={product.specs} />
            </section>
          )}

          {product.parameterTable && (
            <section className="mt-8 break-inside-avoid print:text-[10px]">
              <ParameterTable table={product.parameterTable} />
            </section>
          )}

          <section className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 print:grid-cols-2 break-inside-avoid">
            <div>
              <h2 className="mb-3 font-heading text-lg font-bold text-primary-900">Features</h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            {apps.length > 0 && (
              <div>
                <h2 className="mb-3 font-heading text-lg font-bold text-primary-900">Industries</h2>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
                  {apps.map((a) => (
                    <li key={a.slug}>{a.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <footer className="mt-10 border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500 break-inside-avoid">
            <p>
              Values are typical and given for guidance. Confirm the grade, tolerances, and test
              report for your specification with our team before ordering. Issued {ISSUED}.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 print:grid-cols-3">
              <div>
                <p className="font-semibold text-primary-900">{SITE_NAME}</p>
                <p>{PHONE_DISPLAY}</p>
                <p>{SALES_EMAIL}</p>
                <p>foamparamount.com</p>
              </div>
              {locations.map((loc) => (
                <div key={loc.id}>
                  <p className="font-semibold text-primary-900">{loc.label}</p>
                  {loc.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              ))}
            </div>
          </footer>
        </article>
      </Container>
    </div>
  );
}
