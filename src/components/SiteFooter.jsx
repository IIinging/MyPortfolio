import { Link } from "react-router-dom";

// Contact details on every page, always in the same place.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <ul className="site-footer__links" aria-label="Contact">
        <li>
          <a href="mailto:iiinging49@gmail.com">iiinging49@gmail.com</a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/inginglimm">LinkedIn</a>
        </li>
        <li>
          <a href="https://github.com/IIinging">GitHub</a>
        </li>
        <li>
          <Link to="/resume">Résumé</Link>
        </li>
      </ul>
    </footer>
  );
}
