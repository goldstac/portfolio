"use client";

import { motion, useInView, useReducedMotion, type MotionStyle } from "motion/react";
import { useRef } from "react";
import { TextReveal } from "@/components/motion/text-reveal";
import { EASE_IN_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

const TRAIL_HALF_WIDTH = 14;
const SWEEP_START = `-${TRAIL_HALF_WIDTH}%`;
const SWEEP_FINISH = `${100 + TRAIL_HALF_WIDTH}%`;

const CHROMATIC_PALETTE = [
  "#60a5fa",
  "#22d3ee",
  "#f472b6",
  "#fb7185",
  "#fbbf24",
];

/** Same moving-edge gradient as beUI's chromatic reveal, so the two effects match. */
function composeChromaticGradient(foregroundColor: string) {
  const stops = CHROMATIC_PALETTE.map((color, index) => {
    const offset =
      -TRAIL_HALF_WIDTH +
      (index / (CHROMATIC_PALETTE.length - 1)) * TRAIL_HALF_WIDTH * 2;
    const operator = offset < 0 ? "-" : "+";
    const distance = Number(Math.abs(offset).toFixed(2));
    return `${color} calc(var(--chromatic-sweep) ${operator} ${distance}%)`;
  });

  return `linear-gradient(90deg, ${foregroundColor} 0%, ${foregroundColor} calc(var(--chromatic-sweep) - ${TRAIL_HALF_WIDTH}%), ${stops.join(", ")}, transparent calc(var(--chromatic-sweep) + ${TRAIL_HALF_WIDTH}%), transparent 100%)`;
}

type QuoteRevealProps = {
  text: string;
  /** Seconds after entering view before the color sweep runs. */
  sweepDelay?: number;
  className?: string;
};

/**
 * The quote's two-beat entrance: words rise in first, then a chromatic
 * sweep washes over the settled text. The overlay paints the quote's own
 * text color ahead of the edge and nothing behind it, so the sweep colors
 * the words without hiding them. The words replay on each viewport entry;
 * the sweep latches after its first run — reload the page to see it again.
 */
export function QuoteReveal({ text, sweepDelay = 2, className }: QuoteRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={cn("relative", className)}>
      <TextReveal
        as="span"
        text={text}
        whileInView
        once={false}
        stagger={0.07}
        blur={6}
        yOffset="25%"
      />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-clip-text text-transparent"
        initial={
          reduce
            ? { "--chromatic-sweep": SWEEP_FINISH }
            : { "--chromatic-sweep": SWEEP_START }
        }
        animate={{
          "--chromatic-sweep": inView ? SWEEP_FINISH : SWEEP_START,
        }}
        transition={{
          "--chromatic-sweep": reduce
            ? { duration: 0 }
            : {
                duration: 1.2,
                delay: inView ? sweepDelay : 0,
                ease: EASE_IN_OUT,
              },
        }}
        style={
          {
            "--chromatic-sweep": SWEEP_START,
            "--chromatic-gradient": composeChromaticGradient("var(--background)"),
            backgroundImage: "var(--chromatic-gradient)",
            backgroundSize: "100% 100%",
            backgroundRepeat: "no-repeat",
          } as MotionStyle
        }
      >
        {text}
      </motion.span>
    </div>
  );
}
