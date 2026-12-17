"""Runs the whole site from one server. Build the frontend first (npm run build)."""

import os

from waitress import serve

from app import create_app
from config import Config

config = Config()
config.SERVE_FRONTEND = True
app = create_app(config)

if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    print(f"Futile Devices is running at http://127.0.0.1:{port}")
    serve(app, host=os.getenv("HOST", "127.0.0.1"), port=port, threads=8)
