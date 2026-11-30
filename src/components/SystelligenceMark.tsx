import React from "react";

interface SystelligenceMarkProps {
  className?: string;
}

export function SystelligenceMark({ className = "size-7" }: SystelligenceMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Upper interlocking S-arm */}
      <path
        d="M50 21.5L32 11L14 21.5V34.5L32 45L43 38.5"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Lower interlocking S-arm */}
      <path
        d="M14 42.5L32 53L50 42.5V29.5L32 19L21 25.5"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Center diamond node */}
      <rect
        x="28.5"
        y="28.5"
        width="7"
        height="7"
        rx="2"
        transform="rotate(45 32 32)"
        fill="currentColor"
      />
    </svg>
  );
}
