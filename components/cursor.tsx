"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * A quiet two-part cursor accent: a small ink dot that tracks tightly and a
 * soft ring that trails a beat behind it, swelling gently over anything
 * clickable. The native cursor stays visible, and this stays out of the way
 * entirely for touch and reduced-motion users.
 */
export function CursorFollower() {
  const reduce = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hot, setHot] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // Tight dot, then a ring that eases in a beat later.
  const dotX = useSpring(x, { stiffness: 1100, damping: 60, mass: 0.25 });
  const dotY = useSpring(y, { stiffness: 1100, damping: 60, mass: 0.25 });
  const ringX = useSpring(x, { stiffness: 220, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    function onMove(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as Element | null;
      setHot(!!target?.closest("a, button, [role='button'], input, textarea"));
    }

    function onLeave() {
      setVisible(false);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Soft ring — the part that reacts */}
      <motion.span
        className="absolute rounded-full border border-foreground/35"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hot ? 40 : 26,
          height: hot ? 40 : 26,
          marginLeft: hot ? -20 : -13,
          marginTop: hot ? -20 : -13,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
      />
      {/* Ink dot — pinned to the pointer */}
      <motion.span
        className="absolute rounded-full bg-primary"
        style={{ x: dotX, y: dotY }}
        animate={{
          width: hot ? 0 : 6,
          height: hot ? 0 : 6,
          marginLeft: -3,
          marginTop: -3,
        }}
        transition={{ duration: 0.16 }}
      />
    </motion.div>
  );
}
