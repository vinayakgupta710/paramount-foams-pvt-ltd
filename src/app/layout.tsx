import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { getLocale } from 'next-intl/server';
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
  title: {
    default: 'Paramount Foams Pvt Ltd — Engineering Excellence in XLPE Foam',
    template: '%s | Paramount Foams Pvt Ltd',
  },
  description:
    "India's trusted manufacturer of cross-linked polyethylene (XLPE) foam products — engineered for sports, agriculture, insulation, and construction.",
  keywords: ['XLPE foam', 'cross-linked polyethylene', 'foam manufacturer India', 'yoga mat', 'insulation foam', 'cow mat'],
  openGraph: {
    siteName: 'Paramount Foams Pvt Ltd',
    locale: 'en_IN',
    type: 'website',
  },
};

// Root layout: the single place where <html> and <body> are rendered.
// Nested layouts ([locale]/layout.tsx) must NOT repeat these tags.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // getLocale() reads the locale set by next-intl middleware.
  // Falls back to 'en' for the bare / redirect page.
  let locale = 'en';
  try {
    locale = await getLocale();
  } catch {
    // No locale context (e.g. the root redirect page) — default to 'en'.
  }

  return (
    <html lang={locale} className={`${inter.variable} ${sora.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
