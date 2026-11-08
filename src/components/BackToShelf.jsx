import { Link, useLocation } from "react-router-dom";

// "← Back to the shelf", shown only when this page was opened by clicking a book
// (Bookshelf passes state { from: "shelf" }). From the header links it stays hidden.
export default function BackToShelf() {
  const fromShelf = useLocation().state?.from === "shelf";
  if (!fromShelf) return null;
  return (
    // closing: the shelf plays the book closing as you go back (BookFlip)
    <Link to="/" state={{ closing: true }} className="back-link">
      ← Back to the shelf
    </Link>
  );
}
