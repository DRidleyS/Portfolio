import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old site had separate pages; the set is now one continuous sheet roll.
  async redirects() {
    return [
      { source: "/about", destination: "/#e-101", permanent: true },
      { source: "/projects", destination: "/#a-201", permanent: true },
      { source: "/projects/:slug", destination: "/#a-201", permanent: true },
      { source: "/contact", destination: "/#q-501", permanent: true },
    ];
  },
};

export default nextConfig;
