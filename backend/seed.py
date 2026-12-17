"""Create tables and load (or refresh) the cast and places.

    python seed.py

Safe to re-run: rows are matched by slug and updated, nothing is duplicated.
Edit the text below to taste, then run it again.
"""
from datetime import date

from app import create_app
from extensions import db
from models import CastMember, Place

CAST = [
    dict(
        slug="timothee-chalamet", actor_name="Timothée Chalamet", character_name="Elio Perlman",
        birth_date=date(1995, 12, 27), is_featured=True, sort_order=1,
        biography=(
            "Timothée Chalamet was born in New York City and grew up around the city's performing-arts "
            "scene, studying at LaGuardia High School of Music & Art. After early television and "
            "supporting film roles, his performance as Elio in Call Me by Your Name (2017) became his "
            "breakthrough and earned him an Academy Award nomination for Best Actor, making him one of "
            "the youngest nominees in the category in decades. He has since appeared in Lady Bird, "
            "Little Women, Dune, Wonka and A Complete Unknown."
        ),
        character_description=(
            "Elio is seventeen, brilliant and restless: a gifted pianist and transcriber of music who "
            "spends his family's summer in northern Italy reading, swimming and wandering the orchard. "
            "Self-possessed on the surface and unguarded underneath, he is the film's emotional "
            "center, a boy discovering how much a single summer can hold."
        ),
        photo_url="/media/cast/timothee-chalamet.jpeg", video_url="/media/cast/timothee-chalamet.mp4",
        social_instagram="https://www.instagram.com/tchalamet/",
    ),
    dict(
        slug="armie-hammer", actor_name="Armie Hammer", character_name="Oliver",
        birth_date=date(1986, 8, 28), is_featured=True, sort_order=2,
        biography=(
            "Armie Hammer was born in Los Angeles. He first drew wide attention playing the "
            "Winklevoss twins in The Social Network (2010), and went on to appear in J. Edgar, "
            "The Lone Ranger, The Man from U.N.C.L.E. and Call Me by Your Name, in which he played "
            "Oliver, the American graduate student who spends a summer with the Perlman family."
        ),
        character_description=(
            "Oliver is a confident, easygoing doctoral student who arrives for six weeks of "
            "work and seems to belong everywhere at once. Sun-warmed and casually magnetic, he "
            "keeps his own feelings carefully measured, and the distance between how he appears "
            "and what he feels gives the story its tension."
        ),
        photo_url="/media/cast/armie-hammer.jpg", video_url="/media/cast/armie-hammer.mp4",
    ),
    dict(
        slug="michael-stuhlbarg", actor_name="Michael Stuhlbarg", character_name="Mr. Perlman",
        birth_date=date(1968, 7, 5), is_featured=True, sort_order=3,
        biography=(
            "Michael Stuhlbarg was born in Long Beach, California, and trained as a stage actor at "
            "the Juilliard School. He is known for A Serious Man, the series Boardwalk Empire, and "
            "a run of 2017 films that included The Shape of Water, The Post and Call Me by Your Name, "
            "where he played Elio's father."
        ),
        character_description=(
            "Mr. Perlman is a professor of Greco-Roman culture, warm, humane and quietly perceptive. "
            "He understands his son far better than Elio expects, and his late-film conversation "
            "with him is often remembered as the quiet heart of the story."
        ),
        photo_url="/media/cast/michael-stuhlbarg.jpg", video_url="/media/cast/michael-stuhlbarg.mp4",
    ),
    dict(
        slug="amira-casar", actor_name="Amira Casar", character_name="Annella Perlman",
        is_featured=False, sort_order=4,
        biography=(
            "Amira Casar is a French-British actress with a long career in European film and "
            "theatre. In Call Me by Your Name she plays Annella, Elio's mother."
        ),
        character_description=(
            "Annella is a translator, multilingual and affectionate, who holds the household "
            "together with ease. She reads aloud, hosts the long summer lunches and notices more "
            "than she says."
        ),
        photo_url="/media/cast/amira-casar.jpg", video_url="/media/cast/amira-casar.mp4",
    ),
    dict(
        slug="esther-garrel", actor_name="Esther Garrel", character_name="Marzia",
        is_featured=False, sort_order=5,
        biography=(
            "Esther Garrel is a French actress from a family of filmmakers and actors. In Call Me "
            "by Your Name she plays Marzia, a local girl and friend of Elio's."
        ),
        character_description=(
            "Marzia is bright, playful and quick to laugh. Her friendship and romance with Elio "
            "fill his summer days, and her warmth makes the film's turns feel all the more tender."
        ),
        photo_url="/media/cast/esther-garrel.jpg", video_url="/media/cast/esther-garrel.mp4",
    ),
]

PLACES = [
    dict(
        slug="villa-albergoni", name="Villa Albergoni, Moscazzano", sort_order=1,
        short_description="The sun-bleached villa that stands in for the Perlman family home.",
        long_description=(
            "In the film, the Perlman house sits among fields in the Lombard countryside, and it was "
            "filmed at Villa Albergoni in Moscazzano. Shuttered windows, a long terrace, an orchard "
            "and a pool define the film's summer rhythm: breakfast outdoors, afternoons lost "
            "to books and music, evenings that stretch late. The place feels less like a set than "
            "like a house with a memory, and almost every important moment of the story begins or "
            "ends somewhere on its grounds."
        ),
        photo_url="/media/places/villa-albergoni.jpg",
    ),
    dict(
        slug="crema", name="Crema, Lombardy", sort_order=2,
        short_description="The small town of cobbled squares and slow evenings at the heart of the story.",
        long_description=(
            "Crema, a small walled town in Lombardy, served as the film's town center. Its squares "
            "and arcades are where Elio and Oliver cross paths with the rest of the village: the cafe "
            "tables, the bicycle rides in and out of the center, the late-night dances. It is a "
            "place of ordinary summer life, which is exactly why it works as a backdrop for "
            "something extraordinary happening quietly beside it."
        ),
        photo_url="/media/places/crema.jpg",
    ),
    dict(
        slug="lake-garda", name="Lake Garda", sort_order=3,
        short_description="Cool, clear water and open sky, the summer's most luminous escape.",
        long_description=(
            "Lake Garda, Italy's largest lake, appears in the film as a place to step outside the "
            "daily routine. The water is cold and clear, the light is wide and gold, and the world "
            "seems briefly to go quiet. It is a landscape built for confessions, and for the kind of "
            "afternoon you only fully understand years later."
        ),
        photo_url="/media/places/lake-garda.jpg",
    ),
    dict(
        slug="bergamo", name="Bergamo", sort_order=4,
        short_description="A hill-top city of stone streets, a short bicycle ride from the summer's heart.",
        long_description=(
            "Bergamo, with its upper old town set above the plain, is part of the story's wider "
            "geography: a destination that turns an ordinary day into an excursion. Stone lanes, "
            "terraces and long views give the film a moment of movement and freedom, a "
            "reminder that this summer extends beyond the garden walls."
        ),
        photo_url="/media/places/bergamo.jpg",
    ),
]


def upsert(model, rows):
    for row in rows:
        item = model.query.filter_by(slug=row["slug"]).first()
        if item is None:
            db.session.add(model(**row))
        else:
            for k, v in row.items():
                setattr(item, k, v)


if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        db.create_all()
        upsert(CastMember, CAST)
        upsert(Place, PLACES)
        db.session.commit()
        print(f"Seeded {len(CAST)} cast members and {len(PLACES)} places.")
