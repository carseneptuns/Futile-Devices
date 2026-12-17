from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db
from .mixins import CreatedMixin


class Visitor(CreatedMixin, db.Model):
    """An anonymous browser. Only a hash of its cookie token is stored."""

    __tablename__ = "visitors"

    id: Mapped[int] = mapped_column(primary_key=True)
    token_hash: Mapped[str] = mapped_column(db.String(64), unique=True, nullable=False)
