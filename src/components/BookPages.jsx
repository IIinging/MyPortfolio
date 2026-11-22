import { Link } from "react-router-dom";

// The writing on a project's open book: title side on the left page, the story on
// the right. Used by the project page and by the opening animation (BookFlip), so
// the text that appears as the book opens is exactly the text on the page.
export default function BookPages({ project, headingLevel: Heading = "h1" }) {
  const { github, demo, paper, contact } = project.links;

  return (
    <>
      <div className="book-spread__page book-spread__page--left">
        <span className="project-card__cat">{project.category}</span>
        <Heading className="book-spread__title">{project.title}</Heading>
        <p className="book-spread__lead">{project.summary}</p>
        {project.tech.length > 0 && (
          <ul className="tag-list" aria-label="Tech used">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        {(github || demo || paper || contact) && (
          <p className="link-row">
            {github && <a href={github}>Code on GitHub</a>}
            {demo && <a href={demo}>Live demo</a>}
            {paper && <a href={paper}>Read the paper</a>}
            {contact && <Link to="/about#contact">Let’s talk</Link>}
          </p>
        )}
      </div>

      <div className="book-spread__page book-spread__page--right">
        {/* One bullet per entry: plain text, or { text, link: { href, label } } with its own link */}
        <ul className="book-bullets">
          {project.body.map((para, i) =>
            typeof para === "string" ? (
              <li key={i}>{para}</li>
            ) : (
              <li key={i}>
                {para.text}
                <br />
                <a href={para.link.href}>{para.link.label}</a>
              </li>
            )
          )}
        </ul>
      </div>
    </>
  );
}
