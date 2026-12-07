import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  // Images are pre-encoded WebP under 150 KB; serve them as-is so quality is not reduced again.
  images: { unoptimized: true },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
};

export default nextConfig;
