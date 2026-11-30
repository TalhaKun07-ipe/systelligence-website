import React from "react";
import { site } from "@/site.config";
import { BookingButton } from "./BookingButton";

export function ProofSection() {
  if (site.proofScreenshots.length === 0) {
    return null;
  }

  const rowA = site.proofScreenshots.filter((_, i) => i % 2 === 0);
  const rowB = site.proofScreenshots.filter((_, i) => i % 2 === 1);
  const secondRow = rowB.length > 0 ? rowB : rowA;

  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
          Messages from the people we&apos;ve built for
        </h2>
      </div>

      <div className="proof-wall mt-8 space-y-4 overflow-hidden">
        <div className="proof-track-left flex w-max gap-4">
          {[...rowA, ...rowA].map((shot, i) => (
            <div
              key={`a-${i}-${shot.src}`}
              className="w-[300px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--node)] sm:w-[360px]"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="proof-track-right flex w-max gap-4">
          {[...secondRow, ...secondRow].map((shot, i) => (
            <div
              key={`b-${i}-${shot.src}`}
              className="w-[300px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--node)] sm:w-[360px]"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <BookingButton section="proof" className="w-full sm:w-auto">
          Send me 50 law firms that fit my ICP
        </BookingButton>
        <p className="mt-2.5 text-sm text-[var(--muted)]">
          Free. 15-min call. Your list and sequence in 3 days.
        </p>
      </div>
    </section>
  );
}
