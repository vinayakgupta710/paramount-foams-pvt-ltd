// Conversion tracking through the site's Google tag.
//
// GTM-MHN8C7R3 is the Google tag of the GA4 property G-54D2HBGKS3, which
// Google upgraded to a Tag Manager container. It is managed from GA4 (Admin >
// Data streams > Configure tag settings), not from the Tag Manager account
// list, which is why it does not appear there. It already sends page views,
// scrolls, outbound clicks, and PDF downloads through GA4 enhanced
// measurement.
//
// The lead events below are sent with standard gtag('event') calls, which the
// container routes straight to GA4. No tag or trigger has to be built in Tag
// Manager for them. Verified 30 Nov 2026 by loading the container and
// inspecting the outgoing GA4 requests.
//
//   generate_lead        a contact, quote, sample-kit, or calculator form was handed off
//   phone_click          any tel: link
//   whatsapp_click       any wa.me link
//   email_click          any mailto: link
//   datasheet_download   a product datasheet was opened or saved as PDF
//
// Mark the first four as key events in GA4 > Admin > Key events.
//
// The tag ID is public (it is visible in every page's source), so it lives in
// code rather than in .env.local, where a build on another machine would
// silently lose it. NEXT_PUBLIC_GOOGLE_TAG_ID overrides it if ever needed.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || 'GTM-MHN8C7R3';

/**
 * Hosts the tag loads on. Anywhere else (localhost, preview builds) events
 * still queue in window.dataLayer for debugging but are never sent, so test
 * traffic does not pollute the reports.
 */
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
 * Classify a clicked link into one of the tracked events, or null. Used by the
 * sitewide click listener so individual links never need their own handlers.
 * PDF links are deliberately not included: GA4 enhanced measurement already
 * sends file_download for them, and a second event would double count.
 */
export function eventForHref(href: string): { name: string; params: EventParams } | null {
  if (href.startsWith('tel:')) return { name: 'phone_click', params: { link_url: href } };
  if (href.includes('wa.me/')) return { name: 'whatsapp_click', params: { link_url: href.split('?')[0] } };
  if (href.startsWith('mailto:')) return { name: 'email_click', params: { link_url: href.split('?')[0] } };
  if (/\/datasheet\/?$/.test(href)) return { name: 'datasheet_download', params: { link_url: href } };
  return null;
}
