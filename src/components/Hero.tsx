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
    <section className="border-b border-[var(--line)] bg-[var(--bg)] py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div
          className={
            hasVsl
              ? "grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
              : "max-w-[780px]"
          }
        >
          <div className={hasVsl ? "lg:col-span-7" : ""}>
            <p className="mb-3 text-sm font-semibold tracking-wide text-[var(--accent)] sm:mb-4">
              GTM engineering for legal tech companies
            </p>

            <h1 className="text-[clamp(1.85rem,4.2vw,3.15rem)] font-bold leading-[1.08] text-[var(--ink)]">
              The outbound system that finds, reaches and books law firm owners for you
            </h1>

            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:mt-5 sm:text-[17px]">
              You build the product. We find the law firms that need it, reach their owners and book qualified meetings on your calendar. You own every domain, list and sequence.
            </p>

            <div className="mt-6 sm:mt-7">
              <BookingButton section="hero" className="w-full sm:w-auto">
                Send me 50 law firms that fit my ICP
              </BookingButton>

              <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[var(--muted)]">
                Free. Book a 15-min call. Within 3 days, get 50 verified law firm decision-makers and a ready-to-send email sequence.
              </p>

              <p className="mt-3 inline-flex items-start gap-2 text-sm font-medium text-[var(--ink)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-[var(--goal)]"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>
                  On our Pipeline Engine: 8 qualified meetings in 45 days, or we keep working for free.
                </span>
              </p>
            </div>
          </div>

          {hasVsl && (
            <div className="lg:col-span-5">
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
      </div>
    </section>
  );
}
