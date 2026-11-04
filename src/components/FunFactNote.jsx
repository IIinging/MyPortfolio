// The yellow sticky note that appears when you find a fun fact.
export default function FunFactNote({ number, total, text, align = "center" }) {
  return (
    <span className={`fun-note fun-note--${align}`} role="status">
      <span className="fun-note__label">
        Fun fact · {number} of {total}
      </span>
      <span className="fun-note__text">{text}</span>
    </span>
  );
}
