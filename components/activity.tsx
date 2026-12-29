"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";

const Calendar = dynamic(() => import("./activity-calendar"));

export function Activity() {
  const ref = useRef<HTMLDivElement>(null);
  const nearby = useInView(ref, { once: true, margin: "400px 0px" });

  // Reserve the month labels, seven 13px rows, padding and legend.
  return (
    <div ref={ref} className="min-h-[138px]">
      {nearby && <Calendar />}
    </div>
  );
}
