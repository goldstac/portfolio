"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps {
  items: string[];
  className?: string;
  /** Seconds for one full loop. Default: 60 */
  duration?: number;
  /** Run right-to-left instead. Default: false */
  reverse?: boolean;
  /** Glyph between items. Default: "✦" */
  separator?: string;
  /** aria-label for the strip; omit to mark it decorative */
  label?: string;
}

/**
 * A seamless ticker: the same row is rendered twice and the track slides by
 * exactly half its width, so the loop never shows a seam. Hovering pauses it.
 */
export function Marquee({
  items,
  className,
  duration = 60,
  reverse = false,
  separator = "✦",
  label,
}: MarqueeProps) {
  const row = (
    <div className="flex min-w-screen shrink-0 items-center justify-around" aria-hidden={label ? "true" : undefined}>
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center">
          <span className="whitespace-nowrap px-5 sm:px-7">{item}</span>
          <span aria-hidden="true" className="text-primary">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn("marquee relative overflow-hidden", className)}
      aria-hidden={!label}
      role={label ? "marquee" : undefined}
      aria-label={label}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div
        className={cn(
          "marquee-track flex w-max",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {row}
        {row}
      </div>
    </div>
  );
}
