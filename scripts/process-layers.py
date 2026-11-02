"""
Turn Procreate layer exports into the web-ready art in public/art/.

1. In Procreate: Actions > Share > Share Layers > PNG Files.
   Every PNG is the full canvas size, so positions are kept.
2. Put the PNGs in art-source/layers/ and list them in art-source/layers.json:

   {
     "back":  ["shelves.png", "lamp.png", "vases.png"],      # merged into back.webp
     "front": ["couch.png", "me.png"],                        # merged into front.webp
     "items": { "s1-b1": "book1.png", "globe": "globe.png" }  # one cut-out each
   }

3. Run:  python3 scripts/process-layers.py
   It prints each item's box — paste those into src/data/shelf.js.

Needs:  pip install pillow numpy scipy
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.spatial import ConvexHull

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "art-source" / "layers"
OUT = ROOT / "public" / "art"
CANVAS = (2880, 1800)


def ink(name):
    """How dark each pixel is (0 = paper, 1 = full ink)."""
    a = np.array(Image.open(SRC / name).convert("RGBA").resize(CANVAS))
    darkness = (255 - a[..., :3].min(-1).astype(float)) / 255
    return np.clip(darkness * 1.4, 0, 1) * (a[..., 3] / 255)


def hull_mask(alpha):
    """Solid shape around the drawing, so the inside is filled white and the outline glow follows it."""
    ys, xs = np.where(alpha > 0.3)
    pts = np.c_[xs, ys]
    hull = ConvexHull(pts)
    m = Image.new("L", CANVAS, 0)
    ImageDraw.Draw(m).polygon([tuple(p) for p in pts[hull.vertices]], fill=255)
    return np.array(m) > 0


def filled_mask(alpha, radius=14):
    """Fill a figure's silhouette (works for shapes that aren't convex, like a person)."""
    m = np.pad(alpha > 0.3, radius)
    m = ndimage.binary_closing(m, iterations=radius)[radius:-radius, radius:-radius]
    xs = np.where(m[-6:].any(0))[0]
    if len(xs):
        m[-1, xs.min() : xs.max() + 1] = True
    return ndimage.binary_fill_holes(m)


def to_rgba(alpha, solid):
    rgba = np.zeros((CANVAS[1], CANVAS[0], 4), np.uint8)
    rgba[..., :3] = (255 * (1 - alpha))[..., None].astype(np.uint8)
    rgba[..., 3] = np.where(solid, 255, alpha * 255).astype(np.uint8)
    return rgba


def crop(rgba):
    ys, xs = np.where(rgba[..., 3] > 20)
    x0, y0, x1, y1 = xs.min() - 3, ys.min() - 3, xs.max() + 4, ys.max() + 4
    x0, y0 = max(x0, 0), max(y0, 0)
    return rgba[y0:y1, x0:x1], [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]


def main():
    cfg = json.loads((ROOT / "art-source" / "layers.json").read_text())
    (OUT / "items").mkdir(parents=True, exist_ok=True)

    back = np.zeros(CANVAS[::-1])
    for name in cfg["back"]:
        back = np.maximum(back, ink(name))
    Image.fromarray((255 * (1 - back)).astype(np.uint8)).convert("RGB").save(
        OUT / "back.webp", "WEBP", quality=90
    )

    front_alpha = np.zeros(CANVAS[::-1])
    front_solid = np.zeros(CANVAS[::-1], bool)
    for name in cfg["front"]:
        a = ink(name)
        front_alpha = np.maximum(front_alpha, a)
        front_solid |= filled_mask(a) | hull_mask(a) if name.startswith("couch") else filled_mask(a)
    img, box = crop(to_rgba(front_alpha, front_solid))
    Image.fromarray(img).save(OUT / "front.webp", "WEBP", lossless=True)
    print(f"front.webp box: {box}  (update .scene__layer--front in bookshelf.css if it changed)")

    for slot, name in cfg["items"].items():
        a = ink(name)
        img, box = crop(to_rgba(a, hull_mask(a)))
        Image.fromarray(img).save(OUT / "items" / f"{slot}.webp", "WEBP", lossless=True)
        print(f'{slot:10s} box: {box}')


if __name__ == "__main__":
    main()
