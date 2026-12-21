/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  // Build the site as plain HTML/CSS/JS files in out/, so it can be hosted
  // on GitHub Pages (or any static host).
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    // Static hosting has no image server, so serve images as they are.
    unoptimized: true,
  },
};

module.exports = nextConfig;
