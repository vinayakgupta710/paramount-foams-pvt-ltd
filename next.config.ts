import type { NextConfig } from 'next';
import { DEVICE_SIZES, IMAGE_SIZES } from './image-config.mjs';

const nextConfig: NextConfig = {
  // Build a fully static site to `out/` (no Node server at runtime).
  output: 'export',
  // Emit `route/index.html` instead of `route.html` so clean URLs work on
  // plain Apache hosts (e.g. DreamHost shared) without relying on MultiViews.
  trailingSlash: true,
  images: {
    // A static export has no image server, so the default loader cannot run.
    // Rather than giving up and shipping full-size originals (`unoptimized`),
    // point next/image at the WebP variants that `npm run optimize:images`
    // writes into public/_opt/ during prebuild. See image-config.mjs.
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.js',
    // Advertise exactly the widths the optimizer generates, so next/image
    // never requests a variant that does not exist on disk.
    deviceSizes: DEVICE_SIZES,
    imageSizes: IMAGE_SIZES,
    formats: ['image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
