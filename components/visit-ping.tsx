"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Tells this server which page is on screen, for the counts from `pnpm visits`.
 * Clicks within the site load nothing, so the nginx log would not see them.
 * No cookie, no ID, nothing sent elsewhere.
 */
export function VisitPing() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (last.current === pathname) return;
    const query = new URLSearchParams({ p: pathname });
    // Where the visit came from: only on its first page, and only the host name.
    if (last.current === null && document.referrer) {
      const from = new URL(document.referrer).hostname;
      if (from !== location.hostname) query.set("from", from);
    }
    last.current = pathname;
    navigator.sendBeacon(`/hit?${query}`);
  }, [pathname]);

  return null;
}
