import { useFunFacts } from "../context/FunFactsContext";

export default function FunFactCounter() {
  const { found, total } = useFunFacts();
  return (
    <div className="fun-counter" aria-live="polite">
      <span>Fun facts found</span>
      <span className="fun-counter__dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`fun-counter__dot ${i < found.length ? "is-found" : ""}`} />
        ))}
      </span>
      <strong>
        {found.length}/{total}
      </strong>
    </div>
  );
}
