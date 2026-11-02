import { useState } from "react";
import FilterBar from "../components/FilterBar";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const visible = projects.filter((p) => {
    if (p.hideFromList) return false;
    if (filter !== "all" && p.group !== filter) return false;
    if (!q) return true;
    return [p.title, p.summary, p.category, ...p.tech].join(" ").toLowerCase().includes(q);
  });

  return (
    <main className="page">
      <h1 className="page__title">Everything on the shelf</h1>
      <div className="list-controls">
        <FilterBar value={filter} onChange={setFilter} />
        <label className="search">
          <span className="visually-hidden">Search projects</span>
          <input
            type="search"
            placeholder="Search by name or tech…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      {visible.length === 0 ? (
        <p className="empty">Nothing matches that yet.</p>
      ) : (
        <div className="card-grid">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </main>
  );
}
