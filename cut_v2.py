# -*- coding: utf-8 -*-
"""Try BiRefNet (much crisper masks) on the door (p7) and cabinet (176)."""
import numpy as np
from PIL import Image
from rembg import remove, new_session

DARK = (20, 17, 14)
OUT = r"e:\samuel\Claudecode\test01\shinuo-site\public\images"


def stats(tag, arr):
    a = arr[:, :, 3]
    total = a.size
    op = int((a == 255).sum() * 100 / total)
    semi = int(((a > 0) & (a < 255)).sum() * 100 / total)
    tr = int((a == 0).sum() * 100 / total)
    print(f"  {tag}: opaque={op}% semi={semi}% trans={tr}% max={int(a.max())}")


def run(name, path):
    print(f"\n=== {name} ===")
    im = Image.open(path).convert("RGB")
    try:
        session = new_session("birefnet-general")
        model = "birefnet-general"
    except Exception as e:
        print(f"  birefnet failed ({e}), fallback isnet")
        session = new_session("isnet-general-use")
        model = "isnet-general-use"
    cut = remove(im, session=session).convert("RGBA")
    arr = np.array(cut)
    print(f"  model={model}")
    stats("raw", arr)
    # save raw cut + dark preview
    cut.save(f"{OUT}\\{name}_cut.png")
    pv = Image.new("RGB", cut.size, DARK)
    pv.paste(cut, (0, 0), cut)
    pv.save(f"{OUT}\\{name}_cut_preview.jpg", quality=90)
    pv2 = Image.new("RGB", cut.size, (245, 240, 234))
    pv2.paste(cut, (0, 0), cut)
    pv2.save(f"{OUT}\\{name}_cut_preview_cream.jpg", quality=90)


run("p7", r"e:\samuel\Claudecode\test01\shinuo-site\public\images\p7.jpg")
run("p8", r"e:\samuel\Claudecode\test01\shinuo-site\public\images\p8.jpg")
run("p9", r"e:\samuel\Claudecode\test01\微信图片_20260815171259_176_18.png")
print("\nDONE")
