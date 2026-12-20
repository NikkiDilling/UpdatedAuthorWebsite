import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: `$var: red;`,
    experimental: {
      preloadEntriesOnStart: false,
      webpackMemoryOptimizations: true 
    },
  },
  // The blog moved to /newsletter: send old /blog links (and anything under it) there.
  async redirects() {
    return [
      { source: '/blog', destination: '/newsletter', permanent: true },
      { source: '/blog/:path*', destination: '/newsletter/:path*', permanent: true },
    ];
  },
}
export default nextConfig;
