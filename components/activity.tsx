"use client";

import dynamic from "next/dynamic";
import { useVisibility } from "./motion/use-visibility";

const Calendar = dynamic(() => import("./activity-calendar"));

export function Activity() {
  const { ref, visible: nearby } = useVisibility({ once: true, margin: "400px 0px" });

  // Reserve the month labels, seven 13px rows, padding and legend.
  return (
    <div ref={ref} className="min-h-[138px]">
      {nearby && <Calendar />}
    </div>
  );
}
