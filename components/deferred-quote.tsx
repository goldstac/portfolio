"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { useVisibility } from "./motion/use-visibility";

const AnimatedQuote = lazy(() =>
  import("./motion/quote-reveal").then(({ QuoteReveal }) => ({ default: QuoteReveal })),
);

export function DeferredQuote({ text }: { text: string }) {
  const { ref, visible } = useVisibility({ once: true, margin: "500px 0px" });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const query = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    const update = () => setAnimate(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [visible]);

  return (
    <div ref={ref}>
      <Suspense fallback={text}>
        {animate ? <AnimatedQuote text={text} /> : text}
      </Suspense>
    </div>
  );
}
