import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';

export function CustomBrandingBanner() {
  return (
    <section className="bg-surface py-24">
      <Container size="content">
        <ScrollReveal>
          <div className="bg-gradient-brand rounded-3xl p-10 md:p-16 flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-white/90 text-sm font-medium">Laser Imprint Technology</span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
                Your Brand, On Every Mat
              </h2>
              <p className="text-primary-100 text-lg leading-relaxed max-w-xl">
                We offer in-house laser-imprint branding on all foam products. Add your logo, pattern,
                or text with precision   perfect for sports brands, corporate gifting, and OEM supply.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="whitespace-nowrap"
              >
                Request Branding Sample
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                href="/products"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary-900 whitespace-nowrap"
              >
                Browse Products
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
