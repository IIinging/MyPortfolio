import { useEffect } from "react";
import { useFunFacts } from "../context/FunFactsContext";
import { reward } from "../data/funFacts";

export default function RewardNote() {
  const { showReward, closeReward, total } = useFunFacts();

  // Close with the Escape key.
  useEffect(() => {
    if (!showReward) return;
    const onKey = (e) => e.key === "Escape" && closeReward();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showReward, closeReward]);

  if (!showReward) return null;

  return (
    <div className="reward" role="dialog" aria-label="All fun facts found">
      <span className="fun-note__label">
        {total} of {total} found
      </span>
      <h2 className="reward__title">{reward.title}</h2>
      <p className="reward__text">{reward.text}</p>
      <button type="button" className="outline-btn" onClick={closeReward} autoFocus>
        Back to the shelf
      </button>
    </div>
  );
}
