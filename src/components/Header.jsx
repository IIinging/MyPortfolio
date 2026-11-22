import { Link, NavLink, useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

// Moves focus past the header without changing the address (so router state, like
// "opened from the list", is kept).
function skipToContent(e) {
  const target = document.getElementById("content");
  if (!target) return;
  e.preventDefault();
  target.focus();
  target.scrollIntoView();
}

export default function Header() {
  // On the list page the pill switches back to the bookshelf.
  const { pathname } = useLocation();
  const onListPage = pathname === "/projects";
  // The availability line opens the Next chapter book the same way the shelf does: it goes
  // to the shelf, which plays the book opening and then shows the page (Bookshelf.jsx).
  // Straight to the page when motion is reduced, or when it's already open.
  const reducedMotion = usePrefersReducedMotion();
  const nextChapter = "/projects/next-chapter";
  const statusLink =
    reducedMotion || pathname === nextChapter
      ? { to: nextChapter, state: { from: "shelf" } }
      : { to: "/", state: { opening: "next-chapter" } };

  return (
    <header className="site-header">
      {/* Keyboard and screen reader users can jump straight past the header */}
      <a href="#content" className="skip-link" onClick={skipToContent}>
        Skip to content
      </a>
      <div className="site-header__id">
        <Link to="/" className="site-header__name">
          <span className="site-header__title">Inging Limmanee</span>
          <span className="site-header__sub">Computer Science @ UNB · Co-⁠op at SpryPoint</span>
        </Link>
        {/* What I'm looking for, in the first screen (opens the Next chapter book) */}
        <Link to={statusLink.to} state={statusLink.state} className="site-header__status">
          Open to Fall 2027 co-⁠op and internships
        </Link>
      </div>
      <nav className="site-header__nav" aria-label="Main">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/resume">Resume</NavLink>
        {/* No separate Contact link: the contact details are at the bottom of every page */}
        {onListPage ? (
          <Link to="/" className="pill-link">
            View bookshelf
          </Link>
        ) : (
          <Link to="/projects" className="pill-link">
            View as list
          </Link>
        )}
      </nav>
    </header>
  );
}
