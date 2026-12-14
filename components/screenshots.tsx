"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

export type Shot = { image: StaticImageData; alt: string; caption: string };

/** A case study's screenshots. Clicking one shows it at full size. */
export function Screenshots({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Kept after closing, so the picture is still there while the dialog fades.
  const [shown, setShown] = useState<Shot | null>(null);

  // An odd count gives the first one a row of its own.
  const lead = shots.length % 2 === 1;

  return (
    <>
      <ul className="mt-10 grid gap-x-4 gap-y-6 sm:grid-cols-2">
        {shots.map((shot, index) => {
          const wide = lead && index === 0;
          return (
            <li key={shot.image.src} className={wide ? "sm:col-span-2" : ""}>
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
                    quality={90}
                    placeholder="blur"
                    sizes={wide ? "(min-width: 64rem) 60rem, 100vw" : "(min-width: 64rem) 30rem, (min-width: 40rem) 50vw, 100vw"}
                    className="object-cover object-top transition-transform duration-700 ease-bench group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="label mt-2">{shot.caption}</figcaption>
              </figure>
            </li>
          );
        })}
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
