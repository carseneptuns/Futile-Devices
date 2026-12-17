from app.seed import seed_database


def test_featured_cast_is_exactly_three_in_order(client):
    names = [m["actor_name"] for m in client.get("/api/cast/featured").get_json()["data"]]
    assert names == ["Timothée Chalamet", "Armie Hammer", "Michael Stuhlbarg"]


def test_cast_directory_and_detail(client):
    assert len(client.get("/api/cast").get_json()["data"]) == 6
    detail = client.get("/api/cast/timothee-chalamet").get_json()["data"]
    assert detail["birth_date"] == "1995-12-27"
    assert detail["actor_biography"] != detail["character_description"]
    assert [link["platform"] for link in detail["social_media_links"]] == ["Instagram", "X"]
    assert client.get("/api/cast/nobody").status_code == 404


def test_places(client):
    places = client.get("/api/places").get_json()["data"]
    assert places[0]["slug"] == "villa-albergoni"
    assert client.get("/api/places/crema").get_json()["data"]["film_connection"]
    assert client.get("/api/places/atlantis").status_code == 404


def test_author(client):
    data = client.get("/api/author").get_json()["data"]
    assert data["birth_date"] == "1951-01-02"
    assert any(work["title"] == "Call Me by Your Name" for work in data["works"])


def test_seed_can_run_twice(app, client):
    with app.app_context():
        seed_database()
    assert len(client.get("/api/cast").get_json()["data"]) == 6
    assert len(client.get("/api/author").get_json()["data"]["works"]) == 9
