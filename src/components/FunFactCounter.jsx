import { useFunFacts } from "../context/FunFactsContext";

// The icons only show in the phone's floating tab bar (see bookshelf.css).
const SPARKLE =
  "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z";
const GIFT =
  "M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C10 5 6 5 6 7.5S9 9 12 9zM12 9c2-4 6-4 6-1.5S15 9 12 9z";

// Shows how many fun facts are found. Once all are found it becomes a button
// that opens the reward note again.
export default function FunFactCounter() {
  const { found, total, openReward } = useFunFacts();
  const done = found.length >= total;

  const content = (
    <>
      <svg className="fun-counter__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={done ? GIFT : SPARKLE} />
      </svg>
      <span className="fun-counter__label">
        {done ? (
          "View reward"
        ) : (
          <>
            Fun facts<span className="fun-counter__found"> found</span>
          </>
        )}
      </span>
      <span className="fun-counter__dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`fun-counter__dot ${i < found.length ? "is-found" : ""}`} />
        ))}
      </span>
      <strong className="fun-counter__count">
        {found.length}/{total}
      </strong>
    </>
  );

  if (done) {
    return (
      <button type="button" className="fun-counter fun-counter--done" onClick={openReward}>
        {content}
      </button>
    );
  }
  return (
    <div className="fun-counter" aria-live="polite">
      {content}
    </div>
  );
}
