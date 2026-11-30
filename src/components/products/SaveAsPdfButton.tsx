'use client';

import { FileDown } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

/**
 * Opens the browser's print dialog, where "Save as PDF" produces the
 * datasheet file. A static export has no server to render PDFs, and the
 * print stylesheet already lays the page out as an A4 sheet.
 */
export function SaveAsPdfButton({ product }: { product: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent('datasheet_download', { product, method: 'save_as_pdf' });
        window.print();
      }}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white shadow-md transition-all hover:bg-accent-dark"
    >
      <FileDown className="h-4 w-4" aria-hidden="true" /> Save as PDF
    </button>
  );
}
