# My Portfolio

My portfolio site: a hand-drawn reading nook where every book on the shelf is a project, experience or achievement.

Built with **React + Vite** (plain JavaScript). The art is drawn in Procreate.

## Features

- **Interactive bookshelf** — hover a book to see what it is, click to open it.
- **3D parallax** — the shelves and the couch move at different depths as you move the mouse.
- **Filter the shelf** — show only projects, experience or education.
- **Hidden fun facts** — three objects in the room hide fun facts. Find all three for a bonus.
- **Night mode** — click the lamp to turn the lights off.
- **List view** — `/projects` shows everything as searchable cards.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Where things live

```
public/art/              the drawing, split into layers
  back.webp              shelves + decorations (back depth)
  front.webp             me + the couch (front depth)
  items/                 every clickable thing, one file each

src/data/
  projects.js            ← edit this to add/change projects
  shelf.js               which book is which, and where it is drawn
  funFacts.js            the three hidden fun facts + reward

src/context/             theme (day/night) and fun-fact progress
src/hooks/               useParallax, useLocalStorage, usePrefersReducedMotion
src/components/          Bookshelf, ShelfItem, FilterBar, …
src/pages/               Home, ProjectsPage, ProjectPage, About
src/styles/              global.css, bookshelf.css, pages.css
scripts/process-layers.py  turns Procreate exports into public/art
```

## Adding a project

1. Add an entry to `src/data/projects.js`.
2. Point a book at it in `src/data/shelf.js` (change a `project:` id), or draw a new book
   and run `scripts/process-layers.py` to get its image and position.

## Deploying

Push to GitHub, then import the repo on Netlify or Vercel. Both detect Vite automatically.
`public/_redirects` makes page refreshes on `/projects/...` work on Netlify.
