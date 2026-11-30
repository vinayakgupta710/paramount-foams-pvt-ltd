'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone, FileText } from 'lucide-react';
import { TEL_HREF, WHATSAPP_URL, quoteHref } from '@/lib/contact';

/** The product slug when on a product page, so "Request Quote" carries it. */
function productSlugFromPath(pathname: string): string | undefined {
  const match = pathname.match(/^\/products\/[^/]+\/([^/]+)\/?$/);
  return match?.[1];
}

/**
 * Always-available lead channels.
 *
 * Desktop: a small floating WhatsApp button, bottom right. It never opens
 * itself or pops a chat bubble; it waits to be clicked.
 *
 * Mobile: a sticky bottom bar with Call, WhatsApp, and Request Quote. The
 * floating button is hidden there so the two never overlap. The footer
 * carries matching bottom padding so the bar never covers its last line.
 */
export function LeadChannels() {
  const pathname = usePathname();
  // A printable datasheet should print clean.
  if (pathname.endsWith('/datasheet/') || pathname.endsWith('/datasheet')) return null;

  const product = productSlugFromPath(pathname);

  return (
    <>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-green-600 p-3.5 text-white shadow-lg transition-all hover:bg-green-700 hover:pr-5 lg:flex print:hidden"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-200 group-hover:max-w-40 group-focus-visible:max-w-40">
          WhatsApp us
        </span>
      </a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_12px_rgba(15,23,42,0.08)] lg:hidden print:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <a
          href={TEL_HREF}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-semibold text-primary-900"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 border-x border-slate-200 py-2.5 text-xs font-semibold text-green-700"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          WhatsApp
        </a>
        <Link
          href={quoteHref({ product })}
          className="flex flex-col items-center justify-center gap-0.5 bg-accent py-2.5 text-xs font-semibold text-white"
        >
          <FileText className="h-5 w-5" aria-hidden="true" />
          Request Quote
        </Link>
      </nav>
    </>
  );
}
