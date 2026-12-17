from flask import Blueprint

from ..extensions import db
from ..models import LoveLetter
from ..services import identity
from ..utils.requests import json_object
from ..utils.responses import success
from ..utils.validation import text_field

love_letters_bp = Blueprint("love_letters", __name__)

LIMIT = 200


def _fields(data):
    return {
        "sender_name": text_field(
            data,
            "sender_name",
            maximum=60,
            required=False,
        ),
        "recipient_name": text_field(
            data,
            "recipient_name",
            maximum=100,
            required=False,
        ),
        "message": text_field(
            data,
            "message",
            maximum=1500,
            multiline=True,
        ),
    }


@love_letters_bp.post("")
def create_love_letter():
    fields = _fields(json_object())

    visitor = identity.require_visitor()

    identity.enforce_quota(
        LoveLetter,
        visitor,
        LIMIT,
    )

    letter = LoveLetter(
        visitor_id=visitor.id,
        **fields,
    )

    db.session.add(letter)
    db.session.commit()

    return success(letter.to_dict(), 201)


@love_letters_bp.get("")
def list_love_letters():
    letters = identity.owned_list(
        LoveLetter,
        LoveLetter.created_at.desc(),
    )

    return success([
        letter.to_dict()
        for letter in letters
    ])