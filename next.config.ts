import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The home directory has its own package-lock.json; pin tracing to this project.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
