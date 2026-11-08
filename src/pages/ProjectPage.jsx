import { Link, useLocation, useParams } from "react-router-dom";
import { getProject } from "../data/projects";
import NotFound from "./NotFound";

export default function ProjectPage() {
  const { id } = useParams();
  const fromList = useLocation().state?.from === "list";
  const project = getProject(id);
  if (!project) return <NotFound />;

  const { github, demo, paper } = project.links;

  return (
    <main className="page page--narrow">
      <Link to={fromList ? "/projects" : "/"} className="back-link">
        {fromList ? "← Back to the list" : "← Back to the shelf"}
      </Link>
      <span className="project-card__cat">{project.category}</span>
      <h1 className="page__title">{project.title}</h1>
      <p className="lead">{project.summary}</p>
      {project.tech.length > 0 && (
        <ul className="tag-list" aria-label="Tech used">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {project.body.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      {(github || demo || paper) && (
        <p className="link-row">
          {github && <a href={github}>Code on GitHub</a>}
          {demo && <a href={demo}>Live demo</a>}
          {paper && <a href={paper}>Read the paper</a>}
        </p>
      )}
    </main>
  );
}
