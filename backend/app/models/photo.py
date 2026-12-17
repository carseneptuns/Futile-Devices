from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db
from .mixins import CreatedMixin, OwnedMixin, iso


class GeneratedPhoto(OwnedMixin, CreatedMixin, db.Model):
    __tablename__ = "generated_photos"

    id: Mapped[int] = mapped_column(primary_key=True)
    original_image_path: Mapped[str] = mapped_column(db.String(255), nullable=False)
    generated_image_path: Mapped[str | None] = mapped_column(db.String(255))
    tone: Mapped[str | None] = mapped_column(db.String(20))
    layout: Mapped[str | None] = mapped_column(db.String(20))
    title: Mapped[str | None] = mapped_column(db.String(40))

    def to_dict(self):
        generated = None
        if self.generated_image_path:
            # The version changes with each generation so browsers do not show a stale image.
            version = self.generated_image_path.rsplit("/", 1)[-1].split(".")[0][:12]
            generated = f"/api/photos/{self.id}/result?v={version}"
        return {
            "id": self.id,
            "original_url": f"/api/photos/{self.id}/original",
            "generated_url": generated,
            "tone": self.tone,
            "layout": self.layout,
            "title": self.title,
            "created_at": iso(self.created_at),
        }
