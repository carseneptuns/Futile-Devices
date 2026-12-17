from flask import Flask

from config import Config

from .extensions import cors, db, migrate
from .routes import register_blueprints
from .routes.frontend import frontend_bp
from .seed import register_seed_command
from .services.identity import init_identity
from .services.ratelimit import init_rate_limit
from .utils.errors import register_error_handlers


def create_app(config_object=None):
    app = Flask(__name__)
    app.config.from_object(config_object or Config())

    db.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )

    from . import models  # noqa: F401  (registers models for Flask-Migrate)

    init_rate_limit(app)
    init_identity(app)
    register_blueprints(app)
    if app.config["SERVE_FRONTEND"]:
        app.register_blueprint(frontend_bp)
    register_seed_command(app)
    register_error_handlers(app)
    return app
