import type { NextConfig } from "next";

// GitHub Pages serves the site from https://<user>.github.io/<repo>/, so the
// Pages build sets PAGES_BASE_PATH=/mdictionary (see the "build:pages" script).
// Local dev and plain `npm run build` stay at the root.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML/CSS/JS in ./out — what GitHub Pages can host.
  output: "export",
  // No image optimisation server on GitHub Pages.
  images: { unoptimized: true },
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  experimental: {
    agentFeedback: true,
  },
  // Cache Components and Partial Prefetching are not supported with static export.
  cacheComponents: false,
  partialPrefetching: false,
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
