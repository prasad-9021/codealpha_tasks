"""
Static game data for HangMaster AI.

Pure Python lists and dictionaries -- no database, no external services.
Keep this module free of Flask imports so it stays trivially unit-testable.
"""

MAX_WRONG = 6

# difficulty_id -> configuration (timer, hint budget, word length window, score multiplier)
DIFFICULTIES = {
    "easy": {
        "label": "Easy",
        "seconds": 120,
        "hints": 3,
        "reveals": 1,
        "min_length": 3,
        "max_length": 6,
        "multiplier": 1,
        "blurb": "Short words, 3 hints, 120 seconds"
    },
    "medium": {
        "label": "Medium",
        "seconds": 90,
        "hints": 2,
        "reveals": 1,
        "min_length": 7,
        "max_length": 8,
        "multiplier": 1.6,
        "blurb": "Longer words, 2 hints, 90 seconds"
    },
    "hard": {
        "label": "Hard",
        "seconds": 60,
        "hints": 1,
        "reveals": 0,
        "min_length": 9,
        "max_length": 30,
        "multiplier": 2.4,
        "blurb": "Long words, 1 hint, 60 seconds"
    }
}

# category_id -> {name, icon, blurb, words: [{word, hint}, ...]}
CATEGORIES = {
    "technology": {
        "name": "Technology",
        "icon": "💾",
        "blurb": "Gadgets, networks and the modern digital stack",
        "words": [
            {
                "word": "keyboard",
                "hint": "You type on it every day"
            },
            {
                "word": "monitor",
                "hint": "Displays your desktop"
            },
            {
                "word": "processor",
                "hint": "The brain of a computer"
            },
            {
                "word": "bluetooth",
                "hint": "Short-range wireless standard"
            },
            {
                "word": "firewall",
                "hint": "Blocks unwanted network traffic"
            },
            {
                "word": "database",
                "hint": "Structured storage of records"
            },
            {
                "word": "router",
                "hint": "Directs packets between networks"
            },
            {
                "word": "server",
                "hint": "Serves requests to clients"
            },
            {
                "word": "encryption",
                "hint": "Turns readable data into ciphertext"
            },
            {
                "word": "hardware",
                "hint": "The physical part of a machine"
            },
            {
                "word": "software",
                "hint": "Programs that run on hardware"
            },
            {
                "word": "internet",
                "hint": "Global network of networks"
            },
            {
                "word": "browser",
                "hint": "You are reading this inside one"
            },
            {
                "word": "smartphone",
                "hint": "Pocket computer that calls people"
            },
            {
                "word": "robotics",
                "hint": "Field of building automatons"
            },
            {
                "word": "blockchain",
                "hint": "Distributed immutable ledger"
            },
            {
                "word": "wireless",
                "hint": "No cables required"
            },
            {
                "word": "protocol",
                "hint": "Agreed rules for communication"
            },
            {
                "word": "bandwidth",
                "hint": "How much data can flow per second"
            },
            {
                "word": "quantum",
                "hint": "Computing with qubits"
            },
            {
                "word": "microchip",
                "hint": "Tiny integrated circuit"
            },
            {
                "word": "cloud",
                "hint": "Someone else's computer"
            }
        ]
    },
    "programming": {
        "name": "Programming",
        "icon": "🐍",
        "blurb": "Languages, paradigms and everyday dev vocabulary",
        "words": [
            {
                "word": "python",
                "hint": "Named after a comedy troupe, not the snake"
            },
            {
                "word": "variable",
                "hint": "A named container for a value"
            },
            {
                "word": "function",
                "hint": "Reusable block of logic"
            },
            {
                "word": "recursion",
                "hint": "See: recursion"
            },
            {
                "word": "compiler",
                "hint": "Turns source into machine code"
            },
            {
                "word": "debugger",
                "hint": "Tool for stepping through code"
            },
            {
                "word": "syntax",
                "hint": "The grammar of a language"
            },
            {
                "word": "iterator",
                "hint": "Yields items one at a time"
            },
            {
                "word": "decorator",
                "hint": "Python's @ wrapper feature"
            },
            {
                "word": "framework",
                "hint": "Flask and Django are examples"
            },
            {
                "word": "algorithm",
                "hint": "Step-by-step problem solving recipe"
            },
            {
                "word": "boolean",
                "hint": "True or False"
            },
            {
                "word": "dictionary",
                "hint": "Python key-value mapping"
            },
            {
                "word": "inheritance",
                "hint": "OOP code reuse between classes"
            },
            {
                "word": "exception",
                "hint": "Raised when things go wrong"
            },
            {
                "word": "repository",
                "hint": "Where your git history lives"
            },
            {
                "word": "refactor",
                "hint": "Improve code without changing behaviour"
            },
            {
                "word": "runtime",
                "hint": "When the program is actually executing"
            },
            {
                "word": "closure",
                "hint": "Function that captures its scope"
            },
            {
                "word": "namespace",
                "hint": "Prevents naming collisions"
            },
            {
                "word": "middleware",
                "hint": "Sits between request and handler"
            },
            {
                "word": "asynchronous",
                "hint": "Non-blocking execution model"
            }
        ]
    },
    "animals": {
        "name": "Animals",
        "icon": "🦊",
        "blurb": "From the savannah to the deep ocean",
        "words": [
            {
                "word": "elephant",
                "hint": "Largest land mammal"
            },
            {
                "word": "penguin",
                "hint": "Formal-looking flightless bird"
            },
            {
                "word": "kangaroo",
                "hint": "Hops, has a pouch"
            },
            {
                "word": "dolphin",
                "hint": "Highly intelligent sea mammal"
            },
            {
                "word": "cheetah",
                "hint": "Fastest land animal"
            },
            {
                "word": "octopus",
                "hint": "Eight arms, three hearts"
            },
            {
                "word": "giraffe",
                "hint": "Tallest living animal"
            },
            {
                "word": "crocodile",
                "hint": "Ancient armoured reptile"
            },
            {
                "word": "butterfly",
                "hint": "Was once a caterpillar"
            },
            {
                "word": "hedgehog",
                "hint": "Small and spiky"
            },
            {
                "word": "flamingo",
                "hint": "Pink and stands on one leg"
            },
            {
                "word": "squirrel",
                "hint": "Buries nuts, forgets where"
            },
            {
                "word": "rhinoceros",
                "hint": "Horned and heavily armoured"
            },
            {
                "word": "chameleon",
                "hint": "Changes colour"
            },
            {
                "word": "albatross",
                "hint": "Huge oceanic wingspan"
            },
            {
                "word": "porcupine",
                "hint": "Rodent with quills"
            },
            {
                "word": "jellyfish",
                "hint": "No brain, still thriving"
            },
            {
                "word": "leopard",
                "hint": "Spotted big cat"
            },
            {
                "word": "walrus",
                "hint": "Tusked Arctic pinniped"
            },
            {
                "word": "raccoon",
                "hint": "Masked bin bandit"
            },
            {
                "word": "panther",
                "hint": "Melanistic big cat"
            },
            {
                "word": "seahorse",
                "hint": "Males carry the babies"
            }
        ]
    },
    "countries": {
        "name": "Countries",
        "icon": "🌍",
        "blurb": "Nations, capitals and continents",
        "words": [
            {
                "word": "india",
                "hint": "Home of the Taj Mahal"
            },
            {
                "word": "brazil",
                "hint": "Largest country in South America"
            },
            {
                "word": "canada",
                "hint": "Maple leaf on the flag"
            },
            {
                "word": "japan",
                "hint": "Land of the rising sun"
            },
            {
                "word": "germany",
                "hint": "Berlin is the capital"
            },
            {
                "word": "norway",
                "hint": "Fjords and northern lights"
            },
            {
                "word": "morocco",
                "hint": "North African kingdom, Marrakesh"
            },
            {
                "word": "vietnam",
                "hint": "Hanoi is its capital"
            },
            {
                "word": "portugal",
                "hint": "Westernmost country of mainland Europe"
            },
            {
                "word": "argentina",
                "hint": "Tango and Patagonia"
            },
            {
                "word": "thailand",
                "hint": "Bangkok, formerly Siam"
            },
            {
                "word": "ethiopia",
                "hint": "Birthplace of coffee"
            },
            {
                "word": "iceland",
                "hint": "Volcanoes and geysers"
            },
            {
                "word": "mexico",
                "hint": "Ancient Aztec heartland"
            },
            {
                "word": "australia",
                "hint": "Continent and country"
            },
            {
                "word": "switzerland",
                "hint": "Alps, watches and neutrality"
            },
            {
                "word": "indonesia",
                "hint": "Thousands of islands"
            },
            {
                "word": "denmark",
                "hint": "Home of hygge and LEGO"
            },
            {
                "word": "colombia",
                "hint": "Bogota is its capital"
            },
            {
                "word": "singapore",
                "hint": "City-state with a merlion"
            },
            {
                "word": "finland",
                "hint": "Land of a thousand lakes"
            },
            {
                "word": "kenya",
                "hint": "Great Rift Valley safaris"
            }
        ]
    },
    "movies": {
        "name": "Movies",
        "icon": "🎬",
        "blurb": "Blockbusters, classics and cult favourites",
        "words": [
            {
                "word": "inception",
                "hint": "A dream within a dream"
            },
            {
                "word": "gladiator",
                "hint": "Are you not entertained?"
            },
            {
                "word": "titanic",
                "hint": "Ship, iceberg, door"
            },
            {
                "word": "avatar",
                "hint": "Blue people on Pandora"
            },
            {
                "word": "matrix",
                "hint": "Red pill or blue pill"
            },
            {
                "word": "jaws",
                "hint": "You're gonna need a bigger boat"
            },
            {
                "word": "casablanca",
                "hint": "Here's looking at you, kid"
            },
            {
                "word": "interstellar",
                "hint": "Wormholes and a bookshelf"
            },
            {
                "word": "parasite",
                "hint": "Oscar-winning Korean thriller"
            },
            {
                "word": "amelie",
                "hint": "Whimsical Montmartre romance"
            },
            {
                "word": "rocky",
                "hint": "Philadelphia boxing steps"
            },
            {
                "word": "shrek",
                "hint": "Ogres have layers"
            },
            {
                "word": "coco",
                "hint": "Animated Day of the Dead journey"
            },
            {
                "word": "psycho",
                "hint": "The shower scene"
            },
            {
                "word": "dune",
                "hint": "Spice must flow"
            },
            {
                "word": "alien",
                "hint": "In space no one can hear you scream"
            },
            {
                "word": "frozen",
                "hint": "Let it go"
            },
            {
                "word": "gravity",
                "hint": "Stranded in orbit"
            },
            {
                "word": "whiplash",
                "hint": "Not quite my tempo"
            },
            {
                "word": "oppenheimer",
                "hint": "Now I am become death"
            },
            {
                "word": "arrival",
                "hint": "Linguist meets heptapods"
            },
            {
                "word": "memento",
                "hint": "Told backwards, tattoos as notes"
            }
        ]
    },
    "sports": {
        "name": "Sports",
        "icon": "🏆",
        "blurb": "Games, gear and legendary disciplines",
        "words": [
            {
                "word": "cricket",
                "hint": "Bat, ball and an over"
            },
            {
                "word": "football",
                "hint": "The beautiful game"
            },
            {
                "word": "badminton",
                "hint": "Played with a shuttlecock"
            },
            {
                "word": "swimming",
                "hint": "Freestyle, butterfly, backstroke"
            },
            {
                "word": "marathon",
                "hint": "42.195 kilometres"
            },
            {
                "word": "archery",
                "hint": "Bow and target"
            },
            {
                "word": "wrestling",
                "hint": "Olympic grappling sport"
            },
            {
                "word": "basketball",
                "hint": "Slam dunk and three-pointers"
            },
            {
                "word": "volleyball",
                "hint": "Spike over the net"
            },
            {
                "word": "hockey",
                "hint": "Sticks and a puck or ball"
            },
            {
                "word": "boxing",
                "hint": "Twelve rounds in the ring"
            },
            {
                "word": "cycling",
                "hint": "Tour de France discipline"
            },
            {
                "word": "gymnastics",
                "hint": "Vault, beam and rings"
            },
            {
                "word": "kabaddi",
                "hint": "Raiders hold their breath"
            },
            {
                "word": "surfing",
                "hint": "Riding ocean waves"
            },
            {
                "word": "fencing",
                "hint": "Epee, foil and sabre"
            },
            {
                "word": "rowing",
                "hint": "Sculls and coxswains"
            },
            {
                "word": "skiing",
                "hint": "Downhill on snow"
            },
            {
                "word": "baseball",
                "hint": "Home runs and innings"
            },
            {
                "word": "rugby",
                "hint": "Scrums and tries"
            },
            {
                "word": "climbing",
                "hint": "Bouldering and lead routes"
            },
            {
                "word": "taekwondo",
                "hint": "Korean kicking martial art"
            }
        ]
    },
    "space": {
        "name": "Space",
        "icon": "🚀",
        "blurb": "Planets, missions and cosmic phenomena",
        "words": [
            {
                "word": "galaxy",
                "hint": "Billions of stars bound by gravity"
            },
            {
                "word": "nebula",
                "hint": "Cloud of interstellar dust"
            },
            {
                "word": "asteroid",
                "hint": "Rocky body between Mars and Jupiter"
            },
            {
                "word": "telescope",
                "hint": "Hubble is a famous one"
            },
            {
                "word": "satellite",
                "hint": "Orbits a planet"
            },
            {
                "word": "jupiter",
                "hint": "Largest planet, great red spot"
            },
            {
                "word": "saturn",
                "hint": "Famous for its rings"
            },
            {
                "word": "neptune",
                "hint": "Farthest planet from the sun"
            },
            {
                "word": "meteorite",
                "hint": "Space rock that reached the ground"
            },
            {
                "word": "supernova",
                "hint": "Explosive death of a star"
            },
            {
                "word": "gravity",
                "hint": "Keeps you on the ground"
            },
            {
                "word": "astronaut",
                "hint": "Human who travels to orbit"
            },
            {
                "word": "orbit",
                "hint": "Curved path around a body"
            },
            {
                "word": "cosmos",
                "hint": "Another word for the universe"
            },
            {
                "word": "eclipse",
                "hint": "One body shadows another"
            },
            {
                "word": "spacecraft",
                "hint": "Voyager is one"
            },
            {
                "word": "blackhole",
                "hint": "Not even light escapes"
            },
            {
                "word": "comet",
                "hint": "Icy body with a glowing tail"
            },
            {
                "word": "launchpad",
                "hint": "Where rockets begin"
            },
            {
                "word": "rover",
                "hint": "Curiosity drives on Mars"
            },
            {
                "word": "constellation",
                "hint": "Orion is one"
            },
            {
                "word": "lightyear",
                "hint": "A distance, not a time"
            }
        ]
    },
    "science": {
        "name": "Science",
        "icon": "🧪",
        "blurb": "Chemistry, biology and physics essentials",
        "words": [
            {
                "word": "molecule",
                "hint": "Two or more bonded atoms"
            },
            {
                "word": "electron",
                "hint": "Negatively charged particle"
            },
            {
                "word": "genome",
                "hint": "Complete set of genetic material"
            },
            {
                "word": "catalyst",
                "hint": "Speeds a reaction without being consumed"
            },
            {
                "word": "photosynthesis",
                "hint": "Plants turn light into sugar"
            },
            {
                "word": "velocity",
                "hint": "Speed with direction"
            },
            {
                "word": "hypothesis",
                "hint": "Testable proposed explanation"
            },
            {
                "word": "bacteria",
                "hint": "Single-celled microorganism"
            },
            {
                "word": "enzyme",
                "hint": "Biological catalyst"
            },
            {
                "word": "isotope",
                "hint": "Same element, different neutrons"
            },
            {
                "word": "friction",
                "hint": "Resists sliding motion"
            },
            {
                "word": "chromosome",
                "hint": "Carries DNA in the nucleus"
            },
            {
                "word": "spectrum",
                "hint": "Split light shows it"
            },
            {
                "word": "neutron",
                "hint": "Neutral nuclear particle"
            },
            {
                "word": "evolution",
                "hint": "Change in species over generations"
            },
            {
                "word": "magnetism",
                "hint": "Force from moving charges"
            },
            {
                "word": "vaccine",
                "hint": "Trains the immune system"
            },
            {
                "word": "titration",
                "hint": "Lab technique with a burette"
            },
            {
                "word": "osmosis",
                "hint": "Water crossing a membrane"
            },
            {
                "word": "entropy",
                "hint": "Measure of disorder"
            },
            {
                "word": "protein",
                "hint": "Chain of amino acids"
            },
            {
                "word": "radiation",
                "hint": "Energy travelling as waves or particles"
            }
        ]
    }
}

