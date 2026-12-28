import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { XIcon } from "@/components/x-icon";
import { type ContactChannelItem } from "@/components/ui/contact-channels";
import { ContactPanel } from "@/components/contact-panel";
import { ServerRail, type DiscordServer } from "@/components/server-rail";
import { Button } from "@/components/ui/button";
import { GitHubCalendar } from "@/components/ui/github-map";
import { TextReveal } from "@/components/motion/text-reveal";
import { QuoteReveal } from "@/components/motion/quote-reveal";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { CommandPalette } from "@/components/command-palette";
import { ScrollProgress } from "@/components/scroll-progress";
import { WorkExplorer } from "@/components/work-explorer";
import { Friends } from "@/components/friends";
import { ChromaticTextReveal } from "@/components/motion/chromatic-text-reveal";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { Parallax } from "@/components/motion/parallax";
import { Counter } from "@/components/motion/counter";
import { TiltCard } from "@/components/motion/tilt-card";
import { Marquee } from "@/components/marquee";
import { Stamp } from "@/components/stamp";
import { BowtieCat, CheeringCat, DaisyCat, HeartCat, HuggingCats } from "trazo-stickers";
import { githubContributions } from "@/lib/github-contributions";
import { repositories } from "@/lib/repositories";

const handle = "@LIProductions_";
const socialUrl = "https://x.com/LIProductions_";
const githubUrl = "https://github.com/goldstac";
const repoUrl = "https://github.com/goldstac/portfolio";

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
];

/** Discord servers I'm active in — swap the names and invites freely. */
const servers: DiscordServer[] = [
  {
    name: "DevHub",
    href: "https://discord.gg/tMUyV65ebM",
    icon: "https://cdn.discordapp.com/icons/1429026875946172459/179eac980db967cff2f83f66b6e09912.png?size=128",
    color: "#5865F2",
    members: 759,
    online: 127,
  },
  {
    name: "The CodeVerse Hub",
    href: "https://discord.gg/3xKFvKhuGR",
    icon: "https://cdn.discordapp.com/icons/1263067254153805905/ab8d33f7b7518646dc381df855581ace.png?size=128",
    color: "#5865F2",
    members: 2425,
    online: 300,
  },
];

const sections = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Activity", "#activity"],
  ["Friends", "#friends"],
  ["Credits", "/credit"],
  ["Social", "#contact"],
] as const;

