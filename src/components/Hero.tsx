"use client";

import React, { useState } from "react";
import { site } from "@/site.config";
import { trackEvent } from "@/lib/analytics";
import { BookingButton } from "./BookingButton";

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

export function Hero() {
  const [playing, setPlaying] = useState(false);
  const hasVsl = Boolean(site.vslUrl.trim());

  const handlePlay = () => {
    trackEvent("vsl_play", { section: "hero" });
    setPlaying(true);
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-24 lg:flex lg:min-h-[calc(100dvh-76px)] lg:items-center lg:py-20">
      {/* Soft lavender top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 75% at 50% 0%, rgba(139, 92, 246, 0.16) 0%, rgba(237, 233, 254, 0.55) 45%, transparent 80%)",
        }}
      />
      {/* Radial-masked dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(109, 40, 217, 0.22) 1.25px, transparent 1.25px)",
          backgroundSize: "22px 22px",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 62% at 50% 45%, #000 50%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 72% 62% at 50% 45%, #000 50%, transparent 100%)",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1040px] px-4 text-center sm:px-6 lg:px-8">
        <h1 className="mx-auto max-w-[20ch] text-4xl font-bold leading-[1.08] text-[var(--ink)] sm:text-5xl lg:text-[3.5rem]">
          The OUTBOUND system that{" "}
          <span className="hero-stroke hero-stroke-1">finds</span>,{" "}
          <span className="hero-stroke hero-stroke-2">reaches</span> and{" "}
          <span className="hero-stroke hero-stroke-3">books</span> law firm owners for you
        </h1>

        <p className="mx-auto mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          You build the product. We find the law firms that need it, reach their owners and book qualified meetings on your calendar. You own every domain, list and sequence.
        </p>

        <div className="mt-8 flex flex-col items-center">
          <BookingButton section="hero" className="w-full sm:w-auto">
            Send me 50 law firms that fit my ICP
          </BookingButton>

          <p className="mt-3 text-sm text-[var(--muted)]">
            Free 15-min call · 50 verified firms in 3 days.
          </p>
        </div>

        {hasVsl && (
          <div className="mx-auto mt-10 max-w-[680px]">
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--lane)]">
              <div className="relative aspect-video w-full">
                {!playing ? (
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label="Play video: How we book law firm owners (4 min)"
                    className="group relative flex h-full w-full cursor-pointer items-center justify-center bg-[var(--lane)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {site.vslThumbnail.trim() ? (
                      <img
                        src={site.vslThumbnail}
                        alt="How we book law firm owners (4 min)"
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : null}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/25 p-4 text-center">
                      <span className="flex size-14 items-center justify-center rounded-full bg-[var(--accent-btn)] text-white transition-transform duration-150 group-hover:scale-105">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                      <span className="rounded-md bg-black/75 px-3 py-1 text-sm font-medium text-white">
                        How we book law firm owners (4 min)
                      </span>
                    </div>
                  </button>
                ) : isDirectVideoFile(site.vslUrl) ? (
                  <video
                    src={site.vslUrl}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  >
                    <track kind="captions" />
                  </video>
                ) : (
                  <iframe
                    src={site.vslUrl}
                    title="How we book law firm owners (4 min)"
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
