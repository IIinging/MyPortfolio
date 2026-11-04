import { Link, useLocation } from "react-router-dom";

// "← Back to the shelf", shown only when this page was opened by clicking a book
// (Bookshelf passes state { from: "shelf" }). From the header links it stays hidden.
export default function BackToShelf() {
  const fromShelf = useLocation().state?.from === "shelf";
  if (!fromShelf) return null;
  return (
    <Link to="/" className="back-link">
      ← Back to the shelf
    </Link>
  );
}
