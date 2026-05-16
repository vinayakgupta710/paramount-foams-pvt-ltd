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
          <span className="text-white/90 text-sm font-medium">ISO 9001 Certified · Made in India · Exported Worldwide</span>
        </div>

        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          India's First Indigenous
          <br />
          <span className="text-accent">XPE Foam Manufacturer</span>
        </h1>

        <p className="text-primary-200 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-10">
          Since 2000, Paramount has pioneered cross-linked polyethylene foam in India, delivering
          Paramount FR-XPE for thermal insulation, sound insulation, sports, and beyond.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/products" size="lg" variant="primary">
            Explore Products
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button href="/contact" size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-900">
            Get a Quote
          </Button>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/50" />
      </div>
    </section>
  );
}
