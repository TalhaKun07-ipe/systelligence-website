import React from "react";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";

const OFFERS = [
  {
    id: "pipeline-engine",
    label: "Most popular · We run it for you",
    featured: true,
    title: "Pipeline Engine",
    tagline: "Qualified law firm meetings on your calendar, every month.",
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
    title: "System Build",
    tagline: "Your own tested outbound machine, live in 30 days.",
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
  return (
    <section id="offers" className="border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
            Two ways to work with us
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {OFFERS.map((offer, idx) => (
            <Reveal key={offer.id} delayMs={idx * 70}>
              <div
                className={`card-lift flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[var(--node)] ${
                  offer.featured
                    ? "border-2 border-[var(--accent)] shadow-[0_14px_40px_-24px_rgba(109,40,217,0.22)]"
                    : "border-[var(--line)]"
                }`}
              >
                <div>
                  <div
                    className={`px-6 pt-6 pb-5 sm:px-8 sm:pt-8 ${
                      offer.featured ? "bg-[var(--lane)]/70 border-b border-[var(--line)]" : ""
                    }`}
                  >
                    <p
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        offer.featured
                          ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "bg-[var(--lane)] text-[var(--muted)]"
                      }`}
                    >
                      {offer.label}
                    </p>

                    <h3 className="mt-4 text-2xl font-bold text-[var(--ink)]">
                      {offer.title}
                    </h3>

                    <p className="mt-2 italic text-base text-[var(--muted)] sm:text-[17px]">
                      {offer.tagline}
                    </p>

                    <p className="mt-3 text-sm font-semibold text-[var(--accent)]">
                      Runs on the CASE Method.
                    </p>
                  </div>

                  <div className="px-6 pb-6 sm:px-8">
                    <ul
                      className={`space-y-2.5 text-[15px] leading-relaxed text-[var(--ink)] sm:text-base ${
                        offer.featured ? "pt-5" : "border-t border-[var(--line)] pt-5"
                      }`}
                    >
                      {offer.bullets.map((item) => (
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
                            className="mt-1 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 rounded-xl bg-[var(--lane)] px-4 py-3 text-sm font-medium text-[var(--ink)]">
                      {offer.bestFor}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                  <BookingButton section={`offer-${offer.id}`} className="w-full">
                    Send me 50 law firms that fit my ICP
                  </BookingButton>
                  <p className="mt-2.5 text-center text-sm text-[var(--muted)]">
                    {offer.underButton}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
