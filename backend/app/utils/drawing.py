"""Validates the vector drawing sent by the notebook canvas."""

import json
import math
import re

from .validation import ValidationError

PAGE_WIDTH = 520
PAGE_HEIGHT = 740
MAX_STROKES = 2000
MAX_POINTS = 120_000
COLOR = re.compile(r"^#[0-9a-fA-F]{6}$")


def _fail(message="drawing_data is not a valid drawing."):
    raise ValidationError(message, "drawing_data")


def _number(value, low, high):
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        _fail()
    # Integers are always finite, and a huge one would overflow math.isfinite.
    if isinstance(value, float) and not math.isfinite(value):
        _fail()
    return round(min(max(value, low), high), 1)


def clean_drawing(value):
    """Returns compact JSON holding only known keys."""
    if value is None:
        value = {"version": 1, "strokes": []}
    if not isinstance(value, dict) or value.get("version") != 1:
        _fail()
    strokes = value.get("strokes")
    if not isinstance(strokes, list):
        _fail()
    if len(strokes) > MAX_STROKES:
        _fail("This drawing has too many strokes.")

    total = 0
    cleaned = []
    for stroke in strokes:
        if not isinstance(stroke, dict) or stroke.get("tool") not in ("pen", "eraser"):
            _fail()
        color = stroke.get("color")
        if not isinstance(color, str) or not COLOR.match(color):
            _fail()
        points = stroke.get("points")
        if not isinstance(points, list) or not points:
            _fail()
        total += len(points)
        if total > MAX_POINTS:
            _fail("This drawing is too detailed to save.")
        clean_points = []
        for point in points:
            if not isinstance(point, list) or len(point) != 2:
                _fail()
            clean_points.append(
                [_number(point[0], -50, PAGE_WIDTH + 50), _number(point[1], -50, PAGE_HEIGHT + 50)]
            )
        cleaned.append(
            {
                "tool": stroke["tool"],
                "color": color.lower(),
                "size": _number(stroke.get("size"), 1, 60),
                "points": clean_points,
            }
        )
    return json.dumps({"version": 1, "strokes": cleaned}, separators=(",", ":"))
