"use client";

import { type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useHoverBounds } from "@/components/motion/use-hover-bounds";
import { cn } from "@/lib/utils";

const SPRING = { stiffness: 240, damping: 18, mass: 0.4 };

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
  const reduce = useReducedMotion() ?? false;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  const bounds = useHoverBounds();

  function onMove(event: ReactPointerEvent<HTMLSpanElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = bounds.measure(event.currentTarget);
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function onLeave() {
    bounds.reset();
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  );
}
