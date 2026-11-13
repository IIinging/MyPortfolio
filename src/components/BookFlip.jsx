import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import BookPages from "./BookPages";

// Inging's hand-drawn book animation (Procreate frames → scripts/process-book-frames.py).
// "open" plays the frames forward (closed → open) before going to a book's page;
// "close" plays them backward when coming back to the shelf, then fades away.
const FRAME_COUNT = 11;
const FPS = 20;
export const BOOK_FRAMES = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/art/book/frame-${String(i + 1).padStart(2, "0")}.webp`
);

// Load and decode the frames ahead of time (the shelf calls this as soon as it shows).
// Downloading isn't enough: a browser only decodes a picture the first time it's drawn,
// so on a fresh visit the first animation would stutter and flash blank frames.
// The decoded images are kept here so the browser keeps them ready.
let framesReady = null;
const decodedFrames = [];
export function preloadBookFrames() {
  if (!framesReady) {
    framesReady = Promise.all(
      BOOK_FRAMES.map((src) => {
        const img = new Image();
        img.src = src;
        decodedFrames.push(img);
        return img.decode().catch(() => {});
      })
    );
  }
  return framesReady;
}

// Put straight into <body> with a portal: the scene's `perspective` would otherwise
// trap a position: fixed overlay inside the scene.
// The open book's pages are flat from frame 9 on, so that's where its writing fades in.
// Closing, it fades out a frame earlier (as frame 10 shows) so it's gone before the
// pages start to turn.
const TEXT_FROM_FRAME = { open: 9, close: 11 };

// project: the book being opened or closed, so its writing can be shown on the pages
// (null for books that don't open into a book page, like the résumé).
export default function BookFlip({ direction, project, onDone }) {
  const order = direction === "open" ? [...BOOK_FRAMES.keys()] : [...BOOK_FRAMES.keys()].reverse();
  const [step, setStep] = useState(0);
  const [fading, setFading] = useState(false);
  // Don't start until every frame (these very <img>s too) is decoded, so even the first
  // animation after a fresh load is smooth. Never wait more than 800ms, though.
  const [ready, setReady] = useState(false);
  const doneRef = useRef(false);
  const framesRef = useRef(null);
  const overlayRef = useRef(null);
  const targetRef = useRef(null); // the page book's rect (null on phones)
  // Phones show the page without the book, so there's no writing to show on it
  const [showsText] = useState(() => Boolean(project) && window.innerWidth > 720);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  // Where the project page draws the open book (.book-spread in pages.css). A hidden
  // copy of the page's layout is put under the header just long enough to measure it,
  // so this always matches the page, whatever the screen size.
  const measurePageBook = () => {
    const header = document.querySelector(".site-header");
    if (!header) return null;
    const probe = document.createElement("main");
    probe.className = "page book-page";
    probe.style.cssText = "position:absolute;left:0;right:0;visibility:hidden;pointer-events:none";
    probe.style.top = `${header.getBoundingClientRect().bottom + window.scrollY}px`;
    probe.innerHTML = '<a class="back-link">x</a><article class="book-spread" style="animation:none"></article>';
    header.after(probe);
    const rect = probe.querySelector(".book-spread").getBoundingClientRect();
    probe.remove();
    return rect;
  };

  // Play the animation centred on the page's book, so when it opens it only has to
  // grow (from its centre) to become the page — it never slides anywhere.
  useLayoutEffect(() => {
    // Start the overlay under the header, so the header stays sharp like on the page
    const header = document.querySelector(".site-header");
    if (header) overlayRef.current.style.top = `${Math.max(0, header.getBoundingClientRect().bottom)}px`;
    if (window.innerWidth <= 720) return; // phones: the page has no book, keep it centred
    const target = measurePageBook();
    if (!target) return;
    const el = framesRef.current;
    const width = Math.min(el.offsetWidth, target.width);
    el.style.position = "fixed";
    el.style.width = `${width}px`;
    el.style.left = `${target.left + target.width / 2 - width / 2}px`;
    el.style.top = `${target.top + target.height / 2 - (width * 924) / 1000 / 2}px`;
    targetRef.current = target;
  }, []);

  // Once the book is open, grow it to the page's size, then the page takes over.
  const zoomIntoBook = () => {
    const el = framesRef.current;
    // Phones show the page without the book, so just move in close and let it go
    const scale = targetRef.current ? targetRef.current.width / el.offsetWidth : 1.8;
    el.animate([{ transform: "none" }, { transform: `scale(${scale})` }], {
      duration: 380,
      easing: "cubic-bezier(0.3, 0, 0.2, 1)",
      fill: "forwards",
    }).finished.then(finish, finish);
  };

  useEffect(() => {
    let cancelled = false;
    const start = () => !cancelled && setReady(true);
    const imgs = [...framesRef.current.querySelectorAll("img")];
    Promise.all([preloadBookFrames(), ...imgs.map((img) => img.decode().catch(() => {}))]).then(start);
    const timeout = setTimeout(start, 800);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  // Step through the frames at FPS per second. The last frame stays up for one extra tick.
  // rAF + timestamp is more reliable than setTimeout on mobile: it stays in sync with the
  // paint cycle and doesn't queue up delayed callbacks that fire in a rapid burst.
  useEffect(() => {
    if (!ready) return;
    if (step >= order.length) {
      if (direction === "open") zoomIntoBook();
      else setFading(true); // closing: fade the overlay out to show the shelf
      return;
    }
    let rafId;
    const start = performance.now();
    const tick = (now) => {
      if (now - start >= 1000 / FPS) {
        setStep((s) => s + 1);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, ready]);

  const shown = order[Math.min(step, order.length - 1)];

  return createPortal(
    <div
      ref={overlayRef}
      className={`book-flip book-flip--${direction} ${fading ? "is-fading" : ""}`}
      onClick={finish}
      onAnimationEnd={(e) => e.animationName === "book-flip-out" && finish()}
      aria-hidden="true"
    >
      {/* All frames are in the page at once; only the current one is visible, so
          switching frames is instant. */}
      <div className={`book-flip__frames ${ready ? "" : "is-loading"}`} ref={framesRef}>
        {BOOK_FRAMES.map((src, i) => (
          <img key={src} src={src} alt="" className={i === shown ? "is-shown" : ""} />
        ))}
        {showsText && (
          <div className={`book-spread ${shown >= TEXT_FROM_FRAME[direction] - 1 ? "is-written" : ""}`}>
            <BookPages project={project} headingLevel="p" />
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
