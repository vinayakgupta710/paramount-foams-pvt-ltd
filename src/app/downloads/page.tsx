import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { categories } from '@/data/categories';
import { FileDown, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Downloads',
  description: 'Download product catalogues, technical data sheets, and company brochures from Paramount Foams Pvt Ltd.',
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Downloads & Catalogues"
        subtitle="Product data sheets, category catalogues, and company brochures, all in one place."
      />

      <section className="bg-surface py-16">
        <Container size="content">
          {/* Company brochure */}
          <ScrollReveal>
            <div className="bg-gradient-brand rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
              <div className="flex items-center gap-4">
                <BookOpen className="w-10 h-10 text-white/80" />
                <div>
                  <h3 className="font-heading font-bold text-white text-xl">Company Brochure</h3>
                  <p className="text-primary-200 text-sm">Full overview of Paramount Foams: products, capabilities, and quality standards.</p>
                </div>
              </div>
              <Button
                href="#"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary-900 whitespace-nowrap"
              >
                <FileDown className="w-4 h-4" /> Download PDF
              </Button>
            </div>
          </ScrollReveal>

          {/* Category catalogues */}
          <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">Product Catalogues by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                    <FileDown className="w-5 h-5 text-primary-700" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-primary-900 mb-1">{cat.name}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{cat.description}</p>
                  </div>
                  <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">PDF · Placeholder</span>
                    <Button href="#" variant="ghost" size="sm">
                      Download
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="mt-8 text-center text-slate-400 text-sm">
              * PDF files are placeholders. Contact us to receive the latest product data sheets.
            </p>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
