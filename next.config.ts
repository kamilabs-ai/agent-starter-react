import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The app does not use next/image. Disabling the optimizer keeps sharp/libvips/librsvg
  // off the request path for /_next/image (CVE-2026-96889, GHSA-2464-fhr4-w9xw).
  images: { unoptimized: true },
};

export default nextConfig;
