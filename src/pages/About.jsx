import BackToShelf from "../components/BackToShelf";

export default function About() {
  return (
    <main className="page page--narrow">
      <BackToShelf />
      <h1 className="page__title">About me</h1>
      <p className="lead">
        I’m Inging, a Computer Science student at the University of New Brunswick, currently on
        co-op at SpryPoint.
      </p>
      <p>[A few sentences about what you like building and what you’re looking for next.]</p>

      <h2 id="contact">Say hello</h2>
      <ul className="link-list">
        <li>
          Email: <a href="mailto:[your-email]">[your-email]</a>
        </li>
        <li>
          LinkedIn: <a href="[linkedin-url]">[linkedin-url]</a>
        </li>
        <li>
          GitHub: <a href="[github-url]">[github-url]</a>
        </li>
      </ul>
    </main>
  );
}
