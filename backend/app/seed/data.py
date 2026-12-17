"""Editorial content for the archive. All descriptions are original writing.

Facts were checked in December 2026 against Wikipedia, Britannica and
movie-locations.com. Unconfirmed birth dates are left as None on purpose.
"""

CAST = [
    {
        "slug": "timothee-chalamet",
        "actor_name": "Timothée Chalamet",
        "character_name": "Elio Perlman",
        "character_role": "The son of the house",
        "birth_date": "1995-12-27",
        "featured": True,
        "actor_biography": (
            "Born in New York City, Timothée Chalamet appeared in Interstellar (2014) before "
            "2017 brought both Lady Bird and Call Me by Your Name. The latter earned him an "
            "Academy Award nomination for Best Actor. His later films include Beautiful Boy, "
            "Little Women, Dune, Wonka and A Complete Unknown."
        ),
        "character_description": (
            "Elio is seventeen, bookish and restless. He transcribes music, reads by the water "
            "and pretends not to watch the new guest. Over one summer he learns how much of "
            "wanting someone is spent hiding it, and what it costs to stop."
        ),
        "social": [
            ("Instagram", "https://www.instagram.com/tchalamet/"),
            ("X", "https://x.com/RealChalamet"),
        ],
    },
    {
        "slug": "armie-hammer",
        "actor_name": "Armie Hammer",
        "character_name": "Oliver",
        "character_role": "The summer guest",
        "birth_date": "1986-08-28",
        "featured": True,
        "actor_biography": (
            "Born in Santa Monica, California, Armie Hammer became widely known through The "
            "Social Network (2010). His other films include J. Edgar, The Man from U.N.C.L.E., "
            "On the Basis of Sex and Death on the Nile."
        ),
        "character_description": (
            "Oliver is an American graduate student who comes to spend six weeks assisting "
            "Professor Perlman. His ease can look like indifference. He is confident in public "
            "and far more careful than he appears when something matters."
        ),
        "social": [("Instagram", "https://www.instagram.com/armiehammer/")],
    },
    {
        "slug": "michael-stuhlbarg",
        "actor_name": "Michael Stuhlbarg",
        "character_name": "Samuel Perlman",
        "character_role": "The professor, Elio's father",
        "birth_date": "1968-07-05",
        "featured": True,
        "actor_biography": (
            "Born in Long Beach, California, and trained at Juilliard, Michael Stuhlbarg built a "
            "distinguished stage career before leading A Serious Man (2009). His work includes "
            "Boardwalk Empire, Arrival, The Shape of Water, The Post and Dopesick."
        ),
        "character_description": (
            "A professor of classical antiquity, Samuel notices more than he says. He gives his "
            "son room, and when the summer is over he offers the rarest thing a parent can: "
            "permission to feel all of it."
        ),
    },
    {
        "slug": "amira-casar",
        "actor_name": "Amira Casar",
        "character_name": "Annella Perlman",
        "character_role": "Elio's mother",
        "birth_date": None,
        "actor_biography": (
            "Born in London and working largely in French cinema, Amira Casar was nominated for "
            "a César for La Vérité si je mens! Her films include Anatomy of Hell, Saint Laurent "
            "and At Eternity's Gate."
        ),
        "character_description": (
            "Annella moves through the house in several languages at once. Warm and perceptive, "
            "she reads aloud on a rainy evening and understands what her son cannot yet say."
        ),
    },
    {
        "slug": "esther-garrel",
        "actor_name": "Esther Garrel",
        "character_name": "Marzia",
        "character_role": "Elio's friend and girlfriend",
        "birth_date": "1991-02-18",
        "actor_biography": (
            "Born in Paris, Esther Garrel has appeared in 17 Girls, Jealousy, Thirst Street and "
            "Call Me by Your Name."
        ),
        "character_description": (
            "Marzia spends the summer nearby. She is direct where Elio is evasive, and she "
            "offers friendship even after he has been careless with her."
        ),
    },
]

