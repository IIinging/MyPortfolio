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
   `/projects/:id`, `/about` (with #contact), 404 page.

## File map
public/art/back.webp          shelves + lamp/vases/frame/plants (back layer, full 2880×1800 canvas)
public/art/front.webp         couch + Inging, solid white fill so it hides shelves behind it when shifted
                              (positioned via .scene__layer--front in bookshelf.css: box [496, 941, 1866, 859])
public/art/items/*.webp       one transparent cut-out per clickable thing, named by shelf slot:
                              s1-b1..s1-b3 (top shelf), s2-b1..s2-b6, s3-b1..s3-b7 (s3-b2 is the leaning book),
                              s4-b1, s4-stack, lamp, globe, yarn, pillow
src/data/projects.js          ALL content (title, category, group, summary, tech, links, body). Edit this first.
src/data/shelf.js             slot → project id, box [x,y,w,h] on the 2880×1800 canvas, depth, type, tabBelow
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
- Scene is responsive: `aspect-ratio: 2880/1800`, every item positioned in % of the original canvas.
- Bookshelf.jsx sets CSS vars --bx/--by (back) and --fx/--fy (front) from mouse position;
  `.depth-back` / `.depth-front` read them. Active books lift 6px; eggs/lamp tilt -4deg.
- z-order: back img 1 · back items 10 · front img 20 · front items 25 · night overlay 35 · active item 40 · controls 60 · reward 70.
- Book tabs open above, except top-shelf books (`tabBelow: true`) so they don't clip.

## Current shelf assignments
Top: s1-b1 SpryPoint co-op · s1-b2 UNB degree · s1-b3 Résumé (/resume.pdf)
2nd: s2-b1..s2-b6 Projects 1–6
3rd: s3-b1 Skills · s3-b2 Next chapter (leaning) · s3-b3 Award · s3-b4 Hackathon · s3-b5 Club/volunteering ·
     s3-b6 Course project · s3-b7 Certification
Bottom: s4-b1 Contact (→ /about#contact) · s4-stack Reading list
Groups: projects = Projects 1–6 + course project · experience = SpryPoint, hackathon, club ·
        education = UNB, award, certification · other (only under "All") = résumé, skills, next chapter, contact, reading list

## TODO (needs Inging's input)
- Replace every [bracketed] placeholder in src/data/projects.js, src/data/funFacts.js, src/pages/About.jsx
  (real project names/descriptions/tech/links, SpryPoint role, grad year, 3 fun facts, reward, email/LinkedIn/GitHub).
- Add public/resume.pdf and a favicon.
- Nothing has been committed yet — review and make the first commit.
- Mobile: scene scales down and controls move below it; consider a portrait version of the art later.

## Ideas discussed but not built
- Clicking a book opens it as an overlay with flippable pages (instead of navigating) — good React practice.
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
