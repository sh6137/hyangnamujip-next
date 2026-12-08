import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Original pages used trailing-slash URLs (/en/, /ja/ ...) in hreflang tags.
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
