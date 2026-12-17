#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real calm-compass UI: dark indigo background, cyan/indigo
neon, circular compass with a needle, glass topic cards and big numbers.
Deterministic: fixed fictional demo values, no randomness.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (11, 15, 36)
PANEL = (24, 29, 58)
LINE = (57, 64, 110)
INDIGO = (129, 140, 248)
INDIGO2 = (99, 102, 241)
CYAN = (34, 211, 238)
TEXT = (238, 242, 255)
MUTED = (147, 165, 216)

# (direction, title, minutes) — same values as the demo (EN).
TOPICS = [
    ("N", "What anxiety is", "0.7"),
    ("NE", "Anxiety in the body", "0.6"),
    ("E", "Worried thoughts", "0.6"),
    ("SE", "Anxiety and sleep", "0.6"),
    ("S", "Work and study", "0.6"),
    ("SW", "Intense feelings", "0.7"),
    ("W", "Myths and facts", "0.6"),
    ("NW", "When to seek help", "0.7"),
]
STATS = [("8", "Topics"), ("5", "Categories"), ("8", "Glossary terms"),
         ("5.1 min", "Reading"), ("88%", "Short sentences")]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_compass(d, cx, cy, r, angle_deg):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 255, 255, 10),
              outline=INDIGO, width=4)
    d.ellipse([cx - r + 26, cy - r + 26, cx + r - 26, cy + r - 26],
              outline=LINE, width=2)
    dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
    for i in range(72):
        a = math.radians(i * 5)
        big = i % 9 == 0
        r1 = r - (18 if big else 8)
        d.line([cx + r1 * math.sin(a), cy - r1 * math.cos(a),
                cx + (r - 2) * math.sin(a), cy - (r - 2) * math.cos(a)],
               fill=CYAN if big else LINE, width=3 if big else 1)
    for i, label in enumerate(dirs):
        a = math.radians(i * 45)
        x, y = cx + (r - 48) * math.sin(a), cy - (r - 48) * math.cos(a)
        d.text((x, y), label, font=font(19, True), fill=(199, 210, 254),
               anchor="mm")
    a = math.radians(angle_deg)
    tip = (cx + (r - 34) * math.sin(a), cy - (r - 34) * math.cos(a))
    tail = (cx - (r - 34) * math.sin(a), cy + (r - 34) * math.cos(a))
    perp = a + math.pi / 2
    left = (cx + 15 * math.sin(perp), cy - 15 * math.cos(perp))
    right = (cx - 15 * math.sin(perp), cy + 15 * math.cos(perp))
    d.polygon([tip, left, right], fill=CYAN)
    d.polygon([tail, left, right], fill=INDIGO2)
    d.ellipse([cx - 14, cy - 14, cx + 14, cy + 14], fill=BG, outline=CYAN, width=4)


def draw_frame(w=1280, h=800, active=3):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 560, -280, w + 180, 320], fill=(46, 42, 114, 110))
    d.ellipse([-280, 340, 340, 820], fill=(8, 51, 68, 100))
    # header
    d.text((48, 36), "ARA 1121 · Anxiety Guide", font=font(42, True), fill=TEXT)
    d.text((50, 92), "A calm compass: anxiety explained in plain, gentle words",
           font=font(20), fill=MUTED)
    x = w - 250
    rounded(d, [x, 40, x + 202, 84], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 48, bx + 58, 76], 14, fill=INDIGO2)
        d.text((bx + 29, 62), lab, font=font(17, True),
               fill=(255, 255, 255) if i == 0 else MUTED, anchor="mm")
    # safety banner
    rounded(d, [48, 128, w - 48, 182], 18, fill=(99, 102, 241, 55),
            outline=(103, 232, 249), width=2)
    d.text((70, 142), "PLEASE READ FIRST", font=font(14, True), fill=(103, 232, 249))
    d.text((70, 160), "Educational only — does not diagnose, does not replace a "
           "professional. Crisis? Brazil: CVV 188, free, 24h.",
           font=font(16), fill=(219, 228, 255))
    # stats row
    sw = (w - 96 - 4 * 14) / 5
    for i, (n, lab) in enumerate(STATS):
        bx = 48 + i * (sw + 14)
        rounded(d, [bx, 200, bx + sw, 282], 18, fill=(255, 255, 255, 14),
                outline=LINE, width=2)
        d.text((bx + 18, 212), n, font=font(34, True), fill=(199, 210, 254))
        d.text((bx + 18, 254), lab, font=font(15), fill=MUTED)
    # compass card
    rounded(d, [48, 302, 452, 752], 24, fill=(255, 255, 255, 14),
            outline=LINE, width=2)
    draw_compass(d, 250, 492, 158, active * 45)
    d.text((250, 680), f"{TOPICS[active][0]} · {active * 45}°",
           font=font(38, True), fill=CYAN, anchor="mm")
    d.text((250, 722), "Tap a topic — the needle turns to it",
           font=font(15), fill=MUTED, anchor="mm")
    # topic cards 2 cols x 4 rows
    gx, gy, gw, gh, gap = 472, 302, 368, 104, 14
    for i, (direction, title, mins) in enumerate(TOPICS):
        bx = gx + (i % 2) * (gw + gap)
        by = gy + (i // 2) * (gh + gap)
        on = i == active
        rounded(d, [bx, by, bx + gw, by + gh], 20,
                fill=(34, 211, 238, 34) if on else (255, 255, 255, 13),
                outline=CYAN if on else LINE, width=3 if on else 2)
        rounded(d, [bx + 16, by + 14, bx + 92, by + 40], 13, fill=INDIGO2)
        d.text((bx + 54, by + 27), f"{direction} {i * 45}°",
               font=font(14, True), fill=(255, 255, 255), anchor="mm")
        d.text((bx + 16, by + 50), title, font=font(20, True), fill=TEXT)
        d.text((bx + 16, by + 78), f"{mins} min read · plain language",
               font=font(14), fill=(103, 232, 249))
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(active=3).save(ASSETS / "print.png")
    frames = [draw_frame(active=i).resize((960, 600)) for i in range(8)]
    frames[0].save(ASSETS / "demo.gif", save_all=True,
                   append_images=frames[1:], duration=650, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
