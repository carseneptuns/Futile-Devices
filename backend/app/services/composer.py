
"""La Foto: conventional image processing with Pillow. No AI model is involved."""

from datetime import date
from pathlib import Path

from PIL import (
    Image,
    ImageChops,
    ImageDraw,
    ImageEnhance,
    ImageFilter,
    ImageFont,
    ImageOps,
)

FONTS = Path(__file__).resolve().parent.parent / "assets" / "fonts"

IVORY = (245, 240, 230)
INK = (30, 28, 25)
UMBER = (51, 44, 37)
APRICOT = (217, 162, 142)
YELLOW = (245, 222, 112)

TONES = ("golden", "faded", "olive", "silver")
LAYOUTS = ("editorial", "full")
SIZE = (1600, 2000)


def _font(name, size, weight=None):
    font = ImageFont.truetype(str(FONTS / name), size)

    if weight:
        try:
            font.set_variation_by_name(weight)
        except (AttributeError, OSError, ValueError):
            pass

    return font


def _hand_font(size):
    """Load Caveat and use a heavier weight when variable axes are available."""
    candidates = (
        "Caveat-VariableFont_wght.ttf",
        "Caveat.ttf",
    )

    for name in candidates:
        path = FONTS / name

        if path.exists():
            font = ImageFont.truetype(str(path), size)

            try:
                axes = font.get_variation_axes()
                if axes:
                    font.set_variation_by_axes([700] + [axis.get("default", 0) for axis in axes[1:]])
            except (AttributeError, OSError, ValueError):
                pass

            return font

    # Fallback if the Caveat font file cannot be found.
    return _font("CormorantGaramond-Italic.ttf", size)


def _curve(low, high, gamma=1.0):
    return [
        round(low + (high - low) * ((i / 255) ** gamma))
        for i in range(256)
    ]


def grade(image, tone):
    if tone == "silver":
        grey = ImageEnhance.Contrast(
            ImageOps.grayscale(image)
        ).enhance(1.08)

        return ImageOps.colorize(
            grey,
            black=(34, 30, 27),
            white=(244, 238, 226),
        )

    curves = {
        "golden": (
            (18, 255, 0.92),
            (14, 244, 0.98),
            (12, 214, 1.08),
        ),
        "faded": (
            (46, 242, 0.95),
            (42, 236, 0.98),
            (44, 220, 1.0),
        ),
        "olive": (
            (22, 238, 1.04),
            (26, 240, 0.96),
            (14, 208, 1.1),
        ),
    }[tone]

    channels = [
        band.point(_curve(*curve))
        for band, curve in zip(image.split(), curves)
    ]

    result = Image.merge("RGB", channels)

    saturation = {
        "golden": 0.95,
        "faded": 0.72,
        "olive": 0.78,
    }[tone]

    return ImageEnhance.Color(result).enhance(saturation)


