import { useFunFacts } from "../context/FunFactsContext";

// The sparkle icon only shows in the phone's floating tab bar (see bookshelf.css).
const SPARKLE =
  "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z";

export default function FunFactCounter() {
  const { found, total } = useFunFacts();
  return (
    <div className="fun-counter" aria-live="polite">
      <svg className="fun-counter__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={SPARKLE} />
      </svg>
      <span className="fun-counter__label">
        Fun facts<span className="fun-counter__found"> found</span>
      </span>
      <span className="fun-counter__dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`fun-counter__dot ${i < found.length ? "is-found" : ""}`} />
        ))}
      </span>
      <strong className="fun-counter__count">
        {found.length}/{total}
      </strong>
    </div>
  );
}
