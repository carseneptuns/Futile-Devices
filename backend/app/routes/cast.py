from flask import Blueprint, abort
from sqlalchemy import select

from ..extensions import db
from ..models import CastMember
from ..utils.responses import success

cast_bp = Blueprint("cast", __name__)


def _ordered():
    return select(CastMember).order_by(CastMember.display_order, CastMember.id)


@cast_bp.get("")
def list_cast():
    return success([m.to_summary() for m in db.session.scalars(_ordered())])


@cast_bp.get("/featured")
def featured_cast():
    query = _ordered().where(CastMember.is_featured.is_(True)).limit(3)
    return success([m.to_summary() for m in db.session.scalars(query)])


@cast_bp.get("/<slug>")
def cast_detail(slug):
    member = db.session.scalar(select(CastMember).where(CastMember.slug == slug))
    if member is None:
        abort(404, description="No cast member by that name.")
    return success(member.to_dict())
