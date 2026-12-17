from datetime import date

from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..extensions import db
from .mixins import TimestampMixin, iso


class CastMember(TimestampMixin, db.Model):
    __tablename__ = "cast_members"

    id: Mapped[int] = mapped_column(primary_key=True)
    actor_name: Mapped[str] = mapped_column(db.String(120), nullable=False)
    character_name: Mapped[str] = mapped_column(db.String(120), nullable=False)
    slug: Mapped[str] = mapped_column(db.String(140), unique=True, nullable=False)
    birth_date: Mapped[date | None] = mapped_column(db.Date)
    actor_biography: Mapped[str] = mapped_column(db.Text, nullable=False)
    character_description: Mapped[str] = mapped_column(db.Text, nullable=False)
    character_role: Mapped[str] = mapped_column(db.String(160), nullable=False)
    profile_image: Mapped[str] = mapped_column(db.String(255), nullable=False)
    video_url: Mapped[str | None] = mapped_column(db.String(255))
    is_featured: Mapped[bool] = mapped_column(db.Boolean, default=False, nullable=False)
    display_order: Mapped[int] = mapped_column(default=0, nullable=False)

    social_links: Mapped[list["CastSocialLink"]] = relationship(
        cascade="all, delete-orphan",
        order_by="CastSocialLink.display_order",
        lazy="selectin",
    )

    __table_args__ = (db.Index("ix_cast_members_featured_order", "is_featured", "display_order"),)

    def to_summary(self):
        return {
            "id": self.id,
            "slug": self.slug,
            "actor_name": self.actor_name,
            "character_name": self.character_name,
            "character_role": self.character_role,
            "profile_image": self.profile_image,
            "is_featured": self.is_featured,
        }

    def to_dict(self):
        return {
            **self.to_summary(),
            "birth_date": self.birth_date.isoformat() if self.birth_date else None,
            "actor_biography": self.actor_biography,
            "character_description": self.character_description,
            "video_url": self.video_url,
            "social_media_links": [
                {"platform": link.platform, "url": link.url} for link in self.social_links
            ],
            "updated_at": iso(self.updated_at),
        }


class CastSocialLink(db.Model):
    __tablename__ = "cast_social_links"

    id: Mapped[int] = mapped_column(primary_key=True)
    cast_member_id: Mapped[int] = mapped_column(
        db.ForeignKey("cast_members.id", ondelete="CASCADE"), nullable=False
    )
    platform: Mapped[str] = mapped_column(db.String(40), nullable=False)
    url: Mapped[str] = mapped_column(db.String(255), nullable=False)
    display_order: Mapped[int] = mapped_column(default=0, nullable=False)

    __table_args__ = (db.UniqueConstraint("cast_member_id", "platform"),)
