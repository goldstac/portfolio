"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DiscordIcon } from "@/components/discord-icon";
import { cn } from "@/lib/utils";

export interface DiscordServer {
  name: string;
  /** Invite link */
  href: string;
  /** Server icon; falls back to `letter` on `color` when absent */
  icon?: string;
  /** Shown on the circular icon when there is no server picture */
  letter?: string;
  /** Icon background */
  color?: string;
  members?: number;
  online?: number;
}

const ONLINE = "#23a559";

function formatCount(value: number) {
  return value >= 1000 ? `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K` : `${value}`;
}

/**
 * One compact line: the label, a chip per server, and a live count. Chips
 * invert to solid ink on hover while the arrow slides in.
 */
export function ServerRail({
  servers,
  label = "Discord servers I hang out in",
  className,
}: {
  servers: DiscordServer[];
  label?: string;
  className?: string;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-3", className)}>
      <span className="mono-label flex min-w-0 items-center gap-2">
        <DiscordIcon className="size-3.5" />
        {label}
      </span>

      <div className="flex flex-wrap items-center gap-2.5">
        {servers.map((server, index) => (
          <motion.a
            key={server.name}
            href={server.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${server.name} on Discord`}
            title={server.members !== undefined ? `${formatCount(server.members)} members` : undefined}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 0.4,
              delay: reduce ? 0 : index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex items-center gap-2.5 border border-foreground/20 py-1.5 pl-1.5 pr-2.5 transition-colors duration-200 hover:bg-foreground hover:text-background sm:pr-3"
          >
            <span className="relative block size-7 shrink-0">
              <span
                className="relative flex size-full items-center justify-center overflow-hidden rounded-full bg-muted text-[10px] font-medium text-white ring-1 ring-inset ring-foreground/25 transition-shadow duration-200 group-hover:ring-background/40"
                style={{
                  // Neutral bed so a blue logo never melts into a blue disc
                  backgroundColor: server.icon
                    ? "var(--muted)"
                    : (server.color ?? "var(--muted)"),
                }}
              >
                {server.icon ? (
                  <Image
                    src={server.icon}
                    alt={`${server.name} icon`}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                ) : (
                  (server.letter ?? server.name.charAt(0)).toUpperCase()
                )}
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-0 -right-0 size-2 rounded-full border border-background transition-colors duration-200 group-hover:border-foreground"
                style={{ backgroundColor: ONLINE }}
              />
            </span>

            <span className="max-w-[9.5rem] truncate text-[13px] font-medium tracking-[-0.01em] sm:max-w-none">
              {server.name}
            </span>

            {server.online !== undefined && (
              <span className="hidden items-center gap-1.5 font-mono text-[9px] tracking-[0.14em] text-muted-foreground transition-colors duration-200 group-hover:text-background/60 sm:flex">
                <span className="size-1.5 rounded-full" style={{ backgroundColor: ONLINE }} />
                {formatCount(server.online)}
              </span>
            )}

            <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-background" />
          </motion.a>
        ))}
      </div>

      <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
        <span className="size-1.5 rounded-full" style={{ backgroundColor: ONLINE }} />
        {servers.length} live
      </span>
    </div>
  );
}
