import { useState } from "react";
import { Link } from "react-router-dom";
import Bookshelf from "../components/Bookshelf";
import FilterBar from "../components/FilterBar";
import FunFactCounter from "../components/FunFactCounter";
import RewardNote from "../components/RewardNote";

// behind: an open book is lying over the shelf (see App.jsx), so the whole page is
// faded and can't be clicked or reached by keyboard / screen reader until it closes.
export default function Home({ behind = false }) {
  const [filter, setFilter] = useState("all");

  return (
    <main
      className={`home ${behind ? "home--behind" : ""}`}
      aria-hidden={behind || undefined}
      inert={behind ? "" : undefined}
    >
      <h1 className="visually-hidden">Inging Limmanee, portfolio</h1>
      <div className="home__scene-wrap">
        <Bookshelf filter={filter} />
        <div className="home__controls">
          <FilterBar value={filter} onChange={setFilter} />
          <FunFactCounter />
        </div>
        <RewardNote />
      </div>
      <p className="home__hint">
        {/* CSS shows one or the other: phones can't hover */}
        <span className="hint--hover">Hover</span>
        <span className="hint--touch">Tap</span> a book to peek · psst, a few things here hide fun facts ·{" "}
        <Link to="/projects">Prefer a list?</Link>
      </p>
    </main>
  );
}
