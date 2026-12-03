"use client";

import React, { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";
import { trackEvent } from "@/lib/analytics";

interface VslPlayerProps {
  src: string;
  poster?: string;
}

const STORAGE_KEY = "systelligence_vsl_progress";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VslPlayer({ src, poster }: VslPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackedMilestones = useRef<Set<number>>(new Set());

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMutedAutoplay, setIsMutedAutoplay] = useState(false);
  const [hasUnmuted, setHasUnmuted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(257); // ~4:17 fallback until metadata loads
  const [ended, setEnded] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [showTimedCta, setShowTimedCta] = useState(false);

  // Smart muted autoplay + resume saved progress on mount
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY) || "0");
      if (saved > 5 && saved < 245) {
        v.currentTime = saved;
      }
    } catch {
      // Ignore storage errors
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      return;
    }

    v.muted = true;
    const playPromise = v.play();
    if (playPromise) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setIsMutedAutoplay(true);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsMutedAutoplay(false);
        });
    }
  }, []);

  // Smart pause when visitor switches browser tabs
  useEffect(() => {
    const onVisibility = () => {
      const v = videoRef.current;
      if (!v) return;
      if (document.hidden && !v.paused) {
        v.pause();
        setIsPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const handleUnmuteRestart = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    setHasUnmuted(true);
    setIsMuted(false);
    setIsMutedAutoplay(false);
    setIsPlaying(true);
    setEnded(false);
    setPausedByUser(false);
    trackEvent("vsl_unmute_restart", { section: "hero" });
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || ended) {
      if (ended) {
        v.currentTime = 0;
        setEnded(false);
      }
      if (!hasUnmuted) {
        v.muted = false;
        setHasUnmuted(true);
        setIsMuted(false);
        setIsMutedAutoplay(false);
      }
      v.play().catch(() => {});
      setIsPlaying(true);
      setPausedByUser(false);
      trackEvent("vsl_play", { section: "hero" });
    } else {
      v.pause();
      setIsPlaying(false);
      setPausedByUser(true);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setHasUnmuted(true);
      setIsMutedAutoplay(false);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
    setCurrentTime(v.currentTime);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    setCurrentTime(v.currentTime);

    try {
      localStorage.setItem(STORAGE_KEY, String(Math.floor(v.currentTime)));
    } catch {
      // Ignore storage errors
    }

    // Show timed CTA once viewer reaches the ~1:50 offer mark (or 42% watch depth)
    if (v.currentTime >= 110 && !showTimedCta) {
      setShowTimedCta(true);
    }

    if (duration > 0) {
      const pct = (v.currentTime / duration) * 100;
      for (const m of [25, 50, 75, 100]) {
        if (pct >= m && !trackedMilestones.current.has(m)) {
          trackedMilestones.current.add(m);
          trackEvent("vsl_milestone", { percent: m });
        }
      }
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const bookingHref = site.bookingUrl.trim() || "#book";

  return (
    <div
      ref={containerRef}
      className="group relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[#14110f] shadow-[0_24px_60px_-24px_rgba(109,40,217,0.28)]"
    >
      {/* Top context bar: honest length stated up front */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#14110f]/95 px-4 py-2 text-xs text-white/80">
        <span className="inline-flex items-center gap-2 font-medium">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span>4 min walkthrough · How we book law firm owners</span>
        </span>
        <span className="tabular-nums text-white/60">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>

      <div className="relative aspect-video w-full bg-black">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          onLoadedMetadata={() => {
            if (videoRef.current?.duration) {
              setDuration(videoRef.current.duration);
            }
          }}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => {
            setIsPlaying(false);
            setEnded(true);
            setShowTimedCta(true);
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch {
              // Ignore
            }
          }}
          onClick={togglePlay}
          className="h-full w-full cursor-pointer object-cover"
        >
          <track kind="captions" />
        </video>

        {/* Smart muted-autoplay unmute & restart overlay */}
        {isPlaying && isMutedAutoplay && !hasUnmuted && (
          <button
            type="button"
            onClick={handleUnmuteRestart}
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/35 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            aria-label="Click to unmute and restart video from 0:00"
          >
            <div className="flex items-center gap-3 rounded-xl border border-white/25 bg-[var(--accent-btn)]/95 px-5 py-3 text-white shadow-xl backdrop-blur-sm transition-transform duration-150 hover:scale-105">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
              <div className="text-left">
                <div className="text-sm font-bold leading-tight">
                  Click to unmute
                </div>
                <div className="text-[11px] text-white/85">
                  Restarts from 0:00
                </div>
              </div>
            </div>
          </button>
        )}

        {/* Initial click-to-play overlay (if autoplay blocked or reduced motion) */}
        {!isPlaying && !pausedByUser && !ended && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play 4-minute walkthrough video"
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 bg-black/35 transition-colors hover:bg-black/45"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-[var(--accent-btn)] text-white shadow-lg transition-transform duration-150 hover:scale-105">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="rounded-md bg-black/75 px-3 py-1 text-sm font-medium text-white">
              Watch 4-min walkthrough
            </span>
          </button>
        )}

        {/* Exit / Pause or End-screen CTA overlay */}
        {(pausedByUser || ended) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/65 p-6 text-center backdrop-blur-[2px]">
            <p className="max-w-[36ch] text-base font-semibold text-white sm:text-lg">
              {ended
                ? "Ready for 50 verified law firm owners in your ICP?"
                : "Paused — want us to pull 50 law firms for your team?"}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("cta_click", { section: "vsl-overlay" })}
                className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                <span>Send me 50 law firms</span>
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/20"
              >
                {ended ? "Watch again" : "Resume video"}
              </button>
            </div>
          </div>
        )}

        {/* Timed CTA pill inside player after the 1:50 offer mark */}
        {isPlaying && hasUnmuted && showTimedCta && (
          <a
            href={bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_click", { section: "vsl-timed" })}
            className="absolute right-3 bottom-12 z-10 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)]/95 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-sm transition-transform hover:scale-105"
          >
            <span>Get 50 free ICP law firms</span>
            <span aria-hidden="true">→</span>
          </a>
        )}
      </div>

      {/* Real linear progress bar + visible ethical controls */}
      <div className="bg-[#14110f] px-3 py-2.5 text-white">
        <div
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={0}
          onClick={handleSeek}
          className="mb-2 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/20"
        >
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-white/85">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="cursor-pointer rounded px-1.5 py-0.5 font-medium hover:bg-white/10"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMutedAutoplay && !hasUnmuted ? "Unmute" : "Toggle mute"}
              className="cursor-pointer rounded px-1.5 py-0.5 font-medium hover:bg-white/10"
            >
              {hasUnmuted && !isMuted ? "Sound on" : "Muted"}
            </button>
          </div>

          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Toggle fullscreen"
            className="cursor-pointer rounded px-1.5 py-0.5 font-medium hover:bg-white/10"
          >
            Fullscreen
          </button>
        </div>
      </div>
    </div>
  );
}
