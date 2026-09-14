/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `prebuild` runs tsc in a separate process so its heap is released before
  // Next compiles the application. Do not duplicate that check inside Next.
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    webpackMemoryOptimizations: true,
  },
};

module.exports = nextConfig;
