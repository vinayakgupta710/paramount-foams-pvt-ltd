import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FileDown, BookOpen } from 'lucide-react';
import { pageMetadata, SITE_NAME } from '@/lib/site';

const COMPANY_CATALOGUE_PDF = '/ParamountCatalog.pdf';

const TITLE = 'Downloads';
const DESCRIPTION =
  'Download the Paramount Foams company catalogue.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/downloads',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Downloads"
        subtitle="The Paramount Foams company catalogue, in one place."
      />

      <section className="bg-surface py-16">
        <Container size="content">
          <ScrollReveal>
            <div className="bg-gradient-brand rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <BookOpen className="w-10 h-10 text-white/80" />
                <div>
                  <h3 className="font-heading font-bold text-white text-xl">Company Catalogue</h3>
                  <p className="text-primary-200 text-sm">Full overview of Paramount Foams: products, capabilities, and quality standards.</p>
                </div>
              </div>
              <Button
                href={COMPANY_CATALOGUE_PDF}
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
                className="border-white text-white hover:bg-white hover:text-primary-900 whitespace-nowrap"
              >
                <FileDown className="w-4 h-4" /> Download PDF
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
