"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const TAGS = {
  div: motion.div,
  section: motion.section,
  header: motion.header,
  footer: motion.footer,
  figure: motion.figure,
  ul: motion.ul,
  li: motion.li,
  p: motion.p,
  span: motion.span,
  h2: motion.h2,
  h3: motion.h3,
} as const;

type Tag = keyof typeof TAGS;

export interface RevealProps {
  children: ReactNode;
  /** Element to render. Default: "div" */
  as?: Tag;
  className?: string;
  /** Delay before the reveal starts, in seconds */
  delay?: number;
  /** Travel distance in pixels. Default: 18 */
  y?: number;
  /** Starting blur in pixels. Default: 8 — pass 0 to keep it crisp */
  blur?: number;
  /** Play again every time it re-enters the viewport. Default: false */
  once?: boolean;
  /** How much of the element must be visible to trigger. Default: 0.3 */
  amount?: number;
}

/**
 * One reveal for the whole page: fade, rise and (optionally) unblur when the
 * element scrolls into view. Reduced motion drops straight to the final state.
 */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  y = 18,
  blur = 8,
  once = true,
  amount = 0.3,
}: RevealProps) {
  const reduce = useReducedMotion() ?? false;
  const Comp = TAGS[as] as typeof motion.div;

  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y, filter: blur > 0 ? `blur(${blur}px)` : undefined }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </Comp>
  );
}

/** Convenience for staggering a list of reveals from one parent. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}) {
  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <Reveal key={index} delay={index * stagger} y={y}>
              {child}
            </Reveal>
          ))
        : <Reveal y={y}>{children}</Reveal>}
    </div>
  );
}

export type { HTMLMotionProps };
