from flask import Blueprint, abort, request
from PIL import Image

from ..extensions import db
from ..models import GeneratedPhoto
from ..services import composer, identity, storage
from ..utils.requests import json_object
from ..utils.responses import success
from ..utils.validation import ValidationError, choice_field, text_field

photos_bp = Blueprint("photos", __name__)
LIMIT = 50


@photos_bp.post("/upload")
def upload_photo():
    image = storage.read_upload(request.files.get("image"))
    visitor = identity.require_visitor()
    identity.enforce_quota(GeneratedPhoto, visitor, LIMIT)
    path = storage.save_image(image, "originals")
    try:
        photo = GeneratedPhoto(visitor_id=visitor.id, original_image_path=path)
        db.session.add(photo)
        db.session.commit()
    except Exception:
        db.session.rollback()
        storage.delete_files(path)
        raise
    return success(photo.to_dict(), 201)


@photos_bp.post("/generate")
def generate_photo():
    data = json_object()
    photo_id = data.get("photo_id")
    if not isinstance(photo_id, int) or isinstance(photo_id, bool):
        raise ValidationError("photo_id is required.", "photo_id")
    tone = choice_field(data, "tone", composer.TONES, "golden")
    layout = choice_field(data, "layout", composer.LAYOUTS, "editorial")
    title = text_field(
    data,
    "title",
    maximum=28,
    required=False,
) or "Call Me by Your Name"
    photo = identity.owned_or_404(GeneratedPhoto, photo_id)

    with Image.open(storage.resolve(photo.original_image_path)) as source:
        result = composer.compose(source.convert("RGB"), tone=tone, layout=layout, title=title)

    previous = photo.generated_image_path
    path = storage.save_image(result, "generated")
    try:
        photo.generated_image_path = path
        photo.tone, photo.layout, photo.title = tone, layout, title
        db.session.commit()
    except Exception:
        db.session.rollback()
        storage.delete_files(path)
        raise
    storage.delete_files(previous)
    return success(photo.to_dict(), 201)


@photos_bp.get("")
def list_photos():
    photos = identity.owned_list(GeneratedPhoto, GeneratedPhoto.created_at.desc())
    return success([p.to_dict() for p in photos])


@photos_bp.get("/<int:photo_id>")
def get_photo(photo_id):
    return success(identity.owned_or_404(GeneratedPhoto, photo_id).to_dict())


@photos_bp.get("/<int:photo_id>/original")
def get_original(photo_id):
    return storage.send_private_image(
        identity.owned_or_404(GeneratedPhoto, photo_id).original_image_path
    )


@photos_bp.get("/<int:photo_id>/result")
def get_result(photo_id):
    photo = identity.owned_or_404(GeneratedPhoto, photo_id)
    if not photo.generated_image_path:
        abort(404, description="This photograph has not been generated yet.")
    return storage.send_private_image(photo.generated_image_path)


@photos_bp.delete("/<int:photo_id>")
def delete_photo(photo_id):
    photo = identity.owned_or_404(GeneratedPhoto, photo_id)
    paths = (photo.original_image_path, photo.generated_image_path)
    db.session.delete(photo)
    db.session.commit()
    storage.delete_files(*paths)
    return success({"id": photo_id})
