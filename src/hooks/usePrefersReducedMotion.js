import { useMediaQuery } from "./useMediaQuery";

// True when the visitor has asked their OS for less motion.
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
