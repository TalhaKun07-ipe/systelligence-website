"use client";

import React, { useState } from "react";
import { site } from "@/site.config";
import { trackEvent } from "@/lib/analytics";
import { BookingButton } from "./BookingButton";

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

const SCHEMATIC_STEPS = [
  { letter: "C", title: "Chart your ICP", detail: "ICP scorecard" },
  { letter: "A", title: "Assemble verified data", detail: "Double verify" },
  { letter: "S", title: "Send safely", detail: "Warmed inboxes" },
  { letter: "E", title: "Engage and book", detail: "Your calendar" },
];

export function Hero() {
  const [playing, setPlaying] = useState(false);
  const hasVsl = Boolean(site.vslUrl.trim());

  const handlePlay = () => {
    trackEvent("vsl_play", { section: "hero" });
    setPlaying(true);
  };

  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg)] py-10 sm:py-16 lg:flex lg:min-h-[calc(100dvh-69px)] lg:items-center lg:py-16">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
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

          <div className={hasVsl ? "lg:col-span-5" : "hidden lg:block lg:col-span-5"}>
            {hasVsl ? (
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
            ) : (
              /* Calm engineered CASE mini-schematic on desktop when VSL is not set */
              <div
                aria-hidden="true"
                className="rounded-2xl border border-[var(--line)] bg-[var(--node)] p-5 shadow-[0_14px_40px_-24px_rgba(20,17,15,0.12)]"
              >
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3.5">
                  <span className="text-[13px] font-semibold text-[var(--accent)]">
                    PI firm · 8 lawyers · Austin
                  </span>
                  <span className="tabular-nums rounded-full bg-[var(--goal-soft)] px-2.5 py-0.5 text-[13px] font-semibold text-[var(--goal)]">
                    Meeting booked · Tue 10:00
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {SCHEMATIC_STEPS.map((step) => (
                    <div
                      key={step.letter}
                      className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--lane)] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid size-7 place-items-center rounded-full bg-[var(--accent-btn)] font-[family-name:var(--font-inter-tight)] text-xs font-bold text-white">
                          {step.letter}
                        </span>
                        <span className="text-sm font-semibold text-[var(--ink)]">
                          {step.title}
                        </span>
                      </div>
                      <span className="text-[13px] text-[var(--muted)]">
                        {step.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
