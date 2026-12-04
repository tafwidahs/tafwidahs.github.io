import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // screenshots are converted to AVIF/WebP on the fly; pixel art is served as the original PNG
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
