"""Import every model here so Flask-Migrate can see it."""

from .author import Author, AuthorWork
from .cast import CastMember, CastSocialLink
from .journal import JournalEntry
from .location import Location
from .photo import GeneratedPhoto
from .postcard import Postcard
from .visitor import Visitor
from .love_letter import LoveLetter

__all__ = [
    "Author",
    "AuthorWork",
    "CastMember",
    "CastSocialLink",
    "GeneratedPhoto",
    "JournalEntry",
    "Location",
    "LoveLetter",
    "Postcard",
    "Visitor",
]
