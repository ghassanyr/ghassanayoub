import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  poweredByHeader: false,
  // 90 keeps the text in screenshots sharp.
  images: { qualities: [75, 90] },
  // The CV carries a phone number, so it is kept out of search results.
  headers: async () => [
    { source: "/Ghassan-Ayoub-CV.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
  ],
  // Stops Next picking up lockfiles further up the home directory.
  outputFileTracingRoot: import.meta.dirname,
};

export default createMDX()(nextConfig);