# Shown after a win.
WIN_QUOTES = [
    "Vocabulary: sharpened. Ego: justified.",
    "Every word you crack rewires your brain a little.",
    "Champions are just players who guessed one more letter.",
    "That was pure pattern recognition. Beautiful.",
    "You didn't guess — you deduced.",
    "Genius is 1% inspiration, 99% not picking Q first.",
    "Small wins compound. Keep stacking them.",
    "The dictionary trembled slightly just now.",
    "Consistency beats talent. You had both.",
    "Language is a superpower and you just flexed it."
]

# Shown after a loss.
LOSS_ROASTS = [
    "The word escaped. It's out there. Living its best life.",
    "Bold strategy: guessing every letter except the right ones.",
    "Even the stick figure is disappointed, and he has no face.",
    "Somewhere, a dictionary just laughed out loud.",
    "You had 26 options. You found the wrong ones with precision.",
    "That word will haunt your dreams. Politely.",
    "Statistically impressive. Just... in the wrong direction.",
    "Don't worry — vowels are overrated anyway. (They're not.)",
    "The gallows is now structurally complete. Congratulations?",
    "Skill issue. Affectionately."
]


def total_words() -> int:
    """Total number of words across every category."""
    return sum(len(c["words"]) for c in CATEGORIES.values())
