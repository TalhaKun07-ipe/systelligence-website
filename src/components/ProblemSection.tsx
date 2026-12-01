import React from "react";
import { Reveal } from "./Reveal";
import { ProblemCrowdCanvas } from "./ui/ProblemCrowdCanvas";

const PAIN_CARDS = [
  {
    title: "You're still the only one selling.",
    body: "Demos, follow-ups and prospecting all run through your calendar, while the roadmap waits.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
        <path d="M8 14h.01" />
        <path d="M12 14h.01" />
      </svg>
    ),
  },
  {
    title: "Front desks block your calls.",
    body: "Law firm receptionists are trained to say no. The owner never hears your name.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
        <line x1="22" x2="2" y1="2" y2="22" />
      </svg>
    ),
  },
  {
    title: "Your emails sound like everyone else's.",
    body: "Partners get 15+ cold pitches a week. They delete anything that reads like SaaS spam.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    title: "You've been burned before.",
    body: "An agency blasted your market, burned your domain, and booked meetings with nobody who could buy.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m14.5 9-5 5" />
        <path d="m9.5 9 5 5" />
      </svg>
    ),
  },
];

export function ProblemSection() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--lane)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="max-w-[28ch] text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
            You built a product lawyers need. Getting in front of them is the hard part.
          </h2>
        </Reveal>

        <Reveal delayMs={40}>
          <div className="mt-8">
            <ProblemCrowdCanvas />
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PAIN_CARDS.map((card, idx) => (
            <Reveal key={card.title} delayMs={idx * 60}>
              <div className="card-lift group h-full rounded-2xl border border-[var(--line)] bg-[var(--node)] p-6">
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  {card.icon}
                </div>
                <p className="text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
                  <strong className="font-semibold text-[var(--ink)]">{card.title}</strong>{" "}
                  {card.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
