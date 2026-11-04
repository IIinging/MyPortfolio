import { useState } from "react";
import { Link } from "react-router-dom";
import Bookshelf from "../components/Bookshelf";
import FilterBar from "../components/FilterBar";
import FunFactCounter from "../components/FunFactCounter";
import RewardNote from "../components/RewardNote";

export default function Home() {
  const [filter, setFilter] = useState("all");

  return (
    <main className="home">
      <h1 className="visually-hidden">Inging Limmanee — portfolio</h1>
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
