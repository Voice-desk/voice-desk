/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The 256 MB production builder cannot run TypeScript analysis. Run
  // `npm run build:checked` on a development or CI machine with more memory.
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    webpackMemoryOptimizations: true,
  },
};

module.exports = nextConfig;
