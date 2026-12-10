// Single source of truth for how customers reach Paramount Foams.
// Used by the contact/quote forms (WhatsApp + email deep links) and the
// site chrome (Footer, ContactInfo, CTA strip).

/** Digits-only, country-code-first number for wa.me / tel links. */
export const WHATSAPP_NUMBER = '919217002767';

/**
 * Sales inbox: the only address published on the site.
 *
 * TODO: if an info@ alias is created, add it to PUBLIC_EMAILS below.
 */
export const SALES_EMAIL = 'sales@foamparamount.com';

/** Previous enquiry inbox. Not displayed, but still copied on every form enquiry. */
export const CONTACT_EMAIL = 'cmoasaf@foamparamount.com';

/** Addresses shown to visitors, in display order. */
export const PUBLIC_EMAILS = [SALES_EMAIL];

/** Addresses that contact, quote, and sample-kit enquiries are sent to. */
export const ENQUIRY_EMAILS = [SALES_EMAIL, CONTACT_EMAIL];

/** Human-readable phone number for display. */
export const PHONE_DISPLAY = '+91 92170 02767';

/** Bare wa.me link (no pre-filled message), for "Chat on WhatsApp" buttons. */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/** tel: href for click-to-call. */
export const TEL_HREF = `tel:+${WHATSAPP_NUMBER}`;

/** Build a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Build a mailto: link, addressed to every enquiry inbox, with a pre-filled subject and body. */
export function mailtoLink(subject: string, body: string): string {
  return `mailto:${ENQUIRY_EMAILS.join(',')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Fields the quote form can be pre-filled with from the URL. */
export interface QuotePrefill {
  product?: string;
  application?: string;
  thickness?: string;
  density?: string;
  quantity?: string;
  quantityUnit?: string;
  notes?: string;
}

const QUOTE_PREFILL_KEYS: (keyof QuotePrefill)[] = [
  'product',
  'application',
  'thickness',
  'density',
  'quantity',
  'quantityUnit',
  'notes',
];

/**
 * Link to the quote form with the product and any known spec filled in, e.g.
 * quoteHref({ product: 'xpe-foam' }) gives /contact/?tab=quote&product=xpe-foam.
 * Use it for every "Get a Quote" button.
 */
export function quoteHref(prefill: QuotePrefill = {}): string {
  const params = new URLSearchParams({ tab: 'quote' });
  for (const key of QUOTE_PREFILL_KEYS) {
    const value = prefill[key];
    if (value) params.set(key, value);
  }
  return `/contact/?${params.toString()}`;
}

/** Read a QuotePrefill back out of a query string. */
export function parseQuotePrefill(search: string): QuotePrefill {
  const params = new URLSearchParams(search);
  const prefill: QuotePrefill = {};
  for (const key of QUOTE_PREFILL_KEYS) {
    const value = params.get(key);
    if (value) prefill[key] = value.slice(0, 500);
  }
  return prefill;
}
