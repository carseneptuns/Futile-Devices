from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db
from .mixins import TimestampMixin


class Location(TimestampMixin, db.Model):
    __tablename__ = "locations"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(db.String(140), nullable=False)
    slug: Mapped[str] = mapped_column(db.String(160), unique=True, nullable=False)
    short_description: Mapped[str] = mapped_column(db.String(300), nullable=False)
    full_description: Mapped[str] = mapped_column(db.Text, nullable=False)
    atmosphere: Mapped[str] = mapped_column(db.Text, nullable=False)
    film_connection: Mapped[str] = mapped_column(db.Text, nullable=False)
    location_image: Mapped[str] = mapped_column(db.String(255), nullable=False)
    display_order: Mapped[int] = mapped_column(default=0, index=True, nullable=False)

    def to_summary(self):
        return {
            "id": self.id,
            "slug": self.slug,
            "name": self.name,
            "short_description": self.short_description,
            "location_image": self.location_image,
        }

    def to_dict(self):
        return {
            **self.to_summary(),
            "full_description": self.full_description,
            "atmosphere": self.atmosphere,
            "film_connection": self.film_connection,
        }
