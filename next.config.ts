import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  distDir: process.env.NEXT_BUILD_DIR || '.next',
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
