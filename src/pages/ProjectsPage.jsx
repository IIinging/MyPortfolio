import { useState } from "react";
import FilterBar from "../components/FilterBar";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const visible = projects.filter((p) => !p.hideFromList && (filter === "all" || p.group === filter));

  return (
    <main className="page">
      <h1 className="page__title">Everything on the shelf</h1>
      <div className="list-controls">
        <FilterBar value={filter} onChange={setFilter} />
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
