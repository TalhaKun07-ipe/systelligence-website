"use client";

import React, { useEffect, useRef, useState } from "react";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";

const TIMELINE_STEPS = [
  {
    badge: "day 1",
    title: "15-min ICP call (day 1).",
    body: "We map who you sell to: practice areas, firm size, states, decision-makers.",
  },
  {
    badge: "by day 3",
    title: "Your free 50-firm sample (by day 3).",
    body: "50 verified law firm decision-makers plus a full email sequence. Yours to keep.",
  },
  {
    badge: "weeks 1–3",
    title: "Build (weeks 1–3).",
    body: "Lists, domains, warm-up, copy and CRM, all set up in your name.",
  },
  {
    badge: "week 4",
    title: "Launch (week 4).",
    body: "Researched batches go out. Replies get handled. Meetings land on your calendar.",
  },
];

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TIMELINE_STEPS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [inView, paused]);

  return (
    <section
      ref={sectionRef}
      className="border-b border-[var(--line)] bg-[var(--lane)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
            From first call to booked meetings in about 4 weeks
          </h2>
        </Reveal>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mt-10"
        >
          {/* Desktop interactive milestone rail */}
          <div className="relative mb-6 hidden items-center justify-between px-12 md:flex">
            <div
              aria-hidden="true"
              className="absolute right-12 left-12 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--line)]"
            >
              <div
                className="h-full bg-[var(--accent)] transition-all duration-500 ease-out"
                style={{
                  width: `${(activeStep / (TIMELINE_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>

            {TIMELINE_STEPS.map((step, index) => {
              const isCurrent = activeStep === index;
              const isDone = index < activeStep;

              return (
                <button
                  key={step.badge}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  aria-label={`Step ${index + 1}: ${step.badge}`}
                  className={`relative z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border text-xs font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isCurrent
                      ? "scale-110 border-[var(--accent)] bg-[var(--accent-btn)] text-white shadow-[0_0_0_5px_var(--accent-soft)]"
                      : isDone
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--line)] bg-[var(--node)] text-[var(--muted)] hover:border-[var(--accent)]/50"
                  }`}
                >
                  {isDone ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    <span className="tabular-nums">{index + 1}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile vertical hairline track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-5 w-px bg-[var(--line)] md:hidden"
          />

          <ol className="relative grid grid-cols-1 gap-5 md:grid-cols-4">
            {TIMELINE_STEPS.map((step, index) => {
              const isCurrent = activeStep === index;

              return (
                <li key={step.badge} className="relative pl-12 md:pl-0">
                  <Reveal delayMs={index * 60} className="h-full">
                    {/* Mobile timeline node */}
                    <span
                      aria-hidden="true"
                      className={`tabular-nums absolute top-5 left-2 flex size-6 items-center justify-center rounded-full border text-xs font-semibold md:hidden ${
                        isCurrent
                          ? "border-[var(--accent)] bg-[var(--accent-btn)] text-white"
                          : "border-[var(--accent)] bg-[var(--node)] text-[var(--accent)]"
                      }`}
                    >
                      {index + 1}
                    </span>

                    <div
                      onMouseEnter={() => setActiveStep(index)}
                      onClick={() => setActiveStep(index)}
                      className={`flex h-full cursor-pointer flex-col rounded-2xl border bg-[var(--node)] p-5 transition-all duration-200 ${
                        isCurrent
                          ? "-translate-y-1.5 border-2 border-[var(--accent)] shadow-[0_18px_40px_-20px_rgba(109,40,217,0.28)]"
                          : "border-[var(--line)] hover:border-[var(--accent)]/45"
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className={`tabular-nums inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold transition-colors duration-200 ${
                            isCurrent
                              ? "bg-[var(--accent-btn)] text-white"
                              : "bg-[var(--accent-soft)] text-[var(--accent)]"
                          }`}
                        >
                          {step.badge}
                        </span>
                        <span className="tabular-nums hidden text-xs font-medium text-[var(--muted)] md:inline">
                          Step {index + 1}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-[var(--ink)]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">
                        {step.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8">
          <BookingButton section="timeline" variant="link">
            See if you&apos;re a fit →
          </BookingButton>
        </div>
      </div>
    </section>
  );
}
