from flask import Blueprint, abort
from sqlalchemy import select

from ..extensions import db
from ..models import Location
from ..utils.responses import success

places_bp = Blueprint("places", __name__)


@places_bp.get("")
def list_places():
    query = select(Location).order_by(Location.display_order, Location.id)
    return success([p.to_summary() for p in db.session.scalars(query)])


@places_bp.get("/<slug>")
def place_detail(slug):
    place = db.session.scalar(select(Location).where(Location.slug == slug))
    if place is None:
        abort(404, description="No location by that name.")
    return success(place.to_dict())
