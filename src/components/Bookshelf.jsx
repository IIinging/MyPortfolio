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

// Phones held upright get the compact layout — see LAYOUTS in data/shelf.js.
const COMPACT_QUERY = "(max-width: 720px) and (orientation: portrait)";
// Touch screens can't hover, so books "peek" on the first tap and open on the second.
const TOUCH_QUERY = "(hover: none)";

export default function Bookshelf({ filter }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { markFound } = useFunFacts();
  const compact = useMediaQuery(COMPACT_QUERY);
  const touch = useMediaQuery(TOUCH_QUERY);
  // No idle drift on touch screens: there's no mouse to follow, and a scene that
  // sways makes the books harder to tap.
  const { ref: stageRef, handlers } = useParallax({ idleDrift: !touch });
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null); // the book peeking on a touch screen
  const [openFact, setOpenFact] = useState(null);
  const reducedMotion = usePrefersReducedMotion();

  // The hand-drawn book animation (BookFlip): "open" before going to a book's page,
  // "close" when coming back from one ("Back to the shelf" passes state { closing: true }).
  const location = useLocation();
  // Coming to the shelf with state { closing } plays that book closing; with state
  // { opening: id } (the header's availability line) it plays that book opening, then
  // goes to its page, just like clicking the book.
  const flipFromLocation = () => {
    const state = location.state;
    if (!state || reducedMotion) return null;
    if (state.closing) return { direction: "close", project: state.project };
    const item = state.opening && shelfItems.find((i) => i.project === state.opening && !i.hidden);
    return item ? { direction: "open", item, project: item.project } : null;
  };
  const [flip, setFlip] = useState(flipFromLocation);
  // The shelf stays mounted under an open book (App.jsx), so coming back from one is a
  // new location rather than a fresh shelf: start the closing animation right here,
  // during this render, so there's never a frame of the full shelf before it.
  const [seenKey, setSeenKey] = useState(location.key);
  if (location.key !== seenKey) {
    setSeenKey(location.key);
    const next = flipFromLocation();
    if (next) setFlip(next);
  }
  useEffect(() => {
    preloadBookFrames(); // start decoding the book frames now, before any book is clicked
  }, []);

  // An open fun-fact note closes on a click anywhere outside it (or Esc). Clicking a fun
  // fact itself is left to activate(): the same one toggles, another one switches.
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

  // Books peek first on touch screens; the lamp and fun facts still act on the first tap.
  const peeks = (item) => touch && item.type === "book";

  const layout = compact ? LAYOUTS.compact : LAYOUTS.full;
  const boxFor = (item) => (compact ? item.compact : item.box);

  // Where the lamp's night glow sits. The parallax itself is set by useParallax
  // as --px / --py on the stage — see .scene__stage in bookshelf.css.
  const stageStyle = {
    "--glow-x": `${(layout.lampGlow.x / layout.width) * 100}%`,
    "--glow-y": `${(layout.lampGlow.y / layout.height) * 100}%`,
  };

  // Tabs and notes near the scene's edges line up with that edge instead of
  // centring on the item, so they aren't cut off. On a phone a tab (up to 200px)
  // is over half as wide as the scene, so the edge zones are wider there.
  const alignFor = (item) => {
    const [x, , w] = boxFor(item);
    const centre = (x + w / 2) / layout.width;
    const edge = compact ? 0.31 : 0.25;
    if (centre < edge) return "start";
    if (centre > 1 - edge) return "end";
    return "center";
  };

  // Tabs open above an item, except where there's no room above it: the top two
  // shelves (the top three on the phone layout, where tabs are relatively taller).
  const tabBelowFor = (item) => item.tabBelow || boxFor(item)[1] / layout.height < (compact ? 0.5 : 0.3);

  // Fun-fact notes can be tall, so they open on whichever side of the item has more room.
  const noteBelowFor = (item) => {
    const [, y, , h] = boxFor(item);
    return (y + h / 2) / layout.height < 0.5;
  };

  // Items in the middle of the lamp's light keep dark lines at night (see .lamp-light):
  // their centre is inside the circle's fully lit middle (the inner 60%).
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
    // Play the book opening first, then go to the page (straight there if motion is reduced)
    if (reducedMotion) return openPage(item);
    setFlip({ direction: "open", item, project: item.project });
  };

  // state tells the page it was opened from the shelf, so it can offer a way back
  const openPage = (item) => navigate(item.to ?? `/projects/${item.project}`, { state: { from: "shelf" } });

  const flipDone = () => {
    if (flip.direction === "open") {
      // Opened from the header: forget the "opening" state first, so going back to the
      // shelf later doesn't play it again
      if (location.state?.opening) navigate(location.pathname, { replace: true, state: null });
      // The book page now lies over this (faded) shelf, so the animation can go
      openPage(flip.item);
      return setFlip(null);
    }
    setFlip(null);
    // Forget the "closing" state so a refresh doesn't replay it
    navigate(location.pathname, { replace: true, state: null });
  };

  // On touch screens the first tap on a book only selects it (its tab shows an
  // Open button); tapping it again, or the tab, opens it.
  const tap = (item) => {
    if (peeks(item) && selected !== item.slot) return setSelected(item.slot);
    setSelected(null);
    activate(item);
  };

  // Which item shows its tab: the hovered/focused one with a mouse, the selected one on touch.
  // No tabs while the book animation plays over the (faded) shelf.
  const isShowing = (item) => !flip && (touch ? selected === item.slot : hovered === item.slot);

  // Tapping empty space in the scene puts the peeking book back.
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

        {/* Decoration drawn as its own cut-out (so it moves with its layer), but not a button */}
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

        {/* At night the lamp lights up a circle around it: dark lines on light paper there */}
        <div
          className={`lamp-light depth-front ${theme === "night" ? "is-on" : ""}`}
          style={toPercent(
            [layout.lampLight.x - layout.lampLight.r, layout.lampLight.y - layout.lampLight.r, layout.lampLight.r * 2, layout.lampLight.r * 2],
            layout
          )}
          aria-hidden="true"
        />
        {/* depth-front: the lamp now stands on the table in front of the couch */}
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
