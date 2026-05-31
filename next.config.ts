import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Build a fully static site to `out/` (no Node server at runtime).
  output: 'export',
  // Emit `route/index.html` instead of `route.html` so clean URLs work on
  // plain Apache hosts (e.g. DreamHost shared) without relying on MultiViews.
  trailingSlash: true,
  images: {
    // The default image loader needs a server; disable optimization so
    // next/image emits plain <img> tags that work on any static host.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
