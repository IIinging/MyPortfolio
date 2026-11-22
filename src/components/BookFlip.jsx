import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import BookPages from "./BookPages";

// Inging's hand-drawn book animation (frames from scripts/process-book-frames.py): forward to
// open a book before its page shows, backward when coming back to the shelf.
const FRAME_COUNT = 11;
const FPS = 20;
export const BOOK_FRAMES = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/art/book/frame-${String(i + 1).padStart(2, "0")}.webp`
);

// Decode the frames ahead of time: browsers only decode a picture when first drawn, so the
// first animation would otherwise stutter and flash blank frames.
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

// The writing fades in once the pages are flat (frame 9), and out a frame earlier when closing.
// A portal into <body>, since the scene's perspective would trap a fixed overlay inside it.
const TEXT_FROM_FRAME = { open: 9, close: 11 };

// project: the book being opened or closed, whose writing shows on the pages (null for none).
export default function BookFlip({ direction, project, onDone }) {
  const order = direction === "open" ? [...BOOK_FRAMES.keys()] : [...BOOK_FRAMES.keys()].reverse();
  const [step, setStep] = useState(0);
  const [fading, setFading] = useState(false);
  // Wait (up to 800ms) until every frame is decoded, so even the first animation is smooth.
  const [ready, setReady] = useState(false);
  const doneRef = useRef(false);
  const framesRef = useRef(null);
  const overlayRef = useRef(null);
  const targetRef = useRef(null); // the page book's rect (null on phones)
  // Phones show a plain page, so there's no writing on the book
  const [showsText] = useState(() => Boolean(project) && window.innerWidth > 720);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  // Measures where the project page draws its book, using a hidden copy of the page's layout.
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

  // Centre the animation on the page's book, so it only has to grow into the page, never slide.
  useLayoutEffect(() => {
    // Start the overlay under the header, which stays sharp like on the page
    const header = document.querySelector(".site-header");
    if (header) overlayRef.current.style.top = `${Math.max(0, header.getBoundingClientRect().bottom)}px`;
    if (window.innerWidth <= 720) return; // phones: no book on the page, keep it centred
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

  // Once open, grow the book to the page's size and hand over
  const zoomIntoBook = () => {
    const el = framesRef.current;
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

  // Step through the frames at FPS. requestAnimationFrame stays in sync with painting on phones,
  // where setTimeout callbacks can bunch up and fire in a burst.
  useEffect(() => {
    if (!ready) return;
    if (step >= order.length) {
      if (direction === "open") zoomIntoBook();
      else setFading(true); // closing: fade out to show the shelf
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
      {/* Every frame is in the page and only the current one is visible, so switching is instant */}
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
