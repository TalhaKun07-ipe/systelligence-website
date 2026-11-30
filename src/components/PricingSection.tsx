import React from "react";
import { site } from "@/site.config";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";
import { Illustration } from "./ui/Illustration";

const PRICING_ROWS = [
  {
    label: "Founding price",
    pipeline: "$1,500 setup + $2,000/month",
    system: "$3,500 one-time",
  },
  {
    label: "Standard price",
    pipeline: "$2,500 setup + $3,000/month",
    system: "$5,000–7,500",
  },
  {
    label: "Term",
    pipeline: "3 months, then month-to-month",
    system: "30 days + 30 days support",
  },
  {
    label: "Guarantee",
    pipeline: "8 qualified meetings in 45 days",
    system: "2%+ reply rate or free rewrite",
  },
  {
    label: "You own",
    pipeline: "Domains, lists, sequences, CRM data",
    system: "Everything, plus SOPs and training",
  },
];

export function PricingSection() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--lane)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="tabular-nums text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
                Founding client pricing: {site.foundingSpotsLeft} of {site.foundingSpotsTotal} spots left
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
                We&apos;re taking on 10 founding legal tech clients at a lower price, in return for a case study once we deliver.
              </p>
            </div>
            <Illustration
              src="/illustrations/undraw/business-deal.svg"
              alt=""
              className="hidden h-28 w-auto shrink-0 md:block"
            />
          </div>
        </Reveal>

        {/* Desktop table */}
        <Reveal delayMs={60}>
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--node)] md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--bg)]">
                  <th scope="col" className="w-[24%] px-6 py-4 text-sm font-semibold text-[var(--muted)]">
                    <span className="sr-only">Plan details</span>
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] px-6 py-4 font-[family-name:var(--font-inter-tight)] text-lg font-semibold text-[var(--ink)]"
                  >
                    Pipeline Engine
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] px-6 py-4 font-[family-name:var(--font-inter-tight)] text-lg font-semibold text-[var(--ink)]"
                  >
                    System Build
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {PRICING_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th
                      scope="row"
                      className="px-6 py-4 text-sm font-semibold text-[var(--ink)]"
                    >
                      {row.label}
                    </th>
                    <td
                      className={`tabular-nums px-6 py-4 text-[15px] leading-relaxed ${
                        row.label === "Founding price"
                          ? "font-semibold text-[var(--accent)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {row.pipeline}
                    </td>
                    <td
                      className={`tabular-nums px-6 py-4 text-[15px] leading-relaxed ${
                        row.label === "Founding price"
                          ? "font-semibold text-[var(--accent)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {row.system}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile stacked cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:hidden">
          {[
            { name: "Pipeline Engine", key: "pipeline" as const },
            { name: "System Build", key: "system" as const },
          ].map((plan, idx) => (
            <Reveal key={plan.name} delayMs={idx * 60}>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--node)] p-5">
                <h3 className="border-b border-[var(--line)] pb-3 text-lg font-semibold text-[var(--ink)]">
                  {plan.name}
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {PRICING_ROWS.map((row) => (
                    <div key={row.label} className="flex flex-col gap-0.5">
                      <dt className="font-semibold text-[var(--ink)]">{row.label}</dt>
                      <dd
                        className={`tabular-nums ${
                          row.label === "Founding price"
                            ? "font-semibold text-[var(--accent)]"
                            : "text-[var(--muted)]"
                        }`}
                      >
                        {row[plan.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 max-w-[65ch] text-base font-medium leading-relaxed text-[var(--ink)] sm:text-[17px]">
          Three months of Pipeline Engine costs less than three months of an SDR&apos;s salary. And it&apos;s live in 4 weeks, not 4 months.
        </p>

        <div className="mt-6">
          <BookingButton section="pricing" className="w-full sm:w-auto">
            Claim a founding spot
          </BookingButton>
          <p className="mt-2.5 text-sm text-[var(--muted)]">
            Starts with a free 15-min call and your free 50-firm list.
          </p>
        </div>
      </div>
    </section>
  );
}
