
from flask import Blueprint, current_app

from ..services.health import check_database
from ..utils.responses import error, success


health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health():
    """Checks API availability and MySQL connectivity."""
    try:
        database = check_database()

    except Exception:
        current_app.logger.exception(
            "Database health check failed"
        )

        return error(
            "database_unavailable",
            "The API is running but cannot reach MySQL.",
            503,
        )

    return success({
        "api": "ok",
        "database": database,
    })
