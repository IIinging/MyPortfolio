import { Link, NavLink, useLocation } from "react-router-dom";

export default function Header() {
  // On the list page the pill switches back to the bookshelf.
  const onListPage = useLocation().pathname === "/projects";

  return (
    <header className="site-header">
      <Link to="/" className="site-header__name">
        <span className="site-header__title">Inging Limmanee</span>
        <span className="site-header__sub">Computer Science @ UNB · Co-⁠op at SpryPoint</span>
      </Link>
      <nav className="site-header__nav" aria-label="Main">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/resume">Resume</NavLink>
        {/* No separate Contact link: the contact details are at the bottom of About */}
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
