import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy | Systelligence",
  description: "Privacy policy for Systelligence (systelligence.io).",
};

export default function PrivacyPage() {
  const email = site.footer.email.trim();
  const postalAddress = site.footer.postalAddress.trim();

  return (
    <main className="mx-auto max-w-[780px] px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/"
        className="text-sm font-medium text-[var(--accent)] hover:underline"
      >
        ← Back to Systelligence
      </Link>

      <h1 className="mt-6 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
        Privacy Policy
      </h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-[var(--muted)]">
        <p>
          This is a placeholder privacy policy for Systelligence (systelligence.io).
          Update this page with your finalized legal privacy notice before launch.
        </p>
        <p>
          When you book a call through our scheduling link, we collect only the
          information you provide (such as your name, work email, company website,
          and optional notes) to prepare for your ICP call and deliver your
          50-firm sample list.
        </p>
        <p>
          We do not sell your contact details or share client lists across
          engagements.
        </p>
        {(email || postalAddress) && (
          <p>
            Questions about privacy can be directed to{" "}
            {email ? (
              <a href={`mailto:${email}`} className="text-[var(--accent)] hover:underline">
                {email}
              </a>
            ) : (
              "Systelligence"
            )}
            {postalAddress ? ` (${postalAddress})` : ""}.
          </p>
        )}
      </div>
    </main>
  );
}
