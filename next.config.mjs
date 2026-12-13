import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  poweredByHeader: false,
  // Stops Next picking up lockfiles further up the home directory.
  outputFileTracingRoot: import.meta.dirname,
};

export default createMDX()(nextConfig);
