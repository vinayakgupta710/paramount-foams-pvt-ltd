'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { GOOGLE_TAG_ID, TRACKED_HOST_PATTERN, eventForHref, trackEvent } from '@/lib/analytics';

/**
 * Loads the site's Google tag (live domain only) and tracks every phone,
 * WhatsApp, email, and datasheet link click from one delegated listener, so
 * no individual link needs wiring.
 */
export function Analytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const anchor = (e.target as Element | null)?.closest?.('a[href]');
      if (!anchor) return;
      const event = eventForHref(anchor.getAttribute('href') ?? '');
      if (event) trackEvent(event.name, event.params);
    }
    // Capture phase, so links that stop propagation are still counted.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Google's install snippet for this tag (gtm.js plus gtag('js')), wrapped in
  // a hostname check so local and preview builds never send data. The host
  // pattern is written in from TRACKED_HOST_PATTERN so the two cannot drift.
  return (
    <Script id="google-tag" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};if(${TRACKED_HOST_PATTERN}.test(location.hostname)){gtag('js',new Date());var j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}';document.head.appendChild(j);}`}
    </Script>
  );
}
