"""Secure image storage. Client file names are never used on disk."""

import uuid
import warnings
from pathlib import Path

from flask import abort, current_app, send_file
from PIL import Image, ImageOps, UnidentifiedImageError

from ..utils.validation import ValidationError

ALLOWED = {
    "JPEG": ({".jpg", ".jpeg"}, {"image/jpeg"}),
    "PNG": ({".png"}, {"image/png"}),
    "WEBP": ({".webp"}, {"image/webp"}),
}
MAX_PIXELS = 40_000_000
MAX_EDGE = 2400
MIN_EDGE = 200


def read_upload(file):
    """Validates an upload and returns a clean RGB image without metadata."""
    if file is None or not file.filename:
        raise ValidationError("Choose a photograph to upload.", "image")
    suffix = Path(file.filename).suffix.lower()
    if not any(suffix in ext and file.mimetype in mimes for ext, mimes in ALLOWED.values()):
        raise ValidationError("Only JPEG, PNG or WebP photographs are accepted.", "image")
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            source = Image.open(file.stream, formats=list(ALLOWED))
            if source.width * source.height > MAX_PIXELS:
                raise ValidationError("That photograph has too many pixels.", "image")
            extensions, mimes = ALLOWED[source.format]
            if suffix not in extensions or file.mimetype not in mimes:
                raise ValidationError("The file does not match its extension.", "image")
            source.load()
            image = ImageOps.exif_transpose(source)
    except ValidationError:
        raise
    except (UnidentifiedImageError, OSError, ValueError, SyntaxError, Warning, Image.DecompressionBombError):
        raise ValidationError("That file is not a readable image.", "image") from None

    if min(image.size) < MIN_EDGE:
        raise ValidationError(f"Use a photograph at least {MIN_EDGE} pixels on each side.", "image")

    if image.mode in ("RGBA", "LA") or "transparency" in image.info:
        rgba = image.convert("RGBA")
        image = Image.new("RGB", rgba.size, (245, 240, 230))
        image.paste(rgba, mask=rgba.getchannel("A"))
    else:
        image = image.convert("RGB")
    image.thumbnail((MAX_EDGE, MAX_EDGE), Image.Resampling.LANCZOS)
    return image


def _root():
    return Path(current_app.config["UPLOAD_FOLDER"]).resolve()


def save_image(image, folder):
    """Saves as a new JPEG and returns the path relative to the upload folder."""
    relative = f"{folder}/{uuid.uuid4().hex}.jpg"
    target = _root() / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    # Pillow does not copy EXIF (including GPS) unless asked to.
    image.save(target, "JPEG", quality=90, optimize=True)
    return relative


def resolve(relative):
    path = (_root() / relative).resolve()
    if not path.is_relative_to(_root()) or not path.is_file():
        abort(404, description="Image not found.")
    return path


def send_private_image(relative):
    response = send_file(resolve(relative), mimetype="image/jpeg", conditional=True)
    response.headers["Cache-Control"] = "private, max-age=3600"
    return response


def delete_files(*relatives):
    for relative in filter(None, relatives):
        try:
            (_root() / relative).unlink(missing_ok=True)
        except OSError:
            current_app.logger.warning("Could not delete %s", relative)
