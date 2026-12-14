import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The host's build sandbox refuses loopback TCP, which Turbopack's default child processes need.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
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
