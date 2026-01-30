import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      // Basic redirect
      {
        source: '/user',
        destination: '/users',
        permanent: true,
      }
    ]
  },
};

export default nextConfig;
