// Conversion tracking through the site's Google tag.
//
// GTM-MHN8C7R3 is the Google tag of the GA4 property G-54D2HBGKS3. It is
// managed from GA4 (Admin > Data streams > Configure tag settings), so it does
// not appear in the Tag Manager account list. GA4 enhanced measurement already
// covers page views, scrolls, outbound clicks, and PDF downloads. The lead
// events below are plain gtag('event') calls; no Tag Manager setup is needed.
//
//   generate_lead        a contact, quote, sample-kit, or calculator form was handed off
//   phone_click          any tel: link
//   whatsapp_click       any wa.me link
//   email_click          any mailto: link
//   datasheet_download   a product datasheet was opened or saved as PDF
//
// Mark the first four as key events in GA4 > Admin > Key events.
//
// The tag ID is public, so it lives in code rather than .env.local.
// NEXT_PUBLIC_GOOGLE_TAG_ID overrides it if ever needed.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || 'GTM-MHN8C7R3';

/** Hosts the tag loads on. Elsewhere events queue in window.dataLayer but are never sent. */
export const TRACKED_HOST_PATTERN = /(^|\.)foamparamount\.com$/;

export type EventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  // Same shim as Google's install snippet: gtag() queues its arguments on the
  // dataLayer, and the tag processes the queue once it has loaded.
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  window.gtag('event', name, params);
}

/**
 * Classify a clicked link into a tracked event, or null, for the sitewide click
 * listener. PDF links are left out: GA4 already sends file_download for them.
 */
export function eventForHref(href: string): { name: string; params: EventParams } | null {
  if (href.startsWith('tel:')) return { name: 'phone_click', params: { link_url: href } };
  if (href.includes('wa.me/')) return { name: 'whatsapp_click', params: { link_url: href.split('?')[0] } };
  if (href.startsWith('mailto:')) return { name: 'email_click', params: { link_url: href.split('?')[0] } };
  if (/\/datasheet\/?$/.test(href)) return { name: 'datasheet_download', params: { link_url: href } };
  return null;
}
