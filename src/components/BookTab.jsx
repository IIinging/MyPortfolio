// The label that pops up over a hovered book. peek (touch screens) shows an Open "button" that
// is really part of the book's own <button>, since buttons can't nest.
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
