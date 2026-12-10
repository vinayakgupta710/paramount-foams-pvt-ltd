'use client';

// Custom next/image loader for the static export. Maps an image and width onto
// the WebP variants in public/_opt/. A loader cannot read the filesystem, so
// imageManifest.json records the largest width generated for each source, and
// requests are clamped to it.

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
