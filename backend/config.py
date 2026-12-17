"""Environment-based configuration. Secrets come from backend/.env, never from code."""

import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy.engine import URL

BASE_DIR = Path(__file__).resolve().parent
# utf-8-sig also accepts the BOM that some Windows editors add.
load_dotenv(BASE_DIR / ".env", encoding="utf-8-sig")


def _required(name):
    value = os.getenv(name)
    if not value or value.startswith("change-me"):
        raise RuntimeError(
            f"Missing setting {name}. Copy backend/.env.example to backend/.env and fill it in."
        )
    return value


class Config:
    """Values are read when the app is created, not when this module is imported."""

    def __init__(self, database_name=None):
        self.SECRET_KEY = _required("SECRET_KEY")
        # URL.create escapes special characters (@ : / #) in the password.
        self.SQLALCHEMY_DATABASE_URI = URL.create(
            "mysql+pymysql",
            username=_required("DB_USER"),
            password=_required("DB_PASSWORD"),
            host=os.getenv("DB_HOST", "127.0.0.1"),
            port=int(os.getenv("DB_PORT", "3306")),
            database=database_name or os.getenv("DB_NAME", "futile_devices"),
            query={"charset": "utf8mb4"},
        )
        self.SQLALCHEMY_ENGINE_OPTIONS = {
            "pool_pre_ping": True,
            "pool_recycle": 280,
            "connect_args": {"connect_timeout": 5},
        }
        self.CORS_ORIGINS = [
            origin.strip()
            for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
            if origin.strip()
        ]
        self.MAX_CONTENT_LENGTH = int(os.getenv("MAX_UPLOAD_MB", "8")) * 1024 * 1024
        self.UPLOAD_FOLDER = str(BASE_DIR / "app" / "uploads")
        self.WRITES_PER_MINUTE = int(os.getenv("WRITES_PER_MINUTE", "60"))
        self.SERVE_FRONTEND = False
        self.FRONTEND_DIST = str(BASE_DIR.parent / "frontend" / "dist")
        # Set to 1 when the site is served over HTTPS.
        self.COOKIE_SECURE = os.getenv("COOKIE_SECURE", "0") == "1"
