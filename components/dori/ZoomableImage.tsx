"use client";

import Image from "next/image";
import { useRef } from "react";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  /** Tailwind classes for the thumbnail <Image> */
  className?: string;
  sizes?: string;
  priority?: boolean;
  width: number;
  height: number;
};

/**
 * Thumbnail that opens a full-size preview in a native <dialog>
 * (focus trap, Esc to close and backdrop come for free).
 */
export default function ZoomableImage({
  src,
  alt,
  caption,
  className = "",
  sizes,
  priority,
  width,
  height,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Perbesar foto: ${alt}`}
        className="group relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-teal"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={className}
        />
        <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-lp-surface/90 text-lp-ink opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <i className="fa-solid fa-expand text-sm" aria-hidden="true" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={alt}
        className="m-auto max-h-[100dvh] w-full max-w-none bg-transparent p-4 backdrop:bg-slate-950/90 backdrop:backdrop-blur-sm sm:p-8"
      >
        <figure className="mx-auto flex max-w-4xl flex-col items-center gap-4">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 896px, 100vw"
            className="max-h-[80dvh] w-auto rounded-2xl object-contain shadow-2xl"
          />
          {caption && (
            <figcaption className="text-center text-sm text-slate-300">
              {caption}
            </figcaption>
          )}
        </figure>
        <button
          type="button"
          onClick={close}
          aria-label="Tutup"
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white sm:right-8 sm:top-8"
        >
          <i className="fa-solid fa-xmark text-lg" aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
