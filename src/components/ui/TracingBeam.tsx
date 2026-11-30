"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

export function TracingBeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const updateHeight = () => {
      // Span from below the hero top area down to near the footer
      const h = Math.max(0, parent.scrollHeight - 160);
      setSvgHeight(h);
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(parent);
    window.addEventListener("resize", updateHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.85], [40, Math.max(80, svgHeight)]),
    {
      stiffness: 500,
      damping: 90,
    }
  );

  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [40, Math.max(40, svgHeight - 220)]),
    {
      stiffness: 500,
      damping: 90,
    }
  );

  const pathD =
    svgHeight > 120
      ? `M 1 0 V 36 l 14 24 V ${(svgHeight * 0.82).toFixed(1)} l -14 24 V ${svgHeight}`
      : "";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] hidden md:block"
    >
      <div className="mx-auto relative h-full max-w-[1320px]">
        <div className="absolute top-12 left-2.5 lg:left-3">
          {/* Top anchor node */}
          <div className="flex size-4 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--node)] shadow-xs">
            <span className="size-2 rounded-full bg-[var(--accent)]" />
          </div>

          {svgHeight > 120 && pathD && (
            <svg
              viewBox={`0 0 20 ${svgHeight}`}
              width="20"
              height={svgHeight}
              className="ml-1.5 block"
              aria-hidden="true"
            >
              {/* Faint architectural track */}
              <path
                d={pathD}
                fill="none"
                stroke="rgba(109, 40, 217, 0.12)"
                strokeWidth="1.5"
              />

              {/* Moving purple gradient beam */}
              <motion.path
                d={pathD}
                fill="none"
                stroke="url(#systelligence-beam-gradient)"
                strokeWidth="2.25"
                strokeLinecap="round"
              />

              <defs>
                <motion.linearGradient
                  id="systelligence-beam-gradient"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  x2="0"
                  y1={y1}
                  y2={y2}
                >
                  <stop stopColor="#a78bfa" stopOpacity="0" />
                  <stop offset="0.15" stopColor="#a78bfa" />
                  <stop offset="0.55" stopColor="#7c3aed" />
                  <stop offset="1" stopColor="#6d28d9" stopOpacity="0" />
                </motion.linearGradient>
              </defs>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
