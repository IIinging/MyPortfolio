import { matchPath, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import SiteFooter from "./components/SiteFooter";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectPage from "./pages/ProjectPage";
import About from "./pages/About";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";
import { getProject } from "./data/projects";
import { useMediaQuery } from "./hooks/useMediaQuery";

// Scroll to the top (or to #anchor) when the route changes.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// A different browser tab title on every page ("Accounting Company Web Application · Inging Limmanee").
const SITE = "Inging Limmanee";
const PAGE_TITLES = { "/projects": "Everything on the shelf", "/about": "About me", "/resume": "Résumé" };
function TitleManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    const book = matchPath("/projects/:id", pathname);
    const name = pathname === "/" ? null : book ? getProject(book.params.id)?.title ?? "Not found" : PAGE_TITLES[pathname] ?? "Not found";
    // The invisible word joiner in "Co-op" isn't needed in a tab title
    document.title = name ? `${name.replace(/⁠/g, "")} · ${SITE}` : `${SITE} · Portfolio`;
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  // Phones show project pages as plain pages, with no shelf behind them
  const wide = useMediaQuery("(min-width: 721px)");

  // An open book lies over the bookshelf (unless it was opened from the list page):
  // the same Home stays mounted underneath, faded, so the shelf never gets swapped
  // for a fresh copy when the book finishes opening or starts closing.
  const book = matchPath("/projects/:id", location.pathname);
  const overShelf = Boolean(wide && book && getProject(book.params.id) && location.state?.from !== "list");
  const showHome = location.pathname === "/" || overShelf;

  return (
    <>
      <ScrollManager />
      <TitleManager />
      <Header />
      {/* id="content": where the skip link in the header lands */}
      <div className="app-stage" id="content" tabIndex={-1}>
        {showHome && <Home behind={overShelf} />}
        <Routes>
          <Route path="/" element={null} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectPage overShelf={overShelf} />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <SiteFooter />
    </>
  );
}
