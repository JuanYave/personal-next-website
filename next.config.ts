import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["notes", "case-studies", "now"].map(section => ({
      source: `/${section}/:path*`,
      destination: `/blog/${section}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
