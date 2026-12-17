def test_health_reaches_mysql(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.get_json()["data"]["database"]["status"] == "ok"


def test_unknown_route_returns_json_404(client):
    response = client.get("/api/nope")
    assert response.status_code == 404
    assert response.get_json()["error"]["code"] == "not_found"


def test_wrong_method_returns_json_405(client):
    response = client.get("/api/photos/upload")
    assert response.status_code == 405
    assert response.get_json()["success"] is False


def test_cors_allows_only_configured_origins(client):
    allowed = client.get("/api/health", headers={"Origin": "http://localhost:5173"})
    blocked = client.get("/api/health", headers={"Origin": "http://evil.example"})
    assert allowed.headers.get("Access-Control-Allow-Origin") == "http://localhost:5173"
    assert "Access-Control-Allow-Origin" not in blocked.headers
