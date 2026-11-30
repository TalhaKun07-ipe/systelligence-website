import React from "react";
import Link from "next/link";
import { site } from "@/site.config";
import { BookingButton } from "./BookingButton";
import { Reveal } from "./Reveal";
import { SystelligenceMark } from "./SystelligenceMark";
import { Illustration } from "./ui/Illustration";

export function FinalCtaAndFooter() {
  const email = site.footer.email.trim();
  const linkedin = site.footer.linkedin.trim();
  const postalAddress = site.footer.postalAddress.trim();

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--lane)] py-16 sm:py-20 lg:py-24">
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-[1.1] text-[var(--ink)]">
                  Get back to building. We&apos;ll find, reach and book the law firms.
                </h2>

                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
                  Start with a free 15-minute call. We&apos;ll map your ICP, then send you 50 verified law firm decision-makers and a ready-to-send email sequence within 3 days.
                </p>

                <div className="mt-7">
                  <BookingButton section="final-cta" className="w-full sm:w-auto">
                    Send me 50 law firms that fit my ICP
                  </BookingButton>

                  <p className="mt-3 text-sm text-[var(--muted)]">
                    Free · 15 minutes · Yours to keep, even if we never work together.
                  </p>

                  <p className="mt-2.5 text-sm font-medium text-[var(--ink)]">
                    On our Pipeline Engine, 8 qualified meetings in 45 days, or we keep working for free.
                  </p>
                </div>
              </div>

              <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--node)] p-6 shadow-sm">
                  <Illustration
                    src="/illustrations/undraw/email-campaign.svg"
                    alt=""
                    className="h-56 w-auto"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-[var(--bg)] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-3 gap-y-2 px-4 text-sm text-[var(--muted)] sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <SystelligenceMark className="size-5 text-[var(--accent)]" />
            <span>
              <strong className="font-bold">SYS</strong>
              <span className="font-medium">telligence</span>
            </span>
          </span>
          <span aria-hidden="true">·</span>
          <span>GTM engineering for legal tech</span>

          {email && (
            <>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${email}`}
                className="hover:text-[var(--ink)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {email}
              </a>
            </>
          )}

          {linkedin && (
            <>
              <span aria-hidden="true">·</span>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                LinkedIn
              </a>
            </>
          )}

          {postalAddress && (
            <>
              <span aria-hidden="true">·</span>
              <span>{postalAddress}</span>
            </>
          )}

          <span aria-hidden="true">·</span>
          <Link
            href="/privacy"
            className="hover:text-[var(--ink)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Privacy policy
          </Link>
        </div>
      </footer>
    </>
  );
}
