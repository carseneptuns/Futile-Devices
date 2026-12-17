"""Small, explicit input validators. All failures become 422 responses."""

import re
from datetime import date


class ValidationError(Exception):
    def __init__(self, message, field=None):
        super().__init__(message)
        self.message = message
        self.field = field


CONTROL_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def text_field(data, field, *, maximum, required=True, default="", multiline=False):
    value = data.get(field, default)
    if value is None:
        value = default
    if not isinstance(value, str):
        raise ValidationError(f"{field} must be text.", field)
    value = CONTROL_CHARS.sub("", value.replace("\r\n", "\n"))
    if not multiline:
        value = " ".join(value.split())
    try:
        value.encode("utf-8")
    except UnicodeEncodeError:
        raise ValidationError(f"{field} contains invalid characters.", field) from None
    if required and not value.strip():
        raise ValidationError(f"{field} is required.", field)
    if len(value) > maximum:
        raise ValidationError(f"{field} must be at most {maximum} characters.", field)
    return value


def choice_field(data, field, choices, default):
    value = data.get(field) or default
    if value not in choices:
        raise ValidationError(f"{field} must be one of: {', '.join(choices)}.", field)
    return value


def date_field(data, field):
    try:
        value = date.fromisoformat(str(data.get(field, "")))
    except ValueError:
        raise ValidationError(f"{field} must be a date (YYYY-MM-DD).", field) from None
    if not 1900 <= value.year <= 2100:
        raise ValidationError(f"{field} must be between 1900 and 2100.", field)
    return value
