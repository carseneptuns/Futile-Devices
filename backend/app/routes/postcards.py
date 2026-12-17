from flask import Blueprint, request

from ..extensions import db
from ..models import Postcard
from ..services import identity, storage
from ..utils.responses import success
from ..utils.validation import choice_field, date_field, text_field

postcards_bp = Blueprint("postcards", __name__)
LIMIT = 100


@postcards_bp.post("")
def create_postcard():
    form = request.form
    fields = {
        "story": text_field(form, "story", maximum=240, multiline=True).strip(),
        "creator_name": text_field(form, "creator_name", maximum=40),
        "postcard_date": date_field(form, "postcard_date"),
        "watermark_side": choice_field(form, "watermark_side", ("left", "right"), "left"),
    }
    image = storage.read_upload(request.files.get("image"))
    visitor = identity.require_visitor()
    identity.enforce_quota(Postcard, visitor, LIMIT)

    path = storage.save_image(image, "postcards")
    try:
        postcard = Postcard(visitor_id=visitor.id, image_path=path, **fields)
        db.session.add(postcard)
        db.session.commit()
    except Exception:
        db.session.rollback()
        storage.delete_files(path)
        raise
    return success(postcard.to_dict(), 201)


@postcards_bp.get("")
def list_postcards():
    return success([p.to_dict() for p in identity.owned_list(Postcard, Postcard.created_at.desc())])


@postcards_bp.get("/<int:postcard_id>")
def get_postcard(postcard_id):
    return success(identity.owned_or_404(Postcard, postcard_id).to_dict())


@postcards_bp.get("/<int:postcard_id>/image")
def get_postcard_image(postcard_id):
    return storage.send_private_image(identity.owned_or_404(Postcard, postcard_id).image_path)


@postcards_bp.delete("/<int:postcard_id>")
def delete_postcard(postcard_id):
    postcard = identity.owned_or_404(Postcard, postcard_id)
    path = postcard.image_path
    db.session.delete(postcard)
    db.session.commit()
    storage.delete_files(path)
    return success({"id": postcard_id})
