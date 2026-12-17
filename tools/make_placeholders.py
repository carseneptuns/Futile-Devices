"""Draws the original placeholder artwork, video and audio shipped with the project.

Run from the project root with the backend virtual environment:
    python tools/make_placeholders.py            (only creates missing files)
    python tools/make_placeholders.py --force    (overwrites)
The video step needs ffmpeg on PATH and is skipped without it.
"""

import math
import random
import shutil
import struct
import subprocess
import sys
import tempfile
import wave
import zlib
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "frontend" / "public"
FONTS = ROOT / "backend" / "app" / "assets" / "fonts"
FORCE = "--force" in sys.argv

IVORY, PARCHMENT, APRICOT = (245, 240, 230), (237, 227, 210), (217, 162, 142)
OLIVE, WHEAT, UMBER, INK = (116, 120, 90), (216, 197, 142), (51, 44, 37), (30, 28, 25)


def mix(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def vertical(size, stops):
    column = Image.new("RGB", (1, 256))
    for y in range(256):
        t = y / 255
        for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
            if t0 <= t <= t1:
                column.putpixel((0, y), mix(c0, c1, (t - t0) / (t1 - t0 or 1)))
    return column.resize(size, Image.Resampling.BICUBIC)


def grain(image, strength=0.3):
    noise = Image.effect_noise(image.size, 18).convert("RGB")
    return Image.blend(image, ImageChops.overlay(image, noise), strength)


def landscape(name, size, kind):
    """A flat painterly summer scene. The seed comes from the name, so it is repeatable."""
    rng = random.Random(zlib.crc32(name.encode()))
    w, h = size
    skies = [(APRICOT, WHEAT), ((150, 160, 150), PARCHMENT), (WHEAT, IVORY), ((120, 96, 100), APRICOT)]
    top, low = skies[rng.randrange(len(skies))]
    image = vertical(size, [(0, top), (0.65, low), (1, low)])
    d = ImageDraw.Draw(image)
    sun = rng.uniform(0.15, 0.85) * w
    r = h * 0.09
    d.ellipse((sun - r, h * 0.2 - r, sun + r, h * 0.2 + r), fill=mix(IVORY, WHEAT, 0.4))

    horizon = h * rng.uniform(0.52, 0.62)
    for layer, colour in enumerate([mix(OLIVE, low, 0.55), mix(OLIVE, low, 0.25), OLIVE]):
        base = horizon + layer * h * 0.05
        phase = rng.uniform(0, 6)
        points = [(x, base + math.sin(x / w * rng.uniform(5, 6) + phase) * h * 0.03) for x in range(0, w + 20, 20)]
        d.polygon(points + [(w, h), (0, h)], fill=colour)

    ground = horizon + h * 0.14
    if kind == "water":
        d.rectangle((0, ground, w, h), fill=mix(OLIVE, (96, 130, 140), 0.6))
        for _ in range(160):
            x, y = rng.uniform(0, w), rng.uniform(ground, h)
            d.line((x, y, x + rng.uniform(20, 110), y), fill=mix(IVORY, (96, 130, 140), rng.uniform(0.2, 0.7)), width=3)
    else:
        d.rectangle((0, ground, w, h), fill=mix(WHEAT, UMBER, 0.15))
        for i in range(-8, 9):
            d.line((w / 2 + i * w * 0.03, ground, w / 2 + i * w * 0.16, h), fill=mix(OLIVE, WHEAT, 0.4), width=int(w * 0.012))

    if kind == "town":
        x = w * 0.12
        while x < w * 0.88:
            bw, bh = rng.uniform(0.07, 0.13) * w, rng.uniform(0.14, 0.3) * h
            wall = mix(rng.choice([APRICOT, WHEAT, PARCHMENT]), UMBER, rng.uniform(0.05, 0.25))
            d.rectangle((x, ground - bh, x + bw, ground), fill=wall)
            d.polygon([(x - 8, ground - bh), (x + bw / 2, ground - bh - h * 0.05), (x + bw + 8, ground - bh)], fill=(150, 84, 60))
            for wy in range(int(ground - bh + 30), int(ground - 40), 60):
                for wx in range(int(x + 20), int(x + bw - 30), 50):
                    d.rectangle((wx, wy, wx + 18, wy + 30), fill=UMBER)
            x += bw + 10
    else:
        for _ in range(rng.randint(4, 8)):
            x, tall = rng.uniform(0.04, 0.96) * w, rng.uniform(0.16, 0.34) * h
            d.ellipse((x - tall * 0.09, ground - tall, x + tall * 0.09, ground + 10), fill=mix(OLIVE, INK, 0.45))

    return grain(image.filter(ImageFilter.GaussianBlur(1.2)))


def label(image, text, colour=IVORY):
    d = ImageDraw.Draw(image)
    size = max(18, image.width // 42)
    font = ImageFont.truetype(str(FONTS / "DMSans.ttf"), size)
    d.text((image.width - size, image.height - size), text, font=font, fill=colour, anchor="rs")
    return image


def portrait(name, title, size=(900, 1200)):
    """Typographic card. Deliberately not a likeness of anyone."""
    rng = random.Random(zlib.crc32(name.encode()))
    w, h = size
    base = rng.choice([OLIVE, UMBER, (150, 100, 84), (110, 98, 66)])
    image = vertical(size, [(0, mix(base, WHEAT, 0.35)), (1, mix(base, INK, 0.4))])
    d = ImageDraw.Draw(image)
    d.rectangle((50, 50, w - 50, h - 50), outline=mix(IVORY, base, 0.35), width=2)
    initials = "".join(part[0] for part in title.split()[:2])
    serif = str(FONTS / "CormorantGaramond-Italic.ttf")
    d.text((w / 2, h * 0.44), initials, font=ImageFont.truetype(serif, 330), fill=IVORY, anchor="mm")
    d.text((w / 2, h * 0.68), title, font=ImageFont.truetype(serif, 72), fill=IVORY, anchor="mm")
    d.text((w / 2, h * 0.75), "PHOTOGRAPH NOT INCLUDED", font=ImageFont.truetype(str(FONTS / "DMSans.ttf"), 24), fill=PARCHMENT, anchor="mm")
    return grain(image)


def save(path, make):
    if path.exists() and not FORCE:
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    make().save(path, quality=82, optimize=True, progressive=True)
    print("created", path.relative_to(ROOT))


def video(path, source_name, kind):
    """Slow drift over a drawn scene, with a moving warm light leak."""
    if path.exists() and not FORCE:
        return
    if not shutil.which("ffmpeg"):
        print("ffmpeg not found: skipped", path.name)
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    scene = landscape(source_name, (1920, 1080), kind)
    with tempfile.TemporaryDirectory() as tmp:
        still = Path(tmp) / "scene.png"
        label(scene, "PLACEHOLDER FILM").save(still)
        # A sine-driven crop makes the first and last frames match, so it loops cleanly.
        vf = ("crop=w=1600:h=900:x='160+140*sin(2*PI*t/12)':y='90+60*sin(4*PI*t/12)',"
              "scale=1280:720,eq=brightness='0.025*sin(2*PI*t/6)':eval=frame,noise=alls=7:allf=t,"
              "vignette=PI/5,format=yuv420p")
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-loop", "1", "-framerate", "24", "-i", str(still),
             "-t", "12", "-vf", vf, "-c:v", "libx264", "-crf", "30", "-preset", "slow",
             "-movflags", "+faststart", "-an", str(path)],
            check=True,
        )
    print("created", path.relative_to(ROOT))


