#!/usr/bin/env python3
"""Cut the diagrams out of an official past paper PDF for a real paper in data/real/ (see tools/REAL.md).

  python3 tools/real-figs.py find <paper.pdf> <outdir>
      Lists every diagram it finds (page, box in PDF points, the question it sits beside) and saves each as
      <outdir>/cand-p<page>-<k>.png to look at. Diagrams are the ink left once the words are taken away
      (pdftotext -bbox), grouped, with their own labels (short words inside or touching the box) put back.

  python3 tools/real-figs.py cut <paper.pdf> <page> <x0> <y0> <x1> <y1> <out.png>
      Cuts one box (PDF points, from find or chosen by eye) to a small grey PNG, trimmed to its ink.

Needs pdftoppm and pdftotext (poppler), Pillow and numpy.
"""
import html, os, re, subprocess, sys, tempfile
from collections import deque

import numpy as np
from PIL import Image

DPI = 216                 # render scale for cutting (3 px a point)
S = DPI / 72


def render(pdf, page):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['pdftoppm', '-r', str(DPI), '-gray', '-f', str(page), '-l', str(page), '-png', pdf, f'{d}/p'], check=True)
        f = [x for x in os.listdir(d) if x.endswith('.png')][0]
        return np.array(Image.open(f'{d}/{f}').convert('L'))


def words(pdf, page):
    out = subprocess.run(['pdftotext', '-bbox', '-f', str(page), '-l', str(page), pdf, '-'], check=True, capture_output=True, text=True).stdout
    w = []
    for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', out):
        w.append((float(m[1]), float(m[2]), float(m[3]), float(m[4]), html.unescape(m[5])))
    return w


def save(img, box, out):
    x0, y0, x1, y1 = [int(round(v * S)) for v in box]
    crop = img[max(0, y0):y1, max(0, x0):x1]
    ink = np.argwhere(crop < 200)
    if len(ink):
        (a, b), (c, d) = ink.min(0), ink.max(0)
        crop = crop[max(0, a - 6):c + 7, max(0, b - 6):d + 7]
    im = Image.fromarray(crop).convert('L')
    im = im.resize((max(1, im.width * 2 // 3), max(1, im.height * 2 // 3)), Image.LANCZOS)   # 144 dpi: sharp at 2x
    im = im.quantize(16, dither=Image.Dither.NONE)
    im.save(out, optimize=True)
    return im.size


def components(mask):
    h, w = mask.shape
    seen = np.zeros_like(mask, dtype=bool)
    boxes = []
    for y, x in zip(*np.nonzero(mask)):
        if seen[y, x]:
            continue
        q = deque([(y, x)]); seen[y, x] = True
        a, b, c, d, n = y, x, y, x, 0
        while q:
            cy, cx = q.popleft(); n += 1
            a, b, c, d = min(a, cy), min(b, cx), max(c, cy), max(d, cx)
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                    seen[ny, nx] = True; q.append((ny, nx))
        boxes.append([a, b, c, d, n])
    return boxes


def find(pdf, outdir):
    os.makedirs(outdir, exist_ok=True)
    pages = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout)[1])
    for page in range(1, pages + 1):
        img = render(pdf, page)
        ws = words(pdf, page)
        qs = [(y0, int(t[:-1])) for x0, y0, x1, y1, t in ws if re.fullmatch(r'\d{1,2}\.', t) and x0 < 80]
        ink = img < 160
        for x0, y0, x1, y1, t in ws:                       # take the words away
            ink[int(y0 * S) - 2:int(y1 * S) + 3, int(x0 * S) - 2:int(x1 * S) + 3] = False
        ink[:int(60 * S)] = False; ink[-int(50 * S):] = False   # running head and foot
        # group what is left on a coarse grid (4 px cells, then joined across small gaps)
        g = 4
        H, W = ink.shape[0] // g, ink.shape[1] // g
        cells = ink[:H * g, :W * g].reshape(H, g, W, g).any(axis=(1, 3))
        grow = cells.copy()
        for _ in range(3):
            grow[1:] |= grow[:-1].copy(); grow[:-1] |= grow[1:].copy(); grow[:, 1:] |= grow[:, :-1].copy(); grow[:, :-1] |= grow[:, 1:].copy()
        k = 0
        for a, b, c, d, n in components(grow):
            y0, x0, y1, x1 = a * g / S, b * g / S, (c + 1) * g / S, (d + 1) * g / S
            if (x1 - x0) < 28 or (y1 - y0) < 28:          # fraction bars, root signs, underlines
                continue
            # put back the diagram's own labels: short words touching the box
            for wx0, wy0, wx1, wy1, t in ws:
                if len(t) <= 4 and wx1 > x0 - 9 and wx0 < x1 + 9 and wy1 > y0 - 9 and wy0 < y1 + 9:
                    x0, y0, x1, y1 = min(x0, wx0), min(y0, wy0), max(x1, wx1), max(y1, wy1)
            x0, y0, x1, y1 = x0 - 2, y0 - 2, x1 + 2, y1 + 2
            above = [n for qy, n in qs if qy <= y0 + 20]
            k += 1
            out = f'{outdir}/cand-p{page}-{k}.png'
            size = save(img, (x0, y0, x1, y1), out)
            print(f'page {page}  box {x0:.0f} {y0:.0f} {x1:.0f} {y1:.0f}  question {above[-1] if above else "?"}  -> {out} {size[0]}x{size[1]}')


def main():
    if len(sys.argv) >= 4 and sys.argv[1] == 'find':
        find(sys.argv[2], sys.argv[3])
    elif len(sys.argv) == 9 and sys.argv[1] == 'cut':
        pdf, page, out = sys.argv[2], int(sys.argv[3]), sys.argv[8]
        box = [float(v) for v in sys.argv[4:8]]
        print(save(render(pdf, page), box, out))
    else:
        print(__doc__); sys.exit(1)


if __name__ == '__main__':
    main()
