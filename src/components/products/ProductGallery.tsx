'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryProps {
  image: string;
  gallery?: string[];
  alt: string;
}

export function ProductGallery({ image, gallery, alt }: ProductGalleryProps) {
  const images = [image, ...(gallery ?? [])];
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeSrc = images[activeIndex] ?? image;

  const scrollBy = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.8, 200);
    el.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
        <Image
          key={activeSrc}
          src={activeSrc}
          alt={alt}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {images.length > 1 && (
        <div className="relative mt-4">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll thumbnails left"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-9 h-9 rounded-full bg-white/95 shadow-md ring-1 ring-slate-200 text-primary-900 hover:bg-white hover:ring-primary-300 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollerRef}
            className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory px-12 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-pressed={i === activeIndex}
                className={`relative shrink-0 w-24 h-24 snap-start rounded-lg overflow-hidden bg-slate-100 transition-all ${
                  i === activeIndex
                    ? 'ring-2 ring-primary-600 ring-offset-2'
                    : 'ring-1 ring-slate-200 hover:ring-primary-300'
                }`}
              >
                <Image
                  src={src}
                  alt={`${alt} thumbnail ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll thumbnails right"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-9 h-9 rounded-full bg-white/95 shadow-md ring-1 ring-slate-200 text-primary-900 hover:bg-white hover:ring-primary-300 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
