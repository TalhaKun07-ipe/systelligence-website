"use client";

import React from "react";
import { site } from "@/site.config";
import { trackEvent } from "@/lib/analytics";

interface BookingButtonProps {
  children: React.ReactNode;
  section: string;
  variant?: "primary" | "compact" | "link";
  className?: string;
}

function isCalendlyUrl(url: string): boolean {
  try {
    return new URL(url).hostname.includes("calendly.com");
  } catch {
    return false;
  }
}

export function BookingButton({
  children,
  section,
  variant = "primary",
  className = "",
}: BookingButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent("cta_click", { section });

    const url = site.bookingUrl.trim();
    if (!url) {
      e.preventDefault();
      return;
    }

    if (isCalendlyUrl(url)) {
      e.preventDefault();
      const win = window as unknown as {
        Calendly?: { initPopupWidget: (opts: { url: string }) => void };
      };
      if (win.Calendly?.initPopupWidget) {
        win.Calendly.initPopupWidget({ url });
        return;
      }

      if (!document.querySelector('link[data-calendly="true"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://assets.calendly.com/assets/external/widget.css";
        link.dataset.calendly = "true";
        document.head.appendChild(link);
      }

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[data-calendly="true"]'
      );
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://assets.calendly.com/assets/external/widget.js";
        script.async = true;
        script.dataset.calendly = "true";
        script.onload = () => {
          if (win.Calendly?.initPopupWidget) {
            win.Calendly.initPopupWidget({ url });
          } else {
            window.open(url, "_blank", "noopener,noreferrer");
          }
        };
        script.onerror = () => {
          window.open(url, "_blank", "noopener,noreferrer");
        };
        document.body.appendChild(script);
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    }
  };

  const href = site.bookingUrl.trim() || "#book";
  const target =
    site.bookingUrl.trim() && !isCalendlyUrl(site.bookingUrl.trim())
      ? "_blank"
      : undefined;
  const rel = target ? "noopener noreferrer" : undefined;

  if (variant === "link") {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={handleClick}
        className={`link-draw inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${className}`.trim()}
      >
        {children}
      </a>
    );
  }

  const baseStyles =
    variant === "compact"
      ? "btn-tactile group inline-flex items-center justify-center rounded-lg bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-h-[44px] cursor-pointer"
      : "btn-tactile group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[var(--accent-btn)] px-6 py-3.5 text-base font-medium text-white hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-h-[48px] cursor-pointer text-center";

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={handleClick}
      className={`${baseStyles} ${className}`.trim()}
    >
      <span>{children}</span>
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/18 text-sm font-semibold transition-transform duration-200 group-hover:translate-x-1 group-hover:bg-white/25"
        >
          →
        </span>
      )}
    </a>
  );
}
