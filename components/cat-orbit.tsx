"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

export function CatOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <div
      ref={ref}
      data-visible={visible}
      className="cat-orbit absolute inset-x-[-32%] inset-y-[-15%] -rotate-12 rounded-[50%] border border-foreground/30"
    >
      <span className="absolute size-3 rounded-full bg-primary" />
      <span className="absolute size-2 rounded-full bg-foreground" />
    </div>
  );
}
