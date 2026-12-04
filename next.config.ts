import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves files, so the whole site is exported as static HTML into /out.
  output: "export",
  // Each page becomes folder/index.html, which GitHub Pages serves at /folder/.
  trailingSlash: true,
  images: {
    // No image server on GitHub Pages. Screenshots are pre-converted to WebP (npm run images).
    unoptimized: true,
  },
};

export default nextConfig;
