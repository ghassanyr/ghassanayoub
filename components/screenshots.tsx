"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

export type Shot = { image: StaticImageData; alt: string; caption: string };

/** A case study's screenshots. Clicking one shows it at full size. */
export function Screenshots({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Kept after closing, so the picture is still there while the dialog fades.
  const [shown, setShown] = useState<Shot | null>(null);

  return (
    <>
      {/* Full width: a whole desktop screen is unreadable any smaller. */}
      <ul className="mt-10 space-y-8">
        {shots.map((shot) => (
          <li key={shot.image.src}>
            <figure>
              <button
                type="button"
                aria-label={`Enlarge: ${shot.caption}`}
                onClick={() => {
                  setShown(shot);
                  dialog.current?.showModal();
                }}
                className="group relative block aspect-[1898/888] w-full cursor-zoom-in overflow-hidden rounded-[10px] border border-line transition-colors hover:border-accent"
              >
                <Image
                  src={shot.image}
                  alt={shot.alt}
                  fill
                  // The files are small, and resizing them again blurs their text.
                  unoptimized
                  placeholder="blur"
                  className="object-cover object-top transition-transform duration-700 ease-bench group-hover:scale-[1.02]"
                />
              </button>
              <figcaption className="label mt-2">{shot.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* A click anywhere closes it, as does Escape. */}
      <dialog ref={dialog} className="lightbox" aria-label={shown?.caption} onClick={() => dialog.current?.close()}>
        {shown && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={shown.image.src}
            width={shown.image.width}
            height={shown.image.height}
            alt={shown.alt}
            className="h-auto max-h-[90svh] w-auto max-w-[94vw] cursor-zoom-out"
          />
        )}
      </dialog>
    </>
  );
}
