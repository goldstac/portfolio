"use client";

import { type ComponentType } from "react";
import {
  Activity,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Mail,
  MessageCircle,
  UserRound,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { GithubIcon } from "@/components/github-icon";
import { rememberPosition } from "@/components/portfolio-link";
import { cn } from "@/lib/utils";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

type Destination = {
  label: string;
  hint?: string;
  icon: ComponentType<{ className?: string }>;
  id?: string;
  href?: string;
};

const groups: { heading: string; items: Destination[] }[] = [
  {
    heading: "On this page",
    items: [
      { label: "Work", hint: "Selected projects", icon: BriefcaseBusiness, id: "work" },
      { label: "About", hint: "Off-screen", icon: UserRound, id: "about" },
      { label: "Activity", hint: "GitHub heatmap", icon: Activity, id: "activity" },
      { label: "Friends", hint: "Cool friends", icon: Users, id: "friends" },
      { label: "Credits", hint: "Sticker artwork", icon: Award, href: "/credit" },
      { label: "Social", hint: "Say hello", icon: Mail, id: "contact" },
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
        icon: MessageCircle,
        href: "https://x.com/LIProductions_",
      },
    ],
  },
];

export default function PaletteDialog({ open, setOpen }: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const router = useRouter();

  function go(item: Destination) {
    setOpen(false);
    if (item.id) {
      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
    } else if (item.href) {
      if (item.href.startsWith("/")) {
        rememberPosition();
        router.push(item.href);
      } else {
        window.open(item.href, "_blank", "noopener,noreferrer");
      }
    }
  }

  return (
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
                  {item.hint && (
                    <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                      {item.hint}
                    </span>
                  )}
                  <ArrowUpRight
                    className={cn(
                      "size-3.5 text-muted-foreground opacity-0 transition-opacity data-selected:opacity-100",
                      !item.hint && "ml-auto",
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </div>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
