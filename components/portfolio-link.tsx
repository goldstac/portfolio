"use client";

import Link from "next/link";
import { useLayoutEffect, type ComponentProps } from "react";

let returnPosition: number | undefined;

export function rememberPosition() {
  returnPosition = window.scrollY;
}

export function PortfolioLink(props: ComponentProps<typeof Link>) {
  const credits = props.href === "/credit";
  return (
    <Link
      {...props}
      scroll={props.href === "/" && returnPosition !== undefined ? false : props.scroll}
      onNavigate={credits ? rememberPosition : props.onNavigate}
    />
  );
}

export function RestorePosition() {
  useLayoutEffect(() => {
    if (returnPosition !== undefined) {
      window.scrollTo({ top: returnPosition, behavior: "instant" });
      returnPosition = undefined;
    }
  }, []);
  return null;
}
