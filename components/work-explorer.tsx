"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Repository } from "@/lib/repositories";
import { cn } from "@/lib/utils";

export function WorkExplorer({ repos }: { repos: Repository[] }) {
  const years = useMemo(
    () => Array.from(new Set(repos.map((repo) => repo.year))).sort((a, b) => b - a),
    [repos],
  );

  const selected = useMemo(() => {
    const map = new Map<number, Repository[]>();
    for (const year of years) {
      const ranked = repos
        .filter((repo) => repo.year === year && repo.description)
        .sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name))
        .slice(0, 6);
      map.set(year, ranked);
    }
    return map;
  }, [repos, years]);

  const [expanded, setExpanded] = useState(false);

  return (
    <Tabs defaultValue={String(years[0])} className="gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-3">
        <TabsList variant="line" className="h-auto gap-6 rounded-none p-0">
          {years.map((year) => (
            <TabsTrigger
              key={year}
              value={String(year)}
              className="rounded-none px-0 font-mono text-xs tracking-[0.12em]"
            >
              {year}
            </TabsTrigger>
          ))}
        </TabsList>
        <a
          href="https://github.com/goldstac?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "text-muted-foreground",
          )}
        >
          All repositories <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      {years.map((year) => (
        <TabsContent key={year} value={String(year)} className="mt-0">
          <div className="divide-y divide-border/60">
            {(selected.get(year) ?? []).map((repo, index) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 py-4 transition-colors sm:gap-6"
              >
                <span className="pt-0.5 font-mono text-[11px] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium tracking-tight transition-colors group-hover:text-primary">
                      {repo.name}
                    </span>
                    {repo.stars > 0 && (
                      <Badge variant="secondary" className="gap-1 font-mono text-[10px]">
                        <Star className="size-2.5 fill-current" /> {repo.stars}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {repo.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-0.5">
                  <Badge variant="outline" className="hidden font-mono text-[10px] sm:inline-flex">
                    {repo.language ?? "misc"}
                  </Badge>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </a>
            ))}
          </div>
        </TabsContent>
      ))}

      <Collapsible open={expanded} onOpenChange={setExpanded} className="border-t border-border/60 pt-4">
        <CollapsibleTrigger
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "group gap-2 text-muted-foreground",
          )}
        >
          {expanded ? "Hide" : "Browse"} all {repos.length} repositories
          <ChevronDown className="size-3.5 transition-transform group-data-open:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4">
          <Card className="gap-0 p-0">
            <div className="max-h-[420px] overflow-y-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-card">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Repository
                    </TableHead>
                    <TableHead className="hidden font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:table-cell">
                      Language
                    </TableHead>
                    <TableHead className="text-right font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Stars
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {repos.map((repo) => (
                    <TableRow key={repo.name} className="hover:bg-muted/40">
                      <TableCell className="py-2">
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 font-mono text-xs hover:text-primary"
                        >
                          <span className="text-muted-foreground">{repo.name}</span>
                          {repo.description && (
                            <span className="hidden max-w-md truncate font-sans text-muted-foreground/70 lg:inline">
                              : {repo.description}
                            </span>
                          )}
                          <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                        </a>
                      </TableCell>
                      <TableCell className="hidden py-2 font-mono text-[11px] text-muted-foreground md:table-cell">
                        {repo.language ?? "misc"}
                      </TableCell>
                      <TableCell className="py-2 text-right font-mono text-[11px] tabular-nums text-muted-foreground">
                        {repo.stars}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </CollapsibleContent>
      </Collapsible>
    </Tabs>
  );
}
