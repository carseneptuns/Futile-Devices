import os

from dotenv import load_dotenv
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS

from extensions import db, migrate

load_dotenv()


def create_app():
    app = Flask(__name__)

    user = os.getenv("DB_USER", "root")
    password = os.getenv("DB_PASSWORD", "")
    host = os.getenv("DB_HOST", "127.0.0.1")
    port = os.getenv("DB_PORT", "3306")
    name = os.getenv("DB_NAME", "futile_devices")

    app.config["SQLALCHEMY_DATABASE_URI"] = (
        f"mysql+pymysql://{user}:{password}@{host}:{port}/{name}?charset=utf8mb4"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["UPLOAD_DIR"] = os.path.abspath(os.getenv("UPLOAD_DIR", "uploads"))
    app.config["MAX_CONTENT_LENGTH"] = int(os.getenv("MAX_UPLOAD_MB", "16")) * 1024 * 1024
    os.makedirs(app.config["UPLOAD_DIR"], exist_ok=True)

    CORS(app, origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")])
    db.init_app(app)
    migrate.init_app(app, db)

    from routes import api
    app.register_blueprint(api)

    @app.get("/api/health")
    def health():
        return jsonify(status="ok", app="FUTILE DEVICES")

    @app.get("/uploads/<path:filename>")
    def uploads(filename):
        return send_from_directory(app.config["UPLOAD_DIR"], filename)

    @app.errorhandler(413)
    def too_large(_):
        return jsonify(error="File is too large."), 413

    return app


if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=5000, debug=True)
