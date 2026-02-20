import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@acme/ui', '@acme/tokens', '@acme/themes']
};

export default nextConfig;
