import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SITE_URL, BRAND_KEYWORDS, ORGANIZATION_JSON_LD, OG_IMAGE } from '@/lib/site';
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
  keywords: [
    ...BRAND_KEYWORDS,
    'XLPE foam',
    'XPE foam',
    'IXPE foam',
    'thermal insulation foam',
    'acoustic insulation foam',
    'HVAC insulation',
    'oxide acetate foam',
    'oxide-acetate foam',
  ],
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
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
