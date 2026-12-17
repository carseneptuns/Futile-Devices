from werkzeug.exceptions import HTTPException, RequestEntityTooLarge

from ..extensions import db
from .responses import error
from .validation import ValidationError


def register_error_handlers(app):
    @app.errorhandler(ValidationError)
    def handle_validation_error(exc):
        db.session.rollback()
        return error("validation_error", exc.message, 422)

    @app.errorhandler(RequestEntityTooLarge)
    def handle_too_large(exc):
        limit = app.config["MAX_CONTENT_LENGTH"] // (1024 * 1024)
        return error("file_too_large", f"That upload is larger than {limit} MB.", 413)

    @app.errorhandler(HTTPException)
    def handle_http_error(exc):
        code = exc.name.lower().replace(" ", "_")
        return error(code, exc.description, exc.code)

    @app.errorhandler(Exception)
    def handle_unexpected_error(exc):
        db.session.rollback()
        app.logger.exception("Unhandled error")
        return error("internal_server_error", "Something went wrong on the server.", 500)
