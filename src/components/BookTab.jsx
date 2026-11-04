// The little "Project: name" label that pops up when you hover a book.
// peek = touch screen: show an "Open" button instead of the hint. It's part of the
// book's own <button>, so tapping it opens the book (no button inside a button).
export default function BookTab({ category, title, cta, below, align = "center", peek }) {
  const classes = ["book-tab", below && "book-tab--below", `book-tab--${align}`, peek && "book-tab--peek"]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={classes}>
      <span className="book-tab__cat">{category}</span>
      <span className="book-tab__title">{title}</span>
      {peek ? (
        <span className="book-tab__open">
          Open
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      ) : (
        cta && <span className="book-tab__cta">{cta}</span>
      )}
    </span>
  );
}
