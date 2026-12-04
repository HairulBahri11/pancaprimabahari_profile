"use client";

import { useEffect, useRef, useState } from "react";
import { VIDEO_URL } from "./data";

const actionBtn =
  "inline-flex min-h-11 items-center gap-2 rounded-[11px] border-[1.5px] border-lp-line bg-lp-surface px-4 text-sm font-extrabold text-lp-ink transition hover:border-lp-teal";

export default function DoriVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const resumeAt = useRef(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [zoomed, setZoomed] = useState(false);

  // Pause when scrolled out of view, resume when it comes back
  // (unless the visitor paused it themselves or the zoom modal is open).
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current && !dialogRef.current?.open) {
            el.play().catch(() => {});
          }
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  const openZoom = () => {
    const el = videoRef.current;
    if (el) {
      resumeAt.current = el.currentTime;
      el.pause();
    }
    setZoomed(true);
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  const closeZoom = () => dialogRef.current?.close();

  // Fired for the close button, Esc and backdrop click alike.
  const handleClosed = () => {
    document.documentElement.style.overflow = "";
    const modal = modalVideoRef.current;
    const el = videoRef.current;
    if (modal) {
      resumeAt.current = modal.currentTime;
      if (el) {
        el.muted = modal.muted;
        setMuted(modal.muted);
      }
    }
    setZoomed(false);
    if (el) {
      el.currentTime = resumeAt.current;
      if (!userPaused.current) el.play().catch(() => {});
    }
  };

  return (
    <section id="video" className="scroll-mt-24 py-14 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="rounded-[28px] border border-lp-line bg-lp-surface p-4 shadow-lp sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-lp-surface2 text-lp-teal">
                <i className="fa-solid fa-clapperboard" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.13em] text-lp-teal-dark">
                  Video Promosi
                </span>
                <h2 className="text-xl font-extrabold leading-tight text-lp-ink sm:text-2xl">
                  Lihat Dori Kami
                </h2>
              </div>
            </div>
            <span className="text-[13.5px] text-lp-ink3">
              Video asli produk kami — bukan rekayasa.
            </span>
          </div>

          <div className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Video promosi dori fillet Panca Prima Bahari"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src={VIDEO_URL} type="video/mp4" />
              Browser Anda tidak mendukung pemutar video.
            </video>

            <button
              type="button"
              onClick={openZoom}
              aria-label="Perbesar video"
              className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            />
            <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-2 text-[13px] font-bold text-white backdrop-blur transition group-hover:bg-black/75">
              <i className="fa-solid fa-expand text-xs" aria-hidden="true" />
              Perbesar
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={!muted}
              className={actionBtn}
            >
              <i
                className={`fa-solid ${
                  muted ? "fa-volume-xmark" : "fa-volume-high"
                } w-4 text-center text-lp-teal`}
                aria-hidden="true"
              />
              {muted ? "Nyalakan Suara" : "Matikan Suara"}
            </button>
            <button type="button" onClick={togglePlay} className={actionBtn}>
              <i
                className={`fa-solid ${
                  playing ? "fa-pause" : "fa-play"
                } w-4 text-center text-lp-teal`}
                aria-hidden="true"
              />
              {playing ? "Jeda" : "Putar"}
            </button>
            <button type="button" onClick={openZoom} className={actionBtn}>
              <i
                className="fa-solid fa-expand w-4 text-center text-lp-teal"
                aria-hidden="true"
              />
              Perbesar
            </button>
            <span className="text-[13px] text-lp-ink3">
              Video berputar otomatis tanpa suara — klik “Nyalakan Suara” untuk
              mendengarkan.
            </span>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={handleClosed}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeZoom();
        }}
        aria-label="Video promosi diperbesar"
        className="m-auto max-h-[100dvh] w-full max-w-none bg-transparent p-4 backdrop:bg-slate-950/90 backdrop:backdrop-blur-sm sm:p-8"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-center">
          {zoomed && (
            <video
              ref={modalVideoRef}
              className="max-h-[85dvh] w-full rounded-2xl bg-black shadow-2xl"
              autoPlay
              controls
              playsInline
              loop
              muted={muted}
              onLoadedMetadata={(e) => {
                e.currentTarget.currentTime = resumeAt.current;
              }}
              aria-label="Video promosi dori fillet Panca Prima Bahari"
            >
              <source src={VIDEO_URL} type="video/mp4" />
            </video>
          )}
        </div>
        <button
          type="button"
          onClick={closeZoom}
          aria-label="Tutup"
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white sm:right-8 sm:top-8"
        >
          <i className="fa-solid fa-xmark text-lg" aria-hidden="true" />
        </button>
      </dialog>
    </section>
  );
}
