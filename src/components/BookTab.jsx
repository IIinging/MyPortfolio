// The little "Project: name" label that pops up when you hover a book.
export default function BookTab({ category, title, cta, below }) {
  return (
    <span className={`book-tab ${below ? "book-tab--below" : ""}`}>
      <span className="book-tab__cat">{category}</span>
      <span className="book-tab__title">{title}</span>
      {cta && <span className="book-tab__cta">{cta}</span>}
    </span>
  );
}
