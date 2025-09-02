import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  transpilePackages: ["react-quill"],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
