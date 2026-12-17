from datetime import datetime, timezone

from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db


def utcnow():
    return datetime.now(timezone.utc).replace(tzinfo=None, microsecond=0)


def iso(value):
    """Timestamps are stored as naive UTC and sent with an explicit Z."""
    return f"{value.isoformat()}Z" if value else None


class CreatedMixin:
    created_at: Mapped[datetime] = mapped_column(db.DateTime, default=utcnow, nullable=False)


class TimestampMixin(CreatedMixin):
    updated_at: Mapped[datetime] = mapped_column(
        db.DateTime, default=utcnow, onupdate=utcnow, nullable=False
    )


class OwnedMixin:
    """Visitor-created content. Every query on these tables filters by visitor_id."""

    visitor_id: Mapped[int] = mapped_column(
        db.ForeignKey("visitors.id", ondelete="CASCADE"), index=True, nullable=False
    )
