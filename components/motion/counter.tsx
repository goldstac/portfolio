"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring, animate } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Counts from 0 to `value` the first time it scrolls into view. Renders the
 * final number immediately for reduced motion and for SSR, then animates on
 * the client so hydration stays stable.
 */
export function Counter({
  value,
  duration = 1.4,
  className,
  prefix = "",
  suffix = "",
}: {
  value: number;
  /** Seconds the count-up takes */
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(reduce ? value : 0);
  const spring = useSpring(motionValue, { stiffness: 90, damping: 24 });
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    const controls = animate(motionValue, value, { duration, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, value, duration, motionValue, reduce]);

  useEffect(() => {
    if (reduce) return;
    return spring.on("change", (latest) => setDisplay(Math.round(latest)));
  }, [spring, reduce]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
