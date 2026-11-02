// Where each clickable thing is drawn in your picture.
// box = [x, y, width, height] in pixels on the original 2880 × 1800 canvas.
// depth = which parallax layer it moves with ("back" = shelves, "front" = couch).
//
// To give a book to a different project, change its `project` id.
// To add a new book: draw it, export it to /public/art/items, add a line here.

export const SCENE = { width: 2880, height: 1800 };

// Centre of the lamp shade — where the warm glow sits in night mode.
export const LAMP_GLOW = { x: 395, y: 440 };

const item = (slot, box, extra) => ({
  slot,
  src: `/art/items/${slot}.webp`,
  box,
  depth: "back",
  type: "book",
  ...extra,
});

export const shelfItems = [
  // Top shelf (tabs open below so they don't go off-screen)
  item("s1-b1", [246, 36, 93, 270], { project: "sprypoint", tabBelow: true }),
  item("s1-b2", [381, 61, 86, 244], { project: "unb", tabBelow: true }),
  item("s1-b3", [515, 48, 97, 259], {
    href: "/resume.pdf",
    label: { category: "Résumé", title: "My résumé", cta: "Click to download" },
    tabBelow: true,
  }),

  // Second shelf
  item("s2-b1", [832, 374, 107, 240], { project: "project-1" }),
  item("s2-b2", [985, 342, 104, 271], { project: "project-2" }),
  item("s2-b3", [1599, 390, 78, 224], { project: "project-3" }),
  item("s2-b4", [1681, 345, 82, 271], { project: "project-4" }),
  item("s2-b5", [1774, 353, 88, 265], { project: "project-5" }),
  item("s2-b6", [1866, 396, 71, 219], { project: "project-6" }),

  // Third shelf
  item("s3-b1", [424, 654, 64, 237], { project: "skills" }),
  item("s3-b2", [488, 698, 109, 193], { project: "next-chapter" }),
  item("s3-b3", [1119, 674, 84, 219], { project: "award" }),
  item("s3-b4", [1207, 703, 78, 190], { project: "hackathon" }),
  item("s3-b5", [1301, 640, 81, 254], { project: "club" }),
  item("s3-b6", [1397, 662, 81, 232], { project: "course-project" }),
  item("s3-b7", [1490, 665, 79, 227], { project: "certification" }),

  // Bottom shelf
  item("s4-b1", [2290, 936, 96, 228], {
    to: "/about#contact",
    label: { category: "Contact", title: "Say hello", cta: "Click for email & links" },
  }),
  item("s4-stack", [981, 966, 268, 194], { project: "reading-list" }),

  // Not books
  item("lamp", [302, 389, 186, 227], { type: "lamp" }),
  item("globe", [2138, 669, 133, 223], { type: "funFact", fact: "globe" }),
  item("yarn", [2457, 751, 166, 142], { type: "funFact", fact: "yarn" }),
  item("pillow", [615, 1330, 322, 301], { type: "funFact", fact: "pillow", depth: "front" }),
];
