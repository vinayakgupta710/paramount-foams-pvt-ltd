import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SITE_URL } from '@/lib/site';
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
  keywords: ['XLPE foam', 'XPE foam', 'cross-linked polyethylene', 'foam manufacturer India', 'thermal insulation foam', 'HVAC insulation', 'IXPE foam'],
  openGraph: {
    siteName: 'Paramount Foams Pvt Ltd',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/paramount-foams-logo.png',
        width: 1024,
        height: 374,
        alt: 'Paramount Foams Pvt Ltd',
      },
    ],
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
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
