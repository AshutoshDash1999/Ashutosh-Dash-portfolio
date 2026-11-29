import type { NextConfig } from "next";

const ONE_HOUR = 60 * 60;
const ONE_DAY = 24 * 60 * 60;
const FIVE_MINUTES = 5 * 60;

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  skipTrailingSlashRedirect: true,
  cacheComponents: true,
  experimental: {
    // Tailwind output is ~11 KB gzipped; inlining removes the render-blocking stylesheet request.
    inlineCss: true,
  },
  cacheLife: {
    /**
     * PostHog-backed /api/stats — refresh roughly hourly, drop idle entries after a day.
     */
    stats: {
      stale: FIVE_MINUTES,
      revalidate: ONE_HOUR,
      expire: ONE_DAY,
    },
  },
};

export default nextConfig;
