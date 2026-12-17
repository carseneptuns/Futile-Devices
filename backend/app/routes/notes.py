from flask import Blueprint

from ..extensions import db
from ..models import JournalEntry
from ..models.journal import BACKGROUND_STYLES
from ..models.mixins import utcnow
from ..services import identity
from ..utils.drawing import clean_drawing
from ..utils.requests import json_object
from ..utils.responses import success
from ..utils.validation import ValidationError, choice_field, text_field

notes_bp = Blueprint("notes", __name__)
LIMIT = 200


def _fields(data):
    content = text_field(data, "content", maximum=4000, required=False, multiline=True)
    drawing = clean_drawing(data.get("drawing_data"))
    title = text_field(data, "title", maximum=120, required=False) or "Untitled page"
    if not content.strip() and '"strokes":[]' in drawing and title == "Untitled page":
        raise ValidationError("Write or draw something before saving.")
    return {
        "title": title,
        "content": content,
        "drawing_data": drawing,
        "background_style": choice_field(data, "background_style", BACKGROUND_STYLES, "ruled"),
    }


@notes_bp.post("")
def create_note():
    fields = _fields(json_object())
    visitor = identity.require_visitor()
    identity.enforce_quota(JournalEntry, visitor, LIMIT)
    note = JournalEntry(visitor_id=visitor.id, **fields)
    db.session.add(note)
    db.session.commit()
    return success(note.to_dict(), 201)


@notes_bp.get("")
def list_notes():
    notes = identity.owned_list(JournalEntry, JournalEntry.updated_at.desc())
    return success([n.to_summary() for n in notes])


@notes_bp.get("/<int:note_id>")
def get_note(note_id):
    return success(identity.owned_or_404(JournalEntry, note_id).to_dict())


@notes_bp.put("/<int:note_id>")
def update_note(note_id):
    note = identity.owned_or_404(JournalEntry, note_id)
    for key, value in _fields(json_object()).items():
        setattr(note, key, value)
    note.updated_at = utcnow()
    db.session.commit()
    return success(note.to_dict())


@notes_bp.delete("/<int:note_id>")
def delete_note(note_id):
    db.session.delete(identity.owned_or_404(JournalEntry, note_id))
    db.session.commit()
    return success({"id": note_id})
