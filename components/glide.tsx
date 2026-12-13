"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"div"> & {
  variant: "pill" | "row" | "frame";
  /** Changes whenever the resting item may have moved, e.g. on navigation. */
  restKey?: string;
};

/**
 * One highlight shared by every `[data-glide]` descendant. It slides to whatever
 * the mouse or keyboard is on, then returns to `[data-glide-rest]` if there is
 * one, or fades out.
 */
export function Glide({ variant, restKey, className = "", children, ...rest }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const current = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = host.current;
    const box = mark.current;
    if (!root || !box) return;

    const place = (item: HTMLElement | null, animate = true) => {
      current.current = item;
      if (!item) {
        delete box.dataset.on;
        return;
      }
      const from = root.getBoundingClientRect();
      const to = item.getBoundingClientRect();
      // Appearing from hidden: jump there, then fade in.
      if (animate && box.dataset.on !== undefined) box.dataset.moving = "";
      else delete box.dataset.moving;
      box.style.width = `${to.width}px`;
      box.style.height = `${to.height}px`;
      // Absolute positioning starts inside the host's border.
      const x = to.left - from.left - root.clientLeft;
      const y = to.top - from.top - root.clientTop;
      box.style.transform = `translate(${x}px, ${y}px)`;
      box.dataset.on = "";
    };

    const resting = () => root.querySelector<HTMLElement>("[data-glide-rest]");
    const itemFrom = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>("[data-glide]") : null;

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const item = itemFrom(event.target);
      if (item && item !== current.current) place(item);
    };
    const onLeave = () => place(resting());
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      const item = itemFrom(target);
      if (item && target.matches(":focus-visible")) place(item);
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) place(resting());
    };

    root.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);

    place(resting());
    const observer = new ResizeObserver(() => {
      const item = current.current?.isConnected ? current.current : resting();
      place(item, false);
    });
    observer.observe(root);

    return () => {
      observer.disconnect();
      root.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [restKey]);

  return (
    <div ref={host} className={`glide ${className}`} {...rest}>
      {children}
      <span ref={mark} aria-hidden="true" className={`glide-mark glide-${variant}`} />
    </div>
  );
}
