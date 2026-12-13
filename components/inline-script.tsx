"use client";

/**
 * Runs while the browser parses the page, before first paint. The type swap
 * keeps React from warning about (or re-running) it on the client.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
