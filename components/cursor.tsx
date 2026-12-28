"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

const spring = { stiffness: 480, damping: 34, mass: 0.55 };

export function CursorFollower() {
  const [visible, setVisible] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  useEffect(() => {
    const media = window.matchMedia(
      "(any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let idle: number | undefined;

    function hide() {
      window.clearTimeout(idle);
      idle = undefined;
      setVisible(false);
    }

    function move(event: PointerEvent) {
      const target = event.target;
      if (
        !media.matches ||
        event.pointerType !== "mouse" ||
        event.buttons ||
        !(target instanceof Element) ||
        target.closest("input, textarea, select, [contenteditable], iframe")
      ) {
        hide();
        return;
      }

      // Start at the pointer on entry so the ring never flies across the page.
      if (idle === undefined) {
        x.jump(event.clientX);
        y.jump(event.clientY);
      } else {
        x.set(event.clientX);
        y.set(event.clientY);
      }
      setHot(!!target.closest("a[href], button:enabled, [role='button'], summary"));
      setVisible(true);
      window.clearTimeout(idle);
      idle = window.setTimeout(hide, 900);
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("keydown", hide);
    document.addEventListener("pointerleave", hide);
    media.addEventListener("change", hide);
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("keydown", hide);
      document.removeEventListener("pointerleave", hide);
      media.removeEventListener("change", hide);
    };
  }, [x, y]);

  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none fixed -left-3 -top-3 z-[70] size-6 rounded-full border border-foreground/30 data-[hot=true]:border-primary/70 data-[hot=true]:bg-primary/5"
      data-hot={hot}
      initial={false}
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0, scale: hot ? 1.4 : 1 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
    />
  );
}
