import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShelfItem from "./ShelfItem";
import { LAYOUTS, shelfItems, toPercent } from "../data/shelf";
import { getProject } from "../data/projects";
import { funFacts, FUN_FACT_IDS } from "../data/funFacts";
import { useParallax } from "../hooks/useParallax";
import { useMediaQuery } from "../hooks/useMediaQuery";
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
    return { category: p.category, title: p.title, cta: "Click to open", aria: `${p.category}: ${p.title}` };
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
    // state tells the page it was opened from the shelf, so it can offer a way back
    navigate(item.to ?? `/projects/${item.project}`, { state: { from: "shelf" } });
  };

  // On touch screens the first tap on a book only selects it (its tab shows an
  // Open button); tapping it again, or the tab, opens it.
  const tap = (item) => {
    if (peeks(item) && selected !== item.slot) return setSelected(item.slot);
    setSelected(null);
    activate(item);
  };

  // Which item shows its tab: the hovered/focused one with a mouse, the selected one on touch.
  const isShowing = (item) => (touch ? selected === item.slot : hovered === item.slot);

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

        {shelfItems.map((item) => {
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
              active={!dimmed && (isShowing(item) || (fact && openFact === item.fact))}
              peek={peeks(item)}
              noteOpen={fact && openFact === item.fact}
              note={fact && { ...fact, total: FUN_FACT_IDS.length, below: noteBelowFor(item) }}
              onHover={setHovered}
              onActivate={() => tap(item)}
            />
          );
        })}

        <div className={`night-overlay depth-back ${theme === "night" ? "is-on" : ""}`} aria-hidden="true" />
      </div>
    </div>
  );
}
