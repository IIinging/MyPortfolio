import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// Tracks the mouse over the scene as --px / --py (−1 to 1), drifting on its own when idle.
// It's written straight to the element, not React state, which would re-render the whole shelf.
export function useParallax({ idleDrift = true } = {}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const hovering = useRef(false);

  const setPos = (x, y) => {
    ref.current?.style.setProperty("--px", x);
    ref.current?.style.setProperty("--py", y);
  };

  useEffect(() => {
    setPos(0, 0);
    if (reduced || !idleDrift) return;
    let t = 0;
    const id = setInterval(() => {
      if (hovering.current) return;
      t += 0.12;
      setPos(Math.sin(t) * 0.45, Math.sin(t * 0.7) * 0.3);
    }, 120);
    return () => clearInterval(id);
  }, [reduced, idleDrift]);

  const handlers = {
    onMouseMove(e) {
      if (reduced) return;
      const r = e.currentTarget.getBoundingClientRect();
      hovering.current = true;
      setPos(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    },
    onMouseLeave() {
      hovering.current = false;
      setPos(0, 0);
    },
  };

  return { ref, handlers, reduced };
}
