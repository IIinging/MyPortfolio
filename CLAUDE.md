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
  globe, yarn, frame) and non-project books (résumé, skills, contact, "Next chapter", reading list).

## Stack
React 18 + Vite 5 + react-router-dom 6, plain JS/JSX, plain CSS (no Tailwind). No backend.
Deploy target: Netlify or Vercel (`public/_redirects` handles SPA routing on Netlify).

## Run
npm install
npm run dev     # http://localhost:5173
npm run build

## Features (all implemented)
1. **Interactive bookshelf** — 18 clickable books/stack, hover tab, outline via CSS drop-shadow on transparent cut-outs.
2. **3D parallax** — two depth layers (back = shelves/books/decor, front = couch + Inging). Mouse moves layers
   different amounts + slight rotateX/rotateY tilt on the stage. Idle drift when the mouse isn't over the scene.
   Fully disabled under `prefers-reduced-motion`.
3. **Filter the shelf** (All / Projects / Experience / Education) — non-matching books fade to 18% and aren't clickable.
   Same FilterBar is reused on the list page.
4. **Fun-fact easter eggs** — globe, yarn, couch pillow. Click → yellow sticky note. Counter "Fun facts found ●○○ 1/3",
   progress saved in localStorage; finding all 3 shows a reward note.
5. **Night mode** — clicking the lamp toggles day/night (theme in context, saved in localStorage, sets
   `data-theme` on <html>). Night = navy page + dark overlay on the scene with a warm glow around the lamp.
