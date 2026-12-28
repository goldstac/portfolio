"use client";

import { cn } from "@/lib/utils";

/**
 * A circular print stamp: text bent around a ring, spinning slowly on hover, with an
 * asterisk in the middle. Pure SVG, so it stays crisp at any size.
 */
export function Stamp({
  text = "LI PRODUCTIONS ✦ BUILT TO FEEL ALIVE ✦",
  size = 132,
  className,
}: {
  /** Ring copy — repeat it to fill the circle */
  text?: string;
  /** Diameter in pixels. Default: 132 */
  size?: number;
  className?: string;
}) {
  const pathId = `stamp-${text.length}-${size}`;

  return (
    <span
      aria-hidden="true"
      className={cn("stamp inline-flex shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" width={size} height={size} className="stamp-spin">
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
            fill="none"
          />
        </defs>
        <text
          fontSize="15"
          letterSpacing="3.4"
          className="fill-current font-mono uppercase"
        >
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
        <text
          x="100"
          y="112"
          textAnchor="middle"
          fontSize="44"
          className="fill-current font-display"
        >
          ✦
        </text>
      </svg>
    </span>
  );
}
