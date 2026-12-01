"use client";

import React, { useState } from "react";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";
import { Illustration } from "./ui/Illustration";

const OFFERS = [
  {
    id: "pipeline-engine",
    label: "Most popular · We run it for you",
    featured: true,
    illustration: "/illustrations/undraw/calendar.svg",
    title: "Pipeline Engine",
    taglinePrefix: "Qualified law firm meetings on your calendar, ",
    taglineHighlight: "every month.",
    bullets: [
      "Your ICP mapped by practice area, firm size and state",
      "2,000–5,000 law firms with verified owner and partner emails",
      "Sending domains set up in your name, warmed and protected",
      "Email + LinkedIn sequences written for lawyers, approved by you",
      "Replies handled and meetings booked within hours",
      "Weekly report: sends, replies, meetings, pipeline",
    ],
    bestFor: "Best for: founders still doing all the selling.",
    underButton: "8 qualified meetings in 45 days, or we keep working for free.",
  },
  {
    id: "system-build",
    label: "We build it, your team runs it",
    featured: false,
    illustration: "/illustrations/undraw/setup-analytics.svg",
    title: "System Build",
    taglinePrefix: "Your own tested outbound machine, ",
    taglineHighlight: "live in 30 days.",
    bullets: [
      "ICP, buyer personas and objection playbook for your market",
      "Reusable Clay tables for finding and enriching law firms",
      "1,000–2,000 verified contacts, ready to load",
      "Domains, inboxes and warm-up done right",
      "Sequence library + HubSpot pipeline and routing",
      "A live 2-week test campaign, SOPs, Looms and 2 training calls",
    ],
    bestFor: "Best for: teams with a first SDR or growth hire.",
    underButton: "Under a 2% reply rate on the test? We rewrite the messaging and run it again, free.",
  },
];

export function OffersSection() {
  const [focusedOffer, setFocusedOffer] = useState<string>("pipeline-engine");

  return (
    <section id="offers" className="bg-dots border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
            Two ways to work with us
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {OFFERS.map((offer, idx) => {
            const isLifted = focusedOffer === offer.id;

            return (
              <Reveal key={offer.id} delayMs={idx * 70}>
                <div
                  onMouseEnter={() => setFocusedOffer(offer.id)}
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[var(--node)] transition-all duration-300 ${
                    isLifted
                      ? "-translate-y-1.5 border-2 border-[var(--accent)] shadow-[0_24px_56px_-22px_rgba(109,40,217,0.28)]"
                      : "border-[var(--line)] opacity-90 hover:opacity-100"
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-start justify-between gap-4 border-b border-[var(--line)] px-6 pt-6 pb-5 transition-colors duration-300 sm:px-8 sm:pt-8 ${
                        isLifted ? "bg-[var(--lane)]/85" : "bg-[var(--bg)]/50"
                      }`}
                    >
                      <div>
                        <p
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                            offer.featured
                              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "bg-[var(--lane)] text-[var(--muted)]"
                          }`}
                        >
                          {offer.featured && (
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-[var(--accent)]"
                            />
                          )}
                          {offer.label}
                        </p>

                        <h3 className="mt-4 text-2xl font-bold text-[var(--ink)]">
                          {offer.title}
                        </h3>

                        <p className="mt-2 italic text-base text-[var(--muted)] sm:text-[17px]">
                          {offer.taglinePrefix}
                          <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-medium text-[var(--accent)] not-italic">
                            {offer.taglineHighlight}
                          </span>
                        </p>

                        <p className="mt-3 text-sm font-semibold text-[var(--accent)]">
                          Runs on the CASE Method.
                        </p>
                      </div>

                      <Illustration
                        src={offer.illustration}
                        alt=""
                        className="hidden h-20 w-auto shrink-0 sm:block"
                      />
                    </div>

                    <div className="px-6 pb-6 sm:px-8">
                      <ul className="space-y-1.5 pt-5 text-[15px] leading-relaxed text-[var(--ink)] sm:text-base">
                        {offer.bullets.map((item) => (
                          <li
                            key={item}
                            className="group flex items-start gap-2.5 rounded-lg px-2 py-1.5 -mx-2 transition-all duration-150 hover:translate-x-1 hover:bg-[var(--lane)]/75"
                          >
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="mt-1 shrink-0 text-[var(--accent)]"
                              aria-hidden="true"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--lane)] px-4 py-3 text-sm font-medium text-[var(--ink)]">
                        {offer.bestFor}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                    <BookingButton section={`offer-${offer.id}`} className="w-full">
                      {offer.id === "pipeline-engine"
                        ? "Build my 50-firm test batch"
                        : "Send 50 firms for my team to test"}
                    </BookingButton>
                    <p className="mt-2.5 text-center text-sm text-[var(--muted)]">
                      {offer.underButton}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
