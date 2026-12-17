"""Tests run against a separate MySQL database whose tables are rebuilt each run."""

import io
import os

import pytest
from PIL import Image

from app import create_app
from app.extensions import db
from app.seed import seed_database
from config import Config

HEADERS = {"X-Futile-Client": "1"}


@pytest.fixture(scope="session")
def app(tmp_path_factory):
    name = os.getenv("TEST_DB_NAME", "futile_devices_test")
    # Guard against ever dropping the real database.
    assert name.endswith("_test"), "TEST_DB_NAME must end with _test"
    config = Config(database_name=name)
    config.TESTING = True
    config.WRITES_PER_MINUTE = 0
    config.UPLOAD_FOLDER = str(tmp_path_factory.mktemp("uploads"))
    application = create_app(config)
    with application.app_context():
        db.drop_all()
        db.create_all()
        seed_database()
    yield application
    with application.app_context():
        db.session.remove()
        db.drop_all()


@pytest.fixture()
def client(app):
    return app.test_client()


@pytest.fixture()
def other(app):
    """A second browser, with its own cookie jar."""
    return app.test_client()


def picture(fmt="JPEG", size=(640, 480), name="holiday.jpg", mime="image/jpeg"):
    buffer = io.BytesIO()
    Image.new("RGB", size, (200, 150, 100)).save(buffer, fmt)
    buffer.seek(0)
    return (buffer, name, mime)