def audio(path):
    """A short original arpeggio so the player can be tried. It is NOT the song."""
    if path.exists() and not FORCE:
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    rate = 22050
    notes = [293.66, 369.99, 440.0, 554.37, 440.0, 369.99, 246.94, 369.99]
    step = 0.45
    total = int(rate * step * len(notes) * 4)
    samples = [0.0] * total
    for i in range(len(notes) * 4):
        freq, start = notes[i % len(notes)], int(i * step * rate)
        for n in range(min(int(rate * 1.4), total - start)):
            t = n / rate
            env = min(1, t * 200) * math.exp(-3.2 * t)
            samples[start + n] += 0.22 * env * (math.sin(2 * math.pi * freq * t) + 0.3 * math.sin(4 * math.pi * freq * t))
    with wave.open(str(path), "wb") as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(rate)
        out.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, s)) * 32000)) for s in samples))
    print("created", path.relative_to(ROOT))


CAST = {
    "timothee-chalamet": "Timothée Chalamet",
    "armie-hammer": "Armie Hammer",
    "michael-stuhlbarg": "Michael Stuhlbarg",
    "amira-casar": "Amira Casar",
    "esther-garrel": "Esther Garrel",
}
PLACES = {
    "villa-albergoni": "field", "crema": "town", "pandino": "town", "fontanile-quarantina": "water",
    "laghetto-dei-riflessi": "water", "montodine": "town", "sirmione": "water", "bergamo": "town",
    "cascate-del-serio": "water", "pizzighettone": "field",
}
MEMORIES = {"memory-1": "field", "memory-2": "water", "memory-3": "town", "memory-4": "field", "memory-5": "water"}
PRESETS = {"orchard": "field", "lake": "water", "piazza": "town", "road": "field"}


def main():
    img = PUBLIC / "images"
    for slug, name in CAST.items():
        save(img / "cast" / f"{slug}.jpg", lambda s=slug, n=name: portrait(s, n))
    save(img / "author" / "andre-aciman.jpg", lambda: portrait("andre-aciman", "André Aciman"))
    for slug, kind in PLACES.items():
        save(img / "places" / f"{slug}.jpg", lambda s=slug, k=kind: label(landscape(s, (1200, 900), k), "PLACEHOLDER ILLUSTRATION"))
    for slug, kind in MEMORIES.items():
        save(img / "memories" / f"{slug}.jpg", lambda s=slug, k=kind: label(landscape(s, (1200, 900), k), "PLACEHOLDER"))
    for slug, kind in PRESETS.items():
        save(img / "presets" / f"{slug}.jpg", lambda s=slug, k=kind: landscape("preset-" + s, (1600, 1200), k))
    save(img / "hero-poster.jpg", lambda: landscape("hero", (1280, 720), "field"))
    video(PUBLIC / "videos" / "hero.mp4", "hero", "field")
    for index, slug in enumerate(CAST):
        video(PUBLIC / "videos" / "cast" / f"{slug}.mp4", slug + "-film", ["water", "field", "town"][index % 3])
    audio(PUBLIC / "audio" / "placeholder-loop.wav")


if __name__ == "__main__":
    main()
