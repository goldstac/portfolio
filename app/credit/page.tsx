import type { Metadata } from "next";
import Link from "next/link";
import { DoodlesAvatar } from "@winkfold/avatars/doodles";
import {
  DaisyCat,
  Dolphin,
  FlowerRed,
  HeartCat,
  HuggingCats,
  Pizza,
} from "trazo-stickers";

export const metadata: Metadata = {
  title: "Credits / li productions",
  description: "Artwork and component credits for the li productions portfolio.",
};

export default function CreditPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="text-sm font-medium tracking-[-0.02em]">
            li productions
          </Link>
          <Link
            href="/"
            className="link-underline text-[13px] text-muted-foreground hover:text-foreground"
          >
            Back to portfolio
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[760px] px-5 py-20 sm:px-8 sm:py-28">
        <p className="mono-label">Credits</p>
        <h1 className="mt-3 text-4xl font-medium tracking-[-0.055em] sm:text-5xl">
          Sticker artwork
        </h1>

        <div className="mt-10 flex flex-wrap items-center gap-5 border-y border-border/70 py-8 sm:gap-8">
          <HeartCat size={68} rotate={-8} title="Heart cat" />
          <DaisyCat size={68} rotate={7} title="Daisy cat" />
          <HuggingCats size={72} rotate={-3} title="Hugging cats" />
          <Dolphin size={64} rotate={5} title="Dolphin" />
          <FlowerRed size={58} rotate={-7} title="Red flower" />
          <Pizza size={62} rotate={-6} title="Pizza" />
        </div>

        <div className="mt-7 max-w-lg space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Hand-drawn sticker illustrations by{" "}
            <a
              href="https://trazo.akoder.xyz/"
              target="_blank"
              rel="noreferrer"
              className="link-underline text-foreground"
            >
              Trazo
            </a>
            . Thanks for making them and sharing them with the web.
          </p>
          <p>
            Some interface components are from{" "}
            <a
              href="https://akoder.xyz/components"
              target="_blank"
              rel="noreferrer"
              className="link-underline text-foreground"
            >
              akoder.xyz/components
            </a>
            .
          </p>
          <p>
            The chromatic text reveal and other motion components are from{" "}
            <a
              href="https://beui.dev/components/motion"
              target="_blank"
              rel="noreferrer"
              className="link-underline text-foreground"
            >
              beui.dev
            </a>
            .
          </p>
          <p className="flex items-center gap-3">
            <DoodlesAvatar
              name="Luhaidan Ibraheem"
              size={36}
              interactive
              motion="hover"
              className="shrink-0"
            />
            <span>
              The animated avatar is from{" "}
              <a
                href="https://winkfold.dev"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-foreground"
              >
                winkfold.dev
              </a>{" "}
              — a face generated from a name, with eyes that follow your cursor.
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
