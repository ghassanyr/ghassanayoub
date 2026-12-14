"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

export type Shot = { image: StaticImageData; alt: string; caption: string };

/** One screenshot. Clicking it shows it at full size. */
export function Screenshot({ image, alt, caption }: Shot) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    // `shot` lets it run wider than a case study's text (app/globals.css).
    <div className="shot">
      <figure>
        <button
          type="button"
          aria-label={`Enlarge: ${caption}`}
          onClick={() => dialog.current?.showModal()}
          className="group relative block aspect-[1898/888] w-full cursor-zoom-in overflow-hidden rounded-[10px] border border-line transition-colors hover:border-accent"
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

/** The screenshots that open a case study, above its text. */
export function Screenshots({ shots }: { shots: Shot[] }) {
  return (
    <div className="mt-10 space-y-8">
      {shots.map((shot) => (
        <Screenshot key={shot.image.src} {...shot} />
      ))}
    </div>
  );
}
