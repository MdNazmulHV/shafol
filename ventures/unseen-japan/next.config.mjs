/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Optional subpath deployment, e.g. NEXT_PUBLIC_BASE_PATH=/ventures/unseen-japan
  // when hosted inside another site. Leave unset for standalone / root hosting.
  basePath,
  assetPrefix: basePath,
  images: {
    // On-the-fly responsive variants from the q88 served masters:
    // phones download a 360-828px variant instead of the 1600px file,
    // no new binary variants in the repo, quality stays at the q88 the
    // masters were encoded with (set per-image via quality={88}).
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "commons.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
  async headers() {
    return [
      {
        // Served masters are not content-hashed, so a long-but-revalidating
        // cache: repeat visits are instant, a replaced photo still lands
        // within a day (stale copy served while revalidating for a week).
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
    ];
  },
};

export default nextConfig;
