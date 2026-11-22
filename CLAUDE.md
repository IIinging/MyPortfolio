# CLAUDE.md — MyPortfolio

Context for Claude Code. Summary of the planning/build done so far in Claude (Cowork).

## Owner
Inging (Thanyaphon) Limmanee — Computer Science student at UNB, currently on a co-op term at SpryPoint.
Wants to practise React with this project. Language choice: **plain JavaScript (no TypeScript)**.

## Concept
Home page = Inging's own hand-drawn line-art scene (Procreate): she's sitting on a couch reading,
in front of a wall of bookshelves. Each book = a project / experience / achievement.
- Hover a book → blue outline that follows the drawn shape + a "Project: name" tab pops up.
- Click a book → opens its project page.
- Style: black pencil/ink line art on white, one blue accent (#2F80ED). Inging isn't confident
  with colouring, so the line-art + single accent look is intentional.
- Concern addressed: not many projects yet → shelf is filled with decor (lamp, vases, plants,
  globe, yarn, frame, a decorative book stack) and non-project books (résumé, skills, contact, "Next chapter").

## Stack
React 18 + Vite 5 + react-router-dom 6, plain JS/JSX, plain CSS (no Tailwind). No backend.
Deployed on **Vercel**. `vercel.json` rewrites every address to index.html, so reloading or sharing a page like
/projects/sprypoint works (without it Vercel shows its own 404). `public/_redirects` does the same on Netlify.

## Run
npm install
npm run dev     # http://localhost:5173
npm run build

## Features (all implemented)
1. **Interactive bookshelf** — 14 clickable books (plus spare drawn books kept hidden for later), hover tab, outline via CSS drop-shadow on transparent cut-outs.
   Each book has its short name written up its spine in the handwriting font (`spine` in projects.js, .spine in
   bookshelf.css; `spineAcross` in shelf.js for books lying flat). Next chapter is left blank on purpose.
   The flat book stack (s4-stack, `type: "decor"` in shelf.js) is decoration only: drawn, moves with its layer, not a button.
2. **3D parallax** — three depth layers (back = shelves/books/decor, front = couch + Inging, near = side table + lamp).
   Mouse moves layers different amounts + slight rotateX/rotateY tilt on the stage. Idle drift when the mouse isn't over the scene.
   Fully disabled under `prefers-reduced-motion`.
3. **Filter the shelf** (All / Projects / Experience / Education) — non-matching books fade to 18% and aren't clickable.
   Same FilterBar is reused on the list page.
4. **Fun-fact easter eggs** — globe, yarn, couch pillow, palette. Click → yellow sticky note. Counter "Fun facts found
   ●○○○ 1/4", progress saved in localStorage; finding all 4 shows a reward note and the counter becomes "View reward".
5. **Night mode** — clicking the lamp toggles day/night (theme in context, saved in localStorage, sets
   `data-theme` on <html>). Night = navy page, the line art inverted (white on black), a warm glow, and a lamp-lit circle where the
   drawing is dark lines on light paper again (so Inging's face stays lit).
6. **List view** `/projects` — cards with a filter (for recruiters who want to skim). Project detail
   `/projects/:id`, `/about` (with #contact), `/resume` (shows public/resume.pdf + download; a note until it exists), 404 page.
7. **Recruiter path** — header shows "Open to Fall 2027 co-op and internships": it goes to "/" with state
   { opening: "next-chapter" }, so the shelf plays that book opening first (flipFromLocation in Bookshelf.jsx);
   SiteFooter.jsx puts email, LinkedIn, GitHub and Résumé at the bottom of every page; a "Skip to content" link
   (Header.jsx) focuses #content (.app-stage); TitleManager in App.jsx sets a tab title per page.
8. **Sharing / SEO** — index.html has Open Graph + Twitter tags pointing at public/og-image.jpg (1200×630, composed
   from the art layers) and preloads back.webp; public/robots.txt and public/sitemap.xml (regenerate the sitemap if
   entry ids change).

## File map
public/art/back.webp          shelves + lamp/vases/frame/plants (back layer, full 2880×1800 canvas)
public/art/front.webp         couch + Inging, solid white fill so it hides shelves behind it when shifted
                              (positioned from LAYOUTS in src/data/shelf.js: full box [496, 941, 1866, 859])
public/art/items/*.webp       one transparent cut-out per clickable thing, named by shelf slot:
                              s1-b1..s1-b3 (top shelf), s2-b1..s2-b6, s3-b1..s3-b7 (s3-b2 is the leaning book),
                              s4-b1, s4-stack, lamp, globe, yarn, pillow, palette
public/art/book/frame-XX.webp hand-drawn book open/close frames (BookFlip.jsx)
public/art/projects/*.webp    project images (`images` in projects.js, shown in a row on the book's left page)
public/papers/                PDFs hosted on the site (the fractals Extended Essay)
src/data/projects.js          ALL content (title, category, group, summary, tech, links, body). Edit this first.
src/data/shelf.js             slot → project id, box [x,y,w,h] on the 2880×1800 canvas, compact box for phones,
                              depth, type, tabBelow; LAYOUTS (full + compact) and toPercent()
src/data/funFacts.js          the 3 fun facts + reward text
src/context/ThemeContext.jsx  day/night
src/context/FunFactsContext.jsx  found facts + reward
src/hooks/                    useParallax, useLocalStorage, usePrefersReducedMotion
src/components/               Header, Bookshelf, ShelfItem, BookTab, FunFactNote, FunFactCounter, RewardNote,
                              FilterBar, ProjectCard
src/pages/                    Home, ProjectsPage, ProjectPage, About, NotFound
src/styles/                   global.css (CSS vars + night theme), bookshelf.css (scene/parallax), pages.css
scripts/process-layers.py     Procreate PNG exports (art-source/layers + art-source/layers.json) → public/art + boxes
art-source/                   gitignored; raw Procreate exports go here

## How the scene works
- Scene is responsive: every layer and item is positioned in % of its layout's canvas (toPercent in shelf.js).
- Two layouts (LAYOUTS in shelf.js), picked in Bookshelf.jsx with useMediaQuery:
  - full (2880×1800): the whole drawing — desktop, tablets, phones held sideways.
  - compact (1500×1690): phones held upright (`max-width: 720px` + portrait). Shelves cropped to x 870–2370,
    couch scaled to 80%, every item moved inward onto empty shelf space (each item's `compact` box), plus a
    small `patch` copying a plain stretch of shelf over the bottom-shelf gap the couch used to hide.
    Mocked up first on the "Phone bookshelf options" design canvas (frame 5b).
  - Adding a book means giving it a spot in both layouts, without overlapping anything.
- Tabs: max 240px wide (200px on the phone layout), long titles wrap. Near the scene's left/right edge (outer 25%;
  outer 31% on the phone) they align to that edge instead of centring (alignFor). They open below the item on the
  top two shelves (top three on the phone), above elsewhere (tabBelowFor) — so none get cut off.
- Bookshelf.jsx sets CSS vars --bx/--by (back) and --fx/--fy (front) from mouse position;
  `.depth-back` / `.depth-front` read them. Active books lift 6px; eggs/lamp tilt -4deg.
- z-order: back img 1 · back items 10 · front img 20 · front items 25 · table 26 · lamp 28 · lamp light 34 · night overlay 35 · active item 40 · controls 60 · reward 70.
- Three parallax layers: back (shelves, 8×5px) · front (couch + Inging, 24×9px) · near (side table + lamp, 40×14px).
- Book tabs open above, except top-shelf books (`tabBelow: true`) so they don't clip.

## Current shelf assignments
Content comes from Inging's résumés (current one copied to public/resume.pdf). Entry ids = page addresses.
Top (education, together): s1-b1 unb · s1-b2 awards · s1-b3 ib-diploma
2nd: s2-b1 teaching-assistant · s2-b2 sprypoint (SpryPoint co-op) · s2-b3 portfolio-site · s2-b4 accounting-app ·
     s2-b5 fractals-3d · s2-b6 certifications (licences & certificates)
3rd: s3-b3 equity-partnership · s3-b4 nasa-space-apps · s3-b5 school-leadership · s3-b6 blood-drive
     Hidden for now (`hidden: true` in shelf.js; art and spots kept for future projects): s3-b1 skills,
     s3-b2 Contact (the leaning book), s3-b7 (spare; was the EIS Metaverse competition, removed from the site). The contact details are at the bottom of About (no Contact link in the header);
     Skills is still on the list page.
Bottom: s4-b1 next-chapter (drawn with a dashed outline) · s4-stack (decoration, not clickable; was the reading list)
Groups: projects = accounting-app, fractals-3d, portfolio-site · experience = sprypoint, teaching-assistant, nasa-space-apps,
        equity-partnership, school-leadership, blood-drive · education = unb, awards, ib-diploma ·
        other (only under "All") = certifications, skills, next chapter, contact
Book body entries can be { heading } (a small section heading, see BookPages.jsx) to give projects a case study shape.
List page order = projects.js order: SpryPoint, projects, TA, education, then earlier competitions/volunteering.
Phone number from the résumés is deliberately NOT on the site.

## TODO (needs Inging's input)
- SpryPoint numbers are "so far" (late November 2026); update them and the tense when the term ends in December 2026.
- The favicon is the yarn ball for now (public/favicon-16.png, favicon-32.png, apple-touch-icon.png, linked in
  index.html) — swap it for something else if Inging draws one.

## How things work (notes)
- Book animation = Inging's own Procreate frames (11 frames, art-source/animation/frame-01..11.png →
  `python3 scripts/process-book-frames.py` → public/art/book/frame-XX.webp, white-filled and cropped to one box).
  components/BookFlip.jsx plays them at 18 fps: forward when a book is clicked, then grows the open book into
  the project page and navigates; backward when "← Back to the shelf" is used (link passes state
  { closing: true, project }; Bookshelf plays "close", then clears it).
  The animation plays centred on where the page draws the book (measured with a hidden copy of the page layout),
  so the open book only grows, never slides. The book's writing (components/BookPages.jsx, shared with ProjectPage)
  fades in from frame 9 and fades out as frame 10 shows when closing.
  The frames are decoded in the background as soon as the shelf shows (preloadBookFrames), and BookFlip waits
  (max 800ms) until they are, so the first animation after a fresh load doesn't stutter or flash blank frames.
  Click skips; off under prefers-reduced-motion. Change FRAME_COUNT in BookFlip.jsx if the frame count changes.
- Project pages are that open book: the last frame is the background (.book-spread in pages.css), title/summary/
  tech/links on the left page, the story on the right (page areas measured from the frame). Below 720px it's a plain page.
  On big screens (unless opened from the list) the book lies over the shelf: App.jsx keeps Home mounted under
  /projects/:id, faded to 35% and inert (.home--behind), and the page is laid on top (.book-page--over in
  .app-stage). It's the same shelf the whole time, never a fresh copy, so nothing jumps when the book finishes
  opening or starts closing (Bookshelf starts the closing flip during render when it sees a new "closing"
  location). BookFlip's overlay is see-through by the same amount and starts under the header. Clicking anywhere outside the book (.book-spread__book marks the
  drawn book) or pressing Esc closes the book and goes back, like "← Back to the shelf". Not on phones or from the list.
- Lamp: the light switch is the lamp on the side table in front of the couch. Table (public/art/table.webp,
  LAYOUTS.near) and lamp (depth "near") share the nearest parallax layer. The old shelf lamp was erased from
  back.webp (originals in art-source/backup/).
  Night glow (LAYOUTS.lampGlow) sits between the lamp and Inging's face so her face stays lit while the room dims.
  Inside the lamp's light (LAYOUTS.lampLight: a circle centred on the lamp shade, .lamp-light) the night inversion
  is undone with backdrop-filter, so her face, the lamp and the table are dark lines on warm light paper, fading out
  into the dark room. Items in the middle of it (isLit in Bookshelf.jsx → .is-lit) keep that look when hovered.
- Fun facts: globe (12 countries), yarn (crochet), pillow (naps), palette (painting — on the 2nd shelf where the old
  lamp was). Notes open on whichever side of the item has more room (noteBelowFor); phone notes are 240px wide.
  FunFactNote then measures itself against the scene: other side → wider note → shrink (down to 60%), so it never
  gets cut off. Once all 4 are found, the counter turns into a "View reward" button (gift icon in the phone bar)
  that reopens the reward note (openReward in FunFactsContext).
- Desktop: the filter + fun-fact counter sit in a row under the scene (never over the drawing); --scene-w leaves
  room for it (256px of height, footer included, including the header's availability line). Under 680px tall the row drops its "Show" / "Fun facts found" words to stay on one line.
- Mobile: phones use the compact layout. The filter + fun-fact counter become a floating frosted-glass tab bar
  fixed at the bottom (icon over label, count as a badge) — "Floating tab bar" in bookshelf.css, ≤720px wide.
  Icons live in FILTERS (FilterBar.jsx) and FunFactCounter, hidden everywhere else (list page included).
- Tap-to-peek on touch screens (`(hover: none)`): the first tap on a book selects it (`selected` in Bookshelf.jsx)
  and its tab shows an "Open" button; tapping the book or its tab again opens it; tapping empty scene clears it.
  The lamp and fun facts still act on the first tap. Idle parallax drift is off on touch screens. The tab is inside
  the book's <button>, so it's never a button inside a button.
- Opening a page from a book passes router state `{ from: "shelf" }`; About and Résumé then show
  "← Back to the shelf" (components/BackToShelf.jsx). From the header links there's no back link.
  Project pages say "Back to the list" when opened from /projects, otherwise "Back to the shelf".
- New art from Drive ("Portfolio website" folder) is in art-source/drive/ (gitignored).

## Ideas discussed but not built
- Scroll story: zoom into the shelf, books open into project pages as you scroll (GSAP ScrollTrigger).
- Small looping motion done in code only (Inging doesn't want to draw animation frames).
- Optional headshot on About page (drawing is used on the home page instead of a photo).

## Git: never commit or push
Never run `git commit` or `git push` (or anything else that commits or pushes) for Inging, even if a task seems
finished. Leave every change uncommitted in the working tree; Inging reviews everything first and does all commits and pushes.

## Preferences
- Keep it plain JavaScript; React for practice, but don't add heavy libraries (no Redux, no backend).
- Keep accessibility: real <button>s, aria labels, keyboard focus, reduced-motion support.

## Writing (Inging's rule)
No hyphens or dashes anywhere in the website's text (except "Co-op"): no "-", "–" or "—" in anything a visitor can see or hear
(page text, titles, the tab title and meta description, tab labels, fun facts, aria-labels, alt text).
- Joined words get rewritten or split: "end-to-end" → "from start to finish", "runner-up" → "runner up",
  "front-end" → "front end", "one-on-one" → "individual".
- Ranges use "to": "May to December 2023", "September 2026 to present"; school years use a slash: "2024/25".
- An em dash becomes a comma, colon, full stop or brackets, whichever reads best.
- The one exception: "Co-op" / "co-op" keeps its hyphen. Write it with an invisible word joiner after the hyphen
  ("Co-\u2060op" in JS) so the browser never breaks the line between "Co-" and "op".
- No colons inside sentences either ("My role was the presentation: I pitched…" → "My role was the presentation. I pitched…").
  Rewrite with a full stop, a comma, "where", "was that", or brackets. Colons are fine only in official names
  ("Mathematics: Analysis and Approaches", "Claude Academy: Claude 101"), titles ("…2021: Local Winner") and
  list labels ("Relevant courses: …", "Databases: …").
- Code is fine (class names, URLs, ids, CSS); this is only about the words on the site. public/resume.pdf is
  Inging's own file and isn't edited.

## Checking UI changes
After any change that affects what the site looks like or how it behaves, check it interactively in the
**built-in browser** (the browser pane in the Claude app, `mcp__Claude_Browser__*` tools) — not the Claude in
Chrome extension:
- Use the running dev server (http://localhost:5173, or the port it reports — start `npm run dev` if it isn't up).
- Click/hover through what changed, and also the pages around it: home (day + night, hover tabs, filters,
  fun facts), /projects, a project page, /about, 404.
- Check a big window and a narrow (phone) width, and the console for errors.
- Put things back as they were afterwards (day/night theme, window size).
