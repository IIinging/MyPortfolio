import { Link } from "react-router-dom";

// A link from a bullet: addresses starting with "/" stay on the site (no page reload).
function BodyLink({ href, children }) {
  return href.startsWith("/") ? <Link to={href}>{children}</Link> : <a href={href}>{children}</a>;
}

// Splits the body into sections: each { heading } starts a new one (see projects.js).
function sectionsOf(body) {
  const sections = [{ heading: null, items: [] }];
  for (const entry of body) {
    if (entry.heading) sections.push({ heading: entry.heading, items: [] });
    else sections[sections.length - 1].items.push(entry);
  }
  return sections.filter((s) => s.heading || s.items.length > 0);
}

// The writing on a project's open book: title side on the left page, the story on
// the right. Used by the project page and by the opening animation (BookFlip), so
// the text that appears as the book opens is exactly the text on the page.
export default function BookPages({ project, headingLevel: Heading = "h1" }) {
  const { github, demo, video, report, paper, contact } = project.links;
  // Section headings sit one level under the title (plain text in the animation copy, which uses "p")
  const SectionHeading = { h1: "h2", h2: "h3", p: "p" }[Heading] ?? "h3";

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
        {project.images?.length > 0 && (
          <div className="book-figures">
            {project.images.map((img) => (
              <figure key={img.src} className="book-figure">
                <img src={img.src} alt={img.alt} loading="lazy" />
                {img.caption && <figcaption>{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}
        {(github || demo || video || report || paper || contact) && (
          <p className="link-row">
            {github && <a href={github}>Code on GitHub</a>}
            {demo && <a href={demo}>Live demo</a>}
            {video && <a href={video}>Video walkthrough</a>}
            {report && <a href={report}>Project report</a>}
            {paper && <a href={paper}>Read the paper</a>}
            {contact && <Link to="/about#contact">Let’s talk</Link>}
          </p>
        )}
      </div>

      <div className="book-spread__page book-spread__page--right">
        {sectionsOf(project.body).map((section, s) => (
          <section key={s} className="book-section">
            {section.heading && <SectionHeading className="book-section__heading">{section.heading}</SectionHeading>}
            {/* One bullet per entry: plain text, or { text, link: { href, label } } with its own link */}
            <ul className="book-bullets">
              {section.items.map((para, i) =>
                typeof para === "string" ? (
                  <li key={i}>{para}</li>
                ) : (
                  <li key={i}>
                    {para.text}
                    <br />
                    <BodyLink href={para.link.href}>{para.link.label}</BodyLink>
                  </li>
                )
              )}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
