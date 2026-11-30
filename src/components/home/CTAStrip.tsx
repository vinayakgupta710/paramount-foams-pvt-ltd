import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/layout/Container';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL, quoteHref } from '@/lib/contact';

export function CTAStrip() {
  return (
    <section className="bg-primary-900 py-16">
      <Container size="prose" className="text-center">
        <ScrollReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Tell us your specification. We&apos;ll engineer the right foam solution.
          </h2>
          <p className="text-primary-200 text-lg mb-8">
            Send us your requirements and our team responds with a competitive quote within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={quoteHref()} size="lg">
              Get a Quote
              <ArrowRight className="w-5 h-5" />
            </Button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
