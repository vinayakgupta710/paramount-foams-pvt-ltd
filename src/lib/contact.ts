// Single source of truth for how customers reach Paramount Foams.
// Used by the contact/quote forms (WhatsApp + email deep links) and the
// site chrome (Footer, ContactInfo, CTA strip).

/** Digits-only, country-code-first number for wa.me / tel links. */
export const WHATSAPP_NUMBER = '919217002767';

/** Inbox that contact and quote enquiries are addressed to. */
export const CONTACT_EMAIL = 'cmoasaf@foamparamount.com';

/** Human-readable phone number for display. */
export const PHONE_DISPLAY = '+91 92170 02767';

/** Bare wa.me link (no pre-filled message), for "Chat on WhatsApp" buttons. */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/** tel: href for click-to-call. */
export const TEL_HREF = `tel:+${WHATSAPP_NUMBER}`;

/** mailto: href with no pre-filled subject/body. */
export const EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

/** Build a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Build a mailto: link with a pre-filled subject and body. */
export function mailtoLink(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
