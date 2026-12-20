"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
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
}

/**
 * A Discord-style server strip for the footer: circular icons with a pill
 * that grows under the hovered one and a tooltip that names the server.
 */
export function ServerRail({ servers, className }: { servers: DiscordServer[]; className?: string }) {
  const reduce = useReducedMotion() ?? false;

  return (
    <ul className={cn("flex flex-wrap items-start gap-5", className)}>
      {servers.map((server, index) => (
        <li key={server.name} className="relative">
          <motion.a
            href={server.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${server.name} on Discord`}
            initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 0.5,
              delay: reduce ? 0 : index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex w-12 flex-col items-center gap-2.5 sm:w-14"
          >
            {/* tooltip, Discord style */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded border border-border/70 bg-card px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-foreground opacity-0 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.6)] transition-opacity duration-200 group-hover:opacity-100"
            >
              {server.name}
            </span>

            <span
              className="relative flex size-11 items-center justify-center overflow-hidden rounded-full text-sm font-medium tracking-[-0.02em] text-white shadow-[0_3px_12px_-6px_rgba(0,0,0,0.5)] ring-1 ring-inset ring-foreground/30 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.55)] group-hover:ring-2 group-hover:ring-primary sm:size-14"
              style={{
                // Neutral bed so a blue logo never melts into a blue disc
                backgroundColor: server.icon ? "var(--muted)" : (server.color ?? "var(--muted)"),
              }}
            >
              {server.icon ? (
                <Image
                  src={server.icon}
                  alt={`${server.name} icon`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              ) : (
                (server.letter ?? server.name.charAt(0)).toUpperCase()
              )}
            </span>

            {/* the pill: grows under whatever you point at */}
            <span
              aria-hidden="true"
              className="h-1 w-2 rounded-full bg-primary opacity-0 transition-all duration-300 group-hover:w-6 group-hover:opacity-100"
            />
          </motion.a>
        </li>
      ))}
    </ul>
  );
}
