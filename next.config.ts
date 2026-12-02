import type { NextConfig } from "next";

// GitHub Pages serves static files under /<repo-name>; the deploy workflow sets this.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",          // plain HTML/CSS/JS in ./out — what GitHub Pages hosts
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,       // /about/ → about/index.html, so every page resolves on Pages
  images: { unoptimized: true }, // no image server on Pages; source photos are pre-compressed (≤300 KB)
  poweredByHeader: false,
};

export default nextConfig;
