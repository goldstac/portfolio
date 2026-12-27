"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked parallax: the child drifts from `+offset` to `-offset` pixels
 * as it crosses the viewport. Reduced motion pins it in place.
 */
export function Parallax({
  children,
  className,
  offset = 40,
}: {
  children: ReactNode;
  className?: string;
  /** Total travel in pixels across the whole pass */
  offset?: number;
}) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { y }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
