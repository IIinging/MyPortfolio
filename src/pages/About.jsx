import BackToShelf from "../components/BackToShelf";

export default function About() {
  return (
    <main className="page page--narrow">
      <BackToShelf />
      <h1 className="page__title">About me</h1>
      <p className="lead">
        I’m Inging (Thanyaphon), a Computer Science student at the University of New Brunswick and a
        Software Developer co-op at SpryPoint.
      </p>
      <p>
        At SpryPoint I work on a Java and JavaScript SaaS platform for utility clients, and before that I
        was a teaching assistant for UNB’s foundation CS courses. I went to high school in Bangkok, where I
        earned the IB Bilingual Diploma — I speak English and Thai, and a little Chinese.
      </p>
      <p>[A few sentences about what you like building and what you’re looking for next.]</p>

      <h2 id="contact">Say hello</h2>
      <ul className="link-list">
        <li>
          Email: <a href="mailto:iiinging49@gmail.com">iiinging49@gmail.com</a>
        </li>
        <li>
          LinkedIn: <a href="https://www.linkedin.com/in/inginglimm">linkedin.com/in/inginglimm</a>
        </li>
        <li>
          GitHub: <a href="https://github.com/IIinging">github.com/IIinging</a>
        </li>
      </ul>
    </main>
  );
}
