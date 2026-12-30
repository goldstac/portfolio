"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Command as CommandIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const PaletteDialog = dynamic(() => import("./palette-dialog"));

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setLoaded(true);
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        className="h-11 min-w-11 lg:h-8 lg:min-w-0 gap-1.5 rounded-full border border-border/70 px-2 text-[10px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
        aria-label="Open command palette"
      >
        <CommandIcon className="size-3.5" />
        <span className="hidden text-[9px] tracking-widest sm:inline">K</span>
      </Button>

      {loaded && <PaletteDialog open={open} setOpen={setOpen} />}
    </>
  );
}
