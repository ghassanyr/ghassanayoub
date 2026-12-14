"use client";

import { useEffect, useRef } from "react";

/** The drafting grid's spacing, as in `.backdrop`. */
const CELL = 48;
/** How quickly the glow catches up with the mouse, in milliseconds. */
const TRAIL = 70;

/** A coordinate within one grid cell, so the background offset stays small. */
const wrap = (value: number) => ((value % CELL) + CELL) % CELL;

/**
 * Accent dots on the drafting grid's crossings, around the mouse. Below the grid
 * they carry on in the same lattice, down the whole page.
 */
export function DotGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    let target: { x: number; y: number } | null = null;
    let x = 0;
    let y = 0;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const half = box.offsetWidth / 2;
      const left = x - half;
      const top = y - half;
      // The first crossing, in viewport coordinates: the grid is centred across
      // the page and scrolls with it.
      const gridX = (document.documentElement.clientWidth - CELL) / 2 + 0.5;
      const gridY = 0.5 - scrollY;
      box.style.transform = `translate(${left}px, ${top}px)`;
      // Each tile has its dot in the middle.
      box.style.backgroundPosition = `${wrap(gridX - left - CELL / 2)}px ${wrap(gridY - top - CELL / 2)}px`;
    };

    const step = (now: number) => {
      frame = 0;
      if (!target) return;
      const ease = still.matches ? 1 : 1 - Math.exp(-Math.max(now - last, 0) / TRAIL);
      last = now;
      x += (target.x - x) * ease;
      y += (target.y - y) * ease;
      const settled = Math.abs(target.x - x) < 0.5 && Math.abs(target.y - y) < 0.5;
      if (settled) ({ x, y } = target);
      draw();
      if (!settled) frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target = { x: event.clientX, y: event.clientY };
      // Appearing from hidden: start under the mouse, not where it left.
      if (box.dataset.on === undefined) {
        ({ x, y } = target);
        box.dataset.on = "";
        draw();
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };
    const onLeave = () => delete box.dataset.on;
    // The page moves under a resting mouse, so the dots must move with it.
    const onShift = () => {
      if (box.dataset.on !== undefined) draw();
    };

    const root = document.documentElement;
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onShift, { passive: true });
    addEventListener("resize", onShift);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onShift);
      removeEventListener("resize", onShift);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="dot-glow" />;
}
