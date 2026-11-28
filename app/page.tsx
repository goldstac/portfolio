import type { ReactNode } from "react";
import { ArrowUpRight, AtSign, Link2, MapPin } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { ContactChannels, type ContactChannelItem } from "@/components/ui/contact-channels";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { GitHubCalendar } from "@/components/ui/github-map";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { TextReveal } from "@/components/motion/text-reveal";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { CommandPalette } from "@/components/command-palette";
import { LocalClock } from "@/components/local-clock";
import { ScrollProgress } from "@/components/scroll-progress";
import { StackPanel } from "@/components/stack-panel";
import { WorkExplorer } from "@/components/work-explorer";
import {
  contributionTotal,
  githubContributions,
  newRepositoryCount,
} from "@/lib/github-contributions";
import { repositoryCount, repositories } from "@/lib/repositories";
import { cn } from "@/lib/utils";

const handle = "@LIProductions_";
const socialUrl = "https://x.com/LIProductions_";
const githubUrl = "https://github.com/goldstac";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L5.9 22H2.8l7.3-8.4L1.8 2h6.5l4.4 5.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
    </svg>
  );
}

const channels: ContactChannelItem[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@goldstac",
    href: githubUrl,
    action: "external",
    tooltip: "Open GitHub profile",
    icon: <GithubIcon className="size-4" />,
  },
  {
    id: "x",
    platform: "X",
    handle: handle,
    href: socialUrl,
    action: "external",
    tooltip: "Open X profile",
    icon: <XIcon className="size-4" />,
  },
  {
    id: "handle",
    platform: "Handle",
    handle: handle,
    action: "copy",
    copyValue: handle,
    tooltip: "Copy handle",
    shortcutKey: "h",
    icon: <AtSign className="size-4" />,
  },
  {
    id: "profile",
    platform: "Profile link",
    handle: "github.com/goldstac",
    action: "copy",
    copyValue: githubUrl,
    tooltip: "Copy profile link",
    shortcutKey: "g",
    icon: <Link2 className="size-4" />,
  },
];

function SectionHeading({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-9 flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-primary">{index}</span>
          <span className="mono-label">{label}</span>
        </div>
        <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">{title}</h2>
      </div>
      {children && (
        <div className="max-w-md text-sm leading-relaxed text-muted-foreground">{children}</div>
      )}
    </div>
  );
}

