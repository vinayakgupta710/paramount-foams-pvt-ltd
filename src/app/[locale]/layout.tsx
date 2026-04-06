import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import '../globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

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

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${sora.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
