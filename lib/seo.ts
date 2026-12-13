import type { Metadata } from "next";

/**
 * A page's canonical address, plus the feed link. Next replaces `alternates`
 * whole rather than merging it, so every page needs both.
 */
export function alternates(path?: string): Metadata["alternates"] {
  return { canonical: path, types: { "application/rss+xml": "/feed.xml" } };
}
