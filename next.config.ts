import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All imagery is served locally from /public/images.
    formats: ["image/avif", "image/webp"],
    // 92 is used for the logo: line art shows ringing at the default quality.
    qualities: [75, 92],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1440, 1920],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
