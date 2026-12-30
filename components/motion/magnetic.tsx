"use client";

import { type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { useHoverBounds } from "@/components/motion/use-hover-bounds";
import { cn } from "@/lib/utils";

/**
 * Magnetic pull: the child leans toward the cursor while it is over it and
 * springs back to rest on leave. Wrapped in a span so it can sit around any
 * button or link without breaking layout.
 */
export function Magnetic({
  children,
  className,
  strength = 0.16,
}: {
  children: ReactNode;
  className?: string;
  /** How far it leans, as a fraction of the pointer offset */
  strength?: number;
}) {
  const bounds = useHoverBounds();

  function onMove(event: ReactPointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = bounds.measure(event.currentTarget);
    const x = (event.clientX - rect.left - rect.width / 2) * strength;
    const y = (event.clientY - rect.top - rect.height / 2) * strength;
    event.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  }

  return (
    <span
      onPointerMove={onMove}
      onPointerLeave={(event) => {
        bounds.reset();
        event.currentTarget.style.transform = "";
      }}
      className={cn("inline-block motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out", className)}
    >
      {children}
    </span>
  );
}
