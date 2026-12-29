import { useRef } from "react";

// Keep a stable origin while the hovered element itself tilts or translates.
export function useHoverBounds() {
  const cache = useRef<{
    rect: DOMRect;
    scrollX: number;
    scrollY: number;
    width: number;
    height: number;
  } | null>(null);

  function measure(element: HTMLElement) {
    const previous = cache.current;
    const { scrollX, scrollY, innerWidth: width, innerHeight: height } = window;
    if (
      previous && previous.scrollX === scrollX && previous.scrollY === scrollY &&
      previous.width === width && previous.height === height
    ) {
      return previous.rect;
    }
    const rect = element.getBoundingClientRect();
    cache.current = { rect, scrollX, scrollY, width, height };
    return rect;
  }

  function reset() {
    cache.current = null;
  }

  return { measure, reset };
}
