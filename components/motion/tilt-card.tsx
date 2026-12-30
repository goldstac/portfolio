"use client";

import { type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { useHoverBounds } from "@/components/motion/use-hover-bounds";
import { cn } from "@/lib/utils";

/**
 * Brutalist 3D tilt: the card leans toward the pointer and its hard shadow
 * shifts the opposite way, so the block reads like it is lifting off the
 * paper. Reduced motion and touch pointers get the flat card.
 */
export function TiltCard({
  children,
  className,
  max = 3.5,
}: {
  children: ReactNode;
  className?: string;
  /** Maximum lean in degrees. Default: 6 */
  max?: number;
}) {
  const bounds = useHoverBounds();

  function onMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = bounds.measure(event.currentTarget);
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.transform = `perspective(900px) rotateX(${-py * max * 2}deg) rotateY(${px * max * 2}deg)`;
  }

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={(event) => {
        bounds.reset();
        event.currentTarget.style.transform = "";
      }}
      className={cn("motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out", className)}
    >
      {children}
    </div>
  );
}
