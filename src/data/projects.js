// Everything you've done lives here. The bookshelf, the "View as list" page and
// each project page all read from this one list (the list page shows them in this order).
//
// group decides which filter a book belongs to:
//   "projects" | "experience" | "education" | "other" (only shown under "All")
// hideFromList: true keeps a book on the shelf but off the "View as list" page.
// id is also the page address: /projects/<id>. Which book shows which entry is set in shelf.js.
// links: any of { github, demo, paper } — each shows as a link at the bottom of the page.
//
// Anything in [brackets] is a placeholder — replace it with your own content.

export const projects = [
  // ---------- Experience ----------
  {
    id: "sprypoint",
    title: "Software Developer Co-op, SpryPoint",
    category: "Experience",
    group: "experience",
    summary: "September 2026 – present · Remote · SaaS platform for utility clients",
    tech: ["Java", "Play Framework", "JavaScript", "Knockout.js", "jQuery"],
    links: {},
    body: [
      "I deliver production fixes and enhancements across SpryPoint’s Java (Play Framework) and JavaScript (Knockout.js, jQuery) SaaS platform for utility clients — strengthening data validation, enforcing workflow rules, and making communication templates more reliable for end users.",
      "I resolved a recurring front-end defect that affected four user roles, and corrected notice and letter generation issues in the reporting module, improving the accuracy of customer-facing documents.",
      "I also contributed to a security audit spanning two products: assessing vulnerabilities in authentication, authorization and sensitive-data handling, and documenting each finding with reproduction steps and recommended fixes.",
    ],
  },
  {
    id: "teaching-assistant",
    title: "Teaching Assistant, CS Foundation Courses",
    category: "Experience",
    group: "experience",
    summary: "University of New Brunswick · January – April 2026 · Fredericton, NB",
    tech: [],
    links: {},
    body: [
      "I supported foundational Computer Science courses by helping students with programming concepts, problem-solving strategies, debugging and software development fundamentals.",
      "I led lab sessions that reinforced lecture material, guided students through coding exercises, and gave one-on-one academic support.",
      "I evaluated assignments and programming submissions for correctness, code quality, documentation and course requirements.",
    ],
  },

  // ---------- Projects ----------
  {
    id: "accounting-app",
    title: "Accounting Company Web Application",
    category: "Project",
    group: "projects",
    summary: "A web-based accounting app, built end to end · October 2023 – January 2024",
    tech: ["Java", "JavaScript", "MySQL", "HTML", "CSS"],
    links: { github: "https://github.com/IIinging/Accounting-Company_Webapp" },
    body: [
      "I led the end-to-end development and documentation of a web-based accounting application — planning, design, implementation, testing and evaluation — finishing with a technical report and a video walkthrough.",
      "The responsive front end is built with HTML, CSS and JavaScript, with Java on the back end and MySQL to store, retrieve and manage the company’s financial data.",
      "The code, the full project report and the video walkthrough are all in the GitHub repo.",
    ],
  },
  {
    id: "fractals-3d",
    title: "Extension of Fractals into the Third Spatial Dimension",
    category: "Research project",
    group: "projects",
    summary: "Modelling the Mandelbrot set in 3D · May – December 2023",
    tech: [],
    links: { paper: "https://acrobat.adobe.com/id/urn:aaid:sc:ap:41c9a77a-1b17-40f1-b2f4-5b9b2f0429b7" },
    body: [
      "I researched approaches for modelling the Mandelbrot set in three-dimensional space, combining fractal geometry, complex numbers, iterative functions and spatial coordinate analysis.",
      "The result is a formal research paper documenting the methodology, visual findings and mathematical interpretations, with clear explanations and visualizations.",
    ],
  },
  {
    id: "portfolio-site",
    title: "This portfolio",
    category: "Project",
    group: "projects",
    summary: "A hand-drawn bookshelf you can click through, built with React",
    tech: ["React", "JavaScript", "Vite", "CSS", "Procreate"],
    links: { github: "https://github.com/IIinging/MyPortfolio" },
    body: [
      "I drew the whole scene in Procreate — me reading on a couch in front of a bookshelf — and turned every book into a link. Each book is its own transparent layer, so it can light up with an outline that follows the drawing.",
      "It’s built with React and Vite in plain JavaScript: mouse parallax across two depth layers, a night mode switched by the lamp, hidden fun facts, a filterable list view, and a separate phone layout that rearranges the same layers to fit an upright screen.",
    ],
  },

  // ---------- Competitions & volunteering ----------
  {
    id: "nasa-space-apps",
    title: "NASA Space Apps Challenge — Local Winner",
    category: "Competition",
    group: "experience",
    summary: "A team solution for space debris · October 2021",
    tech: [],
    links: {},
    body: [
      "I worked with a multidisciplinary team and aerospace experts on the growing problem of space debris: mapping existing debris and designing an extension dock to redirect it.",
      "Presenting the idea to judges and other participants sharpened my presentation, communication and technical storytelling — and the team won the local round.",
    ],
  },
  {
    id: "equity-partnership",
    title: "Equity Partnership School Network SS4 — First Runner-Up",
    category: "Competition",
    group: "experience",
    summary: "A community entrepreneurship project · September 2022 – May 2023",
    tech: [],
    links: {},
    body: [
      "I partnered with an underprivileged school to develop and sell local products as part of a community-focused entrepreneurship initiative.",
      "I managed budgeting and financial tracking in spreadsheets to support product planning, sales and resource allocation.",
      "Along the way I built cross-cultural communication, teamwork and business development skills — and we finished first runner-up.",
    ],
  },
  {
    id: "eis-metaverse",
    title: "EIS Metaverse Business Idea Competition — First Runner-Up",
    category: "Competition",
    group: "experience",
    summary: "A virtual food concept for the metaverse · March 2022",
    tech: [],
    links: {},
    body: [
      "With my team I developed a virtual food concept for the metaverse that lets users experience sensory interactions with food.",
      "I contributed to the idea, its market positioning and the presentation design, and we earned first runner-up.",
    ],
  },
  {
    id: "school-leadership",
    title: "House Leader & Prom’24 Executive Committee",
    category: "Volunteering",
    group: "experience",
    summary: "St. Andrews International School Bangkok · April 2022 – May 2024",
    tech: [],
    links: {},
    body: [
      "As House Leader I organized school events for special occasions — planning, logistics and running them — managed volunteer teams and event promotion, oversaw budgets, and coordinated donations to underprivileged organizations.",
      "On the Prom’24 Executive Committee I coordinated venue selection, catering, transportation and accommodations, managed volunteers and the budget, and handled promotion and communication.",
    ],
  },
  {
    id: "blood-drive",
    title: "Blood Drive Organizer",
    category: "Volunteering",
    group: "experience",
    summary: "With the Red Cross · St. Andrews International School Bangkok · September 2023",
    tech: [],
    links: {},
    body: [
      "I organized an in-school blood drive in partnership with the Red Cross, overseeing logistics, communication, registration and on-site coordination.",
      "115+ people took part, donating 87 units — 34,800 ml of blood.",
    ],
  },

  // ---------- Education ----------
  {
    id: "unb",
    title: "B.Sc. Computer Science, University of New Brunswick",
    category: "Education",
    group: "education",
    summary: "Expected graduation May 2028 · GPA 4.0/4.3 · Dean’s List",
    tech: [],
    links: {},
    body: [
      "Relevant courses: Java programming, C programming, Data Structures and Algorithms, Databases, and Calculus I–III.",
      "Dean’s List, and recipient of the Edwin Jacob Special University Scholarship.",
    ],
  },
  {
    id: "awards",
    title: "Scholarships & awards",
    category: "Awards",
    group: "education",
    summary: "Dean’s List and four scholarships at UNB",
    tech: [],
    links: {},
    body: [
      "Dean’s List (2024–2025) · UNB Scholarship for Academic Excellence (2024–2025) · Edwin Jacob Special University Scholarship (2025–2026) · Dr. Jane Fritz Scholarship (2025–2026).",
      "Before UNB: UKMT (UK Mathematics Trust) Best in School award, plus gold and silver medals.",
    ],
  },
  {
    id: "ib-diploma",
    title: "IB Bilingual Diploma",
    category: "Education",
    group: "education",
    summary: "St. Andrews International School Bangkok",
    tech: [],
    links: {},
    body: ["International Baccalaureate Bilingual Diploma, with Mathematics: Analysis and Approaches, Physics and Computer Science."],
  },

  // ---------- Other (shelf only, or "All") ----------
  {
    id: "skills",
    title: "Languages & tools",
    category: "Skills",
    group: "other",
    summary: "Java, JavaScript, C, Python, SQL, HTML5, CSS",
    tech: ["Java", "JavaScript", "C", "Python", "SQL", "HTML5", "CSS", "React"],
    links: {},
    body: [
      "Frameworks & libraries: Play Framework, Knockout.js, React, MySQL.",
      "Developer tools: Git, VS Code, IntelliJ, Apache NetBeans, Docker, Jira.",
      "Spoken languages: English and Thai (native), Chinese (beginner).",
    ],
  },
  {
    id: "reading-list",
    title: "What I’m reading",
    category: "Reading list",
    group: "other",
    hideFromList: true,
    summary: "[Books or articles you’re into right now]",
    tech: [],
    links: {},
    body: ["[Book 1 — why you like it]", "[Book 2 — why you like it]"],
  },
  {
    id: "next-chapter",
    title: "Next chapter",
    category: "Coming soon",
    group: "other",
    hideFromList: true,
    summary: "Currently writing this one.",
    tech: [],
    links: {},
    body: [
      "Right now I’m on my software development co-op at SpryPoint while working toward my Computer Science degree at UNB (expected May 2028).",
      "[What you’re hoping to build or learn next.]",
    ],
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);
