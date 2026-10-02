import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  images: {
    qualities: [75, 100],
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
