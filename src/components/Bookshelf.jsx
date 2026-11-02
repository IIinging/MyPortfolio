import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShelfItem from "./ShelfItem";
import { SCENE, LAMP_GLOW, shelfItems } from "../data/shelf";
import { getProject } from "../data/projects";
import { funFacts, FUN_FACT_IDS } from "../data/funFacts";
import { useParallax } from "../hooks/useParallax";
import { useTheme } from "../context/ThemeContext";
import { useFunFacts } from "../context/FunFactsContext";

// Where the lamp's night glow sits. The parallax itself is set by useParallax
// as --px / --py on the stage — see .scene__stage in bookshelf.css.
const stageStyle = {
  "--glow-x": `${(LAMP_GLOW.x / SCENE.width) * 100}%`,
  "--glow-y": `${(LAMP_GLOW.y / SCENE.height) * 100}%`,
};

export default function Bookshelf({ filter }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { markFound } = useFunFacts();
  const { ref: stageRef, handlers } = useParallax();
  const [hovered, setHovered] = useState(null);
  const [openFact, setOpenFact] = useState(null);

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
    if (item.href) return window.open(item.href, "_blank", "noopener");
    navigate(item.to ?? `/projects/${item.project}`);
  };

  return (
    <div className="scene" {...handlers}>
      <div className="scene__stage" ref={stageRef} style={stageStyle}>
        <img className="scene__layer depth-back" src="/art/back.webp" alt="" />
        <img
          className="scene__layer scene__layer--front depth-front"
          src="/art/front.webp"
          alt="Inging reading a book on a couch in front of a bookshelf"
        />

        {shelfItems.map((item) => {
          const dimmed = isDimmed(item);
          const fact = item.type === "funFact" ? funFacts[item.fact] : null;
          return (
            <ShelfItem
              key={item.slot}
              item={item}
              scene={SCENE}
              label={labelFor(item)}
              dimmed={dimmed}
              active={!dimmed && (hovered === item.slot || (fact && openFact === item.fact))}
              noteOpen={fact && openFact === item.fact}
              note={fact && { ...fact, total: FUN_FACT_IDS.length }}
              onHover={setHovered}
              onActivate={() => activate(item)}
            />
          );
        })}

        <div className={`night-overlay depth-back ${theme === "night" ? "is-on" : ""}`} aria-hidden="true" />
      </div>
    </div>
  );
}
