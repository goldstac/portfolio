import { ArrowUpRight } from "lucide-react";
import type { Repository } from "@/lib/repositories";

const SELECTED_REPOS = ["quran", "talon-apex-simulation"];

export function WorkExplorer({ repos }: { repos: Repository[] }) {
  const selected = SELECTED_REPOS.map((name) =>
    repos.find((repo) => repo.name === name),
  ).filter((repo): repo is Repository => Boolean(repo));

  return (
    <div>
      {selected.map((repo, index) => (
        <a
          key={repo.name}
          href={repo.url}
          target="_blank"
          rel="noreferrer"
          className="group grid grid-cols-[2rem_1fr_auto] items-start gap-3 border-b border-border/60 py-4 transition-colors hover:border-foreground/30 sm:grid-cols-[2.75rem_1fr_1.5rem] sm:gap-4 sm:py-5"
        >
          <span className="pt-1.5 font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="min-w-0 text-[17px] font-medium tracking-[-0.02em] transition-colors group-hover:text-primary sm:text-lg">
            {repo.name}
          </span>

          <ArrowUpRight className="mt-1.5 size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </a>
      ))}
    </div>
  );
}
