/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export so the site can be hosted on GitHub Pages (or any static host).
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};
module.exports = nextConfig;
