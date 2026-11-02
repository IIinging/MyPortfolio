// Everything you've done lives here. The bookshelf, the "View as list" page and
// each project page all read from this one list.
//
// group decides which filter a book belongs to:
//   "projects" | "experience" | "education" | "other" (only shown under "All")
// hideFromList: true keeps a book on the shelf but off the "View as list" page.
//
// Anything in [brackets] is a placeholder — replace it with your own content.

export const projects = [
  {
    id: "sprypoint",
    title: "Co-op at SpryPoint",
    category: "Experience",
    group: "experience",
    summary: "[One line on what you work on at SpryPoint]",
    tech: ["[Tech 1]", "[Tech 2]"],
    links: {},
    body: [
      "[What the team does and what you were responsible for.]",
      "[Something you built or improved, and the result.]",
    ],
  },
  {
    id: "unb",
    title: "B.Sc. Computer Science, UNB",
    category: "Education",
    group: "education",
    summary: "University of New Brunswick · [Expected graduation year]",
    tech: [],
    links: {},
    body: ["[Relevant courses, focus areas, or clubs.]"],
  },
  ...[1, 2, 3, 4, 5, 6].map((n) => ({
    id: `project-${n}`,
    title: `[Project ${n} name]`,
    category: "Project",
    group: "projects",
    summary: `[One-line description of project ${n}]`,
    tech: ["[Tech]"],
    links: { github: "", demo: "" },
    body: ["[The problem, what you built, and what you learned.]"],
  })),
  {
    id: "course-project",
    title: "[Course project]",
    category: "Course project",
    group: "projects",
    summary: "[Course code — what you built]",
    tech: ["[Tech]"],
    links: { github: "" },
    body: ["[Describe the assignment and your part in it.]"],
  },
  {
    id: "skills",
    title: "Languages & tools",
    category: "Skills",
    group: "other",
    summary: "JavaScript, React, [more]",
    tech: ["JavaScript", "React", "[More]"],
    links: {},
    body: ["[Group your skills: languages, frameworks, tools.]"],
  },
  {
    id: "award",
    title: "[Award or achievement]",
    category: "Award",
    group: "education",
    summary: "[What it was for]",
    tech: [],
    links: {},
    body: ["[Details.]"],
  },
  {
    id: "hackathon",
    title: "[Hackathon]",
    category: "Activity",
    group: "experience",
    summary: "[Event name — what your team built]",
    tech: ["[Tech]"],
    links: {},
    body: ["[Details.]"],
  },
  {
    id: "club",
    title: "[Club or volunteering]",
    category: "Activity",
    group: "experience",
    summary: "[Your role]",
    tech: [],
    links: {},
    body: ["[Details.]"],
  },
  {
    id: "certification",
    title: "[Certification]",
    category: "Certification",
    group: "education",
    summary: "[Issuer · year]",
    tech: [],
    links: {},
    body: ["[Details.]"],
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
    body: ["[What you’re working on or hoping to build next.]"],
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);
