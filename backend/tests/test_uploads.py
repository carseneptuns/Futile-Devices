import io
from pathlib import Path

from PIL import Image

from conftest import HEADERS, picture


def stored_files(app):
    return [p for p in Path(app.config["UPLOAD_FOLDER"]).rglob("*") if p.is_file()]


def postcard(**changes):
    return {
        "image": picture(),
        "story": "We rode to town and said nothing.",
        "creator_name": "Ada",
        "postcard_date": "1983-07-14",
        "watermark_side": "right",
        **changes,
    }


def test_postcard_lifecycle_and_privacy(app, client, other):
    before = len(stored_files(app))
    created = client.post("/api/postcards", data=postcard(), headers=HEADERS)
    assert created.status_code == 201, created.get_json()
    data = created.get_json()["data"]
    assert "image_path" not in data
    assert len(stored_files(app)) == before + 1
    assert "holiday" not in stored_files(app)[-1].name

    assert client.get(data["image_url"]).mimetype == "image/jpeg"
    assert other.get(data["image_url"]).status_code == 404
    assert other.get(f"/api/postcards/{data['id']}").status_code == 404
    assert other.delete(f"/api/postcards/{data['id']}", headers=HEADERS).status_code == 404

    assert client.delete(f"/api/postcards/{data['id']}", headers=HEADERS).status_code == 200
    assert len(stored_files(app)) == before


def test_bad_uploads_are_rejected_and_store_nothing(app, client):
    before = len(stored_files(app))
    cases = [
        postcard(image=(io.BytesIO(b"<?php ?>"), "shell.jpg", "image/jpeg")),
        postcard(image=picture(name="photo.gif", mime="image/gif", fmt="GIF")),
        postcard(image=picture(fmt="PNG")),  # PNG bytes pretending to be JPEG
        postcard(image=picture(size=(50, 50))),
        postcard(story=""),
        postcard(postcard_date="yesterday"),
        postcard(watermark_side="top"),
    ]
    for payload in cases:
        assert client.post("/api/postcards", data=payload, headers=HEADERS).status_code == 422
    assert len(stored_files(app)) == before


def test_upload_size_limit(client):
    big = (io.BytesIO(b"0" * (9 * 1024 * 1024)), "big.jpg", "image/jpeg")
    response = client.post("/api/photos/upload", data={"image": big}, headers=HEADERS)
    assert response.status_code == 413
    assert response.get_json()["error"]["code"] == "file_too_large"


def test_la_foto_generate_every_style_and_delete(app, client, other):
    before = len(stored_files(app))
    uploaded = client.post("/api/photos/upload", data={"image": picture()}, headers=HEADERS)
    photo = uploaded.get_json()["data"]
    assert photo["generated_url"] is None
    assert client.get(f"/api/photos/{photo['id']}/result").status_code == 404

    seen = set()
    for tone in ("golden", "faded", "olive", "silver"):
        for layout in ("editorial", "full"):
            response = client.post(
                "/api/photos/generate",
                json={"photo_id": photo["id"], "tone": tone, "layout": layout, "title": "Più tardi"},
                headers=HEADERS,
            )
            assert response.status_code == 201, response.get_json()
            url = response.get_json()["data"]["generated_url"]
            seen.add(url)
    assert len(seen) == 8
    image = Image.open(io.BytesIO(client.get(url).data))
    assert image.size == (1600, 2000)
    # Regenerating replaces the old output: one original plus one result.
    assert len(stored_files(app)) == before + 2

    assert other.get(f"/api/photos/{photo['id']}").status_code == 404
    assert other.post("/api/photos/generate", json={"photo_id": photo["id"]}, headers=HEADERS).status_code == 404

    assert client.delete(f"/api/photos/{photo['id']}", headers=HEADERS).status_code == 200
    assert len(stored_files(app)) == before
