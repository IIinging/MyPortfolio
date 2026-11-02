import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page page--narrow">
      <h1 className="page__title">This book isn’t on the shelf</h1>
      <p>
        <Link to="/">Back to the bookshelf</Link>
      </p>
    </main>
  );
}
