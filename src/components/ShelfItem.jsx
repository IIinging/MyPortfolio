import BookTab from "./BookTab";
import FunFactNote from "./FunFactNote";

// Turns the 2880 × 1800 pixel box into percentages so the scene can scale.
const toPercent = ([x, y, w, h], scene) => ({
  left: `${(x / scene.width) * 100}%`,
  top: `${(y / scene.height) * 100}%`,
  width: `${(w / scene.width) * 100}%`,
  height: `${(h / scene.height) * 100}%`,
});

export default function ShelfItem({
  item,
  scene,
  label,
  active,
  dimmed,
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
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      style={toPercent(item.box, scene)}
      aria-label={label.aria}
      aria-pressed={item.type === "book" ? undefined : Boolean(label.pressed)}
      disabled={dimmed}
      onMouseEnter={() => onHover(item.slot)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(item.slot)}
      onBlur={() => onHover(null)}
      onClick={onActivate}
    >
      <img src={item.src} alt="" draggable="false" />
      {active && item.type !== "funFact" && (
        <BookTab
          category={label.category}
          title={label.title}
          cta={label.cta}
          below={item.tabBelow}
        />
      )}
      {noteOpen && note && <FunFactNote {...note} />}
    </button>
  );
}
