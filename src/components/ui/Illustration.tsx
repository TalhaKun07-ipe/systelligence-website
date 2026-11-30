import React from "react";

interface IllustrationProps {
  src: string;
  alt: string;
  className?: string;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function Illustration({ src, alt, className = "" }: IllustrationProps) {
  const resolvedSrc = src.startsWith("/") ? `${BASE_PATH}${src}` : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`select-none pointer-events-none ${className}`}
    />
  );
}
