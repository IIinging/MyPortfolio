import BookTab from "./BookTab";
import FunFactNote from "./FunFactNote";

// box = the item's position as percentages of the scene (see toPercent in data/shelf.js).
// align = where its tab/note lines up: "center", or "start"/"end" near the scene's edges.
// tabBelow = open the tab under the item instead of above it.
// peek = touch screen: the first tap shows the tab with an Open button, the next tap opens.
// lit = in the lamp's light, so it keeps dark lines at night.
export default function ShelfItem({
  item,
  box,
  align,
  tabBelow,
  label,
  active,
  peek,
  dimmed,
  lit,
  noteOpen,
  note,
  onHover,
  onActivate,
}) {
  const classes = [
    "shelf-item",
    `shelf-item--${item.type}`,
    `depth-${item.depth}`,
    active && "is-active",
    dimmed && "is-dimmed",
    lit && "is-lit",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      style={box}
      aria-label={peek && active ? `${label.aria}. Tap again to open` : label.aria}
      aria-pressed={item.type === "book" ? undefined : Boolean(label.pressed)}
      disabled={dimmed}
      onMouseEnter={() => onHover(item.slot)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(item.slot)}
      onBlur={() => onHover(null)}
      onClick={onActivate}
    >
      <img src={item.src} alt="" draggable="false" />
      {/* The book's short name, written up its spine (the button's aria-label already names it) */}
      {label.spine && (
        <span className={`spine ${item.spineAcross ? "spine--across" : ""}`} aria-hidden="true">
          <span className="spine__text" style={{ "--chars": label.spine.length }}>
            {label.spine}
          </span>
        </span>
      )}
      {active && item.type !== "funFact" && (
        <BookTab
          category={label.category}
          title={label.title}
          cta={label.cta}
          below={tabBelow}
          align={align}
          peek={peek}
        />
      )}
      {noteOpen && note && <FunFactNote {...note} align={align} />}
    </button>
  );
}
