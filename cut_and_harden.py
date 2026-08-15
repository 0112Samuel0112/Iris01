# -*- coding: utf-8 -*-
"""Cut 176 (the cabinet) with rembg and harden the alpha to fix the "虚" (ghostly) issue."""
import numpy as np
from PIL import Image
from rembg import remove, new_session

SRC = r"e:\samuel\Claudecode\test01\微信图片_20260815171259_176_18.png"
OUT_DIR = r"e:\samuel\Claudecode\test01\shinuo-site\public\images"
DARK = (20, 17, 14)  # #14110e


def otsu(alpha):
    hist, _ = np.histogram(alpha, bins=256, range=(0, 256))
    hist = hist.astype(np.float64)
    total = hist.sum()
    if total == 0:
        return 128
    sum_total = np.dot(np.arange(256), hist)
    sum_bg = 0.0
    w_bg = 0.0
    max_var = -1.0
    threshold = 128
    for t in range(256):
        w_bg += hist[t]
        if w_bg == 0:
            continue
        w_fg = total - w_bg
        if w_fg == 0:
            break
        sum_bg += t * hist[t]
        m_bg = sum_bg / w_bg
        m_fg = (sum_total - sum_bg) / w_fg
        var = w_bg * w_fg * (m_bg - m_fg) ** 2
        if var > max_var:
            max_var = var
            threshold = t
    return threshold


def harden(img):
    arr = np.array(img.convert("RGBA"))
    alpha = arr[:, :, 3].astype(np.float32)
    th = otsu(alpha)
    # smoothstep feather around the threshold
    lo, hi = th - 20, th + 25
    a = np.clip((alpha - lo) / (hi - lo), 0.0, 1.0)
    arr[:, :, 3] = (a * 255.0).astype(np.uint8)
    return Image.fromarray(arr), th


def stats(name, alpha):
    total = alpha.size
    opaque = int((alpha == 255).sum())
    semi = int(((alpha > 0) & (alpha < 255)).sum())
    trans = int((alpha == 0).sum())
    print(f"  {name}: opaque={opaque*100//total}% semi={semi*100//total}% trans={trans*100//total}% max={int(alpha.max())}")


# --- 1. cut 176 ---
print("cutting 176 ...")
im = Image.open(SRC).convert("RGB")
session = new_session("isnet-general-use")
cut = remove(im, session=session).convert("RGBA")
raw_alpha = np.array(cut)[:, :, 3]
print("raw rembg alpha:")
stats("176_raw", raw_alpha)

hard, th = harden(cut)
print(f"  otsu threshold = {th}")
print("hardened alpha:")
stats("176_hard", np.array(hard)[:, :, 3])

hard.save(f"{OUT_DIR}\\p9_cut.png")

# preview on dark bg
preview = Image.new("RGB", hard.size, DARK)
preview.paste(hard, (0, 0), hard)
preview.save(f"{OUT_DIR}\\p9_cut_preview.jpg", quality=90)

# also on cream bg to check hero contrast
preview2 = Image.new("RGB", hard.size, (245, 240, 234))
preview2.paste(hard, (0, 0), hard)
preview2.save(f"{OUT_DIR}\\p9_cut_preview_cream.jpg", quality=90)

# --- 2. harden existing p7 door (backup) ---
print("hardening p7_cut.png ...")
p7 = Image.open(f"{OUT_DIR}\\p7_cut.png").convert("RGBA")
p7h, th7 = harden(p7)
print(f"  otsu threshold = {th7}")
print("hardened alpha:")
stats("p7_hard", np.array(p7h)[:, :, 3])
p7h.save(f"{OUT_DIR}\\p7_cut_hard.png")
pv = Image.new("RGB", p7h.size, DARK)
pv.paste(p7h, (0, 0), p7h)
pv.save(f"{OUT_DIR}\\p7_cut_hard_preview.jpg", quality=90)

print("DONE")
