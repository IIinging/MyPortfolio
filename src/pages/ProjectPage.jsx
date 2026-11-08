import { Link, useLocation, useParams } from "react-router-dom";
import { getProject } from "../data/projects";
import { BOOK_FRAMES } from "../components/BookFlip";
import BookPages from "../components/BookPages";
import NotFound from "./NotFound";

// A project page is the open book from the opening animation: Inging's last frame is
// the background, with the title side on the left page and the story on the right.
// On narrow screens the spread would be too small to read, so it becomes a plain page
// (see "Project page as an open book" in pages.css).
export default function ProjectPage() {
  const { id } = useParams();
  const fromList = useLocation().state?.from === "list";
  const project = getProject(id);
  if (!project) return <NotFound />;

  return (
    <main className="page book-page">
      {/* closing: the shelf plays this book closing as you go back (BookFlip) */}
      <Link
        to={fromList ? "/projects" : "/"}
        state={fromList ? undefined : { closing: true, project: id }}
        className="back-link"
      >
        {fromList ? "← Back to the list" : "← Back to the shelf"}
      </Link>

      <article className="book-spread">
        <img className="book-spread__art" src={BOOK_FRAMES[BOOK_FRAMES.length - 1]} alt="" />
        <BookPages project={project} />
      </article>
    </main>
  );
}
