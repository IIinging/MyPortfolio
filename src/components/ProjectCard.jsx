import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <span className="project-card__cat">{project.category}</span>
      <h2 className="project-card__title">
        {/* state tells the project page to link back to the list instead of the shelf */}
        <Link to={`/projects/${project.id}`} state={{ from: "list" }}>
          {project.title}
        </Link>
      </h2>
      <p className="project-card__summary">{project.summary}</p>
      {project.tech.length > 0 && (
        <ul className="tag-list" aria-label="Tech used">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
