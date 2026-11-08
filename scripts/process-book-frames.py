"""
Turn the hand-drawn book-opening frames into web-ready images.

1. In Procreate (Animation Assist on, one frame per layer): Share > Share Layers > PNG Files,
   with the background hidden so the frames are transparent.
2. Put them in art-source/animation/ named in order: frame-01.png, frame-02.png, ...
   (frame-01 = closed book, last frame = fully open).
3. Run:  python3 scripts/process-book-frames.py

Each frame gets a white fill inside the book (so the scene doesn't show through the
pages), all frames are cropped to the same box so the book doesn't jump, and they're
saved as public/art/book/frame-01.webp ... It prints how many frames to set in
BookFlip.jsx (FRAME_COUNT) if the number changed.

Needs:  pip install pillow numpy scipy
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "art-source" / "animation"
OUT = ROOT / "public" / "art" / "book"
WIDTH = 1000  # output width in px — about the size it's shown at on a big screen


def fill_inside(alpha, radius=10):
    """Solid silhouette of the drawing: close small gaps in the lines, then fill the holes."""
    m = np.pad(alpha > 40, radius)
    m = ndimage.binary_closing(m, iterations=radius)[radius:-radius, radius:-radius]
    return ndimage.binary_fill_holes(m)


def main():
    files = sorted(SRC.glob("frame-*.png"))
    frames = [np.array(Image.open(f).convert("RGBA")) for f in files]

    # One crop box for every frame, so the book stays in place from frame to frame
    ink = np.zeros(frames[0].shape[:2], bool)
    for f in frames:
        ink |= f[..., 3] > 40
    ys, xs = np.where(ink)
    pad = 12
    x0, y0 = max(xs.min() - pad, 0), max(ys.min() - pad, 0)
    x1, y1 = xs.max() + pad, ys.max() + pad

    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("frame-*.webp"):
        old.unlink()
    for i, f in enumerate(frames, 1):
        lines = Image.fromarray(f)
        solid = fill_inside(f[..., 3])
        img = Image.new("RGBA", lines.size, (0, 0, 0, 0))
        img.paste((255, 255, 255, 255), mask=Image.fromarray((solid * 255).astype(np.uint8)))
        img.alpha_composite(lines)
        img = img.crop((x0, y0, x1, y1))
        img = img.resize((WIDTH, round(img.height * WIDTH / img.width)), Image.LANCZOS)
        img.save(OUT / f"frame-{i:02d}.webp", "WEBP", quality=88)

    print(f"{len(frames)} frames → {OUT.relative_to(ROOT)}  ({WIDTH}×{img.height}px)")
    print(f"FRAME_COUNT = {len(frames)}, aspect = {WIDTH}/{img.height}")


if __name__ == "__main__":
    main()
