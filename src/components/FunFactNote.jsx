import { useLayoutEffect, useRef, useState } from "react";

// Wider notes have fewer lines, so a long fact gets wider before it has to shrink
const WIDTHS = [1, 1.35, 1.7, 2.1];

// The yellow sticky note that appears when you find a fun fact.
// below = open under the item instead of above it (whichever side has more room).
// The note then measures itself so it's never cut off by the scene's edge or hidden by
// the filter bar: if it doesn't fit, it tries the other side, then a wider note (fewer
// lines), and only if nothing fits (a short window, a long fact) does it shrink.
export default function FunFactNote({ number, total, text, align = "center", below }) {
  const ref = useRef(null);
  const [fit, setFit] = useState({ below, width: null, scale: 1 });

  useLayoutEffect(() => {
    const place = () => {
      const note = ref.current;
      if (!note) return; // closed before the font finished loading
      const scene = note.closest(".scene").getBoundingClientRect();
      const item = note.parentElement.getBoundingClientRect();
      // The filter bar floats over the bottom of the scene on small screens
      const bar = document.querySelector(".home__controls")?.getBoundingClientRect();
      const bottom = bar && bar.top < scene.bottom && bar.bottom > scene.top ? Math.min(scene.bottom, bar.top) : scene.bottom;
      const gap = 18; // the note's distance from the item, plus a little air
      const room = { above: item.top - scene.top - gap, below: bottom - item.bottom - gap };
      // The scene is zoomed a little, so on-screen sizes are layout sizes × zoom
      const stage = note.closest(".scene__stage");
      const zoom = stage.getBoundingClientRect().width / stage.offsetWidth;
      // How wide the note can get before it pokes out of the scene's sides
      const centre = item.left + item.width / 2;
      const across = {
        center: 2 * Math.min(centre - scene.left, scene.right - centre),
        start: scene.right - item.left,
        end: item.right - scene.left,
      }[align];
      const maxWidth = across / zoom - 12;

      // Try each width, set straight on the note to measure it (then put back as it was)
      const sides = below ? ["below", "above"] : ["above", "below"];
      const before = note.style.width;
      note.style.width = "";
      const baseWidth = note.offsetWidth;
      let best = null;
      for (const factor of WIDTHS) {
        const width = Math.min(baseWidth * factor, Math.max(baseWidth, maxWidth));
        note.style.width = `${width}px`;
        // its full height on screen, plus room for its tilt (its own 2° and the found
        // item's 4°, so its corners reach about 6° × its width further)
        const height = (note.offsetHeight + width * 0.11) * zoom;
        for (const side of sides) {
          const scale = Math.min(1, room[side] / height);
          if (!best || scale > best.scale) best = { below: side === "below", width, scale };
        }
        if (best.scale === 1 || width >= maxWidth) break;
      }
      note.style.width = before;
      setFit({
        below: best.below,
        width: best.width === baseWidth ? null : best.width,
        scale: Math.max(0.6, best.scale),
      });
    };
    place();
    document.fonts?.ready.then(place); // the handwriting font changes its height
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [below, align]);

  const originX = align === "start" ? "0%" : align === "end" ? "100%" : "50%";
  return (
    <span
      ref={ref}
      className={`fun-note fun-note--${align} ${fit.below ? "fun-note--below" : ""}`}
      style={{
        width: fit.width ? `${fit.width}px` : undefined,
        // shrink towards the item, so the note stays next to it
        scale: String(fit.scale),
        transformOrigin: `${originX} ${fit.below ? "0%" : "100%"}`,
      }}
      role="status"
    >
      <span className="fun-note__label">
        Fun fact · {number} of {total}
      </span>
      <span className="fun-note__text">{text}</span>
    </span>
  );
}
