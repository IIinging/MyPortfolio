// Where each clickable thing is drawn in your picture.
// box = [x, y, width, height] in pixels on the original 2880 × 1800 canvas.
// compact = the same thing on the phone layout (see LAYOUTS.compact below).
// depth = which parallax layer it moves with ("back" = shelves, "front" = couch).
//
// To give a book to a different project, change its `project` id.
// To add a new book: draw it, export it to /public/art/items, add a line here
// (with a spot for it on the phone layout too).
// type "decor": drawn on the shelf but not clickable (no button, no tab), like the book stack.
// spineAcross: true for books lying flat, so the spine name runs across instead of up.
// hidden: true takes a book off the shelf for now (not drawn, not clickable) but keeps its
// art and its spot, ready for when there are more projects to give it.

// Two ways to lay out the scene:
// - full:    the whole drawing (desktop, tablets, phones held sideways).
// - compact: phones held upright. A narrower crop of the shelves (x 870–2370 of the
//   drawing), the couch scaled to 80% so it still fits, and every item moved inward
//   onto empty shelf space so nothing overlaps. Positions are on a 1500 × 1690 canvas.
// back / front / near = where back.webp (shelves), front.webp (couch + Inging) and
// table.webp (the side table — the lamp stands on it) sit. Each is its own parallax
// layer, nearer ones moving more. lampGlow = centre of the warm night glow — halfway
// between the lamp shade and Inging's face, so the lamp lights her face.
// lampLight = the circle the lamp lights up at night: centred on the lamp shade, radius r.
// Inside it the drawing goes back to dark lines on light paper (her face, the lamp, the table).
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
    lampLight: { x: 1047, y: 1301, r: 448 }, // the full layout's, moved and scaled with the couch
    // The bottom shelf has a gap that the couch used to hide; cover it with a
    // copy of a plain stretch of shelf from further left in back.webp.
    patch: { box: [635, 1138, 215, 50], from: [1200, 1138] },
  },
};

// Turns an [x, y, w, h] box into percentages of the scene, so the scene can scale.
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
  // Top shelf: all the education books together (tabs open below so they don't go off-screen)
  item("s1-b1", [246, 36, 93, 270], [280, 36, 93, 270], { project: "unb", tabBelow: true }),
  item("s1-b2", [381, 61, 86, 244], [415, 61, 86, 244], { project: "awards", tabBelow: true }),
  item("s1-b3", [515, 48, 97, 259], [549, 48, 97, 259], { project: "ib-diploma", tabBelow: true }),

  // Second shelf: the two jobs together (TA, then SpryPoint), then the projects
  item("s2-b1", [832, 374, 107, 240], [310, 374, 107, 240], { project: "teaching-assistant" }),
  item("s2-b2", [985, 342, 104, 271], [463, 342, 104, 271], { project: "sprypoint" }),
  item("s2-b3", [1599, 390, 78, 224], [729, 390, 78, 224], { project: "portfolio-site" }),
  item("s2-b4", [1681, 345, 82, 271], [811, 345, 82, 271], { project: "accounting-app" }),
  item("s2-b5", [1774, 353, 88, 265], [904, 353, 88, 265], { project: "fractals-3d" }),
  item("s2-b6", [1866, 396, 71, 219], [996, 396, 71, 219], { project: "certifications" }),

  // Third shelf
  // Off the shelf for now (hidden), kept for future projects: Skills and the leaning Contact book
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
  // Spare book (was the EIS Metaverse competition), off the shelf until a new project needs it
  item("s3-b7", [1490, 665, 79, 227], [620, 665, 79, 227], { hidden: true }),

  // Bottom shelf ("Next chapter" is drawn with a dashed outline — still being written)
  item("s4-b1", [2300, 972, 81, 185], [1370, 972, 81, 185], { project: "next-chapter" }),
  // The stack of books lying flat is just decoration (it used to be the reading list)
  item("s4-stack", [981, 966, 268, 194], [481, 966, 268, 194], { type: "decor" }),

  // Not books
  // The lamp stands on the side table (table.webp), and the two share the nearest
  // parallax layer ("near"). On the phone they shrink with the couch.
  item("lamp", [1705, 1291, 186, 229], [971, 1278, 149, 183], { type: "lamp", depth: "near" }),
  item("palette", [322, 425, 190, 178], [50, 425, 190, 178], { type: "funFact", fact: "palette" }),
  item("globe", [2138, 669, 133, 223], [830, 669, 133, 223], { type: "funFact", fact: "globe" }),
  item("yarn", [2457, 751, 166, 142], [1230, 751, 166, 142], { type: "funFact", fact: "yarn" }),
  // The pillow is part of the couch drawing, so on the phone it shrinks with the couch (80%).
  item("pillow", [615, 1330, 322, 301], [99, 1309, 258, 241], { type: "funFact", fact: "pillow", depth: "front" }),
];
