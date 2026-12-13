import type { MDXComponents } from "mdx/types";

// Required by @next/mdx. Case-study typography lives in `.prose` (app/globals.css).
export function useMDXComponents(): MDXComponents {
  return {};
}
