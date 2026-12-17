from flask import request

from .validation import ValidationError


def json_object():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        raise ValidationError("Send a JSON object.")
    return data
