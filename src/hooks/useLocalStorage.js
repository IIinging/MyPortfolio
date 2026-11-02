import { useEffect, useState } from "react";

// Like useState, but the value survives a page refresh.
// Storage can be blocked (private mode), so every access is wrapped in try/catch.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore — the site still works, it just won't remember.
    }
  }, [key, value]);

  return [value, setValue];
}
