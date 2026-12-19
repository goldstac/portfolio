import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, AtSign, Link2, Star } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { type ContactChannelItem } from "@/components/ui/contact-channels";
import { ContactPanel } from "@/components/contact-panel";
import { Button } from "@/components/ui/button";
import { GitHubCalendar } from "@/components/ui/github-map";
import { TextReveal } from "@/components/motion/text-reveal";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { CommandPalette } from "@/components/command-palette";
import { ScrollProgress } from "@/components/scroll-progress";
import { WorkExplorer } from "@/components/work-explorer";
import { ChromaticTextReveal } from "@/components/motion/chromatic-text-reveal";
import { DaisyCat, HeartCat } from "trazo-stickers";
import {
  activeDayCount,
  busiestDayCount,
  contributionTotal,
  githubContributions,
  longestStreak,
  newRepositoryCount,
} from "@/lib/github-contributions";
import { repositories } from "@/lib/repositories";

const handle = "@LIProductions_";
const socialUrl = "https://x.com/LIProductions_";
const githubUrl = "https://github.com/goldstac";
const repoUrl = "https://github.com/goldstac/portfolio";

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

function SectionHeading({ title, note }: { title: string; note?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="text-4xl font-medium tracking-[-0.055em] sm:text-5xl">{title}</h2>
      {note && (
        <p className="max-w-sm text-[13px] leading-relaxed text-muted-foreground sm:text-right">
          {note}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  const portfolioStars =
    repositories.find((repo) => repo.name === "portfolio")?.stars ?? 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <ScrollProgress />
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="group flex min-w-0 items-baseline gap-2.5">
            <span className="text-[15px] font-medium tracking-[-0.02em]">luhaidan</span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-foreground sm:inline">
              li productions
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
            {[
              ["Work", "#work"],
              ["About", "#about"],
              ["Activity", "#activity"],
              ["Credits", "/credit"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="link-underline text-[13px] text-muted-foreground hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle
              variant="circle"
              start="top-right"
              iconClassName="size-4"
              className="size-8 rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            />
            <CommandPalette />
            <Button
              size="sm"
              variant="ghost"
              nativeButton={false}
              render={<a href={repoUrl} target="_blank" rel="noreferrer" />}
              aria-label={`GitHub repository, ${portfolioStars} ${portfolioStars === 1 ? "star" : "stars"}`}
              className="h-8 gap-1.5 rounded-full border border-border/70 px-2.5 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <GithubIcon className="size-4" />
              <span className="inline-flex items-center gap-1 font-mono text-[10px] tabular-nums">
                <Star className="size-3 fill-current" />
                {portfolioStars}
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="section-anchor border-b border-border/70">
          <div className="relative mx-auto max-w-[1180px] px-5 pb-12 pt-20 sm:px-8 sm:pb-14 sm:pt-28">
            <div className="flex flex-wrap items-center gap-3">
              <span className="relative flex size-2 items-center justify-center">
                <span className="absolute inline-flex size-2 animate-ping rounded-full bg-primary opacity-35 motion-reduce:hidden" />
                <span className="relative size-1.5 rounded-full bg-primary" />
              </span>
              <span className="text-sm font-medium tracking-[-0.02em]">
                Hello, I&apos;m Luhaidan Ibraheem 👋
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                online as li productions
              </span>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[9%] top-[42%] hidden items-end gap-2 md:flex"
            >
              <HeartCat size={72} rotate={-10} />
              <DaisyCat size={78} rotate={7} />
            </div>

            <h1 className="mt-8 max-w-[14ch] text-[clamp(2.55rem,8.4vw,7rem)] font-medium leading-[0.92] tracking-[-0.065em]">
              <TextReveal
                as="span"
                text="Small software,"
                className="block"
                stagger={0.07}
                blur={6}
                yOffset="20%"
              />
              <span className="block">
                <TextReveal
                  as="span"
                  text="built"
                  className="inline-block"
                  delay={0.38}
                  stagger={0.07}
                  blur={6}
                  yOffset="20%"
                />
                <TextReveal
                  as="span"
                  text="well."
                  className="ml-[0.16em] inline-block font-display italic tracking-[-0.03em] text-primary"
                  delay={0.52}
                  stagger={0.07}
                  blur={6}
                  yOffset="20%"
                />
              </span>
            </h1>

            <div className="@container mt-6 flex">
              <ChromaticTextReveal
                prefix="Built to feel"
                words={["fast.", "obvious.", "alive."]}
                startOnView={false}
                className="font-medium tracking-[-0.04em] [font-size:clamp(1.2rem,6cqw,2rem)]"
              />
            </div>

            <p className="mt-7 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              I make random things on the internet. Most of them end up on GitHub.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<a href="#work" />}
                className="h-11 rounded-full px-5 text-[13px]"
              >
                See the work <ArrowUpRight className="size-4" />
              </Button>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground"
              >
                github.com/goldstac
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="section-anchor mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
          <SectionHeading
            title="Work"
            note="2 of my best work"
          />
          <WorkExplorer repos={repositories} />
        </section>

        <section id="about" className="section-anchor border-y border-border/70">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1fr] lg:gap-16 lg:py-24">
            <figure className="group min-w-0 max-w-[440px] lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src="/portrait.png"
                  alt="Luhaidan Ibraheem"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center grayscale-[0.18] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.015] group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/10" />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                <span>Off-screen</span>
                <span>fig. 01</span>
              </figcaption>
            </figure>

            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
                Hi, I&apos;m <span className="font-display italic text-primary">Luhaidan</span>.
              </h2>
              <div className="mt-6 max-w-lg space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  I build for the web and the systems underneath it. I like software that does
                  one thing well, loads fast, and feels obvious to use.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="activity" className="section-anchor border-y border-border/70">
          <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
            <SectionHeading
              title="Last 12 months"
              note={
                <>
                  {contributionTotal.toLocaleString()} contributions and {newRepositoryCount} new
                  repositories in the last year on{" "}
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-foreground"
                  >
                    @goldstac
                  </a>
                  .
                </>
              }
            />

            <div className="mb-7 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              <span>
                <strong className="mr-1.5 font-medium text-foreground">{activeDayCount}</strong>
                active days
              </span>
              <span>
                <strong className="mr-1.5 font-medium text-foreground">{longestStreak}</strong>
                day streak
              </span>
              <span>
                <strong className="mr-1.5 font-medium text-foreground">{busiestDayCount}</strong>
                best day
              </span>
              <span className="ml-auto hidden sm:inline">Nov 2025 to Nov 2026</span>
            </div>

            <div className="border-y border-border/70 py-6">
              <GitHubCalendar data={githubContributions} minWeeks={53} showCounts={false} />
            </div>
          </div>
        </section>

        <section id="contact" className="section-anchor mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-[clamp(2.7rem,6.5vw,5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
                Find me
                <br />
                <span className="font-display italic text-primary">elsewhere.</span>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                I like talking about software, tools, and ideas. DMs on X are the fastest way to
                reach me. Press h or g to copy a handle or link.
              </p>
              <div className="mt-7">
                <Button
                  size="lg"
                  nativeButton={false}
                  render={<a href={socialUrl} target="_blank" rel="noreferrer" />}
                  className="h-11 rounded-full px-5 text-[13px]"
                >
                  Say hello <ArrowUpRight className="size-4" />
                </Button>
              </div>
            </div>

            <div className="lg:pt-8">
              <ContactPanel channels={channels} />
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-foreground text-background">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-28 font-display text-[28rem] leading-none text-primary/20"
          >
            “
          </span>
          <div className="relative mx-auto grid max-w-[1180px] gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.25fr_1fr] lg:gap-16">
            <div className="pt-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/55">
                Words to keep
              </span>
              <span className="mt-3 block h-px w-10 bg-primary" />
            </div>
            <div>
              <blockquote className="max-w-[19ch] font-display text-[clamp(2.5rem,6.4vw,5.5rem)] italic leading-[0.98] tracking-[-0.035em]">
                “I have never regretted my silence, as for my speech I’ve regretted it many times.”
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <span className="h-px w-8 bg-primary" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-background/65">
                    Umar ibn al-Khattab
                  </span>
                  <span lang="ar" dir="rtl" className="mt-1 block w-fit font-serif text-xl">
                    عُمَرُ بْنُ الْخَطَّابِ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-12">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <a href="#top" className="text-xl font-medium tracking-[-0.04em]">
                li productions
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                Random things on the internet.
              </p>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-muted-foreground">
              <Link href="/credit" className="transition-colors hover:text-foreground">
                Credits
              </Link>
              <a href={socialUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
                X ↗
              </a>
              <a href={githubUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
                GitHub ↗
              </a>
              <a href="#top" className="transition-colors hover:text-foreground">
                Back to top ↑
              </a>
            </nav>
          </div>
          <div className="mt-9 flex flex-col gap-2 border-t border-border/70 pt-5 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Luhaidan Ibraheem</span>
            <span>Made with curiosity</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
