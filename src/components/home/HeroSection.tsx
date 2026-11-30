import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';
import { ArrowRight, ChevronDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.1) 40px, rgba(255,255,255,0.1) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.1) 40px, rgba(255,255,255,0.1) 41px)',
        }}
      />

      {/* Gradient blobs */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-700/20 rounded-full blur-3xl pointer-events-none" />

      <Container size="wide" className="relative py-32 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-white/90 text-sm font-medium">Made in India, since 2000</span>
        </div>

        {/* The H1 carries the search a B2B buyer actually types. The old
            headline ("Engineered foam, built to perform.") said nothing a
            search engine could match, so it stays on as the tagline below. */}
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
          XPE &amp; XLPE cross-linked foam{' '}
          <span className="text-accent">manufacturer in India</span>
        </h1>

        <p className="font-heading text-xl md:text-2xl font-semibold text-white/80 mb-6">
          Engineered foam, built to perform.
        </p>

        <p className="text-primary-200 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">
          Paramount Foams makes closed-cell cross-linked polyethylene foam at its own plant in
          Sonipat. Our insulation range is sold under the Insulogy brand, for thermal and acoustic
          insulation across HVAC, PEB and construction, automotive, packaging and sport.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/products" size="lg" variant="primary">
            Explore XPE and XLPE foam products
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button href="/contact/?tab=quote" size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-900">
            Get a Quote
          </Button>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <ChevronDown className="w-6 h-6 text-white/50" />
      </div>
    </section>
  );
}
