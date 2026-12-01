"use client";

import React, { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { Illustration } from "./ui/Illustration";

const FAQS = [
  {
    q: "Will cold outreach hurt our reputation with lawyers?",
    a: "Not the way we do it. We send small, researched batches in plain text, written for each practice area. You approve every sequence before it goes out.",
  },
  {
    q: "What if our domain gets flagged?",
    a: "We never send from your main domain. We set up separate domains in your name, warm them for 2–3 weeks, verify every email and keep bounces under 2%.",
  },
  {
    q: "Why not just hire an SDR?",
    a: "You can, and later you probably should. An SDR costs $70K–100K a year and takes months to ramp, often with no playbook. Our System Build gives your first hire a working machine on day one.",
  },
  {
    q: "How fast will we see meetings?",
    a: "Campaigns launch in week 4, once domains are warm. The 45-day guarantee starts then.",
  },
  {
    q: "Do you know how law firms buy?",
    a: 'It\'s all we focus on. At small firms, the owner usually decides alone, front desks block cold calls, and partners respond to revenue, not "hours saved". Our process is built around that.',
  },
  {
    q: "Who owns the domains, lists and copy?",
    a: "You do. Everything is set up in your name. If you leave, you keep it all.",
  },
  {
    q: "What does the free 50-firm list include?",
    a: "50 law firms that match your ICP, with verified decision-maker contacts, plus a full email sequence written for them. It's yours to keep, even if we never work together.",
  },
  {
    q: "Are tools included in the price?",
    a: "Tools and data (about $300–500/month) are billed separately, in your name, so you keep access.",
  },
  {
    q: "Which law firms can you reach?",
    a: "Solo, small and mid-size US firms in any practice area: PI, immigration, family, estate planning, employment and more.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number, question: string) => {
    const next = openIndex === index ? null : index;
    setOpenIndex(next);
    if (next !== null) {
      trackEvent("faq_open", { question });
    }
  };

  return (
    <section id="faq" className="bg-dots border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
                FAQ
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                Straight answers on domains, law firm targeting, and ownership before our 15-minute call.
              </p>
              <Illustration
                src="/illustrations/undraw/begin-chat.svg"
                alt=""
                className="mt-6 hidden h-44 w-auto lg:block"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--node)]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div
                key={item.q}
                className={`border-l-2 transition-colors duration-200 ${
                  isOpen
                    ? "border-l-[var(--accent)] bg-[var(--lane)]/35"
                    : "border-l-transparent"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx, item.q)}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--lane)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] sm:px-6 sm:text-[17px]"
                  >
                    <span>{item.q}</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`shrink-0 text-[var(--muted)] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--accent)]" : ""
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  aria-hidden={!isOpen}
                  className="faq-content"
                >
                  <div className="faq-content-inner">
                    <p className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--muted)] sm:px-6 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
