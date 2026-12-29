"use client";

import { type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useHoverBounds } from "@/components/motion/use-hover-bounds";
import { cn } from "@/lib/utils";

const SPRING = { stiffness: 220, damping: 20, mass: 0.5 };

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
  const reduce = useReducedMotion() ?? false;
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const rx = useSpring(rotateX, SPRING);
  const ry = useSpring(rotateY, SPRING);

  const bounds = useHoverBounds();

  function onMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = bounds.measure(event.currentTarget);
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
  }

  function onLeave() {
    bounds.reset();
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 900,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
