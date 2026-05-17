'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  image: string;
  gallery?: string[];
  alt: string;
}

export function ProductGallery({ image, gallery, alt }: ProductGalleryProps) {
  const images = [image, ...(gallery ?? [])];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSrc = images[activeIndex] ?? image;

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
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-pressed={i === activeIndex}
              className={`relative aspect-square rounded-lg overflow-hidden bg-slate-100 transition-all ${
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
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
