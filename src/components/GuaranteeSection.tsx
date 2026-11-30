import React from "react";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";

const QUALIFIED_CRITERIA = [
  "The firm matches the ICP we agree on together (practice area, size, location)",
  "You meet a decision-maker: owner, partner, managing partner or firm administrator",
  "The meeting actually happens. No-shows don't count; we rebook them",
  "They agreed to talk about your product, not a general chat",
];

export function GuaranteeSection() {
  return (
    <section id="guarantee" className="border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border-2 border-[var(--goal)] bg-[var(--node)] p-6 sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--goal-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--goal)]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>Guarantee</span>
            </div>

            <h2 className="mt-4 max-w-[28ch] text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
              8 qualified meetings in 45 days. Or we keep working, free.
            </h2>

            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
              We take the risk, not you. If our Pipeline Engine doesn&apos;t put 8 qualified meetings on your calendar within 45 days of launch, we keep running it at no cost until it does.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-7 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-lg font-semibold text-[var(--ink)]">
                  What counts as a qualified meeting
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-[15px] leading-relaxed text-[var(--ink)] sm:text-base">
                  {QUALIFIED_CRITERIA.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-1 shrink-0 text-[var(--goal)]"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  The 45 days start at launch (week 4). You approve copy within 3 business days and take the meetings we book.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--lane)] p-5 lg:col-span-5">
                <div>
                  <h3 className="text-base font-semibold text-[var(--ink)]">
                    For System Build clients
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                    We promise a 2%+ reply rate on your 2-week test campaign. If it comes in under 2%, we rewrite the messaging and run a second test free.
                  </p>
                </div>
                <div className="mt-6">
                  <BookingButton section="guarantee" className="w-full">
                    Send me 50 law firms that fit my ICP
                  </BookingButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
