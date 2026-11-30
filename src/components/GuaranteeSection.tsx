import React from "react";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";

const QUALIFIED_PILLARS = [
  {
    title: "Exact ICP match",
    detail: "Agreed practice area, size & state.",
  },
  {
    title: "Decision-maker",
    detail: "Owner, managing partner, or admin.",
  },
  {
    title: "Showed up",
    detail: "No-shows don't count — we rebook.",
  },
  {
    title: "Product-focused",
    detail: "Booked to evaluate your product.",
  },
];

export function GuaranteeSection() {
  return (
    <section
      id="guarantee"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--goal)]/25 bg-[var(--goal-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--goal)]">
                <span className="h-2 w-2 rounded-full bg-[var(--goal)]" />
                <span>Zero-risk guarantee</span>
              </div>
              <h2 className="mt-4 max-w-[24ch] text-3xl font-bold leading-[1.1] tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[42px]">
                8 qualified meetings in 45 days.{" "}
                <span className="text-[var(--goal)]">Or we work free.</span>
              </h2>
            </div>
            <p className="max-w-[38ch] text-sm leading-relaxed text-[var(--muted)] sm:text-right sm:text-[15px]">
              We take the risk, not you. Miss{" "}
              <strong className="font-semibold text-[var(--ink)]">
                8 booked meetings
              </strong>{" "}
              and we keep running at{" "}
              <strong className="font-semibold text-[var(--ink)]">$0</strong>{" "}
              until you hit it.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Pipeline Engine Guarantee */}
          <Reveal delayMs={50} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--node)] p-6 shadow-sm sm:p-7">
              <div>
                {/* Top metric bar + editorial illustration */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
                  <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                    <div>
                      <div className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                        8
                      </div>
                      <div className="text-xs font-medium text-[var(--muted)]">
                        Qualified meetings
                      </div>
                    </div>
                    <div className="h-9 w-px bg-[var(--line)]" />
                    <div>
                      <div className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                        45
                      </div>
                      <div className="text-xs font-medium text-[var(--muted)]">
                        Days from launch
                      </div>
                    </div>
                    <div className="h-9 w-px bg-[var(--line)]" />
                    <div>
                      <div className="text-3xl font-bold tracking-tight text-[var(--goal)] sm:text-4xl">
                        $0
                      </div>
                      <div className="text-xs font-medium text-[var(--muted)]">
                        Until we hit 8
                      </div>
                    </div>
                  </div>

                  {/* Editorial calendar-check badge */}
                  <div className="hidden items-center gap-2 rounded-xl border border-[var(--goal)]/20 bg-[var(--goal-soft)]/70 px-3 py-2 sm:inline-flex">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--goal)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-xs font-semibold text-[var(--goal)]">
                      Pipeline Engine
                    </span>
                  </div>
                </div>

                {/* 4 scannable pillars */}
                <div className="mt-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    What counts as qualified
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {QUALIFIED_PILLARS.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--goal-soft)] text-[var(--goal)]"
                          aria-hidden="true"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <div>
                          <div className="text-sm font-bold text-[var(--ink)]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs leading-snug text-[var(--muted)]">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs text-[var(--muted)]">
                Clock starts at launch (Week 4). Just approve copy within 3
                business days and take the booked calls.
              </p>
            </div>
          </Reveal>

          {/* Right: System Build Guarantee + CTA */}
          <Reveal delayMs={120} className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--accent)]/25 bg-[var(--lane)] p-6 shadow-sm sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    System Build
                  </span>
                  <span className="text-xs font-medium text-[var(--muted)]">
                    2-week test campaign
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
                    2%+
                  </span>
                  <span className="text-base font-semibold text-[var(--accent)]">
                    reply rate guaranteed
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                  Under 2% on your 2-week test?{" "}
                  <strong className="font-semibold text-[var(--ink)]">
                    We rewrite every sequence and run a second test free.
                  </strong>
                </p>

                {/* Minimal editorial illustration (Open-Peeps / Notionists style) */}
                <div className="mt-5 flex items-center gap-3.5 rounded-xl border border-[var(--line)] bg-[var(--node)] p-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="3" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                      <path d="m9 16 2 2 4-4" />
                    </svg>
                  </div>
                  <div className="text-xs leading-snug text-[var(--muted)]">
                    <strong className="block text-sm font-bold text-[var(--ink)]">
                      Test us with 50 free leads
                    </strong>
                    We&apos;ll pull 50 ICP-fit law firms before you spend a dollar.
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <BookingButton section="guarantee" className="w-full">
                  Send me 50 law firms that fit my ICP
                </BookingButton>
                <p className="mt-2.5 text-center text-xs text-[var(--muted)]">
                  Free · 15-min call · Delivered in 3 days
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
