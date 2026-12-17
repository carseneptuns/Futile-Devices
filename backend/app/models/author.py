from datetime import date

from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..extensions import db
from .mixins import TimestampMixin


class Author(TimestampMixin, db.Model):
    __tablename__ = "authors"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(db.String(120), nullable=False)
    slug: Mapped[str] = mapped_column(db.String(140), unique=True, nullable=False)
    birth_date: Mapped[date | None] = mapped_column(db.Date)
    birth_place: Mapped[str] = mapped_column(db.String(160), nullable=False)
    epigraph: Mapped[str] = mapped_column(db.String(300), nullable=False)
    biography: Mapped[str] = mapped_column(db.Text, nullable=False)
    literary_background: Mapped[str] = mapped_column(db.Text, nullable=False)
    photo: Mapped[str] = mapped_column(db.String(255), nullable=False)

    works: Mapped[list["AuthorWork"]] = relationship(
        cascade="all, delete-orphan", order_by="AuthorWork.year", lazy="selectin"
    )

    def to_dict(self):
        return {
            "name": self.name,
            "birth_date": self.birth_date.isoformat() if self.birth_date else None,
            "birth_place": self.birth_place,
            "epigraph": self.epigraph,
            "biography": self.biography,
            "literary_background": self.literary_background,
            "photo": self.photo,
            "works": [{"title": w.title, "year": w.year, "kind": w.kind} for w in self.works],
        }


class AuthorWork(db.Model):
    __tablename__ = "author_works"

    id: Mapped[int] = mapped_column(primary_key=True)
    author_id: Mapped[int] = mapped_column(
        db.ForeignKey("authors.id", ondelete="CASCADE"), nullable=False
    )
    title: Mapped[str] = mapped_column(db.String(200), nullable=False)
    year: Mapped[int] = mapped_column(nullable=False)
    kind: Mapped[str] = mapped_column(db.String(40), nullable=False)

    __table_args__ = (db.UniqueConstraint("author_id", "title"),)
