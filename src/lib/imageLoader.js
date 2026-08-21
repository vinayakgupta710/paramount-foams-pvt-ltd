'use client';

// Custom next/image loader for a static export.
//
// `output: 'export'` means the Next image optimizer cannot run, so images used
// to be served at full size with no srcset: one product page shipped 6.6 MB of
// JPEGs. This loader points next/image at the WebP variants that
// scripts/optimize-images.mjs generates into public/_opt/ at build time, which
// gives real responsive images on a host with no image server.
//
// The mapping has to be pure and synchronous, so it cannot check the
// filesystem. imageManifest.json is the substitute: the optimizer records the
// largest width it actually produced for each source, and this clamps to that,
// so a narrow image never gets asked for a variant that was never written.

import { ALL_WIDTHS, OPT_DIR, RASTER_RE } from '../../image-config.mjs';
import manifest from './imageManifest.json';

const LARGEST = ALL_WIDTHS[ALL_WIDTHS.length - 1];

/** Smallest generated width that still covers the requested one. */
function coveringWidth(requested) {
  return ALL_WIDTHS.find((w) => w >= requested) ?? LARGEST;
}

/**
 * @param {{ src: string, width: number, quality?: number }} params
 * @returns {string}
 */
export default function paramountImageLoader({ src, width }) {
  // Remote images, vectors, and anything already optimized pass through. Note
  // quality is deliberately ignored: it is baked in at generation time.
  if (!src.startsWith('/')) return src;
  if (src.startsWith(`/${OPT_DIR}/`)) return src;
  if (!RASTER_RE.test(src)) return src;

  // An unknown source should not 404, so fall back to the full ladder.
  const available = manifest[src] ?? LARGEST;
  const chosen = Math.min(coveringWidth(width), available);

  const base = src.replace(RASTER_RE, '');
  return `/${OPT_DIR}${base}-${chosen}.webp`;
}
