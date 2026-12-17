from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db
from .mixins import CreatedMixin, OwnedMixin, iso


class LoveLetter(OwnedMixin, CreatedMixin, db.Model):
    __tablename__ = "love_letters"

    id: Mapped[int] = mapped_column(primary_key=True)

    sender_name: Mapped[str] = mapped_column(
        db.String(60),
        default="",
        nullable=False,
    )

    recipient_name: Mapped[str] = mapped_column(
        db.String(100),
        default="",
        nullable=False,
    )

    message: Mapped[str] = mapped_column(
        db.Text,
        nullable=False,
    )

    def to_dict(self):
        return {
            "id": self.id,
            "sender_name": self.sender_name,
            "recipient_name": self.recipient_name,
            "message": self.message,
            "created_at": iso(self.created_at),
        }