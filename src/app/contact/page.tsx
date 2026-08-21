import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact/ContactPageClient';
import { LOCATIONS_JSON_LD, pageMetadata, SITE_NAME } from '@/lib/site';

const TITLE = 'Contact Us';
const DESCRIPTION =
  'Contact Paramount Foams Pvt Ltd for XPE/XLPE foam enquiries and bulk quotes. Factory in Sonipat, Haryana and office in Pitampura, New Delhi. Call +91 92170 02767 or message us on WhatsApp.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/contact',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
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
