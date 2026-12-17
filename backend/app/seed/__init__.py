"""`flask --app run seed` loads the archive content into MySQL. Safe to run again."""

from datetime import date

import click
from sqlalchemy import select

from ..extensions import db
from ..models import Author, AuthorWork, CastMember, CastSocialLink, Location
from .data import AUTHOR, CAST, LOCATIONS


def _upsert(model, slug):
    record = db.session.scalar(select(model).where(model.slug == slug))
    if record is None:
        record = model(slug=slug)
        db.session.add(record)
    return record


def _date(value):
    return date.fromisoformat(value) if value else None


def seed_database():
    for order, item in enumerate(CAST, start=1):
        member = _upsert(CastMember, item["slug"])
        for key in ("actor_name", "character_name", "character_role", "actor_biography",
                    "character_description"):
            setattr(member, key, item[key])
        member.birth_date = _date(item["birth_date"])
        member.is_featured = item.get("featured", False)
        member.display_order = order
        member.profile_image = f"/images/cast/{item['slug']}.jpg"
        member.video_url = f"/videos/cast/{item['slug']}.mp4"
        existing = {link.platform: link for link in member.social_links}
        links = []
        for position, (platform, url) in enumerate(item.get("social", [])):
            link = existing.get(platform) or CastSocialLink(platform=platform)
            link.url, link.display_order = url, position
            links.append(link)
        member.social_links = links

    for order, item in enumerate(LOCATIONS, start=1):
        place = _upsert(Location, item["slug"])
        for key in ("name", "short_description", "full_description", "atmosphere",
                    "film_connection"):
            setattr(place, key, item[key])
        place.display_order = order
        place.location_image = f"/images/places/{item['slug']}.jpg"

    author = _upsert(Author, AUTHOR["slug"])
    for key in ("name", "birth_place", "epigraph", "biography", "literary_background"):
        setattr(author, key, AUTHOR[key])
    author.birth_date = _date(AUTHOR["birth_date"])
    author.photo = "/images/author/andre-aciman.jpg"
    existing = {work.title: work for work in author.works}
    works = []
    for title, year, kind in AUTHOR["works"]:
        work = existing.get(title) or AuthorWork(title=title)
        work.year, work.kind = year, kind
        works.append(work)
    author.works = works

    db.session.commit()
    return len(CAST), len(LOCATIONS)


def register_seed_command(app):
    @app.cli.command("seed")
    def seed():
        cast, places = seed_database()
        click.echo(f"Seeded {cast} cast members, {places} locations and 1 author.")
