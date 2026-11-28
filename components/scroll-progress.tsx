"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

export function ScrollProgress() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setValue(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Progress
      value={value}
      aria-label="Reading progress"
      className="absolute inset-x-0 top-0 flex h-px gap-0 bg-transparent [&_[data-slot=progress-track]]:h-px [&_[data-slot=progress-track]]:rounded-none [&_[data-slot=progress-track]]:bg-transparent"
    />
  );
}
