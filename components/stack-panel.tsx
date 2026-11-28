"use client";

import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const groups = [
  {
    value: "languages",
    label: "Languages",
    note: "The ones I actually reach for.",
    items: ["TypeScript", "JavaScript", "Python", "Go", "Rust", "C++", "C", "Lua", "Zig", "Odin", "Assembly"],
  },
  {
    value: "web",
    label: "Web",
    note: "Interfaces, data, and the bits in between.",
    items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Svelte", "Node.js", "Prisma", "Postgres"],
  },
  {
    value: "systems",
    label: "Systems",
    note: "Where most of the experiments happen.",
    items: ["Linux", "Arch", "Hyprland", "Neovim", "Docker", "Bubble Tea", "Nasm", "Waybar"],
  },
  {
    value: "workflow",
    label: "Workflow",
    note: "Small tools, repeated a lot.",
    items: ["Git", "GitHub", "npm", "Neovim", "tmux", "curl"],
  },
];

export function StackPanel() {
  return (
    <Tabs defaultValue="languages" className="gap-5">
      <TabsList variant="line" className="h-auto flex-wrap gap-5 rounded-none p-0">
        {groups.map((group) => (
          <TabsTrigger
            key={group.value}
            value={group.value}
            className="rounded-none px-0 font-mono text-[11px] uppercase tracking-[0.12em]"
          >
            {group.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {groups.map((group) => (
        <TabsContent key={group.value} value={group.value} className="mt-0">
          <p className="mb-4 text-sm text-muted-foreground">{group.note}</p>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <Badge
                key={item}
                variant="outline"
                className="border-border/70 px-3 py-1 font-mono text-[11px] font-normal"
              >
                {item}
              </Badge>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
