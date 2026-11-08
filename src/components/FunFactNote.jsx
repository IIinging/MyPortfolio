// The yellow sticky note that appears when you find a fun fact.
// below = open under the item instead of above it (whichever side has more room).
export default function FunFactNote({ number, total, text, align = "center", below }) {
  return (
    <span className={`fun-note fun-note--${align} ${below ? "fun-note--below" : ""}`} role="status">
      <span className="fun-note__label">
        Fun fact · {number} of {total}
      </span>
      <span className="fun-note__text">{text}</span>
    </span>
  );
}
