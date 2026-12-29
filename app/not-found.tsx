import Link from "next/link";
import { BowtieCat } from "trazo-stickers";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[760px] flex-col items-start justify-center px-5 sm:px-8">
      <div className="flex w-full items-center justify-between border-b-2 border-foreground pb-5">
        <p className="mono-label">li productions / 404</p>
        <BowtieCat size={72} rotate={-9} />
      </div>
      <h1 className="mt-8 text-5xl font-medium tracking-[-0.055em] sm:text-7xl">
        Page <em className="font-display text-primary">not found.</em>
      </h1>
      <Link
        href="/"
        className="mt-10 border-2 border-foreground px-6 py-4 font-mono text-xs uppercase tracking-widest shadow-[6px_6px_0_0_var(--foreground)] hover:bg-foreground hover:text-background"
      >
        Back to portfolio ↗
      </Link>
    </main>
  );
}
