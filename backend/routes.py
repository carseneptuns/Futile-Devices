from datetime import date

from flask import Blueprint, jsonify, request

import utils
from extensions import db
from models import CastMember, LaFotoItem, Note, Place, Postcard

api = Blueprint("api", __name__, url_prefix="/api")


def err(message, code=400):
    return jsonify(error=message), code


def _image_from_request(field="image"):
    f = request.files.get(field)
    if not f or not f.filename:
        raise ValueError("Please choose an image.")
    return utils.load_image(f.read())


# ---------------------------------------------------------------- cast
@api.get("/cast")
def cast_list():
    q = CastMember.query
    if request.args.get("featured") == "1":
        q = q.filter_by(is_featured=True)
    items = q.order_by(CastMember.sort_order, CastMember.id).all()
    return jsonify([c.to_dict() for c in items])


@api.get("/cast/<slug>")
def cast_detail(slug):
    item = CastMember.query.filter_by(slug=slug).first()
    if not item:
        return err("Cast member not found.", 404)
    return jsonify(item.to_dict())


# -------------------------------------------------------------- places
@api.get("/places")
def places_list():
    items = Place.query.order_by(Place.sort_order, Place.id).all()
    return jsonify([p.to_dict() for p in items])


# ------------------------------------------------------------- uploads
@api.post("/uploads")
def upload_image():
    """Generic image upload (used by Postcard). Re-encoded with Pillow."""
    try:
        img = _image_from_request()
        url = utils.save_image(img, "user", fmt="JPEG", max_side=2000)
    except ValueError as e:
        return err(str(e))
    return jsonify(url=url), 201


# ----------------------------------------------------------- postcards
@api.post("/postcards")
def postcard_create():
    data = request.get_json(silent=True) or {}
    name = (data.get("sender_name") or "").strip()
    message = (data.get("message") or "").strip()
    image_url = data.get("image_url") or ""
    if not name or len(name) > 120:
        return err("Please enter your name (max 120 characters).")
    if not message or len(message) > 600:
        return err("Please write a short message (max 600 characters).")
    try:
        when = date.fromisoformat(data.get("postcard_date") or "")
    except ValueError:
        return err("Please choose a valid date.")
    if not (image_url.startswith("/uploads/") or image_url.startswith("/media/")):
        return err("Invalid image.")
    try:
        result_url = utils.save_data_url(data.get("result"), "postcards", fmt="PNG")
    except ValueError as e:
        return err(str(e))

    card = Postcard(
        sender_name=name, message=message, postcard_date=when,
        image_url=image_url, result_url=result_url,
    )
    db.session.add(card)
    db.session.commit()
    return jsonify(card.to_dict()), 201


# --------------------------------------------------------------- notes
def _note_fields(data):
    title = (data.get("title") or "Untitled").strip()[:160] or "Untitled"
    body = data.get("body") or ""
    if not isinstance(body, str) or len(body) > 20000:
        raise ValueError("Note text is too long.")
    return title, body


def _apply_drawing(note, data):
    """'drawing' key: data URL => replace, null => remove, absent => keep."""
    if "drawing" not in data:
        return
    old = note.drawing_url
    if data["drawing"] is None:
        note.drawing_url = None
    else:
        note.drawing_url = utils.save_data_url(data["drawing"], "notes", fmt="PNG")
    if old and old != note.drawing_url:
        utils.delete_file(old)


@api.get("/notes")
def notes_list():
    items = Note.query.order_by(Note.updated_at.desc()).all()
    return jsonify([n.to_dict(full=False) for n in items])


@api.get("/notes/<int:note_id>")
def notes_get(note_id):
    note = db.session.get(Note, note_id)
    if not note:
        return err("Note not found.", 404)
    return jsonify(note.to_dict())


@api.post("/notes")
def notes_create():
    data = request.get_json(silent=True) or {}
    try:
        title, body = _note_fields(data)
        note = Note(title=title, body=body)
        _apply_drawing(note, data)
    except ValueError as e:
        return err(str(e))
    db.session.add(note)
    db.session.commit()
    return jsonify(note.to_dict()), 201


@api.put("/notes/<int:note_id>")
def notes_update(note_id):
    note = db.session.get(Note, note_id)
    if not note:
        return err("Note not found.", 404)
    data = request.get_json(silent=True) or {}
    try:
        note.title, note.body = _note_fields(data)
        _apply_drawing(note, data)
    except ValueError as e:
        return err(str(e))
    db.session.commit()
    return jsonify(note.to_dict())


@api.delete("/notes/<int:note_id>")
def notes_delete(note_id):
    note = db.session.get(Note, note_id)
    if not note:
        return err("Note not found.", 404)
    utils.delete_file(note.drawing_url)
    db.session.delete(note)
    db.session.commit()
    return jsonify(ok=True)


# ------------------------------------------------------------- la foto
@api.post("/la-foto/upload")
def la_foto_upload():
    """Store the original and an analog-graded copy (Pillow)."""
    try:
        img = _image_from_request()
        original_url = utils.save_image(img, "lafoto", fmt="JPEG", max_side=2400)
        graded = utils.analog_grade(img)
        graded_url = utils.save_image(graded, "lafoto", fmt="JPEG", max_side=1800)
    except ValueError as e:
        return err(str(e))
    item = LaFotoItem(original_url=original_url, graded_url=graded_url)
    db.session.add(item)
    db.session.commit()
    return jsonify(item.to_dict()), 201


@api.post("/la-foto/<int:item_id>/result")
def la_foto_result(item_id):
    item = db.session.get(LaFotoItem, item_id)
    if not item:
        return err("Photo not found.", 404)
    data = request.get_json(silent=True) or {}
    try:
        new_url = utils.save_data_url(data.get("image"), "lafoto", fmt="JPEG")
    except ValueError as e:
        return err(str(e))
    utils.delete_file(item.result_url)
    item.result_url = new_url
    item.caption = (data.get("caption") or "")[:160] or None
    db.session.commit()
    return jsonify(item.to_dict())
