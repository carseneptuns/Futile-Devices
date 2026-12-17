import json

from sqlalchemy.dialects.mysql import MEDIUMTEXT
from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db
from .mixins import OwnedMixin, TimestampMixin, iso

BACKGROUND_STYLES = ("ruled", "grid", "plain")


class JournalEntry(OwnedMixin, TimestampMixin, db.Model):
    __tablename__ = "journal_entries"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(db.String(120), nullable=False)
    content: Mapped[str] = mapped_column(db.Text, nullable=False)
    drawing_data: Mapped[str] = mapped_column(MEDIUMTEXT, nullable=False)
    background_style: Mapped[str] = mapped_column(db.String(10), default="ruled", nullable=False)

    __table_args__ = (
        db.CheckConstraint(
            "background_style IN ('ruled', 'grid', 'plain')", name="background_style"
        ),
    )

    def to_summary(self):
        return {
            "id": self.id,
            "title": self.title,
            "excerpt": self.content[:90],
            "created_at": iso(self.created_at),
            "updated_at": iso(self.updated_at),
        }

    def to_dict(self):
        return {
            **self.to_summary(),
            "content": self.content,
            "drawing_data": json.loads(self.drawing_data),
            "background_style": self.background_style,
        }
