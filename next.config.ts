import type { NextConfig } from "next";

// GitHub Pages serves project sites from /<repo>. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH; leave it empty for a custom domain or local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // fully static HTML for GitHub Pages
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // Images are pre-optimised by scripts/optimize-images.mjs (WebP, several
    // widths, blur placeholders), so the Next runtime optimiser is not used.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 960, 1280, 1920],
    imageSizes: [96, 160, 320],
    formats: ["image/webp"],
  },
};

export default nextConfig;
