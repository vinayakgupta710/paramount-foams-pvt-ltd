import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LeadChannels } from '@/components/layout/LeadChannels';
import { Analytics } from '@/components/layout/Analytics';
import { SampleKitProvider } from '@/components/sample-kit/SampleKitContext';
import { SITE_URL, ORGANIZATION_JSON_LD, OG_IMAGE } from '@/lib/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: 'QzPmQ7RY-aSTV__QajotQJVn5inpsENuXfobfWY39U8',
  },
  title: {
    default: 'Paramount Foams Pvt Ltd - Engineering Excellence in XLPE Foam',
    template: '%s | Paramount Foams Pvt Ltd',
  },
  description:
    "Precision-engineered cross-linked polyethylene (XLPE) foam, made in India for thermal and acoustic insulation across HVAC, construction, automotive, packaging, and sport.",
  openGraph: {
    siteName: 'Paramount Foams Pvt Ltd',
    locale: 'en_IN',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paramount Foams Pvt Ltd - Engineering Excellence in XLPE Foam',
    description:
      'Precision-engineered cross-linked polyethylene (XLPE) foam, made in India for thermal and acoustic insulation across HVAC, construction, automotive, packaging, and sport.',
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      {/* Browser extensions (VPNs, password managers, security tools) inject
          their own attributes onto <body> before React hydrates, which React
          reports as a hydration mismatch. This only silences attribute
          differences on <body> itself, not on anything inside it. */}
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <SampleKitProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <LeadChannels />
        </SampleKitProvider>
        <Analytics />
      </body>
    </html>
  );
}