def film_finish(image):
    """Soft halation, vignette and grain."""
    glow = image.filter(ImageFilter.GaussianBlur(14))
    image = Image.blend(
        image,
        ImageChops.screen(image, glow),
        0.12,
    )

    mask = Image.radial_gradient("L").resize(image.size)
    mask = mask.point(lambda v: max(0, v - 120) * 3 // 4)

    image = Image.composite(
        Image.new("RGB", image.size, (38, 27, 18)),
        image,
        mask,
    )

    noise = Image.effect_noise(image.size, 22).convert("RGB")

    return Image.blend(
        image,
        ImageChops.overlay(image, noise),
        0.35,
    )


def _tracked(draw, xy, text, font, fill, tracking, anchor="left"):
    widths = [
        draw.textlength(char, font=font)
        for char in text
    ]

    total = sum(widths) + tracking * max(len(text) - 1, 0)

    x, y = xy

    if anchor == "right":
        x -= total
    elif anchor == "center":
        x -= total / 2

    for char, char_width in zip(text, widths):
        draw.text((x, y), char, font=font, fill=fill)
        x += char_width + tracking


def _fit_font(draw, text, size, max_width):
    font = _font("LibreFranklin.ttf", size, "Bold")

    while size > 40 and draw.textlength(text, font=font) > max_width:
        size -= 4
        font = _font("LibreFranklin.ttf", size, "Bold")

    return font


def _wrap_title(draw, title, font, max_width):
    """Wrap the title into balanced handwritten lines."""
    words = str(title).split()

    if not words:
        return ["Call Me by Your Name"]

    lines = []
    current = ""

    for word in words:
        candidate = f"{current} {word}".strip()

        if current and draw.textlength(candidate, font=font) > max_width:
            lines.append(current)
            current = word
        else:
            current = candidate

    if current:
        lines.append(current)

    return lines




def _draw_hand_title(
    draw,
    title,
    position,
    max_width,
    font_size,
    fill=YELLOW,
    spacing=4,
):
    font = _hand_font(font_size)
    lines = _wrap_title(draw, title, font, max_width)

    center_x, y = position

    for line in lines:
        # Calculate the exact horizontal center of each line.
        text_width = draw.textlength(line, font=font)
        x = center_x - (text_width / 2)

        # Get text boundaries for accurate vertical spacing.
        bounds = draw.textbbox((0, 0), line, font=font)
        text_height = bounds[3] - bounds[1]

        # Soft shadow.
        draw.text(
            (x + 3, y + 5),
            line,
            font=font,
            fill=(25, 22, 18),
        )

        # Handwritten title.
        draw.text(
            (x, y),
            line,
            font=font,
            fill=fill,
        )

        y += text_height + spacing

    return y



def _bottom_gradient(image, strength=175):
    """Add a soft dark gradient at the bottom of a photograph."""
    width, height = image.size

    gradient = Image.new("L", (1, height))

    pixels = []

    for y in range(height):
        progress = y / height
        value = int(max(0, min(255, (progress - 0.48) * strength * 2)))
        pixels.append(value)

    gradient.putdata(pixels)
    gradient = gradient.resize((width, height))

    return Image.composite(
        Image.new("RGB", image.size, (24, 22, 20)),
        image,
        gradient,
    )


def _compose_full(source, tone, title, year):
    width, height = SIZE

    photo = ImageOps.fit(
        source,
        SIZE,
        Image.Resampling.LANCZOS,
    )

    photo = film_finish(grade(photo, tone))
    canvas = _bottom_gradient(photo, 190)

    draw = ImageDraw.Draw(canvas)

    small = _font("CourierPrime.ttf", 25)

    _tracked(
        draw,
        (95, 90),
        "FUTILE DEVICES",
        small,
        IVORY,
        6,
    )

    _tracked(
        draw,
        (width - 95, 90),
        "ITALY · SUMMER",
        small,
        IVORY,
        4,
        "right",
    )

    # Small film-inspired detail.
    draw.line(
        (95, 145, width - 95, 145),
        fill=(245, 240, 230, 150),
        width=2,
    )

    _tracked(
        draw,
        (100, height - 550),
        "A SUMMER TO REMEMBER",
        small,
        IVORY,
        5,
    )

    _draw_hand_title(
    draw,
    title,
    (width / 2, height - 475),
    width - 180,
    190,
    )

    _tracked(
        draw,
        (100, height - 95),
        f"UN'ESTATE ITALIANA · {year}",
        small,
        IVORY,
        4,
    )

    _tracked(
        draw,
        (width - 100, height - 95),
        "FUTILE DEVICES ARCHIVE",
        small,
        IVORY,
        3,
        "right",
    )

    return canvas


def _compose_editorial(source, tone, title, year):
    width, height = SIZE

    canvas = Image.new("RGB", SIZE, IVORY)

    small = _font("CourierPrime.ttf", 26)

    _tracked(
        ImageDraw.Draw(canvas),
        (110, 105),
        "FUTILE DEVICES",
        small,
        UMBER,
        6,
    )

    draw = ImageDraw.Draw(canvas)

    _tracked(
        draw,
        (width - 110, 105),
        f"Nº {year}",
        small,
        UMBER,
        4,
        "right",
    )

    # Main photograph.
    photo_size = (width - 220, 1530)

    photo = ImageOps.fit(
        source,
        photo_size,
        Image.Resampling.LANCZOS,
    )

    photo = film_finish(grade(photo, tone))
    photo = _bottom_gradient(photo, 175)

    canvas.paste(photo, (110, 190))

    draw = ImageDraw.Draw(canvas)

    # Handwritten title directly on the photograph.
    _tracked(
        draw,
        (160, 1300),
        "A SUMMER IN ITALY",
        small,
        IVORY,
        4,
    )

    _draw_hand_title(
    draw,
    title,
    (width / 2, 1340),
    width - 320,
    170,
)

    # Minimal editorial footer.
    draw.line(
        (110, 1760, width - 110, 1760),
        fill=UMBER,
        width=2,
    )

    _tracked(
        draw,
        (110, 1805),
        "SOMEWHERE IN NORTHERN ITALY",
        small,
        UMBER,
        3,
    )

    _tracked(
        draw,
        (width - 110, 1805),
        "SUMMER 1983",
        small,
        UMBER,
        3,
        "right",
    )

    # Subtle paper grain.
    grain = Image.effect_noise(SIZE, 14).convert("RGB")

    return Image.blend(
        canvas,
        ImageChops.overlay(canvas, grain),
        0.18,
    )


def compose(source, *, tone, layout, title, today=None):
    year = (today or date.today()).year

    title = str(title or "Call Me by Your Name").strip()

    if layout == "full":
        return _compose_full(source, tone, title, year)

    return _compose_editorial(source, tone, title, year)
