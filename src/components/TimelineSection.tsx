import React from "react";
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
  return (
    <section className="border-b border-[var(--line)] bg-[var(--lane)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
            From first call to booked meetings in about 4 weeks
          </h2>
        </Reveal>

        <div className="relative mt-10">
          {/* Horizontal hairline track on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute top-[22px] right-[12%] left-[12%] h-px bg-[var(--line)]"
          />
          {/* Vertical hairline track on mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-5 w-px bg-[var(--line)] md:hidden"
          />

          <ol className="relative grid grid-cols-1 gap-5 md:grid-cols-4">
            {TIMELINE_STEPS.map((step, index) => (
              <li key={step.badge} className="relative pl-12 md:pl-0">
                <Reveal delayMs={index * 60} className="h-full">
                  {/* Mobile timeline node */}
                  <span
                    aria-hidden="true"
                    className="tabular-nums absolute top-5 left-2 flex size-6 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--node)] text-xs font-semibold text-[var(--accent)] md:hidden"
                  >
                    {index + 1}
                  </span>

                  <div className="card-lift flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--node)] p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="tabular-nums inline-flex h-7 items-center rounded-full bg-[var(--accent-soft)] px-3 text-xs font-semibold text-[var(--accent)]">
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
            ))}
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
