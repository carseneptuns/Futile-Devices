from datetime import datetime

from extensions import db


def _iso(value):
    return value.isoformat() if value else None


class CastMember(db.Model):
    __tablename__ = "cast_members"

    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(80), unique=True, nullable=False)
    actor_name = db.Column(db.String(120), nullable=False)
    character_name = db.Column(db.String(120), nullable=False)
    birth_date = db.Column(db.Date)
    biography = db.Column(db.Text)
    character_description = db.Column(db.Text)
    photo_url = db.Column(db.String(255))
    video_url = db.Column(db.String(255))
    social_instagram = db.Column(db.String(255))
    social_other = db.Column(db.String(255))
    is_featured = db.Column(db.Boolean, nullable=False, default=False)
    sort_order = db.Column(db.Integer, nullable=False, default=0)

    def to_dict(self):
        return {
            "id": self.id,
            "slug": self.slug,
            "actor_name": self.actor_name,
            "character_name": self.character_name,
            "birth_date": _iso(self.birth_date),
            "biography": self.biography,
            "character_description": self.character_description,
            "photo_url": self.photo_url,
            "video_url": self.video_url,
            "social_instagram": self.social_instagram,
            "social_other": self.social_other,
            "is_featured": bool(self.is_featured),
        }


class Place(db.Model):
    __tablename__ = "places"

    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(80), unique=True, nullable=False)
    name = db.Column(db.String(160), nullable=False)
    short_description = db.Column(db.String(400))
    long_description = db.Column(db.Text)
    photo_url = db.Column(db.String(255))
    sort_order = db.Column(db.Integer, nullable=False, default=0)

    def to_dict(self):
        return {
            "id": self.id,
            "slug": self.slug,
            "name": self.name,
            "short_description": self.short_description,
            "long_description": self.long_description,
            "photo_url": self.photo_url,
        }


class Postcard(db.Model):
    __tablename__ = "postcards"

    id = db.Column(db.Integer, primary_key=True)
    sender_name = db.Column(db.String(120), nullable=False)
    message = db.Column(db.Text, nullable=False)
    postcard_date = db.Column(db.Date, nullable=False)
    image_url = db.Column(db.String(255), nullable=False)
    result_url = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "sender_name": self.sender_name,
            "message": self.message,
            "postcard_date": _iso(self.postcard_date),
            "image_url": self.image_url,
            "result_url": self.result_url,
            "created_at": _iso(self.created_at),
        }


class Note(db.Model):
    __tablename__ = "notes"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(160), nullable=False, default="Untitled")
    body = db.Column(db.Text)
    drawing_url = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self, full=True):
        data = {
            "id": self.id,
            "title": self.title,
            "has_drawing": bool(self.drawing_url),
            "updated_at": _iso(self.updated_at),
        }
        if full:
            data["body"] = self.body or ""
            data["drawing_url"] = self.drawing_url
        else:
            data["preview"] = (self.body or "").strip().replace("\n", " ")[:80]
        return data


class LaFotoItem(db.Model):
    __tablename__ = "la_foto_items"

    id = db.Column(db.Integer, primary_key=True)
    original_url = db.Column(db.String(255), nullable=False)
    graded_url = db.Column(db.String(255))
    result_url = db.Column(db.String(255))
    caption = db.Column(db.String(160))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "original_url": self.original_url,
            "graded_url": self.graded_url,
            "result_url": self.result_url,
            "caption": self.caption,
        }
