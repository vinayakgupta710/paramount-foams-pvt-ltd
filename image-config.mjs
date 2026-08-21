// Single source of truth for the responsive-image pipeline.
//
// This project builds with `output: 'export'`, so there is no Node server at
// runtime and the built-in Next image optimizer cannot run. Instead:
//
//   1. `scripts/optimize-images.mjs` pre-renders every raster image in
//      `public/` to WebP, writing to `public/_opt/`, and records what it
//      produced in `src/lib/imageManifest.json`.
//   2. `src/lib/imageLoader.js` is registered as a custom next/image loader
//      and maps a source path plus a requested width onto one of those files,
//      using the manifest to avoid asking for a variant that does not exist.
//   3. `next.config.ts` advertises the same widths so next/image only ever
//      asks for a size the pipeline knows about.
//
// Changing the widths here means all three stay in step. Re-run the optimizer
// afterwards so the new sizes exist before the next build.

/**
 * Widths for layout-responsive images (those that declare `sizes`).
 *
 * Deliberately stops at 1080. A 1920 tier was 9.5 MB, a third of the whole
 * output folder, and only ever served large high-DPI desktop monitors viewing
 * a full-bleed image. 1080 already covers a 2x-DPR phone and ordinary desktop
 * use, which is where this site's B2B traffic actually is.
 */
export const DEVICE_SIZES = [640, 828, 1080];

/** Widths for small fixed-size images such as gallery thumbnails. */
export const IMAGE_SIZES = [128, 256, 384];

/** Every width the optimizer may generate, ascending. */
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

/**
 * Which widths are worth generating for a source image of a given width.
 *
 * Generating every width for every image wastes a lot of space: sharp is set
 * to `withoutEnlargement`, so for a 900px source the 1080 and 1920 variants
 * were byte-for-byte the same 900px image written twice more. Across this
 * library that duplication came to 7.7 MB.
 *
 * So: every width at or below the source, plus the first width above it. That
 * last one is not a duplicate, it is the image at its true native resolution,
 * and it gives the browser something to pick for high-DPI layouts.
 */
export function widthsForSource(sourceWidth) {
  if (!sourceWidth) return [...ALL_WIDTHS];
  const atOrBelow = ALL_WIDTHS.filter((w) => w <= sourceWidth);
  const firstAbove = ALL_WIDTHS.find((w) => w > sourceWidth);
  const widths = firstAbove ? [...atOrBelow, firstAbove] : atOrBelow;
  // A source narrower than the smallest width still needs one variant.
  return widths.length ? widths : [ALL_WIDTHS[0]];
}
