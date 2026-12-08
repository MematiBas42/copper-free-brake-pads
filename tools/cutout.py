"""Cut out a subject from a generated image (rembg), trim, resize.

Usage: .venv/bin/python -I cutout.py <in.png> <out.png> [max_side] [--white]
  --white: subject on pure white; refine alpha with a white-distance key (keeps holes in discs clean).
"""
import sys

import numpy as np
from PIL import Image
from rembg import remove, new_session

src, dst = sys.argv[1], sys.argv[2]
max_side = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 1200
white = '--white' in sys.argv

im = Image.open(src).convert('RGB')
cut = remove(im, session=new_session('isnet-general-use'))
a = np.asarray(cut.split()[-1]).astype(np.float32) / 255
if white:
    rgb = np.asarray(im).astype(np.float32)
    d = (255 - rgb.min(axis=2))  # distance from white
    key = np.clip((d - 6) / 30, 0, 1)
    a = np.minimum(np.maximum(a, key * (a > 0.02)), key + (a > 0.98) * 0) if False else a * np.clip(key * 1.6, 0, 1)
out = np.dstack([np.asarray(im), (a * 255).astype(np.uint8)])
img = Image.fromarray(out, 'RGBA')
bbox = img.split()[-1].point(lambda v: 255 if v > 8 else 0).getbbox()
img = img.crop(bbox)
img.thumbnail((max_side, max_side), Image.LANCZOS)
img.save(dst, optimize=True)
print(dst, img.size)
