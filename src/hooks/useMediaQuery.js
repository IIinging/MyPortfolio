import { useEffect, useState } from "react";

// True while the CSS media query matches, e.g. useMediaQuery("(max-width: 720px)").
// Updates when it changes (window resized, phone rotated, setting changed).
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia?.(query).matches ?? false);

  useEffect(() => {
    const media = window.matchMedia?.(query);
    if (!media) return;
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}
