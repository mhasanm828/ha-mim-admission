/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // GitHub Pages serves the site under /ha-mim-admission/, so the Pages build
  // sets NEXT_PUBLIC_BASE_PATH=/ha-mim-admission. Vercel builds without it
  // (basePath '') so the one-click import keeps working at the root URL.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true },
};

module.exports = nextConfig;
