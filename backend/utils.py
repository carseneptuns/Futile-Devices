import base64
import io
import os
import random
import uuid

from flask import current_app
from PIL import Image, ImageEnhance, ImageOps

ALLOWED_FORMATS = {"JPEG", "PNG", "WEBP"}


def _dir(sub):
    path = os.path.join(current_app.config["UPLOAD_DIR"], sub)
    os.makedirs(path, exist_ok=True)
    return path


def load_image(data: bytes) -> Image.Image:
    """Validate raw bytes as a real JPG/PNG/WEBP image and return a PIL image."""
    try:
        probe = Image.open(io.BytesIO(data))
        probe.verify()
        img = Image.open(io.BytesIO(data))
        fmt = img.format
        img.load()
    except Exception:
        raise ValueError("That file is not a valid image.")
    if fmt not in ALLOWED_FORMATS:
        raise ValueError("Only JPG, PNG or WEBP images are allowed.")
    return ImageOps.exif_transpose(img)


def decode_data_url(data_url) -> bytes:
    if not isinstance(data_url, str) or not data_url.startswith("data:image/") or "," not in data_url:
        raise ValueError("Invalid image data.")
    try:
        return base64.b64decode(data_url.split(",", 1)[1], validate=True)
    except Exception:
        raise ValueError("Invalid image data.")


def _flatten(img: Image.Image) -> Image.Image:
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        bg = Image.new("RGB", img.size, (243, 233, 214))
        bg.paste(img, mask=img.split()[-1])
        return bg
    return img.convert("RGB")


def save_image(img: Image.Image, sub: str, fmt="JPEG", max_side=None) -> str:
    if max_side:
        img = img.copy()
        img.thumbnail((max_side, max_side), Image.LANCZOS)
    name = f"{uuid.uuid4().hex}.{'jpg' if fmt == 'JPEG' else 'png'}"
    path = os.path.join(_dir(sub), name)
    if fmt == "JPEG":
        _flatten(img).save(path, "JPEG", quality=90, optimize=True)
    else:
        img.convert("RGBA").save(path, "PNG", optimize=True)
    return f"/uploads/{sub}/{name}"


def save_data_url(data_url: str, sub: str, fmt="PNG", max_side=None) -> str:
    img = load_image(decode_data_url(data_url))
    return save_image(img, sub, fmt=fmt, max_side=max_side)


def delete_file(url):
    """Remove a previously stored upload. Ignores anything outside /uploads/."""
    if not url or not url.startswith("/uploads/"):
        return
    root = os.path.abspath(current_app.config["UPLOAD_DIR"])
    path = os.path.abspath(os.path.join(root, url[len("/uploads/"):]))
    if path.startswith(root + os.sep) and os.path.isfile(path):
        os.remove(path)


def analog_grade(img: Image.Image) -> Image.Image:
    """Warm, slightly faded 'film' look applied to La Foto uploads (Pillow)."""
    img = _flatten(img)
    img = ImageEnhance.Color(img).enhance(0.88)
    img = ImageEnhance.Contrast(img).enhance(0.94)
    # lift the blacks a little, like faded film stock
    lut = [min(255, int(i * 0.92 + 16)) for i in range(256)]
    img = img.point(lut * 3)
    # warm overlay
    warm = Image.new("RGB", img.size, (255, 196, 140))
    img = Image.blend(img, warm, 0.10)
    # fine grain
    noise = Image.effect_noise(img.size, 22).convert("RGB")
    img = Image.blend(img, noise, 0.05)
    return img
