import { Link, useLocation } from "react-router-dom";

// "← Back to the shelf", shown only when the page was opened from a book (state { from: "shelf" }).
export default function BackToShelf() {
  const fromShelf = useLocation().state?.from === "shelf";
  if (!fromShelf) return null;
  return (
    // closing: the shelf plays the book closing on the way back
    <Link to="/" state={{ closing: true }} className="back-link">
      ← Back to the shelf
    </Link>
  );
}
