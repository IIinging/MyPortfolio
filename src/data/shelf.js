// Where each clickable thing is drawn. A new book needs its art in /public/art/items and a spot
// in both layouts.
//   box      [x, y, width, height] on the 2880 × 1800 drawing; compact = the same on the phone layout
//   depth    parallax layer: "back" (shelves), "front" (couch) or "near" (side table)
//   project  which entry the book opens (an id in projects.js)
//   type     "decor" = drawn but not clickable; spineAcross = the name runs across a flat book
//   hidden   off the shelf for now, with its art and spot kept for a future project

// full = the whole drawing; compact = phones held upright (shelves cropped to x 870–2370, couch
// at 80%, items moved inward), on a 1500 × 1690 canvas.
//   back / front / near  where back.webp, front.webp and table.webp sit (each its own parallax layer)
//   lampGlow             centre of the night glow, between the lamp and Inging's face
//   lampLight            the lamp's circle of light at night (centre and radius r)
export const LAYOUTS = {
  full: {
    width: 2880,
    height: 1800,
    back: [0, 0, 2880, 1800],
    front: [496, 941, 1866, 859],
    near: [1508, 1508, 590, 292],
    lampGlow: { x: 1729, y: 1208 },
    lampLight: { x: 1800, y: 1320, r: 560 },
  },
  compact: {
    width: 1500,
    height: 1690,
    back: [-870, 0, 2880, 1800],
    front: [3.5, 998, 1493, 687],
    near: [813, 1452, 472, 234],
    lampGlow: { x: 990, y: 1212 },
    lampLight: { x: 1047, y: 1301, r: 448 }, // moved and scaled with the couch
    // Covers the bottom-shelf gap the couch used to hide, with plain shelf copied from back.webp
    patch: { box: [635, 1138, 215, 50], from: [1200, 1138] },
  },
};

// Turns an [x, y, w, h] box into percentages of the scene, so it can scale.
export const toPercent = ([x, y, w, h], scene) => ({
  left: `${(x / scene.width) * 100}%`,
  top: `${(y / scene.height) * 100}%`,
  width: `${(w / scene.width) * 100}%`,
  height: `${(h / scene.height) * 100}%`,
});

const item = (slot, box, compact, extra) => ({
  slot,
  src: `/art/items/${slot}.webp`,
  box,
  compact,
  depth: "back",
  type: "book",
  ...extra,
});

export const shelfItems = [
  // Top shelf: education
  item("s1-b1", [246, 36, 93, 270], [280, 36, 93, 270], { project: "unb", tabBelow: true }),
  item("s1-b2", [381, 61, 86, 244], [415, 61, 86, 244], { project: "awards", tabBelow: true }),
  item("s1-b3", [515, 48, 97, 259], [549, 48, 97, 259], { project: "ib-diploma", tabBelow: true }),

  // Second shelf: the two jobs, then the projects
  item("s2-b1", [832, 374, 107, 240], [310, 374, 107, 240], { project: "teaching-assistant" }),
  item("s2-b2", [985, 342, 104, 271], [463, 342, 104, 271], { project: "sprypoint" }),
  item("s2-b3", [1599, 390, 78, 224], [729, 390, 78, 224], { project: "portfolio-site" }),
  item("s2-b4", [1681, 345, 82, 271], [811, 345, 82, 271], { project: "accounting-app" }),
  item("s2-b5", [1774, 353, 88, 265], [904, 353, 88, 265], { project: "fractals-3d" }),
  item("s2-b6", [1866, 396, 71, 219], [996, 396, 71, 219], { project: "certifications" }),

  // Third shelf (Skills and the leaning Contact book are hidden, kept for future projects)
  item("s3-b1", [424, 654, 64, 237], [62, 654, 64, 237], { project: "skills", hidden: true }),
  item("s3-b2", [488, 698, 109, 193], [140, 698, 109, 193], {
    to: "/about#contact",
    label: { category: "Contact", title: "Say hello", cta: "Click for email & links" },
    hidden: true,
  }),
  item("s3-b3", [1119, 674, 84, 219], [249, 674, 84, 219], { project: "equity-partnership" }),
  item("s3-b4", [1207, 703, 78, 190], [337, 703, 78, 190], { project: "nasa-space-apps" }),
  item("s3-b5", [1301, 640, 81, 254], [431, 640, 81, 254], { project: "school-leadership" }),
  item("s3-b6", [1397, 662, 81, 232], [527, 662, 81, 232], { project: "blood-drive" }),
  // Spare book (was the EIS Metaverse competition)
  item("s3-b7", [1490, 665, 79, 227], [620, 665, 79, 227], { hidden: true }),

  // Bottom shelf ("Next chapter" has a dashed outline: still being written)
  item("s4-b1", [2300, 972, 81, 185], [1370, 972, 81, 185], { project: "next-chapter" }),
  // The flat stack is decoration only (it used to be the reading list)
  item("s4-stack", [981, 966, 268, 194], [481, 966, 268, 194], { type: "decor" }),

  // Not books. The lamp shares the side table's "near" layer and shrinks with the couch on phones.
  item("lamp", [1705, 1291, 186, 229], [971, 1278, 149, 183], { type: "lamp", depth: "near" }),
  item("palette", [322, 425, 190, 178], [50, 425, 190, 178], { type: "funFact", fact: "palette" }),
  item("globe", [2138, 669, 133, 223], [830, 669, 133, 223], { type: "funFact", fact: "globe" }),
  item("yarn", [2457, 751, 166, 142], [1230, 751, 166, 142], { type: "funFact", fact: "yarn" }),
  // Part of the couch drawing, so it shrinks with the couch on phones
  item("pillow", [615, 1330, 322, 301], [99, 1309, 258, 241], { type: "funFact", fact: "pillow", depth: "front" }),
];
