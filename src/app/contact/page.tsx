import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact/ContactPageClient';
import { BRAND_KEYWORDS, buildKeywords, LOCATIONS_JSON_LD } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Paramount Foams Pvt Ltd for XPE/XLPE foam enquiries and bulk quotes. Factory in Sonipat, Haryana and office in Pitampura, New Delhi. Call +91 92170 02767 or message us on WhatsApp.',
  keywords: buildKeywords(
    [
      'contact Paramount Foams',
      'XPE foam supplier contact',
      'foam manufacturer contact India',
      'foam quote request',
      'XLPE foam Sonipat',
      'foam manufacturer Delhi',
    ],
    BRAND_KEYWORDS,
  ),
};

export default function ContactPage() {
  return (
    <>
      {LOCATIONS_JSON_LD.map((loc) => (
        <script
          key={loc['@id']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(loc) }}
        />
      ))}
      <ContactPageClient />
    </>
  );
}
