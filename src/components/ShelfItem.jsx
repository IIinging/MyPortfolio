import BookTab from "./BookTab";
import FunFactNote from "./FunFactNote";

// box: position in % of the scene · align: "center", "start" or "end" for its tab · peek: touch
// screen (first tap shows the tab) · lit: inside the lamp's light, so it keeps dark lines at night.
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
      {/* Hidden from screen readers, since the button's aria-label already names the book */}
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
