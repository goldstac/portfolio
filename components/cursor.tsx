"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * A square crosshair that trails the pointer and snaps larger over anything
 * clickable. Decorative only — the native cursor stays, so nothing breaks
 * for touch devices or reduced motion.
 */
export function CursorFollower() {
  const reduce = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.3 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    function onMove(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element | null;
      setHot(!!target?.closest("a, button, [role='button'], input, textarea"));
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
      style={{ x: sx, y: sy }}
    >
      <motion.span
        className="absolute -translate-x-1/2 -translate-y-1/2 border border-foreground/70 bg-primary/10 backdrop-blur-[1px]"
        animate={{
          width: hot ? 40 : 18,
          height: hot ? 40 : 18,
          rotate: hot ? 45 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      />
      <motion.span
        className="absolute -translate-x-1/2 -translate-y-1/2 bg-primary"
        animate={{ width: hot ? 0 : 5, height: hot ? 0 : 5 }}
        transition={{ duration: 0.18 }}
      />
    </motion.div>
  );
}