export default function Home() {
  const stats = [
    { label: "Public repos", count: repositoryCount, detail: "On @goldstac" },
    {
      label: "Contributions",
      count: contributionTotal,
      detail: "GitHub, last 12 months",
    },
    {
      label: "New repos",
      count: newRepositoryCount,
      detail: "Created in the last 12 months",
    },
    { label: "Followers", count: 18, detail: "github.com/goldstac · 27 Nov 2026" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <ScrollProgress />
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="group flex min-w-0 items-center gap-2.5">
            <Avatar size="sm" className="rounded-md">
              <AvatarFallback className="rounded-md bg-primary font-mono text-[11px] font-semibold text-primary-foreground">
                li
              </AvatarFallback>
            </Avatar>
            <span className="truncate text-sm font-medium tracking-tight">
              li productions{" "}
              <span className="font-mono text-[11px] font-normal text-muted-foreground">
                / portfolio
              </span>
            </span>
          </a>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href="#work" className="px-2.5 text-sm text-muted-foreground">
                  Work
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#stack" className="px-2.5 text-sm text-muted-foreground">
                  Stack
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  href="#activity"
                  className="px-2.5 text-sm text-muted-foreground"
                >
                  Activity
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  href="#contact"
                  className="px-2.5 text-sm text-muted-foreground"
                >
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <ThemeToggle
              variant="circle"
              start="top-right"
              iconClassName="size-4"
              className="size-8 rounded-md border border-border/70 text-muted-foreground transition-colors hover:border-border hover:text-foreground"
            />
            <CommandPalette />
            <Button
              size="sm"
              variant="ghost"
              nativeButton={false}
              render={<a href="https://github.com/goldstac" target="_blank" rel="noreferrer" />}
              aria-label="GitHub profile"
            >
              <GithubIcon className="size-4" />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight className="size-3 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="section-anchor border-b border-border/60">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="mono-label">Luhaidan Ibraheem / li productions</span>
            </div>

            <TextReveal
              as="h1"
              text="Small software, built well."
              className="mt-8 max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.06em]"
              stagger={0.07}
              blur={6}
              yOffset="18%"
            />

            <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Full-stack developer shipping web apps, tools, and experiments in public. Real
              repos, real numbers, no sales pitch.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-2.5">
              <Button size="lg" nativeButton={false} render={<a href="#work" />}>
                See the work <ArrowUpRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={
                  <a href="https://github.com/goldstac" target="_blank" rel="noreferrer" />
                }
              >
                <GithubIcon className="size-4" /> @goldstac
              </Button>
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-5 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" /> Remote · UTC+4
              </span>
              <LocalClock />
              <Badge variant="secondary" className="gap-1.5 font-sans font-normal">
                <span className="size-1.5 rounded-full bg-primary" /> Building in public
              </Badge>
            </div>
          </div>
        </section>

        <section className="border-b border-border/60">
          <div className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "py-6 sm:py-7",
                  index < 2 && "border-b border-border/60 lg:border-b-0",
                  index % 2 === 1 && "border-l border-border/60",
                  index > 0 && "lg:border-l",
                  index % 2 === 0 ? "pr-5" : "pl-5",
                )}
              >
                <Tooltip>
                  <TooltipTrigger className="flex w-full cursor-help flex-col items-start gap-1 text-left">
                    <span className="mono-label">{stat.label}</span>
                    <span className="text-2xl font-medium tracking-tight tabular-nums sm:text-3xl">
                      <AnimatedNumber value={stat.count} />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{stat.detail}</TooltipContent>
                </Tooltip>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading index="01" label="Selected work" title="Things I've shipped.">
            Real repositories from @goldstac, grouped by the year they started. The rest are one
            click away.
          </SectionHeading>
          <WorkExplorer repos={repositories} />
        </section>

        <Separator className="max-w-6xl mx-auto" />

        <section id="stack" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading index="02" label="Toolbox" title="Tools I reach for.">
            Less list, more habit. These are the things that keep showing up in the repos above.
          </SectionHeading>
          <StackPanel />
        </section>

        <Separator className="max-w-6xl mx-auto" />

        <section id="activity" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading index="03" label="GitHub activity" title="A year of showing up.">
            {contributionTotal.toLocaleString()} contributions and {newRepositoryCount} new
            repositories in the last year on{" "}
            <a
              href="https://github.com/goldstac"
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary"
            >
              @goldstac
            </a>
            .
          </SectionHeading>
          <div className="overflow-hidden rounded-xl border border-border/60 bg-card/60 p-4 sm:p-5">
            <GitHubCalendar data={githubContributions} minWeeks={53} showCounts={false} />
          </div>
        </section>

        <Separator className="max-w-6xl mx-auto" />

        <section id="contact" className="section-anchor mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8">
          <div className="border-t border-border/60 pt-10">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-primary">04</span>
              <span className="mono-label">Contact</span>
            </div>
            <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
              Have something worth building?
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Open to interesting projects, collaborations, and good conversations about
              software. DMs on X are the fastest way in. Press h or g to copy a handle or link.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Button
                size="lg"
                nativeButton={false}
                render={<a href={socialUrl} target="_blank" rel="noreferrer" />}
              >
                Say hello <ArrowUpRight className="size-4" />
              </Button>
            </div>
            <ContactChannels items={channels} columns={2} className="mt-10" />
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 font-mono text-[11px] text-muted-foreground sm:px-8">
          <span>© 2026 Luhaidan Ibraheem · li productions</span>
          <div className="flex items-center gap-5">
            <a href="#top" className="transition-colors hover:text-foreground">
              Back to top ↑
            </a>
            <a
              href="https://github.com/goldstac"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
