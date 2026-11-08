import { useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getProject } from "../data/projects";
import { BOOK_FRAMES } from "../components/BookFlip";
import BookPages from "../components/BookPages";
import NotFound from "./NotFound";

// A project page is the open book from the opening animation: Inging's last frame is
// the background, with the title side on the left page and the story on the right.
// overShelf: the book lies over the bookshelf, which stays behind it faded (App.jsx);
// clicking anywhere outside the book (or pressing Esc) closes it and goes back.
// On narrow screens the spread would be too small to read, so it becomes a plain page
// (see "Project page as an open book" in pages.css).
export default function ProjectPage({ overShelf = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const fromList = useLocation().state?.from === "list";
  const project = getProject(id);

  // closing: the shelf plays this book closing as you go back (BookFlip)
  const back = fromList ? { to: "/projects" } : { to: "/", state: { closing: true, project: id } };

  useEffect(() => {
    if (!project || !overShelf) return;
    const goBack = () => navigate(back.to, { state: back.state });
    const onClick = (e) => {
      // Inside the book, the header, or any link/button: not a click "outside"
      if (e.target.closest(".book-spread__book, .book-spread__page, .site-header, a, button")) return;
      goBack();
    };
    const onKey = (e) => e.key === "Escape" && goBack();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, overShelf]);

  if (!project) return <NotFound />;

  return (
    <main className={`page book-page ${overShelf ? "book-page--over" : ""}`}>
      <Link to={back.to} state={back.state} className="back-link">
        {fromList ? "← Back to the list" : "← Back to the shelf"}
      </Link>

      <article className="book-spread">
        <img className="book-spread__art" src={BOOK_FRAMES[BOOK_FRAMES.length - 1]} alt="" />
        {/* The drawn book's outline, so clicks on it count as "inside the book" */}
        <div className="book-spread__book" />
        <BookPages project={project} />
      </article>
    </main>
  );
}
