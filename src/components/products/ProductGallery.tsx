'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ProductGalleryProps {
  image: string;
  gallery?: string[];
  alt: string;
}

export function ProductGallery({ image, gallery, alt }: ProductGalleryProps) {
  const images = [image, ...(gallery ?? [])];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeSrc = images[activeIndex] ?? image;

  const stepImage = (direction: 1 | -1) => {
    setActiveIndex((i) => (i + direction + images.length) % images.length);
  };

  useEffect(() => {
    const thumb = thumbRefs.current[activeIndex];
    if (thumb) thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }, [activeIndex]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') stepImage(1);
      if (e.key === 'ArrowLeft') stepImage(-1);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxOpen, images.length]);

  const hasMultiple = images.length > 1;

  return (
    <div>
      <div className="relative">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open image in full screen"
          className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 cursor-zoom-in group"
        >
          <Image
            key={activeSrc}
            src={activeSrc}
            alt={alt}
            fill
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </button>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => stepImage(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-10 h-10 rounded-full bg-white/95 shadow-md ring-1 ring-slate-200 text-primary-900 hover:bg-white hover:ring-primary-300 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepImage(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-10 h-10 rounded-full bg-white/95 shadow-md ring-1 ring-slate-200 text-primary-900 hover:bg-white hover:ring-primary-300 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div
          ref={scrollerRef}
          className="mt-4 flex gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              ref={(el) => {
                thumbRefs.current[i] = el;
              }}
              onClick={() => setActiveIndex(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-pressed={i === activeIndex}
              className={`relative shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-slate-50 transition-all ${
                i === activeIndex
                  ? 'ring-2 ring-primary-600 ring-offset-2'
                  : 'ring-1 ring-slate-200 hover:ring-primary-300'
              }`}
            >
              <Image
                src={src}
                alt={`${alt} thumbnail ${i + 1}`}
                fill
                className="object-contain p-1"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} full screen image viewer`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(false);
            }}
            aria-label="Close full screen image"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 grid place-items-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-6 h-6" />
          </button>

          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepImage(-1);
              }}
              aria-label="Previous image"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div
            className="relative w-full h-full max-w-6xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={activeSrc}
              src={activeSrc}
              alt={alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepImage(1);
                }}
                aria-label="Next image"
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm tabular-nums">
                {activeIndex + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
