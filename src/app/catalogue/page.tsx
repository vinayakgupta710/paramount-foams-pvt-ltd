import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { pageMetadata, SITE_NAME } from '@/lib/site';
import { MobileRedirect } from './MobileRedirect';

const BROCHURE_PDF = '/FoldingMatBrochure.pdf';
const BACK_HREF = '/solutions/kids-education/play-mat/';

export const metadata: Metadata = {
  title: 'Folding Mat Brochure',
  description: 'View the Paramount Foams folding play mat brochure.',
  // This route is a full-screen PDF viewer with no content of its own, so it
  // would index as a thin page. Keep it out of the index but let crawlers
  // follow the link back to the play mat product page.
  robots: { index: false, follow: true },
  ...pageMetadata({
    path: '/catalogue',
    title: `Folding Mat Brochure | ${SITE_NAME}`,
    description: 'View the Paramount Foams folding play mat brochure.',
  }),
};

export default function CataloguePage() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-slate-900">
      {/* Phones: iframes can't scroll a PDF, so open it in the native viewer. */}
      <MobileRedirect href={BROCHURE_PDF} />

      <div className="flex items-center justify-between gap-4 bg-primary-900 px-4 py-2.5 text-white shadow-md">
        <Link
          href={BACK_HREF}
          className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Paramount Foams
        </Link>
        <span className="hidden text-sm font-medium text-white/70 sm:block">
          Folding Mat Brochure
        </span>
      </div>

      {/* Desktop: browsers render a full scrollable PDF viewer inside the iframe. */}
      <iframe
        src={`${BROCHURE_PDF}#toolbar=1&view=FitH`}
        title="Paramount Foams Folding Mat Brochure"
        className="w-full flex-1 border-0"
      />
    </div>
  );
}
