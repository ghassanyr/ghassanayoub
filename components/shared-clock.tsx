"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Times the looping animations inside it from page load, not from when they
 * mounted. A cover then morphs into its twin on the next page at the same frame.
 */
export function SharedClock({ children }: { children: ReactNode }) {
  const ref = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    for (const animation of ref.current?.getAnimations({ subtree: true }) ?? []) animation.startTime = 0;
  }, []);

  return <g ref={ref}>{children}</g>;
}
