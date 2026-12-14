"use client";

import { useSyncExternalStore } from "react";
import type { Health } from "@/lib/health";

/** One shared copy of /status.json for every badge on the page. */
let results: Record<string, Health> = {};
let requested = 0;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (Date.now() - requested > 60_000) {
    requested = Date.now();
    fetch("/status.json")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Record<string, Health> | null) => {
        if (!data) return;
        results = data;
        listeners.forEach((notify) => notify());
      })
      // Without an answer the badges keep saying what the project file says.
      .catch(() => {});
  }
  return () => void listeners.delete(listener);
}

function ago(seconds: number) {
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  return `${Math.floor(seconds / 3600)} h ago`;
}

export function LiveStatus({ url, detailed, className = "" }: { url: string; detailed?: boolean; className?: string }) {
  const health = useSyncExternalStore(
    subscribe,
    () => results[url],
    () => undefined,
  );
  const down = health?.ok === false;
  const answered = health?.answeredAgo ?? null;

  // A grid, so the second line starts under the first one's text, not the dot.
  return (
    <span
      className={`label inline-grid shrink-0 grid-cols-[auto_auto] items-center justify-start gap-x-2 ${className}`}
      title={answered === null ? undefined : `Answered ${ago(answered)}`}
    >
      <span className={`size-1.5 rounded-full ${down ? "bg-(--building)" : "bg-(--live) pulse"}`} />
      {down ? "not answering" : "live"}
      {detailed && answered !== null && (
        <span className="label col-start-2 mt-0.5">
          {down ? "last answered" : "answered"} {ago(answered)}
        </span>
      )}
    </span>
  );
}
