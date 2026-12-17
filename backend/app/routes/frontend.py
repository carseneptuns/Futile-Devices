"""Production mode: Flask also serves the built React app from frontend/dist."""

from pathlib import Path

from flask import Blueprint, abort, current_app, send_from_directory

frontend_bp = Blueprint("frontend", __name__)


@frontend_bp.get("/", defaults={"path": ""})
@frontend_bp.get("/<path:path>")
def serve(path):
    if path == "api" or path.startswith("api/"):
        abort(404, description="Not found.")
    dist = Path(current_app.config["FRONTEND_DIST"])
    if path and (dist / path).is_file():
        return send_from_directory(dist, path)
    # A missing asset is a 404. Any other address is a React Router page.
    if "." in path.rsplit("/", 1)[-1]:
        abort(404, description="File not found.")
    return send_from_directory(dist, "index.html")
