#!/usr/bin/env python3
"""Pixel diff between tests/visual/out/template and tests/visual/out/web captures.

    python3 tests/visual/diff.py [--max 0.5]

A pixel counts as different when any channel differs by more than 24/255 (absorbs
anti-aliasing noise). Writes red-highlight diff images to tests/visual/out/diff/ and exits
non-zero if any page is above --max percent.
"""
import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent / "out"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--max", type=float, default=0.5, help="max %% of differing pixels")
    args = ap.parse_args()
    (OUT / "diff").mkdir(parents=True, exist_ok=True)
    worst = 0.0
    rows = []
    for a in sorted((OUT / "template").glob("*.png")):
        b = OUT / "web" / a.name
        if not b.exists():
            rows.append((a.name, "missing web capture", None))
            worst = 100
            continue
        ia = np.asarray(Image.open(a).convert("RGB"), dtype=np.int16)
        ib = np.asarray(Image.open(b).convert("RGB"), dtype=np.int16)
        h = max(ia.shape[0], ib.shape[0])
        w = max(ia.shape[1], ib.shape[1])
        pa = np.full((h, w, 3), 255, np.int16)
        pb = pa.copy()
        pa[: ia.shape[0], : ia.shape[1]] = ia
        pb[: ib.shape[0], : ib.shape[1]] = ib
        mask = (np.abs(pa - pb) > 24).any(axis=2)
        pct = 100.0 * mask.sum() / mask.size
        worst = max(worst, pct)
        note = f"h {ia.shape[0]} vs {ib.shape[0]}"
        if mask.any():
            ys = np.where(mask.any(axis=1))[0]
            note += f"; diff rows {ys.min()}–{ys.max()}"
            vis = (pb * 0.35 + 255 * 0.65).astype(np.uint8)
            vis[mask] = (230, 30, 30)
            Image.fromarray(vis).save(OUT / "diff" / a.name)
        rows.append((a.name, f"{pct:.3f}%", note))
    for name, pct, note in rows:
        print(f"{name:28} {pct:>10}  {note or ''}")
    print(f"worst: {worst:.3f}%  (limit {args.max}%)")
    return 0 if worst <= args.max else 1


if __name__ == "__main__":
    sys.exit(main())
