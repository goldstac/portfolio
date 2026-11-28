"use client";

import { useEffect, useState, type ComponentType } from "react";
import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  Command as CommandIcon,
  Layers3,
  Mail,
  MessageCircle,
} from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

type Destination = {
  label: string;
  hint: string;
  icon: ComponentType<{ className?: string }>;
  id?: string;
  href?: string;
};

const groups: { heading: string; items: Destination[] }[] = [
  {
    heading: "On this page",
    items: [
      { label: "Work", hint: "Selected projects", icon: BriefcaseBusiness, id: "work" },
      { label: "Stack", hint: "Tools I reach for", icon: Layers3, id: "stack" },
      { label: "Activity", hint: "GitHub heatmap", icon: Activity, id: "activity" },
      { label: "Contact", hint: "Say hello", icon: Mail, id: "contact" },
    ],
  },
  {
    heading: "Elsewhere",
    items: [
      {
        label: "GitHub @goldstac",
        hint: "All repositories",
        icon: GithubIcon,
        href: "https://github.com/goldstac",
      },
      {
        label: "X @LIProductions_",
        hint: "DMs open",
        icon: MessageCircle,
        href: "https://x.com/LIProductions_",
      },
    ],
  },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function go(item: Destination) {
    setOpen(false);
    if (item.id) {
      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
    } else if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="hidden gap-2 text-muted-foreground sm:inline-flex"
        aria-label="Open command palette"
      >
        <CommandIcon className="size-3.5" />
        <CommandShortcut className="ml-0 text-[10px]">K</CommandShortcut>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen} title="Jump to" description="Find a section or link">
        <CommandInput placeholder="Search sections and links…" />
        <CommandList>
          <CommandEmpty>Nothing here.</CommandEmpty>
          {groups.map((group, index) => (
            <div key={group.heading}>
              {index > 0 && <CommandSeparator />}
              <CommandGroup heading={group.heading}>
                {group.items.map((item) => (
                  <CommandItem key={item.label} value={item.label} onSelect={() => go(item)}>
                    <item.icon className="size-4 text-muted-foreground" />
                    <span>{item.label}</span>
                    <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                      {item.hint}
                    </span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground opacity-0 transition-opacity data-selected:opacity-100" />
                  </CommandItem>
                ))}
              </CommandGroup>
            </div>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