6. **List view** `/projects` — cards with filter + search (for recruiters who want to skim). Project detail
   `/projects/:id`, `/about` (with #contact), `/resume` (shows public/resume.pdf + download; a note until it exists), 404 page.

## File map
public/art/back.webp          shelves + lamp/vases/frame/plants (back layer, full 2880×1800 canvas)
public/art/front.webp         couch + Inging, solid white fill so it hides shelves behind it when shifted
                              (positioned from LAYOUTS in src/data/shelf.js: full box [496, 941, 1866, 859])
public/art/items/*.webp       one transparent cut-out per clickable thing, named by shelf slot:
                              s1-b1..s1-b3 (top shelf), s2-b1..s2-b6, s3-b1..s3-b7 (s3-b2 is the leaning book),
                              s4-b1, s4-stack, lamp, globe, yarn, pillow, palette
public/art/book/frame-XX.webp hand-drawn book open/close frames (BookFlip.jsx)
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
Top: s1-b1 sprypoint (SpryPoint co-op) · s1-b2 unb · s1-b3 Résumé (/resume page)
2nd: s2-b1 accounting-app · s2-b2 fractals-3d · s2-b3 portfolio-site · s2-b4 teaching-assistant ·
     s2-b5 equity-partnership · s2-b6 eis-metaverse
3rd: s3-b1 skills · s3-b2 Contact (leaning, → /about#contact) · s3-b3 awards · s3-b4 nasa-space-apps · s3-b5 school-leadership ·
     s3-b6 ib-diploma · s3-b7 blood-drive
Bottom: s4-b1 next-chapter (drawn with a dashed outline) · s4-stack reading-list
Groups: projects = accounting-app, fractals-3d, portfolio-site · experience = sprypoint, teaching-assistant, nasa-space-apps,
        equity-partnership, eis-metaverse, school-leadership, blood-drive · education = unb, awards, ib-diploma ·
        other (only under "All") = résumé, skills, next chapter, contact, reading list
Phone number from the résumés is deliberately NOT on the site.

## TODO (needs Inging's input)
- Remaining [bracketed] placeholders: reading list,
  next-chapter goals, About intro sentence, the fun-fact reward text (src/data/funFacts.js).
- Fun facts are filled in (globe = places visited, yarn = crochet, pillow = naps). Notes open on whichever side
  of the item has more room (noteBelowFor); phone notes are 240px wide. FunFactNote then measures itself against
  the scene (and the filter bar over it): other side → wider note → shrink (down to 60%), so it never gets cut off.
- Once all 3 are found, the fun-fact counter turns into a "View reward" button (gift icon in the phone bar)
  that reopens the reward note (openReward in FunFactsContext).
- Add a favicon.
- Nothing has been committed yet — review and make the first commit.
- Desktop: the filter + fun-fact counter sit in a row under the scene (never over the drawing); --scene-w leaves
  room for it (254px of height). Under 680px tall the row drops its "Show" / "Fun facts found" words to stay on one line.
- Mobile: phones use the compact layout. The filter + fun-fact counter become a floating frosted-glass tab bar
  fixed at the bottom (icon over label, count as a badge) — "Floating tab bar" in bookshelf.css, ≤720px wide.
  Icons live in FILTERS (FilterBar.jsx) and FunFactCounter, hidden everywhere else (list page included).
- Book animation = Inging's own Procreate frames (11 frames, art-source/animation/frame-01..11.png →
  `python3 scripts/process-book-frames.py` → public/art/book/frame-XX.webp, white-filled and cropped to one box).
  components/BookFlip.jsx plays them at 18 fps: forward when a book is clicked, then zooms the open book to where
  the project page draws it and navigates; backward when
  "← Back to the shelf" is used (link passes state { closing: true }; Bookshelf plays "close", then clears it).
  The animation plays centred on where the page draws the book (measured), so the open book only grows into the page.
  The book's writing (components/BookPages.jsx, shared with ProjectPage) fades in from frame 9 and fades out
  as frame 10 shows when closing.
  Click skips; off under prefers-reduced-motion. Change FRAME_COUNT in BookFlip.jsx if the frame count changes.
- Project pages are that open book: the last frame is the background (.book-spread in pages.css), title/summary/
  tech/links on the left page, the story on the right (page areas measured from the frame). Below 720px it's a plain page.
- Lamp: the light switch is now the lamp on the side table in front of the couch. Table (public/art/table.webp,
  LAYOUTS.near) and lamp (depth "near") share the nearest parallax layer. The old shelf lamp was erased from
  back.webp (originals in art-source/backup/).
  Night glow (LAYOUTS.lampGlow) sits between the lamp and Inging's face so her face stays lit while the room dims.
  Inside the lamp's light (LAYOUTS.lampLight: a circle centred on the lamp shade, .lamp-light) the night inversion is undone with backdrop-filter, so
  her face, the lamp and the table are dark lines on warm light paper, fading out into the dark room. Items in the
  middle of it (isLit in Bookshelf.jsx → .is-lit) keep that look when hovered.
- Fun facts: globe, yarn, pillow, palette (the palette sits on the 2nd shelf where the old lamp was).
- New art from Drive ("Portfolio website" folder) is in art-source/drive/ (gitignored).
- Opening a page from a book passes router state `{ from: "shelf" }`; About and Résumé then show
  "← Back to the shelf" (components/BackToShelf.jsx). From the header links there's no back link.
  Project pages say "Back to the list" when opened from /projects, otherwise "Back to the shelf".
- Tap-to-peek on touch screens (`(hover: none)`): the first tap on a book selects it (`selected` in Bookshelf.jsx)
  and its tab shows an "Open" button; tapping the book or its tab again opens it; tapping empty scene clears it.
  The lamp and fun facts still act on the first tap. Idle parallax drift is off on touch screens. The tab is inside the book's <button>, so it's never a
  button inside a button.

## Ideas discussed but not built
- Scroll story: zoom into the shelf, books open into project pages as you scroll (GSAP ScrollTrigger).
- Small looping motion done in code only (Inging doesn't want to draw animation frames).
- Optional headshot on About page (drawing is used on the home page instead of a photo).

## Preferences
- Keep it plain JavaScript; React for practice, but don't add heavy libraries (no Redux, no backend).
- Keep accessibility: real <button>s, aria labels, keyboard focus, reduced-motion support.

## Checking UI changes
After any change that affects what the site looks like or how it behaves, check it interactively in
Inging's real Chrome through the **Claude in Chrome** extension (`mcp__claude-in-chrome__*` tools), not
only the built-in browser pane:
- Open a new tab on the running dev server (http://localhost:5173 — start `npm run dev` if it isn't up).
- Click/hover through what changed, and also the pages around it: home (day + night, hover tabs, filters,
  fun facts), /projects, a project page, /about, 404.
- Check a big window and a narrow (phone) width, and the console for errors.
- Close the tabs you opened when done.
