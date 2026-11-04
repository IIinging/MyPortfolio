import { Link, NavLink, useLocation } from "react-router-dom";

export default function Header() {
  // On the list page the pill switches back to the bookshelf.
  const onListPage = useLocation().pathname === "/projects";

  return (
    <header className="site-header">
      <Link to="/" className="site-header__name">
        <span className="site-header__title">Inging Limmanee</span>
        <span className="site-header__sub">Computer Science @ UNB · Co-op at SpryPoint</span>
      </Link>
      <nav className="site-header__nav" aria-label="Main">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/resume">Resume</NavLink>
        {/* Plain Link: NavLink ignores the #hash, so it would mark About and Contact both as current */}
        <Link to="/about#contact">Contact</Link>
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
