from .author import author_bp
from .cast import cast_bp
from .health import health_bp
from .notes import notes_bp
from .photos import photos_bp
from .places import places_bp
from .postcards import postcards_bp
from .love_letters import love_letters_bp


def register_blueprints(app):
    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(author_bp, url_prefix="/api/author")
    app.register_blueprint(cast_bp, url_prefix="/api/cast")
    app.register_blueprint(places_bp, url_prefix="/api/places")
    app.register_blueprint(postcards_bp, url_prefix="/api/postcards")
    app.register_blueprint(notes_bp, url_prefix="/api/notes")
    app.register_blueprint(photos_bp, url_prefix="/api/photos")
    app.register_blueprint(
    love_letters_bp,
    url_prefix="/api/love-letters",
)
