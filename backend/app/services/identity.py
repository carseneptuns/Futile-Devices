"""Anonymous ownership: a random token in an HttpOnly cookie, hashed in MySQL."""

import hashlib
import secrets

from flask import abort, current_app, g, request
from sqlalchemy import select

from ..extensions import db
from ..models import Visitor

COOKIE_NAME = "fd_visitor"
COOKIE_MAX_AGE = 60 * 60 * 24 * 400
# A custom header forces a CORS preflight, so other websites cannot forge writes.
CLIENT_HEADER = "X-Futile-Client"


def _hash(token):
    return hashlib.sha256(token.encode()).hexdigest()


def current_visitor():
    """The visitor for this request, or None. Never creates one."""
    if "visitor" not in g:
        token = request.cookies.get(COOKIE_NAME, "")
        g.visitor = (
            db.session.scalar(select(Visitor).where(Visitor.token_hash == _hash(token)))
            if 20 <= len(token) <= 100
            else None
        )
        g.visitor_token = token if g.visitor else None
    return g.visitor


def require_visitor():
    """Used by writes. Creates the visitor in the caller's transaction if needed."""
    visitor = current_visitor()
    if visitor is None:
        token = secrets.token_urlsafe(32)
        visitor = Visitor(token_hash=_hash(token))
        db.session.add(visitor)
        db.session.flush()
        g.visitor, g.visitor_token = visitor, token
    return visitor


def owned_or_404(model, record_id):
    """Another visitor's record is reported as missing, so ids reveal nothing."""
    visitor = current_visitor()
    record = db.session.get(model, record_id) if visitor else None
    if record is None or record.visitor_id != visitor.id:
        abort(404, description="Not found.")
    return record


def owned_list(model, order_by):
    visitor = current_visitor()
    if visitor is None:
        return []
    return db.session.scalars(
        select(model).where(model.visitor_id == visitor.id).order_by(order_by, model.id.desc())
    ).all()


def enforce_quota(model, visitor, limit):
    count = db.session.scalar(
        select(db.func.count()).select_from(model).where(model.visitor_id == visitor.id)
    )
    if count >= limit:
        abort(409, description=f"You have reached the limit of {limit}. Delete one first.")


def init_identity(app):
    @app.before_request
    def protect_writes():
        if request.path.startswith("/api/") and request.method in ("POST", "PUT", "PATCH", "DELETE"):
            if request.headers.get(CLIENT_HEADER) != "1":
                abort(403, description="Missing client header.")

    @app.after_request
    def set_cookie(response):
        token = g.get("visitor_token")
        if token and response.status_code < 400:
            response.set_cookie(
                COOKIE_NAME,
                token,
                max_age=COOKIE_MAX_AGE,
                httponly=True,
                samesite="Lax",
                secure=current_app.config["COOKIE_SECURE"],
                path="/api",
            )
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        return response
