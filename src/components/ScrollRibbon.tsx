"use client";

import React, { useEffect, useRef, useState } from "react";

function buildRibbonPath(w: number, h: number): string {
  if (w <= 0 || h <= 0) return "";
  const isMobile = w < 768;
  const startY = Math.min(180, h * 0.03);
  const endY = Math.max(startY + 200, h - 80);
  const span = endY - startY;

  if (isMobile) {
    const segments = 8;
    const step = span / segments;
    let d = `M 22 ${startY.toFixed(1)}`;
    for (let i = 0; i < segments; i++) {
      const y0 = startY + i * step;
      const y1 = startY + (i + 1) * step;
      const midY = (y0 + y1) / 2;
      const xPeak = i % 2 === 0 ? 44 : 16;
      d += ` C ${xPeak} ${midY.toFixed(1)}, ${xPeak} ${midY.toFixed(
        1
      )}, 26 ${y1.toFixed(1)}`;
    }
    return d;
  }

  // Desktop: wide, organic S-curves weaving across margins and between sections
  const segments = 9;
  const step = span / segments;
  const startX = w * 0.84;
  let d = `M ${startX.toFixed(1)} ${startY.toFixed(1)}`;

  for (let i = 0; i < segments; i++) {
    const y0 = startY + i * step;
    const y1 = startY + (i + 1) * step;
    const cy1 = y0 + step * 0.45;
    const cy2 = y0 + step * 0.55;
    const fromRight = i % 2 === 0;
    const x1 = fromRight ? w * 0.92 : w * 0.08;
    const x2 = fromRight ? w * 0.08 : w * 0.92;
    const endX = fromRight ? w * 0.14 : w * 0.86;
    d += ` C ${x1.toFixed(1)} ${cy1.toFixed(1)}, ${x2.toFixed(
      1
    )} ${cy2.toFixed(1)}, ${endX.toFixed(1)} ${y1.toFixed(1)}`;
  }

  return d;
}

export function ScrollRibbon() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<SVGPathElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const tipGroupRef = useRef<SVGGElement>(null);

  const [dims, setDims] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const parent = wrap?.parentElement;
    if (!wrap || !parent) return;

    const updateSize = () => {
      setDims({
        w: parent.clientWidth,
        h: parent.scrollHeight,
      });
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(parent);
    window.addEventListener("resize", updateSize);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const pathD = buildRibbonPath(dims.w, dims.h);
  const isMobile = dims.w > 0 && dims.w < 768;

  useEffect(() => {
    const ribbon = ribbonRef.current;
    const core = coreRef.current;
    const tip = tipGroupRef.current;
    const parent = wrapRef.current?.parentElement;
    if (!ribbon || !core || !tip || !parent || !pathD) return;

    const totalLen = ribbon.getTotalLength();
    if (!totalLen) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    ribbon.style.strokeDasharray = `${totalLen}`;
    core.style.strokeDasharray = `${totalLen}`;

    const applyProgress = (p: number) => {
      const clamped = Math.max(0.02, Math.min(1, p));
      const offset = totalLen * (1 - clamped);
      ribbon.style.strokeDashoffset = `${offset}`;
      core.style.strokeDashoffset = `${offset}`;

      const pt = ribbon.getPointAtLength(totalLen * clamped);
      tip.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    };

    if (reduce) {
      applyProgress(1);
      return;
    }

    const getTargetProgress = () => {
      const rect = parent.getBoundingClientRect();
      const totalScrollable = Math.max(1, parent.scrollHeight - window.innerHeight * 0.45);
      const scrolledInMain = window.innerHeight * 0.52 - rect.top;
      return Math.max(0.03, Math.min(1, scrolledInMain / totalScrollable));
    };

    let current = getTargetProgress();
    let target = current;
    let rafId = 0;
    let running = false;

    applyProgress(current);

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0004) {
        current = target;
        applyProgress(current);
        running = false;
        return;
      }
      current += diff * 0.12;
      applyProgress(current);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = getTargetProgress();
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [pathD]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      {dims.w > 0 && dims.h > 0 && pathD && (
        <svg
          width={dims.w}
          height={dims.h}
          viewBox={`0 0 ${dims.w} ${dims.h}`}
          fill="none"
          className="block h-full w-full"
        >
          <defs>
            <linearGradient id="ribbon-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
          </defs>

          {/* Subtle guide track */}
          <path
            d={pathD}
            stroke="rgba(109, 40, 217, 0.07)"
            strokeWidth={isMobile ? 6 : 14}
            strokeLinecap="round"
          />

          {/* Soft purple ribbon body */}
          <path
            ref={ribbonRef}
            d={pathD}
            stroke="url(#ribbon-grad)"
            strokeOpacity={0.22}
            strokeWidth={isMobile ? 5 : 12}
            strokeLinecap="round"
          />

          {/* Crisp inner core thread */}
          <path
            ref={coreRef}
            d={pathD}
            stroke="#6d28d9"
            strokeOpacity={0.45}
            strokeWidth={isMobile ? 1.5 : 2.2}
            strokeLinecap="round"
          />

          {/* Leading tip dot */}
          <g ref={tipGroupRef} transform="translate(-100,-100)">
            <circle r={isMobile ? 9 : 14} fill="rgba(109, 40, 217, 0.16)" />
            <circle r={isMobile ? 3.5 : 5} fill="#6d28d9" />
          </g>
        </svg>
      )}
    </div>
  );
}
