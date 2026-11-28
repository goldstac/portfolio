"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Etc/GMT-4",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function LocalClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
      <Clock3 className="size-3.5" />
      {time} UTC+4
    </span>
  );
}
