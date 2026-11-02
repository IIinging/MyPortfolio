// The yellow sticky note that appears when you find a fun fact.
export default function FunFactNote({ number, total, text }) {
  return (
    <span className="fun-note" role="status">
      <span className="fun-note__label">
        Fun fact · {number} of {total}
      </span>
      <span className="fun-note__text">{text}</span>
    </span>
  );
}
