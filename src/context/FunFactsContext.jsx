import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { FUN_FACT_IDS } from "../data/funFacts";

const FunFactsContext = createContext(null);

// Remembers which fun facts the visitor has found (even after a refresh)
// and whether to show the "you found them all" reward.
export function FunFactsProvider({ children }) {
  const [found, setFound] = useLocalStorage("funFactsFound", []);
  const [showReward, setShowReward] = useState(false);

  const markFound = (id) => {
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    if (next.length === FUN_FACT_IDS.length) setShowReward(true);
  };

  const value = {
    found,
    total: FUN_FACT_IDS.length,
    markFound,
    showReward,
    openReward: () => setShowReward(true),
    closeReward: () => setShowReward(false),
  };

  return <FunFactsContext.Provider value={value}>{children}</FunFactsContext.Provider>;
}

export function useFunFacts() {
  const ctx = useContext(FunFactsContext);
  if (!ctx) throw new Error("useFunFacts must be used inside <FunFactsProvider>");
  return ctx;
}
