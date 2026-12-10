// Image settings shared by scripts/optimize-images.mjs (which writes WebP
// variants to public/_opt/), src/lib/imageLoader.js, and next.config.ts.
// A static export has no image server, so images are pre-rendered at build.
// After changing widths, re-run `npm run optimize:images`.

/**
 * Widths for layout-responsive images (those that declare `sizes`). Stops at
 * 1080, which covers phones and ordinary desktops without bloating the build.
 */
export const DEVICE_SIZES = [640, 828, 1080];

/** Widths for small fixed-size images such as gallery thumbnails. */
export const IMAGE_SIZES = [128, 256, 384];

/** Every width the optimizer may generate, ascending. */
export const ALL_WIDTHS = [...IMAGE_SIZES, ...DEVICE_SIZES].sort((a, b) => a - b);

/** Output directory under `public/`, and therefore the URL prefix. */
export const OPT_DIR = '_opt';

/** WebP quality: the lowest that avoids visible banding on foam textures. */
export const QUALITY = 72;

/** Source extensions worth converting. Vectors and icons are passed through. */
export const RASTER_RE = /\.(jpe?g|png|webp)$/i;

/**
 * Widths to generate for a source image: every width at or below it, plus the
 * next one up (the image at native size). Images are never enlarged, so any
 * larger width would only duplicate that file.
 */
export function widthsForSource(sourceWidth) {
  if (!sourceWidth) return [...ALL_WIDTHS];
  const atOrBelow = ALL_WIDTHS.filter((w) => w <= sourceWidth);
  const firstAbove = ALL_WIDTHS.find((w) => w > sourceWidth);
  const widths = firstAbove ? [...atOrBelow, firstAbove] : atOrBelow;
  // A source narrower than the smallest width still needs one variant.
  return widths.length ? widths : [ALL_WIDTHS[0]];
}
