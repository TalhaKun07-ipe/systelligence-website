"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/site.config";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";
import { Illustration } from "./ui/Illustration";

type RateMode = "founding" | "standard";

interface PlanCardData {
  id: string;
  name: string;
  badge?: string;
  featured: boolean;
  foundingPrice: string;
  foundingSub: string;
  standardPrice: string;
  standardSub: string;
  savings: string;
  term: string;
  guarantee: string;
  ownership: string;
}

const PLANS: PlanCardData[] = [
  {
    id: "pipeline-engine",
    name: "Pipeline Engine",
    badge: "Most popular · Done for you",
    featured: true,
    foundingPrice: "$1,500 + $2,000/mo",
    foundingSub: "setup + monthly",
    standardPrice: "$2,500 + $3,000/mo",
    standardSub: "setup + monthly",
    savings: "Save $1,000 setup + $1,000/mo",
    term: "3 months, then month-to-month",
    guarantee: "8 qualified meetings in 45 days, or we work free",
    ownership: "Domains, lists, sequences, CRM data",
  },
  {
    id: "system-build",
    name: "System Build",
    badge: "Your team runs it",
    featured: false,
    foundingPrice: "$3,500",
    foundingSub: "one-time",
    standardPrice: "$5,000–$7,500",
    standardSub: "one-time",
    savings: "Save $1,500–$4,000",
    term: "30 days build + 30 days support",
    guarantee: "2%+ reply rate or free rewrite & re-run",
    ownership: "Everything, plus SOPs, Looms & training",
  },
];

export function PricingSection() {
  const [mode, setMode] = useState<RateMode>("founding");
  const claimedSpots = Math.max(0, site.foundingSpotsTotal - site.foundingSpotsLeft);

  return (
    <section
      id="pricing"
      className="border-b border-[var(--line)] bg-[var(--lane)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="tabular-nums text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
                Founding client pricing: {site.foundingSpotsLeft} of{" "}
                {site.foundingSpotsTotal} spots left
              </h2>
              <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
                Lower founding rates for our first 10 legal tech clients, in
                return for a case study once we deliver.
              </p>

              {/* Animated 10-spot availability bar */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div
                  className="flex items-center gap-1.5"
                  aria-label={`${site.foundingSpotsLeft} of ${site.foundingSpotsTotal} founding spots remaining`}
                >
                  {Array.from({ length: site.foundingSpotsTotal }).map((_, i) => {
                    const isClaimed = i < claimedSpots;
                    const isNext = i === claimedSpots;
                    return (
                      <span
                        key={i}
                        className={`h-2.5 w-5 rounded-full transition-colors ${
                          isClaimed
                            ? "bg-[var(--muted)]/30"
                            : isNext
                            ? "animate-pulse bg-[var(--accent)]"
                            : "bg-[var(--accent)]/75"
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="text-xs font-semibold text-[var(--accent)]">
                  {claimedSpots} claimed · {site.foundingSpotsLeft} open
                </span>
              </div>
            </div>

            <Illustration
              src="/illustrations/undraw/business-deal.svg"
              alt=""
              className="hidden h-28 w-auto shrink-0 md:block"
            />
          </div>
        </Reveal>

        {/* Animated Rate Mode Switcher */}
        <Reveal delayMs={40}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Pricing tier mode"
              className="inline-flex rounded-full border border-[var(--line)] bg-[var(--node)] p-1 shadow-xs"
            >
              {(
                [
                  { id: "founding", label: "Founding rate" },
                  { id: "standard", label: "Standard rate" },
                ] as const
              ).map((tab) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      active
                        ? "text-white"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pricing-mode-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent-btn)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {tab.label}
                      {tab.id === "founding" && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[var(--accent-soft)] text-[var(--accent)]"
                          }`}
                        >
                          Save up to 53%
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Animated Two-Plan Comparison Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PLANS.map((plan, idx) => {
            const isFounding = mode === "founding";
            const activePrice = isFounding ? plan.foundingPrice : plan.standardPrice;
            const activeSub = isFounding ? plan.foundingSub : plan.standardSub;

            return (
              <Reveal key={plan.id} delayMs={60 + idx * 60}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`flex h-full flex-col justify-between rounded-2xl bg-[var(--node)] p-6 transition-shadow duration-300 sm:p-8 ${
                    plan.featured
                      ? "border-2 border-[var(--accent)] shadow-[0_22px_50px_-22px_rgba(109,40,217,0.28)]"
                      : "border border-[var(--line)] shadow-sm hover:border-[var(--accent)]/40 hover:shadow-[0_18px_40px_-22px_rgba(109,40,217,0.18)]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-inter-tight)] text-xl font-bold text-[var(--ink)] sm:text-2xl">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            plan.featured
                              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "bg-[var(--lane)] text-[var(--muted)]"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    {/* Animated Price Transition */}
                    <div className="mt-5 min-h-[72px] border-b border-[var(--line)] pb-5">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${plan.id}-${mode}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                        >
                          <div className="flex flex-wrap items-baseline gap-2.5">
                            <span
                              className={`tabular-nums text-2xl font-bold tracking-tight sm:text-3xl ${
                                isFounding ? "text-[var(--accent)]" : "text-[var(--ink)]"
                              }`}
                            >
                              {activePrice}
                            </span>
                            <span className="text-sm text-[var(--muted)]">
                              {activeSub}
                            </span>
                          </div>

                          <div className="mt-2 flex flex-wrap items-center gap-2.5">
                            {isFounding ? (
                              <>
                                <span className="tabular-nums text-xs text-[var(--muted)] line-through">
                                  Standard: {plan.standardPrice}
                                </span>
                                <span className="rounded-full bg-[var(--goal-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--goal)]">
                                  {plan.savings}
                                </span>
                              </>
                            ) : (
                              <span className="text-xs font-medium text-[var(--muted)]">
                                Regular rate after the first 10 founding spots
                              </span>
                            )}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Scannable spec rows */}
                    <dl className="mt-5 space-y-3.5 text-sm sm:text-[15px]">
                      <div className="flex items-start justify-between gap-4">
                        <dt className="shrink-0 font-semibold text-[var(--ink)]">
                          Term
                        </dt>
                        <dd className="text-right text-[var(--muted)]">
                          {plan.term}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="shrink-0 font-semibold text-[var(--ink)]">
                          Guarantee
                        </dt>
                        <dd className="text-right font-medium text-[var(--goal)]">
                          {plan.guarantee}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="shrink-0 font-semibold text-[var(--ink)]">
                          You own
                        </dt>
                        <dd className="text-right text-[var(--muted)]">
                          {plan.ownership}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7">
                    <BookingButton
                      section={`pricing-${plan.id}`}
                      className="w-full"
                    >
                      {plan.id === "pipeline-engine"
                        ? "Claim a founding spot"
                        : "Reserve your founding build"}
                    </BookingButton>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={140}>
          <p className="mt-7 max-w-[65ch] text-base font-medium leading-relaxed text-[var(--ink)] sm:text-[17px]">
            Three months of Pipeline Engine costs less than three months of an
            SDR&apos;s salary. And it&apos;s live in 4 weeks, not 4 months.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
