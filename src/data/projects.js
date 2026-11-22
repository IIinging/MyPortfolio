// Everything you've done lives here. The bookshelf, the "View as list" page and
// each project page all read from this one list (the list page shows them in this order:
// strongest evidence first, earlier school work after).
//
// group decides which filter a book belongs to:
//   "projects" | "experience" | "education" | "other" (only shown under "All")
// hideFromList: true keeps a book on the shelf but off the "View as list" page.
// id is also the page address: /projects/<id>. Which book shows which entry is set in shelf.js.
// spine: the short name written up the book’s spine on the shelf (a word or two).
// Leave it out for a blank spine (like Next chapter).
// links: any of { github, demo, video, report, paper, contact }; each shows as a link on the left page.
// images: optional [{ src, alt, caption }], shown in a row on the left page (renders, screenshots).
// contact: true adds a "Let’s talk" link to the contact section of the About page.
// body: one bullet per entry. An entry can also be:
//   { text, link: { href, label } }  a bullet that ends with its own link ("/..." links stay on the site)
//   { heading: "..." }               starts a new section (a small heading, then its own bullets)
//
// No hyphens or dashes anywhere in the text, except "Co-op" (see "Writing" in CLAUDE.md).
// Each "Co-op" has an invisible word joiner (⁠) after the hyphen, so it never splits across two lines.

const ACCOUNTING_REPO = "https://github.com/IIinging/Accounting-Company_Webapp";

