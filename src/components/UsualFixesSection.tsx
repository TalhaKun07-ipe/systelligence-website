import React from "react";
import { Reveal } from "./Reveal";

const OPTIONS = [
  {
    name: "Hire an SDR",
    cost: "$70K–100K a year, plus tools",
    time: "3–6 months of ramp",
    knowsLawFirms: "Only what you teach them",
    risk: "Leaves, and takes the know-how with them",
  },
  {
    name: "Hire a generic agency",
    cost: "$3K–10K a month",
    time: "Weeks, if they find the right people",
    knowsLawFirms: "No. Same copy for dentists and lawyers",
    risk: "Burns your domain and your name",
  },
  {
    name: "Do it yourself",
    cost: "Your evenings and weekends",
    time: "Whenever you find time",
    knowsLawFirms: "Yes, but no time to use it",
    risk: "Pipeline stops when you're busy",
  },
];

const ROWS: { label: string; key: keyof (typeof OPTIONS)[number] }[] = [
  { label: "Cost", key: "cost" },
  { label: "Time to first meeting", key: "time" },
  { label: "Knows law firms?", key: "knowsLawFirms" },
  { label: "Risk", key: "risk" },
];

export function UsualFixesSection() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
            The three usual fixes, and why they stall
          </h2>
        </Reveal>

        {/* Desktop table */}
        <Reveal delayMs={60}>
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--node)] md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--lane)]">
                  <th scope="col" className="w-[22%] px-6 py-4 text-sm font-semibold text-[var(--muted)]">
                    <span className="sr-only">Criteria</span>
                  </th>
                  {OPTIONS.map((opt) => (
                    <th
                      key={opt.name}
                      scope="col"
                      className="w-[26%] px-6 py-4 font-[family-name:var(--font-inter-tight)] text-base font-semibold text-[var(--ink)]"
                    >
                      {opt.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {ROWS.map((row) => (
                  <tr key={row.key}>
                    <th
                      scope="row"
                      className="px-6 py-4 text-sm font-semibold text-[var(--ink)]"
                    >
                      {row.label}
                    </th>
                    {OPTIONS.map((opt) => (
                      <td
                        key={opt.name}
                        className="tabular-nums px-6 py-4 text-[15px] leading-relaxed text-[var(--muted)]"
                      >
                        {opt[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile stacked cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:hidden">
          {OPTIONS.map((opt, idx) => (
            <Reveal key={opt.name} delayMs={idx * 60}>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--node)] p-5">
                <h3 className="border-b border-[var(--line)] pb-3 text-lg font-semibold text-[var(--ink)]">
                  {opt.name}
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {ROWS.map((row) => (
                    <div key={row.key} className="flex flex-col gap-0.5">
                      <dt className="font-semibold text-[var(--ink)]">{row.label}</dt>
                      <dd className="tabular-nums text-[var(--muted)]">{opt[row.key]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={100}>
          <p className="mt-8 max-w-[68ch] border-l-2 border-[var(--accent)] pl-4 text-base font-medium leading-relaxed text-[var(--ink)] sm:mt-10 sm:text-lg">
            There&apos;s a fourth option: a system built only for selling to law firms, that you own from day one. We call it the CASE Method.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
