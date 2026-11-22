import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ShelfItem from "./ShelfItem";
import BookFlip, { preloadBookFrames } from "./BookFlip";
import { LAYOUTS, shelfItems, toPercent } from "../data/shelf";
import { getProject } from "../data/projects";
import { funFacts, FUN_FACT_IDS } from "../data/funFacts";
import { useParallax } from "../hooks/useParallax";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useTheme } from "../context/ThemeContext";
import { useFunFacts } from "../context/FunFactsContext";

// Phones held upright get the compact layout (LAYOUTS in data/shelf.js).
const COMPACT_QUERY = "(max-width: 720px) and (orientation: portrait)";
// Touch screens can't hover, so books peek on the first tap and open on the second.
const TOUCH_QUERY = "(hover: none)";

export default function Bookshelf({ filter }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { markFound } = useFunFacts();
  const compact = useMediaQuery(COMPACT_QUERY);
  const touch = useMediaQuery(TOUCH_QUERY);
  // No idle drift on touch screens: a swaying scene makes books harder to tap.
  const { ref: stageRef, handlers } = useParallax({ idleDrift: !touch });
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null); // the book peeking on a touch screen
  const [openFact, setOpenFact] = useState(null);
  const reducedMotion = usePrefersReducedMotion();

  const location = useLocation();
  // Router state picks the book animation: { closing } plays a book closing, and { opening: id }
  // (the header's availability line) plays that book opening before going to its page.
  const flipFromLocation = () => {
    const state = location.state;
    if (!state || reducedMotion) return null;
    if (state.closing) return { direction: "close", project: state.project };
    const item = state.opening && shelfItems.find((i) => i.project === state.opening && !i.hidden);
    return item ? { direction: "open", item, project: item.project } : null;
  };
  const [flip, setFlip] = useState(flipFromLocation);
  // The shelf stays mounted under an open book, so start the animation during this render,
  // before a frame of the full shelf can show.
  const [seenKey, setSeenKey] = useState(location.key);
  if (location.key !== seenKey) {
    setSeenKey(location.key);
    const next = flipFromLocation();
    if (next) setFlip(next);
  }
  useEffect(() => {
    preloadBookFrames(); // decode the frames before any book is clicked
  }, []);

  // A fun-fact note closes on a click outside it or Esc; clicks on fun facts go to activate().
  useEffect(() => {
    if (!openFact) return;
    const onClick = (e) => {
      if (!e.target.closest(".shelf-item--funFact")) setOpenFact(null);
    };
    const onKey = (e) => e.key === "Escape" && setOpenFact(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openFact]);

  const peeks = (item) => touch && item.type === "book";

  const layout = compact ? LAYOUTS.compact : LAYOUTS.full;
  const boxFor = (item) => (compact ? item.compact : item.box);

  // Where the lamp's night glow sits
  const stageStyle = {
    "--glow-x": `${(layout.lampGlow.x / layout.width) * 100}%`,
    "--glow-y": `${(layout.lampGlow.y / layout.height) * 100}%`,
  };

  // Near the scene's edges, tabs and notes align with the edge so they aren't cut off
  // (wider edge zones on phones, where a tab is over half the scene's width).
  const alignFor = (item) => {
    const [x, , w] = boxFor(item);
    const centre = (x + w / 2) / layout.width;
    const edge = compact ? 0.31 : 0.25;
    if (centre < edge) return "start";
    if (centre > 1 - edge) return "end";
    return "center";
  };

  // Tabs open above an item, except on the top two shelves (three on phones).
  const tabBelowFor = (item) => item.tabBelow || boxFor(item)[1] / layout.height < (compact ? 0.5 : 0.3);

  // Fun-fact notes open on whichever side of the item has more room.
  const noteBelowFor = (item) => {
    const [, y, , h] = boxFor(item);
    return (y + h / 2) / layout.height < 0.5;
  };

  // Items in the inner 60% of the lamp's light keep dark lines at night (.lamp-light).
  const isLit = (item) => {
    const [x, y, w, h] = boxFor(item);
    const { lampLight: light } = layout;
    return Math.hypot(x + w / 2 - light.x, y + h / 2 - light.y) < light.r * 0.6;
  };

  const labelFor = (item) => {
    if (item.type === "lamp") {
      const title = theme === "day" ? "Turn the lights off" : "Turn the lights on";
      return { category: "Light switch", title, cta: "Click the lamp", aria: title, pressed: theme === "night" };
    }
    if (item.type === "funFact") {
      return { aria: "Hidden fun fact", pressed: openFact === item.fact };
    }
    if (item.label) return { ...item.label, aria: `${item.label.category}: ${item.label.title}` };
    const p = getProject(item.project);
    return { category: p.category, title: p.title, spine: p.spine, cta: "Click to open", aria: `${p.category}: ${p.title}` };
  };

  const isDimmed = (item) => {
    if (item.type !== "book" || filter === "all") return false;
    const group = item.project ? getProject(item.project).group : "other";
    return group !== filter;
  };

  const activate = (item) => {
    if (item.type === "lamp") return toggleTheme();
    if (item.type === "funFact") {
      markFound(item.fact);
      return setOpenFact((open) => (open === item.fact ? null : item.fact));
    }
    if (flip) return;
    // Play the book opening first (straight to the page if motion is reduced)
    if (reducedMotion) return openPage(item);
    setFlip({ direction: "open", item, project: item.project });
  };

  // Tells the page it was opened from the shelf, so it offers a way back
  const openPage = (item) => navigate(item.to ?? `/projects/${item.project}`, { state: { from: "shelf" } });

  const flipDone = () => {
    if (flip.direction === "open") {
      // Forget the header's "opening" state so going back later doesn't replay it
      if (location.state?.opening) navigate(location.pathname, { replace: true, state: null });
      openPage(flip.item);
      return setFlip(null);
    }
    setFlip(null);
    // Forget the "closing" state so a refresh doesn't replay it
    navigate(location.pathname, { replace: true, state: null });
  };

  // Touch screens: the first tap selects a book (its tab shows Open), the second opens it.
  const tap = (item) => {
    if (peeks(item) && selected !== item.slot) return setSelected(item.slot);
    setSelected(null);
    activate(item);
  };

  // The hovered item shows its tab (the selected one on touch), but not during the animation.
  const isShowing = (item) => !flip && (touch ? selected === item.slot : hovered === item.slot);

  const onSceneClick = (e) => {
    if (!e.target.closest(".shelf-item")) setSelected(null);
  };

  return (
    <div className={`scene ${compact ? "scene--compact" : ""}`} {...handlers} onClick={onSceneClick}>
      <div className="scene__stage" ref={stageRef} style={stageStyle}>
        <img
          className="scene__layer depth-back"
          src="/art/back.webp"
          alt=""
          style={toPercent(layout.back, layout)}
        />
        {layout.patch && (
          <div className="scene__patch depth-back" style={toPercent(layout.patch.box, layout)}>
            <img
              src="/art/back.webp"
              alt=""
              style={toPercent(
                [-layout.patch.from[0], -layout.patch.from[1], LAYOUTS.full.width, LAYOUTS.full.height],
                { width: layout.patch.box[2], height: layout.patch.box[3] }
              )}
            />
          </div>
        )}
        <img
          className="scene__layer scene__layer--front depth-front"
          src="/art/front.webp"
          alt="Inging reading a book on a couch in front of a bookshelf"
          style={toPercent(layout.front, layout)}
        />
        <img
          className="scene__layer scene__layer--near depth-near"
          src="/art/table.webp"
          alt=""
          style={toPercent(layout.near, layout)}
        />

        {/* Decoration: its own cut-out so it moves with its layer, but not a button */}
        {shelfItems
          .filter((item) => !item.hidden && item.type === "decor")
          .map((item) => (
            <div
              key={item.slot}
              className={`shelf-item shelf-item--decor depth-${item.depth}`}
              style={toPercent(boxFor(item), layout)}
              aria-hidden="true"
            >
              <img src={item.src} alt="" draggable="false" />
            </div>
          ))}

        {shelfItems.filter((item) => !item.hidden && item.type !== "decor").map((item) => {
          const dimmed = isDimmed(item);
          const fact = item.type === "funFact" ? funFacts[item.fact] : null;
          return (
            <ShelfItem
              key={item.slot}
              item={item}
              box={toPercent(boxFor(item), layout)}
              align={alignFor(item)}
              tabBelow={tabBelowFor(item)}
              label={labelFor(item)}
              dimmed={dimmed}
              lit={isLit(item)}
              active={!dimmed && (isShowing(item) || (fact && openFact === item.fact))}
              peek={peeks(item)}
              noteOpen={fact && openFact === item.fact}
              note={fact && { ...fact, total: FUN_FACT_IDS.length, below: noteBelowFor(item) }}
              onHover={setHovered}
              onActivate={() => tap(item)}
            />
          );
        })}

        {/* At night the lamp's circle of light shows dark lines on light paper */}
        <div
          className={`lamp-light depth-front ${theme === "night" ? "is-on" : ""}`}
          style={toPercent(
            [layout.lampLight.x - layout.lampLight.r, layout.lampLight.y - layout.lampLight.r, layout.lampLight.r * 2, layout.lampLight.r * 2],
            layout
          )}
          aria-hidden="true"
        />
        <div className={`night-overlay depth-front ${theme === "night" ? "is-on" : ""}`} aria-hidden="true" />
      </div>
      {flip && (
        <BookFlip
          direction={flip.direction}
          project={flip.project ? getProject(flip.project) : null}
          onDone={flipDone}
        />
      )}
    </div>
  );
}
