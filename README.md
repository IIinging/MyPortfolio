# Inging Limmanee · Portfolio

**Live site: [inginglimm.vercel.app](https://inginglimm.vercel.app/)**

My portfolio is a reading nook I drew myself: I'm curled up on a couch in front of a wall of
bookshelves, and every book on the shelf is one of my projects, jobs or achievements. Click a book
and it opens into a page you can read.

Everything you see on the site is hand drawn in Procreate, including the book opening animation.
The site is built with **React + Vite** in plain JavaScript.

## What you can do

- **Browse the bookshelf.** Hover a book (or tap it on a phone) to see what it is. Each book has its
  name written on the spine.
- **Open a book.** A book pulls out and opens, frame by frame, from my own drawings, then the page
  appears inside the open book. The shelf stays behind it, faded. Click anywhere outside the book
  (or press Esc) to close it and put it back.
- **Filter the shelf.** Show only projects, experience or education; the rest fade away.
- **Turn the lights off.** Click the lamp for night mode. The room goes dark, except where the lamp
  shines.
- **Find the fun facts.** Four things in the room hide a fact about me. Find them all for a reward.
- **Move around.** The shelves, the couch and the side table sit at different depths and shift as
  you move the mouse.
- **Prefer a list?** [/projects](https://inginglimm.vercel.app/projects) shows everything as cards
  you can filter and search.

It works on phones too: the scene rearranges itself for an upright screen, and the filters become a
floating tab bar.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where things live

```
public/art/
  back.webp                 shelves and decorations (the back layer)
  front.webp                me on the couch (the middle layer)
  table.webp                the side table (the front layer; the lamp stands on it)
  items/                    every clickable thing, one transparent cut-out each
  book/frame-01…11.webp     my book opening animation, frame by frame

src/data/
  projects.js               all the content: titles, summaries, spine names, links, stories
  shelf.js                  which book is which, and where each one is drawn
  funFacts.js               the hidden fun facts and the reward

src/components/             Bookshelf, ShelfItem, BookFlip (the animation), BookPages, …
src/pages/                  Home, ProjectPage (the open book), ProjectsPage, About, Resume
src/context/                day/night theme and fun fact progress
src/hooks/                  useParallax, useMediaQuery, useLocalStorage, usePrefersReducedMotion
src/styles/                 global.css, bookshelf.css, pages.css

scripts/
  process-layers.py         turns Procreate layer exports into public/art (and their positions)
  process-book-frames.py    turns the animation frames into public/art/book
```

## Adding a project

1. Add an entry to `src/data/projects.js` (give it a short `spine` name for the shelf).
2. Give it a book in `src/data/shelf.js`: change an existing book's `project` id, bring back one of
   the spare drawn books (remove its `hidden: true`), or draw a new book and run
   `scripts/process-layers.py` to get its image and position.

## Deploying

The site is deployed on [Vercel](https://vercel.com/), which builds it automatically from GitHub
on every push. `vercel.json` sends every address to the app, so reloading or sharing a link like
`/projects/sprypoint` opens that page instead of a 404.

## Accessibility

Every book is a real button with a label, everything works with the keyboard, and all the motion
(parallax, the book animation) turns off for people who have asked their device to reduce motion.
