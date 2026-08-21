'use client';

import { useEffect } from 'react';

/**
 * On phones, browsers can't scroll a PDF embedded in an iframe, so we send the
 * device straight to the PDF and let its native full-screen viewer take over.
 * `replace` (not assign) keeps the back button going to the previous page
 * instead of looping back here and redirecting again.
 */
export function MobileRedirect({ href }: { href: string }) {
  useEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) {
      window.location.replace(href);
    }
  }, [href]);

  return null;
}
