import { site } from "@/site.config";

export type AnalyticsEventName =
  | "cta_click"
  | "vsl_play"
  | "vsl_unmute_restart"
  | "vsl_milestone"
  | "case_toggle"
  | "faq_open";

export function trackEvent(
  event: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (!site.analytics.enabled || typeof window === "undefined") return;

  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    plausible?: (name: string, options?: { props?: Record<string, unknown> }) => void;
  };

  if (typeof win.gtag === "function") {
    win.gtag("event", event, params ?? {});
  } else if (typeof win.plausible === "function") {
    win.plausible(event, { props: params });
  } else if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event, ...params });
  }
}
