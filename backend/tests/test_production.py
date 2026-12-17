from app import create_app
from config import Config

HEADERS = {"X-Futile-Client": "1"}


def test_writes_are_rate_limited():
    config = Config()
    config.WRITES_PER_MINUTE = 3
    client = create_app(config).test_client()
    # Invalid bodies still count, and nothing is written to the database.
    codes = [client.post("/api/notes", data="x", headers=HEADERS).status_code for _ in range(5)]
    assert codes == [422, 422, 422, 429, 429]


def test_built_frontend_is_served(tmp_path):
    (tmp_path / "index.html").write_text("<p>app</p>")
    (tmp_path / "logo.svg").write_text("<svg/>")
    config = Config()
    config.SERVE_FRONTEND = True
    config.FRONTEND_DIST = str(tmp_path)
    client = create_app(config).test_client()

    assert client.get("/").data == b"<p>app</p>"
    assert client.get("/cast/armie-hammer").data == b"<p>app</p>"
    assert client.get("/logo.svg").data == b"<svg/>"
    assert client.get("/missing.jpg").status_code == 404
    assert client.get("/api/nope").get_json()["success"] is False
    assert client.get("/%2e%2e/%2e%2e/etc/passwd").data != b"root"
