import type Lenis from "lenis";

let instance: Lenis | null = null;

/** SmoothScroll registers its Lenis instance so other components can scroll through it. */
export function registerLenis(l: Lenis | null) {
  instance = l;
}

/** Scroll to a page position, through Lenis when it is running so the two never fight. */
export function scrollToY(y: number) {
  if (instance) instance.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: "smooth" });
}