function SectionHeading({ title, note, sticker }: { title: string; note?: ReactNode; sticker?: ReactNode }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 border-b-2 border-foreground/85 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="text-[clamp(2.1rem,5vw,3.4rem)] font-medium leading-[0.95] tracking-[-0.055em]">
        {title}
        {sticker ? (
          <span aria-hidden="true" className="ml-3 inline-block align-middle">
            {sticker}
          </span>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 92 24" className="ml-4 inline-block w-[1.55em] align-middle text-primary">
            <path
              className="ink-wave"
              d="M2 18 Q13 -8 24 12 T46 12 T68 12 T90 6"
              pathLength="1"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </h2>
      {note && (
        <p className="max-w-sm font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground sm:text-right">
          {note}
        </p>
      )}
    </Reveal>
  );
}

/** Primary call to action: square, ink-bordered, with a hard shadow that
    collapses toward the button on hover. Magnetic on pointer devices. */
function BrutButton({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <Magnetic>
      <Button
        size="lg"
        nativeButton={false}
        render={
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          />
        }
        className="h-12 rounded-none border-2 border-foreground px-6 font-mono text-[11px] uppercase tracking-[0.16em] shadow-[6px_6px_0_0_var(--foreground)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_var(--foreground)] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_var(--foreground)]"
      >
        {children}
      </Button>
    </Magnetic>
  );
}

export default function Home() {
  const portfolioStars =
    repositories.find((repo) => repo.name === "portfolio")?.stars ?? 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b-2 border-foreground/85 bg-background/90 backdrop-blur-md">
        <ScrollProgress />
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="group flex min-w-0 items-baseline gap-2.5">
            <span className="text-[15px] font-semibold tracking-[-0.02em]">luhaidan</span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-primary sm:inline">
              li productions
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
            {sections.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="border-2 border-transparent px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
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
              className="size-8 rounded-none border-2 border-foreground/20 text-muted-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            />
            <CommandPalette />
            <Button
              size="sm"
              variant="ghost"
              nativeButton={false}
              render={<a href={repoUrl} target="_blank" rel="noreferrer" />}
              aria-label={`GitHub repository, ${portfolioStars} ${portfolioStars === 1 ? "star" : "stars"}`}
              className="h-8 gap-1.5 rounded-none border-2 border-foreground/20 px-2.5 text-muted-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <GithubIcon className="size-4" />
              <span className="inline-flex items-center gap-1 font-mono text-[10px] tabular-nums">
                <Star className="size-3 fill-current" />
                <Counter value={portfolioStars} duration={0.9} />
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="section-anchor border-b-2 border-foreground/85">
          <div className="relative mx-auto max-w-[1180px] px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
            <div
              aria-hidden="true"
              className="blueprint-bg pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
            />

            <div className="relative flex flex-wrap items-start justify-between gap-6">
              <Reveal className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-3 border-2 border-foreground bg-card py-1 pl-1 pr-3.5">
                  <svg aria-hidden="true" viewBox="0 0 40 40" className="ink-sun size-9 shrink-0 text-primary">
                    {Array.from({ length: 8 }, (_, i) => (
                      <path key={i} d="M20 2v36" stroke="currentColor" strokeWidth="4" transform={`rotate(${i * 22.5} 20 20)`} />
                    ))}
                  </svg>
                  <span className="text-sm font-medium tracking-[-0.02em]">
                    Hello, I&apos;m Luhaidan Ibraheem 👋
                  </span>
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  online as li productions
                </span>
              </Reveal>
              <Reveal delay={0.5} className="hidden lg:block">
                <Stamp className="text-foreground/80" />
              </Reveal>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[9%] top-[46%] hidden items-end gap-2 lg:flex"
            >
              <div className="cat-orbit absolute inset-x-[-32%] inset-y-[-15%] -rotate-12 rounded-[50%] border border-foreground/30">
                <span className="absolute size-3 rounded-full bg-primary" />
                <span className="absolute size-2 rounded-full bg-foreground" />
              </div>
              <Parallax offset={14}>
                <HeartCat size={72} rotate={-10} />
              </Parallax>
              <Parallax offset={24}>
                <DaisyCat size={78} rotate={7} />
              </Parallax>
            </div>

            <h1 className="relative mt-10 max-w-[14ch] text-[clamp(2.75rem,9.5vw,7.75rem)] font-medium leading-[0.9] tracking-[-0.065em]">
              <TextReveal
                as="span"
                text="Small software,"
                className="block"
                stagger={0.07}
                blur={2}
                yOffset="20%"
              />
              <span className="block">
                <TextReveal
                  as="span"
                  text="built"
                  className="inline-block"
                  delay={0.16}
                  stagger={0.07}
                  blur={2}
                  yOffset="20%"
                />
                <TextReveal
                  as="span"
                  text="well."
                  className="ml-[0.16em] inline-block font-display italic tracking-[-0.03em] text-primary"
                  delay={0.26}
                  stagger={0.07}
                  blur={2}
                  yOffset="20%"
                />
              </span>
            </h1>

            <div className="@container relative mt-7 flex">
              <ChromaticTextReveal
                prefix="Built to feel"
                words={["fast.", "obvious.", "alive."]}
                startOnView={false}
                className="font-medium tracking-[-0.04em] [font-size:clamp(1.3rem,6.5cqw,2.4rem)]"
              />
            </div>

            <Reveal delay={0.15} className="relative">
              <p className="mt-7 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                I make random things on the internet. Most of them end up on GitHub.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <BrutButton href="#work">
                  See the work <ArrowUpRight className="size-4" />
                </BrutButton>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
                >
                  github.com/goldstac
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <nav
            aria-label="Sections"
            className="grid grid-cols-3 gap-px border-t-2 border-foreground/85 bg-border md:hidden"
          >
            {sections.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="bg-secondary py-4 text-center font-mono text-[11px] uppercase tracking-widest transition-colors active:bg-foreground active:text-background"
              >
                {label}
              </a>
            ))}
          </nav>
        </section>

        <section id="work" className="section-anchor mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
          <SectionHeading title="Work" note="Selected projects" />
          <WorkExplorer repos={repositories} />
        </section>

        <section id="about" className="section-anchor border-y-2 border-foreground/85">
          <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1fr] lg:gap-16 lg:py-24">
            <Reveal>
              <TiltCard className="max-w-[440px] lg:max-w-none" max={4}>
                <figure className="group min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden border-2 border-foreground bg-muted shadow-[10px_10px_0_0_var(--foreground)] transition-shadow duration-300 group-hover:shadow-[14px_14px_0_0_var(--foreground)]">
                    <Image
                      src="/portrait.png"
                      alt="Luhaidan Ibraheem"
                      fill
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="object-cover object-center grayscale-[0.18] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.015] group-hover:grayscale-0"
                    />
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 motion-safe:transition-transform motion-safe:group-hover:-rotate-6">
                      <BowtieCat size={80} rotate={-9} />
                    </span>
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span>Off-screen</span>
                    <span>fig. 01</span>
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.12} className="flex flex-col justify-center">
              <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.05em]">
                Hi, I&apos;m <span className="ink-signature relative inline-block font-display italic text-primary">Luhaidan</span>.
              </h2>
              <div className="mt-6 max-w-lg space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  I build for the web and the systems underneath it. I like software that does
                  one thing well, loads fast, and feels obvious to use.
                </p>
              </div>
              <div className="mt-8 w-fit border-2 border-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                one thing · done well
              </div>
            </Reveal>
          </div>
        </section>

        <section id="activity" className="section-anchor border-b-2 border-foreground/85">
          <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
            <GitHubCalendar data={githubContributions} minWeeks={53} showCounts={false} />
          </div>
        </section>

        <section id="friends" className="section-anchor mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
          <SectionHeading
            title="Cool friends"
            note="People worth following."
            sticker={<HuggingCats size={58} rotate={6} />}
          />
          <Friends />
        </section>

        <section
          id="contact"
          className="section-anchor border-t-2 border-foreground/85 bg-secondary/50"
        >
          <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <Reveal>
                  <h2 className="text-[clamp(2.7rem,7vw,5.5rem)] font-medium leading-[0.93] tracking-[-0.055em]">
                    Find me
                    <br />
                    <span className="font-display italic text-primary">elsewhere.</span>
                  </h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                    I like talking about software, tools, and ideas.
                  </p>
                  <div className="mt-8 flex items-center gap-5">
                    <BrutButton href={socialUrl} external>
                      Say hello <ArrowUpRight className="size-4" />
                    </BrutButton>
                    <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:hover:rotate-12">
                      <CheeringCat size={64} rotate={9} />
                    </span>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.15} className="lg:pt-8">
                <ContactPanel channels={channels} />
              </Reveal>
            </div>

            <ServerRail servers={servers} className="mt-12" />
          </div>
        </section>

        <section className="relative isolate overflow-hidden border-y-2 border-foreground bg-foreground text-background">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-28 font-display text-[28rem] leading-none text-primary/25"
          >
            “
          </span>
          <div className="relative mx-auto grid max-w-[1180px] gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.25fr_1fr] lg:gap-16">
            <div className="pt-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/55">
                Words to keep
              </span>
              <span className="mt-3 block h-1 w-12 bg-primary" />
            </div>
            <div>
              <blockquote className="max-w-[19ch] font-display text-[clamp(2.5rem,6.4vw,5.5rem)] italic leading-[0.98] tracking-[-0.035em]">
                <QuoteReveal text="“I have never regretted my silence, as for my speech I’ve regretted it many times.”" />
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <span className="h-1 w-10 bg-primary" />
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

      <footer className="border-t-0">
        <Marquee
          items={["li productions", "random things on the internet", "made with curiosity", "see you around"]}
          reverse
          duration={75}
          separator="★"
          className="border-b-2 border-foreground/85 bg-primary/10 py-4 font-display text-[clamp(1.4rem,3.5vw,2.4rem)] italic tracking-[-0.03em] text-foreground/90"
        />
        <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <a href="#top" className="text-2xl font-medium tracking-[-0.04em]">
                li productions
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                Random things on the internet.
              </p>
            </Reveal>
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              <Link href="/credit" className="border-b-2 border-transparent pb-0.5 transition-colors hover:border-primary hover:text-foreground">
                Credits
              </Link>
              <a href={socialUrl} target="_blank" rel="noreferrer" className="border-b-2 border-transparent pb-0.5 transition-colors hover:border-primary hover:text-foreground">
                X ↗
              </a>
              <a href={githubUrl} target="_blank" rel="noreferrer" className="border-b-2 border-transparent pb-0.5 transition-colors hover:border-primary hover:text-foreground">
                GitHub ↗
              </a>
              <a href="#top" className="border-b-2 border-transparent pb-0.5 transition-colors hover:border-primary hover:text-foreground">
                Back to top ↑
              </a>
            </nav>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t-2 border-foreground/85 pt-5 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Luhaidan Ibraheem</span>
            <span>Made with curiosity</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
