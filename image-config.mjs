// Single source of truth for the responsive-image pipeline.
//
// This project builds with `output: 'export'`, so there is no Node server at
// runtime and the built-in Next image optimizer cannot run. Instead:
//
//   1. `scripts/optimize-images.mjs` pre-renders every raster image in
//      `public/` to WebP at each width below, writing to `public/_opt/`.
//   2. `src/lib/imageLoader.js` is registered as a custom next/image loader
//      and maps a source path plus a requested width onto one of those files.
//   3. `next.config.ts` advertises the same widths so next/image only ever
//      asks for a size that actually exists on disk.
//
// Changing the widths here means all three stay in step. Re-run the optimizer
// afterwards so the new sizes exist before the next build.

/** Widths used for layout-responsive images (those that declare `sizes`). */
export const DEVICE_SIZES = [640, 828, 1080, 1920];

/** Widths used for small fixed-size images such as gallery thumbnails. */
export const IMAGE_SIZES = [128, 256, 384];

/** Every width the optimizer generates, ascending. */
export const ALL_WIDTHS = [...IMAGE_SIZES, ...DEVICE_SIZES].sort((a, b) => a - b);

/** Output directory under `public/`, and therefore the URL prefix. */
export const OPT_DIR = '_opt';

/**
 * WebP quality. 72 is the point where photographic foam textures stop showing
 * visible banding while still cutting roughly 80% of the original JPEG weight.
 */
export const QUALITY = 72;

/** Source extensions worth converting. Vectors and icons are passed through. */
export const RASTER_RE = /\.(jpe?g|png|webp)$/i;
