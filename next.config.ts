import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(process.cwd()),
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
    ],
  },
  allowedDevOrigins: [
    '10.240.36.38',
    '10.240.36.38:3000',
    '192.168.1.7',
    '192.168.1.7:3000',
    'localhost',
    'localhost:3000',
  ],
};

export default nextConfig;
