'use client';

import { usePathname } from 'next/navigation';
import { Navigation } from 'lucide-react';
import { locations } from '@/data/locations';

/**
 * Small embedded maps for both sites. The iframes are lazy, so they cost
 * nothing until the visitor scrolls to the footer, and they have fixed
 * dimensions, so they cannot shift the layout. Hidden on /contact, which
 * already has the full-size locations map.
 */
export function FooterMaps() {
  const pathname = usePathname();
  if (pathname.startsWith('/contact')) return null;

  return (
    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 print:hidden">
      {locations.map((loc) => (
        <div key={loc.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <iframe
            src={loc.mapSrc}
            title={`Map of the Paramount Foams ${loc.label}`}
            width="100%"
            height="176"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-44 w-full border-0"
          />
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-primary-900">{loc.label}</p>
              <p className="truncate text-xs text-slate-500">{loc.address}</p>
            </div>
            <a
              href={loc.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-800"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" /> Directions
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
