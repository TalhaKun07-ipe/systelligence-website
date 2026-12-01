"use client";

import React, { useState } from "react";
import { Reveal } from "./Reveal";
import { Illustration } from "./ui/Illustration";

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
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <section className="bg-dots border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
                The three usual fixes, and why they stall
              </h2>
              <p className="mt-2 max-w-[52ch] text-sm text-[var(--muted)] sm:text-base">
                Generic playbooks break down fast when every firm is run by a busy partner.
              </p>
            </div>
            <Illustration
              src="/illustrations/undraw/filter.svg"
              alt=""
              className="hidden h-24 w-auto shrink-0 sm:block"
            />
          </div>
        </Reveal>

        {/* Desktop Spotlight Comparison Table */}
        <Reveal delayMs={60}>
          <div
            onMouseLeave={() => {
              setHoveredCol(null);
              setHoveredRow(null);
            }}
            className="mt-8 hidden overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--node)] shadow-[0_14px_40px_-24px_rgba(109,40,217,0.14)] md:block"
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--lane)]">
                  <th scope="col" className="w-[22%] px-6 py-4 text-sm font-semibold text-[var(--muted)]">
                    <span className="sr-only">Criteria</span>
                  </th>
                  {OPTIONS.map((opt, colIdx) => {
                    const isColActive = hoveredCol === colIdx;
                    const isColDimmed = hoveredCol !== null && !isColActive;

                    return (
                      <th
                        key={opt.name}
                        scope="col"
                        onMouseEnter={() => setHoveredCol(colIdx)}
                        className={`relative w-[26%] cursor-default px-6 py-4.5 font-[family-name:var(--font-inter-tight)] text-base font-semibold transition-all duration-200 ${
                          isColActive
                            ? "bg-[var(--accent-soft)]/70 text-[var(--accent)]"
                            : isColDimmed
                            ? "text-[var(--muted)] opacity-55"
                            : "text-[var(--ink)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-[2.5px] bg-[var(--accent)] transition-opacity duration-200 ${
                            isColActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        {opt.name}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {ROWS.map((row, rowIdx) => {
                  const isRowActive = hoveredRow === rowIdx;
                  const isRiskRow = row.key === "risk";

                  return (
                    <tr
                      key={row.key}
                      onMouseEnter={() => setHoveredRow(rowIdx)}
                      className={`transition-colors duration-150 ${
                        isRowActive ? "bg-[var(--lane)]/45" : ""
                      }`}
                    >
                      <th
                        scope="row"
                        className={`px-6 py-4.5 text-sm font-semibold transition-colors duration-150 ${
                          isRowActive ? "text-[var(--accent)]" : "text-[var(--ink)]"
                        }`}
                      >
                        {row.label}
                      </th>
                      {OPTIONS.map((opt, colIdx) => {
                        const isColActive = hoveredCol === colIdx;
                        const isColDimmed = hoveredCol !== null && !isColActive;

                        return (
                          <td
                            key={opt.name}
                            onMouseEnter={() => setHoveredCol(colIdx)}
                            className={`tabular-nums px-6 py-4.5 text-[15px] leading-relaxed transition-all duration-200 ${
                              isColActive
                                ? "bg-[var(--lane)]/85 text-[var(--ink)] font-medium"
                                : isColDimmed
                                ? "text-[var(--muted)] opacity-55"
                                : "text-[var(--muted)]"
                            }`}
                          >
                            {isRiskRow ? (
                              <span className="inline-flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--reject)]"
                                />
                                <span>{opt[row.key]}</span>
                              </span>
                            ) : (
                              opt[row.key]
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile stacked cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:hidden">
          {OPTIONS.map((opt, idx) => (
            <Reveal key={opt.name} delayMs={idx * 60}>
              <div className="card-lift rounded-2xl border border-[var(--line)] bg-[var(--node)] p-5">
                <h3 className="border-b border-[var(--line)] pb-3 text-lg font-semibold text-[var(--ink)]">
                  {opt.name}
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {ROWS.map((row) => (
                    <div key={row.key} className="flex flex-col gap-0.5">
                      <dt className="font-semibold text-[var(--ink)]">{row.label}</dt>
                      <dd className="tabular-nums text-[var(--muted)]">
                        {row.key === "risk" ? (
                          <span className="inline-flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--reject)]"
                            />
                            <span>{opt[row.key]}</span>
                          </span>
                        ) : (
                          opt[row.key]
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={100}>
          <p className="mt-8 max-w-[68ch] border-l-2 border-[var(--accent)] pl-4 text-base font-medium leading-relaxed text-[var(--ink)] sm:mt-10 sm:text-lg">
            There&apos;s a fourth option: a system built only for selling to law firms, that you own from day one. We call it the{" "}
            <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-bold text-[var(--accent)]">
              CASE Method
            </span>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
