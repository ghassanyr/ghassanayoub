"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

export type Shot = { image: StaticImageData; alt: string; caption: string };

const isPortrait = (image: StaticImageData) => image.height > image.width;

/** One screenshot. Clicking it shows it at full size. A phone screen keeps its own proportions. */
export function Screenshot({ image, alt, caption }: Shot) {
  const dialog = useRef<HTMLDialogElement>(null);
  const portrait = isPortrait(image);

  return (
    // `shot` lets it run wider than a case study's text (app/globals.css).
    <div className="shot">
      <figure>
        <button
          type="button"
          aria-label={`Enlarge: ${caption}`}
          onClick={() => dialog.current?.showModal()}
          style={portrait ? { aspectRatio: `${image.width} / ${image.height}` } : undefined}
          className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-[10px] border border-line transition-colors hover:border-accent ${portrait ? "" : "aspect-[1898/888]"}`}
        >
          <Image
            src={image}
            alt={alt}
            fill
            // The files are small, and resizing them again blurs their text.
            unoptimized
            placeholder="blur"
            className="object-cover object-top transition-transform duration-700 ease-bench group-hover:scale-[1.02]"
          />
        </button>
        <figcaption className="label mt-2">{caption}</figcaption>
      </figure>

      {/* A click anywhere closes it, as does Escape. */}
      <dialog ref={dialog} className="lightbox" aria-label={caption} onClick={() => dialog.current?.close()}>
        {/* Lazy, so it is not fetched before the dialog is first opened. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          loading="lazy"
          className="h-auto max-h-[90svh] w-auto max-w-[94vw] cursor-zoom-out"
        />
      </dialog>
    </div>
  );
}

/** Phone screenshots side by side, up to three across. */
export function Phones({ shots }: { shots: Shot[] }) {
  return (
    <div className="shot">
      <div
        className="grid gap-2 sm:gap-4"
        style={{ gridTemplateColumns: `repeat(${shots.length}, minmax(0, 1fr))`, maxWidth: `${shots.length * 17}rem` }}
      >
        {shots.map((shot) => (
          <Screenshot key={shot.image.src} {...shot} />
        ))}
      </div>
    </div>
  );
}

/** The screenshots that open a case study, above its text. Neighbouring phone screens share a row. */
export function Screenshots({ shots }: { shots: Shot[] }) {
  const rows: Shot[][] = [];
  for (const shot of shots) {
    const last = rows[rows.length - 1];
    if (isPortrait(shot.image) && last && isPortrait(last[0].image) && last.length < 3) last.push(shot);
    else rows.push([shot]);
  }
  return (
    <div className="mt-10 space-y-8">
      {rows.map((row) =>
        isPortrait(row[0].image) ? <Phones key={row[0].image.src} shots={row} /> : <Screenshot key={row[0].image.src} {...row[0]} />,
      )}
    </div>
  );
}
