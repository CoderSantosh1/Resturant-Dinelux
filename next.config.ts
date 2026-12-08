import type { NextConfig } from "next";

// Fully static website: `npm run build` writes plain HTML/CSS/JS to the `out/` folder.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
