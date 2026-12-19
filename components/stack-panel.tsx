const groups = [
  {
    label: "Languages",
    note: "The ones I actually reach for.",
    items: ["TypeScript", "Go", "Python", "Rust", "C", "C++", "Lua", "Zig", "Odin", "Assembly"],
  },
  {
    label: "Web",
    note: "Interfaces, data, and the bits in between.",
    items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Svelte", "Node.js", "Prisma", "Postgres"],
  },
  {
    label: "Systems",
    note: "Where most of the experiments happen.",
    items: ["Linux", "Arch", "Hyprland", "Neovim", "Docker", "Bubble Tea", "Nasm", "Waybar"],
  },
  {
    label: "Workflow",
    note: "Small tools, repeated a lot.",
    items: ["Git", "GitHub", "npm", "Neovim", "tmux", "curl"],
  },
];

export function StackPanel() {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((group, index) => (
        <div key={group.label}>
          <div className="flex items-baseline gap-2.5 border-t border-border/70 pt-3">
            <span className="font-mono text-[9px] tracking-[0.14em] text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mono-label text-foreground">{group.label}</h3>
          </div>
          <ul className="mt-4 space-y-1.5">
            {group.items.map((item) => (
              <li
                key={item}
                className="text-[13px] leading-relaxed text-muted-foreground transition-colors hover:text-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[22ch] text-[11px] leading-relaxed text-muted-foreground/70">
            {group.note}
          </p>
        </div>
      ))}
    </div>
  );
}
