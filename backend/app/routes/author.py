from flask import Blueprint, abort
from sqlalchemy import select

from ..extensions import db
from ..models import Author
from ..utils.responses import success

author_bp = Blueprint("author", __name__)


@author_bp.get("")
def get_author():
    author = db.session.scalar(select(Author).where(Author.slug == "andre-aciman"))
    if author is None:
        abort(404, description="Author not found. Run the seed command.")
    return success(author.to_dict())