export const projects = [
  // ---------- Experience: the co-op leads ----------
  {
    id: "sprypoint",
    title: "Software Developer Co-⁠op, SpryPoint",
    spine: "SpryPoint",
    category: "Experience",
    group: "experience",
    summary: "September to December 2026 · Remote · Small Application Team, a team of 7",
    tech: ["Java", "Play Framework", "JavaScript", "Knockout.js", "jQuery", "PostgreSQL", "Docker", "pgAdmin"],
    links: {},
    body: [
      { heading: "So far, with 4 weeks still to go" },
      "38 tickets closed and 36 pull requests merged for 7 utility clients, including 6 customer requests. I also reviewed 24 pull requests for teammates.",
      { heading: "What I worked on" },
      "I fixed 8 defects, including a stale image bug in all 4 portal roles (Admin, Tester, Company and External user). Users no longer need to refresh the page to see an updated image or PDF.",
      "I delivered 16 letter and notice tickets, including a complete set of 7 templates for one client (its letterhead plus first, second, overdue, final, failed and deficiency notices), 2 installation letters for another, and fixes for 5 more.",
      "I added validation and required field rules to communication templates, so a misconfigured letter template is blocked before it is sent. I also locked a registration’s status once it is approved.",
      "I took 8 security items through to release in an audit across two products. The work covered authentication and authorization on web and API endpoints, account lockout and session controls, logging of sensitive data, and input handling on inbound integrations.",
    ],
  },

  // ---------- Projects ----------
  {
    id: "accounting-app",
    title: "Accounting Company Web Application",
    spine: "Accounting App",
    category: "Project",
    group: "projects",
    summary: "A document database that moved a real accounting firm off paper files · Solo project · October 2023 to January 2024",
    tech: ["Java", "JSP", "Java Servlets", "JDBC", "MySQL", "HTML", "CSS", "Bootstrap"],
    links: {
      github: ACCOUNTING_REPO,
      video: `${ACCOUNTING_REPO}/blob/main/Accounting%20Company%20Webapp%20-%20Video%20Run%20Through.mp4`,
      report: `${ACCOUNTING_REPO}/blob/main/Accounting%20Company%20Webapp%20Report.pdf`,
    },
    body: [
      { heading: "The problem" },
      "An accounting firm owner kept years of paper files for many client businesses. Documents got misplaced, and changes to a client’s company registration were sometimes missed at year end. Off the shelf accounting software was made for small businesses, not a firm whose staff need different levels of access.",
      { heading: "What I built" },
      "On my own, as my IB Computer Science HL Internal Assessment, I planned, designed, built and tested a Java web app (JSP and Servlets) on a MySQL database of 4 tables. Staff store and download each client’s registrations and yearly financial statements as PDF, Excel, Word or image files.",
      "A login with 3 access levels. Admins can do everything, managers can add but not delete, and employees can only view.",
      { heading: "Decisions" },
      "A web app, so every employee uses the same version from their own computer with nothing to install. Because anyone can reach a website, I added accounts and logins.",
      "JDBC rather than Hibernate, because it was quicker to learn within the project’s deadline.",
      "After seeing my first design, the client asked for registrations sorted newest first instead of a list she reset by hand, so I changed it.",
      { heading: "Result" },
      "It met every success criterion agreed with the client. Her feedback was that letting staff create their own accounts while the admin manages access saves time.",
    ],
  },
  {
    id: "fractals-3d",
    title: "Extension of Fractals into the Third Spatial Dimension",
    spine: "3D Fractals",
    category: "Research project",
    group: "projects",
    summary: "IB Mathematics: Analysis and Approaches HL Extended Essay · 2,919 words · Completed May 2024",
    tech: ["Complex numbers", "Polar & spherical coordinates", "Iterative functions", "Mandelbulb 3D"],
    links: { paper: "/papers/Fractals_3D_Extended_Essay.pdf" },
    images: [
      {
        src: "/art/projects/mandelbulb-power-2.webp",
        alt: "A colourful 3D fractal shaped like a bulb with a smaller bulb and spikes to its left",
        caption: "Power 2",
      },
      {
        src: "/art/projects/mandelbulb-power-8.webp",
        alt: "A green 3D fractal shaped like a rounded block, covered in repeating bulbs",
        caption: "Power 8",
      },
    ],
    body: [
      { heading: "The question" },
      "To what extent can fractals be extended into the third spatial dimension? The Mandelbrot set is built by repeating z² + c on complex numbers, which only live on a flat plane, so there is no direct 3D version.",
      { heading: "Method" },
      "I rewrote the Mandelbrot iteration in polar coordinates, where squaring a point squares its radius and doubles its angle. Then I extended the same idea to spherical coordinates, where raising a 3D point to the power n raises its radius to n and multiplies both angles by n. This gives the Mandelbulb.",
      "I rendered the Mandelbulb at power 2 and power 8 in Mandelbulb 3D, and the essay includes code that tests whether a point is in each set.",
      { heading: "Findings" },
      "The Mandelbulb shows how a fractal can be carried into three dimensions. The power 2 version is the true 3D counterpart of the Mandelbrot formula, but my renders weren’t detailed enough to show its self similarity when zoomed in. Power 8 gives the well known, more detailed shape.",
      "3D fractals take far more computation to render and are harder to read, since you have to rotate them and look inside. As further work, I generalised the formula to four dimensions with hyperspherical coordinates.",
    ],
  },
  {
    id: "portfolio-site",
    title: "This portfolio",
    spine: "Portfolio",
    category: "Project",
    group: "projects",
    summary: "A hand drawn bookshelf you can click through · Solo project · October to November 2026",
    tech: ["React", "JavaScript", "Vite", "CSS", "Python", "Procreate"],
    links: { github: "https://github.com/IIinging/MyPortfolio" },
    body: [
      { heading: "Why a bookshelf" },
      "I wanted a portfolio that feels like me. I drew the whole scene in Procreate (me reading on a couch in front of a bookshelf), and every book on it opens something I’ve done.",
      { heading: "How it’s built" },
      "React and Vite in plain JavaScript, with no UI libraries. A Python script turns my Procreate layers into one transparent WebP cut out per book, so each book lights up with an outline that follows the drawing.",
      "Mouse parallax across three depth layers, a night mode switched by the lamp, 11 hand drawn frames for the book opening, and a separate phone layout that rearranges the same drawing for an upright screen. All the artwork together weighs about 540 KB.",
      { heading: "Accessibility" },
      "Every book, the lamp and the fun facts are real buttons with names a screen reader announces, and all of them work from the keyboard. On touch screens the first tap peeks and the second opens.",
      "Parallax and the book animation switch off for anyone who prefers reduced motion, Esc closes a book, and the whole shelf is also a plain list you can filter. A skip link jumps past the header, and my contact links are at the bottom of every page.",
      { heading: "What I’d change" },
      "The night theme inverts my line art, so I want to test every colour pair against WCAG contrast rules. I’d also like the phone version of a project page to feel more like the open book.",
    ],
  },
  {
    id: "teaching-assistant",
    title: "Teaching Assistant, Java Programming I and II",
    spine: "Teaching Assistant",
    category: "Experience",
    group: "experience",
    summary: "University of New Brunswick · CS1073 and CS1083 · January to April 2026 · Fredericton, NB",
    tech: ["Java"],
    links: {},
    body: [
      "I supervised 2 lab sessions a week for CS1073 and CS1083, UNB’s two introductory Java programming courses.",
      "I helped students individually as they debugged their Java code and worked through problem solving, object oriented programming and core programming concepts.",
      "I graded assignments and programming submissions for correctness, code quality, documentation and course requirements.",
    ],
  },

  // ---------- Education ----------
  {
    id: "unb",
    title: "Bachelor of Computer Science, University of New Brunswick",
    spine: "UNB",
    category: "Education",
    group: "education",
    summary: "Fredericton, NB · Expected May 2028 · GPA 4.0/4.3 · Dean’s List",
    tech: [],
    links: {},
    body: [
      "Co-⁠op work terms are part of the program, including my term at SpryPoint.",
      "Relevant courses: Java programming, C programming, Data Structures and Algorithms, Databases, and Calculus I, II and III.",
      { text: "Dean’s List (2024/25) and three scholarships.", link: { href: "/projects/awards", label: "See Awards" } },
    ],
  },
  {
    id: "awards",
    title: "Scholarships & awards",
    spine: "Awards",
    category: "Awards",
    group: "education",
    summary: "Dean’s List and three scholarships at UNB",
    tech: [],
    links: {},
    body: [
      { heading: "Merit, at UNB" },
      "Dean’s List (2024/25)",
      "UNB Scholarship for Academic Excellence (2024/25)",
      "Edwin Jacob Special University Scholarship (2025/26)",
      "Dr. Jane Fritz Scholarship (2025/26)",
      { heading: "Math competitions, before UNB" },
      "UKMT (UK Mathematics Trust): Best in School award, plus gold and silver medals.",
    ],
  },
  {
    id: "ib-diploma",
    title: "IB Bilingual Diploma",
    spine: "IB Diploma",
    category: "Education",
    group: "education",
    summary: "St. Andrews International School Bangkok · Completed May 2024",
    tech: [],
    links: {},
    body: [
      "International Baccalaureate Bilingual Diploma",
      "Higher Level: Computer Science, Mathematics: Analysis and Approaches, Physics",
      "Standard Level: Thai A, English A, Economics",
      {
        text: "My Extended Essay (Mathematics: Analysis and Approaches HL) extended fractals into three dimensions.",
        link: { href: "/projects/fractals-3d", label: "Read about it" },
      },
    ],
  },

  // ---------- Earlier: competitions & volunteering ----------
  {
    id: "nasa-space-apps",
    title: "NASA Space Apps Challenge 2021: Local Winner",
    spine: "NASA Space Apps",
    category: "Competition",
    group: "experience",
    summary: "Online · Joined EmOne, a space startup, in a team of 4 · October 2021",
    tech: [],
    links: {},
    body: [
      "I joined EmOne, a startup already working on space debris, as one of a team of 4 for the challenge.",
      "EmOne led the technical work, building on plans they already had for mapping existing debris and designing an extension dock to redirect it. Working alongside them taught me a lot about how a real engineering idea is developed.",
      "My role was the presentation. I pitched the solution to the judges, turning the technical work into a clear story, and we won the local round.",
    ],
  },
  {
    id: "equity-partnership",
    title: "Equity Partnership School Network SS4: First Runner Up",
    spine: "Equity SS4",
    category: "Competition",
    group: "experience",
    summary: "Lurin, a soap brand built with a partner school in Surin · September 2022 to May 2023",
    tech: [],
    links: {},
    body: [
      "My school was paired with a school in Surin, Thailand, to build and sell a local product together, as one of 10 paired teams from 20 schools.",
      "We created Lurin, soaps made from silkworm cocoons, a local product and traditional knowledge of Surin. The name joins “Lunar”, for beauty, with “Surin”.",
      "I managed budgeting and financial tracking in spreadsheets for product planning, sales and resources, and we finished first runner up.",
    ],
  },
  {
    id: "school-leadership",
    title: "House Leader & Prom’24 Executive Committee",
    spine: "House Leader",
    category: "Volunteering",
    group: "experience",
    summary: "St. Andrews International School Bangkok · April 2022 to May 2024",
    tech: [],
    links: {},
    body: [
      "As House Leader I ran school wide events for over 1,000 students, including Valentine’s Day, Halloween and fundraisers, and managed hundreds of volunteers across them, from planning and logistics to promotion and budgets.",
      "I also coordinated donations to organizations in need.",
      "On the Prom’24 Executive Committee I coordinated the venue, catering, transportation and accommodations, along with volunteers, the budget and communication.",
    ],
  },
  {
    id: "blood-drive",
    title: "Blood Drive Organizer",
    spine: "Blood Drive",
    category: "Volunteering",
    group: "experience",
    summary: "With the Red Cross · St. Andrews International School Bangkok · September 2023",
    tech: [],
    links: {},
    body: [
      "A friend and I started our school’s first blood drive, in partnership with the Red Cross, and ran the logistics, communication, registration and coordination on the day.",
      "115+ people took part, donating 87 units (34,800 ml) of blood.",
      "The school has kept running it since I graduated.",
    ],
  },

  // ---------- Other (shelf only, or "All") ----------
  {
    id: "skills",
    title: "Languages & tools",
    spine: "Skills",
    category: "Skills",
    group: "other",
    summary: "Java, JavaScript, C, Python, SQL, HTML, CSS",
    tech: ["Java", "JavaScript", "C", "Python", "SQL", "HTML", "CSS", "React"],
    links: {},
    body: [
      "Frameworks & libraries: Play Framework, React, Knockout.js, jQuery, Bootstrap.",
      "Databases: PostgreSQL, MySQL.",
      "Developer tools: Git, Docker, pgAdmin, Jira, VS Code, IntelliJ, Apache NetBeans.",
      "Spoken languages: English and Thai (native), Chinese (beginner).",
    ],
  },
  {
    id: "certifications",
    title: "Licences & certifications",
    spine: "Certifications",
    category: "Certifications",
    group: "other",
    summary: "Courses and credentials I’ve completed alongside my degree",
    tech: [],
    links: {},
    // One line per licence or certificate: name · issuer · when, with a link to check it
    body: [
      {
        text: "Claude Academy: Claude 101 · Anthropic · Issued September 2026",
        link: { href: "https://academy.claude.com/verify/e4256d7f4197dfa878e43ec1805038cb", label: "Show credential" },
      },
    ],
  },
  {
    id: "next-chapter",
    title: "Next chapter",
    category: "Open to opportunities",
    group: "other",
    summary: "Looking for a Fall 2027 co-⁠op or internship",
    tech: [],
    links: { contact: true },
    body: [
      "I’m looking for a software developer co-⁠op or internship for Fall 2027.",
      "I’m based in Fredericton, so somewhere nearby or remote would be lovely, and I’m happy to relocate for the right role.",
      "This chapter is still unwritten. Maybe it’s one we write together, so if you have a role or project in mind, I’d love to have the conversation.",
    ],
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);
