"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";

function subscribeMobileQuery(callback: () => void) {
  const mq = window.matchMedia("(max-width: 700px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getIsMobileSnapshot() {
  return window.matchMedia("(max-width: 700px)").matches;
}

function getIsMobileServerSnapshot() {
  return false;
}

interface StepCaption {
  letter: string;
  laneTitle: string;
  captionTitle: string;
  body: string;
}

const STEPS: StepCaption[] = [
  {
    letter: "C",
    laneTitle: "Chart your ICP",
    captionTitle: "C · Chart your ICP.",
    body: "We map exactly which law firms buy from you: practice area, size, state and who decides. Built only for legal tech, one practice area at a time.",
  },
  {
    letter: "A",
    laneTitle: "Assemble verified data",
    captionTitle: "A · Assemble verified data.",
    body: "We pull firms from many sources, find the owner (not the front desk) and verify every email twice. Bad data gets thrown out.",
  },
  {
    letter: "S",
    laneTitle: "Send safely",
    captionTitle: "S · Send safely.",
    body: "Plain-text emails written for lawyers go out in small batches of 50–100 firms, from warmed domains registered in your name.",
  },
  {
    letter: "E",
    laneTitle: "Engage and book",
    captionTitle: "E · Engage and book.",
    body: "Every reply is sorted within hours. Interested owners land on your calendar, and results sharpen the next batch.",
  },
];

const SIMPLE_STEPS = [
  {
    summary: "Map practice area, firm size, state, and buyer.",
    illustration: (
      <svg viewBox="0 0 120 64" fill="none" className="h-16 w-full" aria-hidden="true">
        <rect x="10" y="10" width="100" height="44" rx="10" fill="var(--lane)" stroke="var(--line)" />
        <circle cx="38" cy="32" r="14" stroke="var(--accent)" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx="38" cy="32" r="7" stroke="var(--accent)" strokeWidth="1.5" />
        <circle cx="38" cy="32" r="2.5" fill="var(--accent)" />
        <rect x="62" y="21" width="36" height="6" rx="3" fill="var(--accent)" fillOpacity="0.22" />
        <rect x="62" y="32" width="26" height="5" rx="2.5" fill="var(--line)" />
        <rect x="62" y="41" width="32" height="5" rx="2.5" fill="var(--line)" />
      </svg>
    ),
  },
  {
    summary: "Find the owner and double-verify every email.",
    illustration: (
      <svg viewBox="0 0 120 64" fill="none" className="h-16 w-full" aria-hidden="true">
        <rect x="10" y="10" width="100" height="44" rx="10" fill="var(--lane)" stroke="var(--line)" />
        <rect x="20" y="18" width="24" height="8" rx="4" fill="var(--node)" stroke="var(--line)" />
        <rect x="20" y="29" width="24" height="8" rx="4" fill="var(--node)" stroke="var(--line)" />
        <rect x="20" y="40" width="24" height="8" rx="4" fill="var(--node)" stroke="var(--line)" />
        <path d="M44 22 H56 M44 33 H56 M44 44 H56" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.4" />
        <rect x="56" y="21" width="42" height="22" rx="7" fill="var(--node)" stroke="var(--accent)" strokeWidth="1.4" />
        <path d="M68 32.5 L72 36.5 L80 28" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M77 32.5 L81 36.5 L89 28" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    summary: "Plain-text batches of 50–100 from your domains.",
    illustration: (
      <svg viewBox="0 0 120 64" fill="none" className="h-16 w-full" aria-hidden="true">
        <rect x="10" y="10" width="100" height="44" rx="10" fill="var(--lane)" stroke="var(--line)" />
        <rect x="24" y="19" width="46" height="28" rx="6" fill="var(--node)" stroke="var(--accent)" strokeWidth="1.4" />
        <path d="M26 22 L47 35 L68 22" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M84 18 L96 22 V31 C96 38 90.5 43 84 46 C77.5 43 72 38 72 31 V22 L84 18 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
        <path d="M80 31.5 L83 34.5 L89 28" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    summary: "Replies sorted in hours. Meetings on your calendar.",
    illustration: (
      <svg viewBox="0 0 120 64" fill="none" className="h-16 w-full" aria-hidden="true">
        <rect x="10" y="10" width="100" height="44" rx="10" fill="var(--lane)" stroke="var(--line)" />
        <rect x="26" y="16" width="68" height="34" rx="7" fill="var(--node)" stroke="var(--line)" />
        <path d="M26 25 H94" stroke="var(--line)" />
        <circle cx="34" cy="20.5" r="1.8" fill="var(--accent)" />
        <circle cx="41" cy="20.5" r="1.8" fill="var(--line)" />
        <rect x="34" y="31" width="16" height="12" rx="3" fill="var(--lane)" />
        <rect x="53" y="31" width="16" height="12" rx="3" fill="var(--goal-soft)" stroke="var(--goal)" strokeWidth="1.2" />
        <path d="M58 37 L60.5 39.5 L65 34.5" stroke="var(--goal)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="72" y="31" width="14" height="12" rx="3" fill="var(--lane)" />
      </svg>
    ),
  },
];

type NodeKind = "" | "main" | "reject" | "goal";
type NodeDef = [number, number, number, number, string, NodeKind, string];

const NODES: Record<string, NodeDef> = {
  c_best: [30, 80, 240, 38, "Your best customers", "main", "Your best current customers are the starting point. We study who bought and why."],
  c_prac: [30, 160, 115, 32, "Practice areas", "", "Which practice areas need your product most: PI, immigration, family, estate planning and more."],
  c_size: [155, 160, 115, 32, "Firm size", "", "How many lawyers the firm has, so we reach firms that can afford you and decide fast."],
  c_state: [30, 215, 115, 32, "States", "", "Where your best buyers practise, and where your product is ready to sell."],
  c_title: [155, 215, 115, 32, "Buyer titles", "", "Who signs: owner, managing partner, firm administrator."],
  c_score: [30, 300, 240, 44, "ICP scorecard", "main", "All of the above turned into a scorecard every firm is checked against."],
  a_s1: [316, 75, 128, 30, "Legal directories", "", "Public lawyer and firm directories."],
  a_s2: [316, 115, 128, 30, "Google Maps", "", "Firm locations, websites and phone numbers."],
  a_s3: [316, 155, 128, 30, "Firm websites", "", "Practice areas, team size and named partners from the firm’s own site."],
  a_s4: [316, 195, 128, 30, "LinkedIn", "", "Decision-makers, titles and firm headcount."],
  a_s5: [316, 235, 128, 30, "App directories", "", "Firms using practice management tools your product works with."],
  a_s6: [316, 275, 128, 30, "Job postings", "", "Firms hiring intake staff or paralegals: a sign they’re growing."],
  a_s7: [316, 315, 128, 30, "Ad activity", "", "Firms running search ads: they spend to win clients."],
  a_s8: [316, 355, 128, 30, "New firm filings", "", "Newly opened firms setting up their tools."],
  a_dedupe: [470, 120, 120, 32, "Deduplicate", "", "The same firm found in several places is merged into one clean record."],
  a_owner: [470, 175, 120, 32, "Find the owner", "", "We find the person who decides, not the front desk."],
  a_water: [470, 230, 120, 32, "Email waterfall", "", "Several email-finding providers are tried in turn until one finds a match."],
  a_verify: [470, 285, 120, 32, "Double verify", "", "Every email is checked twice before it can be used. Bounces hurt your domain."],
  a_signal: [470, 340, 120, 32, "Signal tags", "", "Each firm is tagged with buying signals so copy can be specific."],
  a_filter: [400, 420, 150, 40, "ICP filter", "main", "Only firms that match your scorecard pass through."],
  a_reject: [400, 520, 150, 34, "Rejected", "reject", "Wrong size, no decision-maker or invalid email: thrown out, never contacted."],
  s_domain: [640, 75, 240, 34, "Domains in your name", "main", "Separate sending domains registered to you, so your main domain is never at risk."],
  s_in1: [640, 140, 72, 30, "Inbox", "", "Several inboxes share the load so each stays well below sending limits."],
  s_in2: [724, 140, 72, 30, "Inbox", "", "Several inboxes share the load so each stays well below sending limits."],
  s_in3: [808, 140, 72, 30, "Inbox", "", "Several inboxes share the load so each stays well below sending limits."],
  s_warm: [640, 205, 240, 32, "Warm-up", "", "Two to three weeks of warm-up builds a good sending reputation first."],
  s_limit: [640, 260, 240, 32, "Send limits", "", "Small daily volumes per inbox, in researched batches of 50 to 100 firms."],
  s_bounce: [640, 315, 118, 32, "Bounce guard", "", "Bounces are watched constantly and kept under 2%."],
  s_spam: [762, 315, 118, 32, "Spam monitor", "", "Any rise in complaints pauses sending at once."],
  s_seq: [640, 400, 240, 34, "Practice-specific sequences", "main", "Short, plain-text emails written for each practice area. You approve every one."],
  s_ab: [640, 455, 118, 32, "A/B variants", "", "Angles and subject lines are tested every two weeks."],
  s_li: [762, 455, 118, 32, "LinkedIn touches", "", "Light LinkedIn follow-ups alongside email."],
  e_replies: [935, 110, 240, 34, "Replies", "", "Every reply is collected in one place."],
  e_sort: [935, 175, 240, 40, "Reply sorter", "main", "Each reply is read and sorted within hours."],
  e_int: [935, 260, 112, 32, "Interested", "", "Ready to talk: routed straight to booking."],
  e_not: [1063, 260, 112, 32, "Not now", "", "Kept warm and followed up at the right time."],
  e_wrong: [1063, 315, 112, 32, "Wrong person", "", "We ask who decides and reach them instead."],
  e_unsub: [1063, 370, 112, 32, "Unsubscribe", "", "Removed at once. No one is contacted again after opting out."],
  e_supp: [1063, 425, 112, 32, "Do-not-contact", "reject", "A permanent suppression list across every campaign."],
  e_book: [935, 330, 112, 32, "Booking link", "", "A simple link to pick a time on your calendar."],
  e_cal: [935, 400, 112, 40, "Your calendar", "goal", "A qualified meeting with a law firm decision-maker."],
  e_crm: [935, 475, 112, 32, "CRM + report", "", "Every step is logged in your CRM and in the weekly report."],
};

type EdgeKind = undefined | "h" | "c" | "rej" | "loop";
type EdgeDef = [string, string, EdgeKind?, string?];

const EDGES: EdgeDef[] = [
  ["c_best", "c_prac"],
  ["c_best", "c_size"],
  ["c_prac", "c_state"],
  ["c_size", "c_title"],
  ["c_state", "c_score"],
  ["c_title", "c_score"],
  ...["a_s1", "a_s2", "a_s3", "a_s4", "a_s5", "a_s6", "a_s7", "a_s8"].map(
    (s): EdgeDef => [s, "a_dedupe", "h"]
  ),
  ["a_dedupe", "a_owner"],
  ["a_owner", "a_water"],
  ["a_water", "a_verify"],
  ["a_verify", "a_signal"],
  ["a_signal", "a_filter"],
  ["c_score", "a_filter", "c", "M150,344 L150,432 Q150,440 158,440 L400,440"],
  ["a_filter", "a_reject", "rej"],
  ["a_verify", "a_reject", "rej", "M590,301 L612,301 Q620,301 620,309 L620,529 Q620,537 612,537 L550,537"],
  ["s_domain", "s_in1"],
  ["s_domain", "s_in2"],
  ["s_domain", "s_in3"],
  ["s_in1", "s_warm"],
  ["s_in2", "s_warm"],
  ["s_in3", "s_warm"],
  ["s_warm", "s_limit"],
  ["s_limit", "s_bounce"],
  ["s_limit", "s_spam"],
  ["a_filter", "s_seq", "h"],
  ["s_seq", "s_ab"],
  ["s_seq", "s_li"],
  ["s_ab", "e_replies", "h"],
  ["s_li", "e_replies", "h"],
  ["s_spam", "e_replies", "h"],
  ["e_replies", "e_sort"],
  ["e_sort", "e_int"],
  ["e_sort", "e_not", "c", "M1175,195 L1186,195 Q1192,195 1192,201 L1192,270 Q1192,276 1186,276 L1175,276"],
  ["e_sort", "e_wrong", "c", "M1175,203 L1190,203 Q1196,203 1196,209 L1196,325 Q1196,331 1190,331 L1175,331"],
  ["e_sort", "e_unsub", "c", "M1175,211 L1194,211 Q1200,211 1200,217 L1200,380 Q1200,386 1194,386 L1175,386"],
  ["e_unsub", "e_supp"],
  ["e_int", "e_book"],
  ["e_book", "e_cal"],
  ["e_cal", "e_crm"],
  ["e_crm", "c_score", "loop", "M991,507 L991,598 Q991,606 983,606 L24,606 Q16,606 16,598 L16,330 Q16,322 24,322 L30,322"],
];

const JOURNEY = [
  "a_s1>a_dedupe",
  "a_dedupe>a_owner",
  "a_owner>a_water",
  "a_water>a_verify",
  "a_verify>a_signal",
  "a_signal>a_filter",
  "a_filter>s_seq",
  "s_seq>s_ab",
  "s_ab>e_replies",
  "e_replies>e_sort",
  "e_sort>e_int",
  "e_int>e_book",
  "e_book>e_cal",
];

/** Orthogonal Circuit Board trace with subtle rounded corners */
function circuitPathFor(a: string, b: string, force?: "h" | null): string {
  const [ax, ay, aw, ah] = NODES[a];
  const [bx, by, bw, bh] = NODES[b];
  const acx = ax + aw / 2;
  const acy = ay + ah / 2;
  const bcx = bx + bw / 2;
  const bcy = by + bh / 2;
  const dx = bcx - acx;
  const dy = bcy - acy;

  if (force === "h" || (!force && Math.abs(dx) > Math.abs(dy))) {
    const sx = dx > 0 ? ax + aw : ax;
    const ex = dx > 0 ? bx : bx + bw;
    const mx = (sx + ex) / 2;
    const vDiff = bcy - acy;
    if (Math.abs(vDiff) < 4) {
      return `M${sx},${acy} L${ex},${bcy}`;
    }
    const r = Math.min(6, Math.abs(vDiff) / 2, Math.abs(mx - sx) / 2);
    const dirX = ex > sx ? 1 : -1;
    const dirY = vDiff > 0 ? 1 : -1;
    return `M${sx},${acy} L${mx - r * dirX},${acy} Q${mx},${acy} ${mx},${acy + r * dirY} L${mx},${bcy - r * dirY} Q${mx},${bcy} ${mx + r * dirX},${bcy} L${ex},${bcy}`;
  }

  const sy = dy > 0 ? ay + ah : ay;
  const ey = dy > 0 ? by : by + bh;
  const my = (sy + ey) / 2;
  const hDiff = bcx - acx;
  if (Math.abs(hDiff) < 4) {
    return `M${acx},${sy} L${bcx},${ey}`;
  }
  const r = Math.min(6, Math.abs(hDiff) / 2, Math.abs(my - sy) / 2);
  const dirX = hDiff > 0 ? 1 : -1;
  const dirY = ey > sy ? 1 : -1;
  return `M${acx},${sy} L${acx},${my - r * dirY} Q${acx},${my} ${acx + r * dirX},${my} L${bcx - r * dirX},${my} Q${bcx},${my} ${bcx},${my + r * dirY} L${bcx},${ey}`;
}

export function CaseMethodSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pulsesLayerRef = useRef<SVGGElement>(null);
  const chipRef = useRef<SVGGElement>(null);
  const chipTextRef = useRef<SVGTextElement>(null);
  const journeyRingRef = useRef<SVGRectElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});

  const isMobile = useSyncExternalStore(
    subscribeMobileQuery,
    getIsMobileSnapshot,
    getIsMobileServerSnapshot
  );
  const [manualHood, setManualHood] = useState<boolean | null>(null);
  const underHood = manualHood ?? !isMobile;

  const [activeNode, setActiveNode] = useState<string | null>("c_best");
  const [activeSimple, setActiveSimple] = useState<number>(0);
  const [simplePaused, setSimplePaused] = useState<boolean>(false);
  const [inView, setInView] = useState(false);

  // Auto-cycle Simple view step spotlight while visible and not hovered
  useEffect(() => {
    if (underHood || !inView || simplePaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActiveSimple((prev) => (prev + 1) % STEPS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [underHood, inView, simplePaused]);

  // Observe viewport visibility so animation only runs while visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const computedEdges = useMemo(() => {
    return EDGES.map(([a, b, kind, customD]) => ({
      id: `${a}>${b}`,
      a,
      b,
      kind,
      d: customD ?? circuitPathFor(a, b, kind === "h" ? "h" : null),
    }));
  }, []);

  // RequestAnimationFrame loop for glowing circuit pulses + live node illumination + firm chip
  useEffect(() => {
    if (!underHood || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pulsesLayer = pulsesLayerRef.current;
    const chip = chipRef.current;
    const chipText = chipTextRef.current;
    const journeyRing = journeyRingRef.current;
    if (!pulsesLayer || !chip || !chipText || !journeyRing) return;

    const edgeStates = computedEdges
      .map((edge) => {
        const el = pathRefs.current[edge.id];
        if (!el) return null;
        return {
          id: edge.id,
          b: edge.b,
          el,
          kind: edge.kind,
          len: el.getTotalLength(),
          next: Math.random() * 2200,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const edgeMap = new Map(edgeStates.map((e) => [e.id, e]));

    interface Pulse {
      g: SVGGElement;
      head: SVGCircleElement;
      tail1: SVGCircleElement;
      tail2: SVGCircleElement;
      el: SVGPathElement;
      len: number;
      t: number;
      dur: number;
    }

    const pulses: Pulse[] = [];
    let last = performance.now();
    let ji = 0;
    let jt = 0;
    let hold = 0;
    let rafId = 0;

    const NS = "http://www.w3.org/2000/svg";

    const placeChip = (pt: DOMPoint) => {
      const x = Math.min(pt.x + 10, 1200 - 210);
      chip.setAttribute("transform", `translate(${x},${pt.y - 24})`);
    };

    const highlightTargetNode = (nodeId: string, isGoal: boolean) => {
      const n = NODES[nodeId];
      if (!n) return;
      const [nx, ny, nw, nh] = n;
      journeyRing.setAttribute("x", String(nx - 2));
      journeyRing.setAttribute("y", String(ny - 2));
      journeyRing.setAttribute("width", String(nw + 4));
      journeyRing.setAttribute("height", String(nh + 4));
      journeyRing.setAttribute("stroke", isGoal ? "var(--goal)" : "var(--accent)");
      journeyRing.setAttribute("opacity", "0.85");
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 60);
      last = now;

      for (const p of edgeStates) {
        p.next -= dt;
        if (p.next <= 0) {
          const color =
            p.kind === "rej"
              ? "var(--reject)"
              : p.b === "e_cal"
              ? "var(--goal)"
              : "var(--accent)";

          const g = document.createElementNS(NS, "g");
          g.setAttribute("filter", "url(#case-pulse-glow)");

          const tail2 = document.createElementNS(NS, "circle");
          tail2.setAttribute("r", "1.8");
          tail2.setAttribute("fill", color);
          tail2.setAttribute("opacity", "0.35");

          const tail1 = document.createElementNS(NS, "circle");
          tail1.setAttribute("r", "2.5");
          tail1.setAttribute("fill", color);
          tail1.setAttribute("opacity", "0.65");

          const head = document.createElementNS(NS, "circle");
          head.setAttribute("r", "3.4");
          head.setAttribute("fill", color);

          g.append(tail2, tail1, head);
          pulsesLayer.appendChild(g);

          pulses.push({
            g,
            head,
            tail1,
            tail2,
            el: p.el,
            len: p.len,
            t: 0,
            dur: 1200 + Math.random() * 850,
          });
          p.next = 850 + Math.random() * 2400;
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const d = pulses[i];
        d.t += dt / d.dur;
        if (d.t >= 1) {
          d.g.remove();
          pulses.splice(i, 1);
          continue;
        }
        const pt = d.el.getPointAtLength(d.t * d.len);
        const pt1 = d.el.getPointAtLength(Math.max(0, d.t - 0.03) * d.len);
        const pt2 = d.el.getPointAtLength(Math.max(0, d.t - 0.06) * d.len);
        d.head.setAttribute("cx", String(pt.x));
        d.head.setAttribute("cy", String(pt.y));
        d.tail1.setAttribute("cx", String(pt1.x));
        d.tail1.setAttribute("cy", String(pt1.y));
        d.tail2.setAttribute("cx", String(pt2.x));
        d.tail2.setAttribute("cy", String(pt2.y));
      }

      if (hold > 0) {
        hold -= dt;
        highlightTargetNode("e_cal", true);
        if (hold <= 0) {
          chip.setAttribute("data-done", "false");
          chipText.textContent = "PI firm · 8 lawyers · Austin";
          ji = 0;
          jt = 0;
        }
      } else {
        jt += dt / 700;
        if (jt >= 1) {
          jt = 0;
          ji++;
          if (ji >= JOURNEY.length) {
            ji = JOURNEY.length - 1;
            jt = 1;
            chip.setAttribute("data-done", "true");
            chipText.textContent = "Meeting booked · Tue 10:00";
            hold = 2600;
          }
        }
        const q = edgeMap.get(JOURNEY[ji]);
        if (q) {
          placeChip(q.el.getPointAtLength(Math.min(jt, 1) * q.len));
          highlightTargetNode(q.b, q.b === "e_cal" && hold > 0);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      while (pulsesLayer.firstChild) {
        pulsesLayer.removeChild(pulsesLayer.firstChild);
      }
      journeyRing.setAttribute("opacity", "0");
    };
  }, [underHood, inView, computedEdges]);

  const handleToggle = (hood: boolean) => {
    setManualHood(hood);
    trackEvent("case_toggle", { view: hood ? "under_the_hood" : "simple" });
  };

  const activeInfo = activeNode ? NODES[activeNode] : null;

  return (
    <section
      id="case-method"
      ref={sectionRef}
      className="border-b border-[var(--line)] bg-[var(--lane)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.12] text-[var(--ink)]">
          How we fill your calendar: the CASE Method
        </h2>
        <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          Behind every booked meeting is a lot of careful work. Here&apos;s the whole machine, and what each part does for you.
        </p>

        <div
          role="group"
          aria-label="View"
          className="mt-6 inline-flex gap-1 rounded-full border border-[var(--line)] bg-[var(--node)] p-1"
        >
          <button
            type="button"
            aria-pressed={!underHood}
            onClick={() => handleToggle(false)}
            className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              !underHood
                ? "bg-[var(--accent-btn)] text-white"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Simple view
          </button>
          <button
            type="button"
            aria-pressed={underHood}
            onClick={() => handleToggle(true)}
            className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              underHood
                ? "bg-[var(--accent-btn)] text-white"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Under the hood
          </button>
        </div>

        {/* Simple View: Connected 4-step interactive pipeline */}
        {!underHood && (
          <div
            onMouseEnter={() => setSimplePaused(true)}
            onMouseLeave={() => setSimplePaused(false)}
            className="relative mt-8"
          >
            {/* Horizontal connecting rail & animated progress beam (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-10 right-[12%] left-[12%] h-[2px] bg-[var(--line)]"
            >
              <div
                className="h-full bg-[var(--accent)] transition-all duration-500 ease-out"
                style={{ width: `${(activeSimple / (STEPS.length - 1)) * 100}%` }}
              />
            </div>

            <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, idx) => {
                const isActive = activeSimple === idx;
                const isPassed = idx <= activeSimple;

                return (
                  <button
                    key={step.letter}
                    type="button"
                    onMouseEnter={() => setActiveSimple(idx)}
                    onFocus={() => setActiveSimple(idx)}
                    onClick={() => setActiveSimple(idx)}
                    className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border bg-[var(--node)] p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? "-translate-y-0.5 border-[var(--accent)] shadow-[0_16px_36px_-18px_rgba(109,40,217,0.28)]"
                        : "border-[var(--line)] hover:border-[var(--accent)]/45"
                    }`}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <span
                          className={`grid size-9 place-items-center rounded-xl font-[family-name:var(--font-inter-tight)] text-lg font-bold transition-colors duration-200 ${
                            isPassed
                              ? "bg-[var(--accent-btn)] text-white"
                              : "bg-[var(--accent-soft)] text-[var(--accent)]"
                          }`}
                        >
                          {step.letter}
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-[var(--muted)]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-[var(--ink)]">
                        <span className="text-[var(--accent)] font-bold">
                          {step.laneTitle.charAt(0)}
                        </span>
                        <span className="text-[var(--ink)]">
                          {step.laneTitle.slice(1)}
                        </span>
                      </h3>

                      <p className="mt-1.5 text-[15px] leading-snug text-[var(--muted)]">
                        {SIMPLE_STEPS[idx].summary}
                      </p>
                    </div>

                    <div className="mt-4">
                      {SIMPLE_STEPS[idx].illustration}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Under the Hood View (Circuit Board Style) */}
        {underHood && (
          <div className="mt-6">
            <p className="mb-2 text-[13px] font-medium text-[var(--muted)] md:hidden">
              Scroll horizontally →
            </p>
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--node)] shadow-[0_14px_40px_-24px_rgba(109,40,217,0.14)]">
              <div className="overflow-x-auto">
                <div className="relative aspect-[1200/640] min-w-[1080px]">
                  <svg
                    ref={svgRef}
                    viewBox="0 0 1200 640"
                    role="img"
                    aria-label="Detailed flow of the CASE Method, from data sources to booked meetings"
                    className="absolute inset-0 h-full w-full"
                  >
                    <defs>
                      {/* PCB dot-matrix grid */}
                      <pattern
                        id="case-pcb-grid"
                        width="18"
                        height="18"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle
                          cx="9"
                          cy="9"
                          r="0.8"
                          fill="rgba(109, 40, 217, 0.14)"
                        />
                      </pattern>

                      {/* Soft glow filter for electric pulses & active node */}
                      <filter
                        id="case-pulse-glow"
                        x="-50%"
                        y="-50%"
                        width="200%"
                        height="200%"
                      >
                        <feGaussianBlur stdDeviation="2.2" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* 4 Lanes + PCB Grid Overlay */}
                    {STEPS.map((s, i) => {
                      const x = i * 300;
                      return (
                        <g key={s.letter}>
                          <rect
                            x={x}
                            y={0}
                            width={300}
                            height={640}
                            fill={i % 2 === 0 ? "var(--lane)" : "none"}
                          />
                          <rect
                            x={x}
                            y={0}
                            width={300}
                            height={640}
                            fill="url(#case-pcb-grid)"
                          />
                          {i > 0 && (
                            <line
                              x1={x}
                              y1={0}
                              x2={x}
                              y2={640}
                              stroke="var(--line)"
                              strokeWidth="1"
                              strokeDasharray="3 3"
                            />
                          )}
                          <text
                            x={x + 30}
                            y={42}
                            style={{ fontFamily: "var(--font-inter-tight)" }}
                          >
                            <tspan
                              fill="var(--accent)"
                              fontSize="22"
                              fontWeight="700"
                            >
                              {s.laneTitle.charAt(0)}
                            </tspan>
                            <tspan
                              fill="var(--muted)"
                              fontSize="16"
                              fontWeight="600"
                            >
                              {s.laneTitle.slice(1)}
                            </tspan>
                          </text>
                        </g>
                      );
                    })}

                    {/* Loop label */}
                    <text
                      x={600}
                      y={597}
                      textAnchor="middle"
                      fill="var(--muted)"
                      fontSize="13"
                    >
                      Results sharpen the next batch
                    </text>

                    {/* Circuit Traces */}
                    <g>
                      {computedEdges.map((edge) => {
                        const isHighlighted =
                          activeNode !== null &&
                          (edge.a === activeNode || edge.b === activeNode);
                        const stroke = isHighlighted
                          ? "var(--accent)"
                          : edge.kind === "rej"
                          ? "var(--reject)"
                          : edge.kind === "loop"
                          ? "var(--accent)"
                          : "var(--line)";
                        const strokeOpacity = isHighlighted
                          ? 1
                          : edge.kind === "rej"
                          ? 0.45
                          : edge.kind === "loop"
                          ? 0.5
                          : 0.95;
                        const strokeDasharray =
                          edge.kind === "rej"
                            ? "4 4"
                            : edge.kind === "loop"
                            ? "6 6"
                            : undefined;

                        return (
                          <path
                            key={edge.id}
                            ref={(el) => {
                              pathRefs.current[edge.id] = el;
                            }}
                            d={edge.d}
                            fill="none"
                            stroke={stroke}
                            strokeWidth={isHighlighted ? 2.2 : 1.4}
                            strokeOpacity={strokeOpacity}
                            strokeDasharray={strokeDasharray}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                          />
                        );
                      })}
                    </g>

                    {/* Electricity Pulses Layer */}
                    <g ref={pulsesLayerRef} />

                    {/* Live journey node illumination ring */}
                    <rect
                      ref={journeyRingRef}
                      x={0}
                      y={0}
                      width={0}
                      height={0}
                      rx={10}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={2}
                      opacity={0}
                      filter="url(#case-pulse-glow)"
                      style={{ pointerEvents: "none" }}
                    />

                    {/* Circuit Board Nodes */}
                    <g>
                      {Object.entries(NODES).map(
                        ([id, [x, y, w, h, label, kind, desc]]) => {
                          const isHl = activeNode === id;
                          const rectFill =
                            kind === "reject"
                              ? "var(--reject-soft)"
                              : kind === "goal"
                              ? "var(--goal-soft)"
                              : "var(--node)";
                          const rectStroke = isHl
                            ? "var(--accent)"
                            : kind === "main"
                            ? "var(--accent)"
                            : kind === "reject"
                            ? "var(--reject)"
                            : kind === "goal"
                            ? "var(--goal)"
                            : "var(--line)";
                          const strokeWidth = isHl
                            ? 2.2
                            : kind === "main" || kind === "goal"
                            ? 1.5
                            : 1;
                          const textFill =
                            kind === "reject"
                              ? "var(--reject)"
                              : kind === "goal"
                              ? "var(--goal)"
                              : "var(--ink)";
                          const fontWeight =
                            kind === "main" || kind === "goal" ? 600 : 400;

                          return (
                            <g
                              key={id}
                              tabIndex={0}
                              role="button"
                              aria-label={`${label}: ${desc}`}
                              onMouseEnter={() => setActiveNode(id)}
                              onFocus={() => setActiveNode(id)}
                              onClick={() => setActiveNode(id)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setActiveNode(id);
                                }
                              }}
                              className="cursor-pointer focus:outline-none"
                            >
                              <rect
                                x={x}
                                y={y}
                                width={w}
                                height={h}
                                rx={8}
                                fill={rectFill}
                                stroke={rectStroke}
                                strokeWidth={strokeWidth}
                              />
                              {/* PCB solder-pad ports on main/goal nodes */}
                              {(kind === "main" || kind === "goal") && (
                                <>
                                  <circle
                                    cx={x + w / 2}
                                    cy={y}
                                    r={2.2}
                                    fill={kind === "goal" ? "var(--goal)" : "var(--accent)"}
                                  />
                                  <circle
                                    cx={x + w / 2}
                                    cy={y + h}
                                    r={2.2}
                                    fill={kind === "goal" ? "var(--goal)" : "var(--accent)"}
                                  />
                                </>
                              )}
                              <text
                                x={x + w / 2}
                                y={y + h / 2 + 4.5}
                                textAnchor="middle"
                                fill={textFill}
                                fontSize="13"
                                fontWeight={fontWeight}
                              >
                                {label}
                              </text>
                            </g>
                          );
                        }
                      )}
                    </g>

                    {/* Highlighted firm chip (rendered on top of nodes) */}
                    <g
                      ref={chipRef}
                      data-done="false"
                      transform="translate(-400,-400)"
                      style={{ pointerEvents: "none" }}
                      className="[&[data-done=true]_rect]:fill-[var(--goal)]"
                    >
                      <circle r={5} cx={0} cy={0} fill="#ffffff" />
                      <rect
                        x={-4}
                        y={-13}
                        width={200}
                        height={26}
                        rx={13}
                        fill="var(--accent-btn)"
                      />
                      <text
                        ref={chipTextRef}
                        x={96}
                        y={5}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13"
                        fontWeight="600"
                      >
                        PI firm · 8 lawyers · Austin
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Interactive info bar */}
            <div
              aria-live="polite"
              className="mt-3.5 min-h-[52px] rounded-xl border border-[var(--line)] bg-[var(--node)] px-4 py-3 text-[15px] text-[var(--ink)]"
            >
              {activeInfo ? (
                <>
                  <strong className="font-semibold">{activeInfo[4]}: </strong>
                  <span className="text-[var(--muted)]">{activeInfo[6]}</span>
                </>
              ) : (
                <span className="text-[var(--muted)]">
                  Hover or tap any step to see what it does.
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
