from conftest import HEADERS

STROKE = {"tool": "pen", "color": "#332C25", "size": 3, "points": [[10, 10], [20, 30]]}


def note(**changes):
    return {
        "title": "Morning",
        "content": "Apricots on the table.\nÈ già caldo ☀",
        "drawing_data": {"version": 1, "strokes": [STROKE]},
        "background_style": "ruled",
        **changes,
    }


def test_full_crud_and_persistence(client):
    created = client.post("/api/notes", json=note(), headers=HEADERS)
    assert created.status_code == 201
    cookie = created.headers["Set-Cookie"]
    assert "HttpOnly" in cookie and "SameSite=Lax" in cookie
    note_id = created.get_json()["data"]["id"]

    fetched = client.get(f"/api/notes/{note_id}").get_json()["data"]
    assert fetched["content"] == "Apricots on the table.\nÈ già caldo ☀"
    assert fetched["drawing_data"]["strokes"][0]["points"] == [[10, 10], [20, 30]]

    updated = client.put(f"/api/notes/{note_id}", json=note(title="Evening"), headers=HEADERS)
    assert updated.get_json()["data"]["title"] == "Evening"
    assert [n["title"] for n in client.get("/api/notes").get_json()["data"]] == ["Evening"]

    assert client.delete(f"/api/notes/{note_id}", headers=HEADERS).status_code == 200
    assert client.get(f"/api/notes/{note_id}").status_code == 404


def test_notes_are_private(client, other):
    note_id = client.post("/api/notes", json=note(), headers=HEADERS).get_json()["data"]["id"]
    other.post("/api/notes", json=note(title="Mine"), headers=HEADERS)

    assert [n["title"] for n in other.get("/api/notes").get_json()["data"]] == ["Mine"]
    assert other.get(f"/api/notes/{note_id}").status_code == 404
    assert other.put(f"/api/notes/{note_id}", json=note(), headers=HEADERS).status_code == 404
    assert other.delete(f"/api/notes/{note_id}", headers=HEADERS).status_code == 404
    assert client.get(f"/api/notes/{note_id}").status_code == 200


def test_anonymous_reads_create_nothing(client):
    response = client.get("/api/notes")
    assert response.get_json()["data"] == []
    assert "Set-Cookie" not in response.headers


def test_writes_require_client_header(client):
    assert client.post("/api/notes", json=note()).status_code == 403


def test_invalid_input_is_rejected(client):
    bad = [
        note(title="x" * 121),
        note(content="x" * 4001),
        note(background_style="neon"),
        note(drawing_data={"version": 1, "strokes": [{**STROKE, "color": "red"}]}),
        note(drawing_data={"version": 1, "strokes": [{**STROKE, "points": []}]}),
        note(drawing_data="<script>"),
        note(title="", content="  ", drawing_data={"version": 1, "strokes": []}),
    ]
    for payload in bad:
        assert client.post("/api/notes", json=payload, headers=HEADERS).status_code == 422, payload
    assert client.post("/api/notes", data="nope", headers=HEADERS).status_code == 422


def test_extreme_numbers_do_not_crash(client):
    huge = {**STROKE, "points": [[10**400, -(10**400)]]}
    response = client.post(
        "/api/notes", json=note(drawing_data={"version": 1, "strokes": [huge]}), headers=HEADERS
    )
    assert response.status_code == 201
    assert response.get_json()["data"]["drawing_data"]["strokes"][0]["points"] == [[570, -50]]
