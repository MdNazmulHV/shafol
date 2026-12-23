/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig = {
  reactStrictMode: true,
  // Optional subpath deployment, e.g. NEXT_PUBLIC_BASE_PATH=/ventures/unseen-japan
  // when hosted inside another site. Leave unset for standalone / root hosting.
  basePath,
  assetPrefix: basePath,
  images: {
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
};

export default nextConfig;
