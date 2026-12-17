from datetime import date

from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db
from .mixins import CreatedMixin, OwnedMixin, iso


class Postcard(OwnedMixin, CreatedMixin, db.Model):
    __tablename__ = "postcards"

    id: Mapped[int] = mapped_column(primary_key=True)
    image_path: Mapped[str] = mapped_column(db.String(255), nullable=False)
    story: Mapped[str] = mapped_column(db.String(400), nullable=False)
    creator_name: Mapped[str] = mapped_column(db.String(60), nullable=False)
    postcard_date: Mapped[date] = mapped_column(db.Date, nullable=False)
    watermark_side: Mapped[str] = mapped_column(db.String(5), default="left", nullable=False)

    __table_args__ = (
        db.CheckConstraint("watermark_side IN ('left', 'right')", name="watermark_side"),
    )

    def to_dict(self):
        return {
            "id": self.id,
            "image_url": f"/api/postcards/{self.id}/image",
            "story": self.story,
            "creator_name": self.creator_name,
            "postcard_date": self.postcard_date.isoformat(),
            "watermark_side": self.watermark_side,
            "created_at": iso(self.created_at),
        }