LOCATIONS = [
    {
        "slug": "villa-albergoni",
        "name": "Villa Albergoni",
        "short_description": "The Perlman family's house, among fields in Moscazzano.",
        "full_description": (
            "Villa Albergoni stands in Moscazzano, a small village south of Crema. The "
            "production used the old house and its grounds as the Perlmans' summer home, and "
            "much of the film unfolds in and around its rooms.\n\n"
            "The villa is private property. Please admire it only from public ground."
        ),
        "atmosphere": "Shuttered rooms, long lunches in the shade, fruit trees and the smell of warm stone.",
        "film_connection": "The main setting: meals, the orchard, the piano and the professor's study.",
    },
    {
        "slug": "crema",
        "name": "Crema",
        "short_description": "A brick town in Lombardy where afternoons move at bicycle speed.",
        "full_description": (
            "Crema, in the province of Cremona, was the heart of the production. Its Piazza del "
            "Duomo, arcades and narrow streets give the story its everyday geography: errands, "
            "newspapers, chance meetings."
        ),
        "atmosphere": "Rose-coloured brick, café tables, church bells and bicycles on cobbles.",
        "film_connection": "Elio and Oliver talk over a drink in Piazza del Duomo; Elio meets Marzia by the arcades.",
    },
    {
        "slug": "pandino",
        "name": "Pandino",
        "short_description": "A quiet square and a war memorial where something is finally said.",
        "full_description": (
            "Pandino is a town in the countryside north-west of Crema. Its Piazza Vittorio "
            "Emanuele III holds a First World War memorial that the two young men circle on "
            "foot while their conversation turns."
        ),
        "atmosphere": "White midday light, an almost empty piazza, the pause before an answer.",
        "film_connection": "Elio tells Oliver how he feels, in a single long take around the memorial.",
    },
    {
        "slug": "fontanile-quarantina",
        "name": "Fontanile Quarantina",
        "short_description": "A cold spring near Capralba: Elio's secret place.",
        "full_description": (
            "Fontanili are the spring-fed channels of the Lombard plain, where groundwater "
            "surfaces clear and cold. The Quarantina spring near Capralba sits in a small "
            "nature reserve."
        ),
        "atmosphere": "Clear water, tall grass, insects and a coolness that surprises.",
        "film_connection": "The spot Elio shares with Oliver, and where they first kiss.",
    },
    {
        "slug": "laghetto-dei-riflessi",
        "name": "Laghetto dei Riflessi",
        "short_description": "A small lake near Ricengo for swimming after dark.",
        "full_description": (
            "The Laghetto dei Riflessi lies near Ricengo, a few kilometres from Crema, within a "
            "wooded nature area. Its still surface gives the place its name: the little lake of "
            "reflections."
        ),
        "atmosphere": "Black water, summer night, voices carrying from the bank.",
        "film_connection": "The night swim with Marzia and other swims during the summer.",
    },
    {
        "slug": "montodine",
        "name": "Montodine",
        "short_description": "A village piazza and the coach that leads away.",
        "full_description": (
            "Montodine sits on the Serio river, close to Moscazzano. Its Piazza XXV Aprile "
            "served as the point of departure for the final trip."
        ),
        "atmosphere": "Engine heat, luggage, a wave from the pavement.",
        "film_connection": "The Perlmans see the two off on the coach towards Bergamo.",
    },
    {
        "slug": "sirmione",
        "name": "Sirmione",
        "short_description": "Roman ruins on a peninsula in Lake Garda.",
        "full_description": (
            "Sirmione reaches into the southern end of Lake Garda. At its tip are the Grottoes "
            "of Catullus, the remains of a large Roman villa set among olive trees."
        ),
        "atmosphere": "Pale stone, olive leaves, bright water on three sides.",
        "film_connection": "The professor's visit where an ancient statue is recovered from the lake.",
    },
    {
        "slug": "bergamo",
        "name": "Bergamo",
        "short_description": "Stone streets of the upper town and a few last days together.",
        "full_description": (
            "Bergamo's walled Città Alta rises above the modern city. Around its cathedral and "
            "the basilica of Santa Maria Maggiore the film follows its two travellers through a "
            "long, unguarded night."
        ),
        "atmosphere": "Echoing lanes, carved portals, music from a parked car.",
        "film_connection": "The final trip: the night walk and dancing near Santa Maria Maggiore.",
    },
    {
        "slug": "cascate-del-serio",
        "name": "Cascate del Serio",
        "short_description": "A towering waterfall above Valbondione.",
        "full_description": (
            "The Serio falls drop in great steps above Valbondione, in the mountains north of "
            "Bergamo. The water is normally held back by a dam and released only on set days, "
            "so check local dates before visiting."
        ),
        "atmosphere": "Thin air, spray, shouting that the water swallows.",
        "film_connection": "Elio and Oliver hike up towards the falls during their trip.",
    },
    {
        "slug": "pizzighettone",
        "name": "Pizzighettone",
        "short_description": "A small railway station and a long goodbye.",
        "full_description": (
            "Pizzighettone is a walled town on the river Adda. Its railway station stands in "
            "for the station of the story's farewell."
        ),
        "atmosphere": "A platform, a timetable, the sound of a train that will not wait.",
        "film_connection": "Oliver boards the train and Elio watches it leave.",
    },
]

AUTHOR = {
    "slug": "andre-aciman",
    "name": "André Aciman",
    "birth_date": "1951-01-02",
    "birth_place": "Alexandria, Egypt",
    "epigraph": "A writer of memory, exile and the long afterlife of desire.",
    "biography": (
        "André Aciman was born into a Sephardic Jewish family in Alexandria and grew up in a "
        "largely French-speaking home. His family left Egypt in 1965, lived in Rome and moved "
        "to New York in 1968. He studied at Lehman College and took a doctorate in comparative "
        "literature at Harvard."
    ),
    "literary_background": (
        "A scholar of Marcel Proust and of literary theory, Aciman has taught at Princeton, "
        "Bard and the Graduate Center of the City University of New York. His memoir Out of "
        "Egypt established the concerns that run through his fiction: displacement, "
        "remembering, and the distance between what is felt and what is said."
    ),
    "works": [
        ("Out of Egypt", 1995, "Memoir"),
        ("False Papers", 2000, "Essays"),
        ("Call Me by Your Name", 2007, "Novel"),
        ("Eight White Nights", 2010, "Novel"),
        ("Alibis", 2011, "Essays"),
        ("Harvard Square", 2013, "Novel"),
        ("Enigma Variations", 2017, "Novel"),
        ("Find Me", 2019, "Novel"),
        ("Homo Irrealis", 2021, "Essays"),
    ],
}
