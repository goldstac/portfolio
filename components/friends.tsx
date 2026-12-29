"use client";

import { useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/motion/text-reveal";
import { XIcon } from "@/components/x-icon";
import { useHoverBounds } from "@/components/motion/use-hover-bounds";
import { cn } from "@/lib/utils";

export interface Friend {
  /** X handle without the @ */
  handle: string;
}

const FRIENDS: Friend[] = [
  { handle: "MokshGoyal007" },
  { handle: "calebephrem" },
  { handle: "AdiKodez" },
  { handle: "radiumcoders" },
  { handle: "youngcoder45" },
  { handle: "skullvension" },
];

/** Loose enough to drift, tight enough to settle before the next move. */
const TILT_SPRING = { stiffness: 150, damping: 18 };

function FriendAvatar({ handle }: { handle: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-base uppercase tracking-[0.06em] text-muted-foreground ring-1 ring-inset ring-border/70 transition-colors duration-300 group-hover:bg-card group-hover:text-primary"
      >
        {handle.slice(0, 2)}
      </span>
    );
  }

  return (
    <span className="relative z-10 block size-16 shrink-0 overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/70 transition-[box-shadow,transform] duration-500 ease-out motion-safe:group-hover:scale-[1.06] group-hover:ring-2 group-hover:ring-primary">
      <Image
        src={`/api/pfp/${handle}`}
        alt={`${handle} on X`}
        width={64}
        height={64}
        className="size-full object-cover"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

function FriendCard({
  handle,
  index,
  reduce,
}: {
  handle: string;
  index: number;
  reduce: boolean;
}) {
  const [entered, setEntered] = useState(false);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [9, -9]), TILT_SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-11, 11]), TILT_SPRING);

  const bounds = useHoverBounds();

  function onMove(event: ReactPointerEvent<HTMLDivElement>) {
    // Touch drags scroll the page; only a real cursor should tip the card.
    if (event.pointerType !== "mouse") return;
    const rect = bounds.measure(event.currentTarget);
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    px.set(x / rect.width);
    py.set(y / rect.height);
    event.currentTarget.style.setProperty("--spot-x", `${x}px`);
    event.currentTarget.style.setProperty("--spot-y", `${y}px`);
  }

  function onLeave() {
    bounds.reset();
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.a
      href={`https://x.com/${handle}`}
      target="_blank"
      rel="noreferrer"
      initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      whileHover={reduce ? undefined : { y: -8 }}
      onViewportEnter={() => setEntered(true)}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 0.6,
        delay: reduce ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group block h-full"
    >
      <div className="h-full [perspective:1000px]">
        <motion.div
          style={reduce ? undefined : { rotateX, rotateY }}
          onPointerMove={reduce ? undefined : onMove}
          onPointerLeave={reduce ? undefined : onLeave}
          className="relative h-full overflow-hidden border border-border/70 bg-card/40 p-5 transition-colors duration-300 group-hover:border-foreground/30 group-hover:bg-card sm:p-6"
        >
          {/* persimmon spotlight that tracks the cursor */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(340px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_oklab,var(--primary)_22%,transparent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* one sheet of light sweeping across the card */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-all duration-1000 ease-out motion-safe:group-hover:translate-x-[420%] motion-safe:group-hover:opacity-100"
          />

          <div className="relative flex items-start justify-between gap-4">
            <span className="relative inline-flex">
              {/* dashed orbit with a lit dot: swings around while hovered */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -inset-3 rounded-full border border-dashed border-border/60 transition-colors duration-500 group-hover:border-primary/60",
                  !reduce && "friend-orbit",
                )}
              >
                <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
              </span>

              {/* radar ping off the avatar on hover */}
              {!reduce && (
                <span
                  aria-hidden="true"
                  className="friend-ping pointer-events-none absolute inset-0 rounded-full border border-primary"
                />
              )}

              <FriendAvatar handle={handle} />
            </span>

            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_18%,transparent)]">
              <ArrowUpRight className="size-4" />
            </span>
          </div>

          <div className="relative mt-7">
            <TextReveal
              text={`@${handle}`}
              split="char"
              stagger={reduce ? 0 : 0.03}
              blur={6}
              yOffset="70%"
              active={reduce || entered}
              delay={reduce ? 0 : 0.45 + index * 0.1}
              className="text-lg font-medium tracking-[-0.03em] transition-colors duration-300 group-hover:text-primary"
            />
            <span className="mt-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 group-hover:text-foreground/70">
              <XIcon className="size-2.5" />
              x.com/{handle}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.a>
  );
}

export function Friends() {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FRIENDS.map(({ handle }, index) => (
        <FriendCard key={handle} handle={handle} index={index} reduce={reduce} />
      ))}
    </div>
  );
}
