'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';
import { applications } from '@/data/applications';

export function FeaturedCategories() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(direction: 'left' | 'right') {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: direction === 'left' ? -300 : 300, behavior: 'smooth' });
  }

  return (
    <section className="bg-surface py-20">
      <Container size="wide">

        {/* Header row */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-2">
                Our Range
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-900 leading-tight">
                Built for Every Industry
              </h2>
              <p className="text-slate-500 mt-2 text-base max-w-lg">
                Seven industries we power. One manufacturer you can count on.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Scroll arrows */}
              <button
                onClick={() => scroll('left')}
                aria-label="Scroll left"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:border-primary-400 hover:text-primary-700 hover:shadow-md transition-all duration-150"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll('right')}
                aria-label="Scroll right"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:border-primary-400 hover:text-primary-700 hover:shadow-md transition-all duration-150"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <Button href="/applications" variant="outline" size="sm">
                Explore all applications
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </ScrollReveal>

        {/* Horizontal scroll row */}
        <div className="relative">
          <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {applications.map((app) => (
              <Link
                key={app.slug}
                href={`/applications/${app.slug}`}
                className="group flex-shrink-0 w-72 bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={app.image}
                    alt={app.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="288px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/55 to-transparent" />
                </div>

                <div className="px-5 py-4">
                  <h3 className="font-heading font-semibold text-base text-primary-900 leading-snug group-hover:text-primary-600 transition-colors">
                    {app.name}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1 line-clamp-1">
                    {app.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </Container>
    </section>
  );
}
