
from sqlalchemy import text

from ..extensions import db


def check_database():
    name, version = db.session.execute(
        text("SELECT DATABASE(), VERSION()")
    ).one()

    return {
        "status": "ok",
        "name": name,
        "version": version,
    }
