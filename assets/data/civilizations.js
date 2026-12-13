// Historical content for the chart. See README.md for the data format.
// Negative years are B.C.; power values are illustrative relative weights.
const HISTOMAP_DATA = [
  {
    "id": "usa",
    "name": "United States",
    "color": "#9cc3e6",
    "description": "Founded in 1776; by the early 20th century the world’s rising economic giant.",
    "power": [
      [
        1776,
        2
      ],
      [
        1850,
        15
      ],
      [
        1900,
        45
      ],
      [
        1931,
        85
      ],
      [
        1945,
        110
      ],
      [
        1975,
        115
      ],
      [
        1991,
        150
      ],
      [
        2000,
        160
      ],
      [
        2010,
        140
      ],
      [
        2020,
        115
      ]
    ],
    "events": [
      [
        1865,
        "Civil War ends",
        "Union victory reunites the nation and launches rapid industrial expansion."
      ],
      [
        1918,
        "Decides the World War",
        "American money and troops tip World War I; the US leads the world economy."
      ],
      [
        1945,
        "Superpower",
        "With Europe in ruins, the US holds atomic weapons and about half the world’s output; the Cold War begins."
      ],
      [
        1991,
        "Sole superpower",
        "The Soviet Union collapses, leaving the US the dominant military and economic power."
      ],
      [
        2008,
        "Financial crisis",
        "A global recession dents American prestige while China’s economy keeps rising."
      ]
    ]
  },
  {
    "id": "bri",
    "name": "Britain",
    "color": "#e9a0b4",
    "description": "Naval and industrial supremacy built an empire on which the sun never set.",
    "power": [
      [
        1400,
        5
      ],
      [
        1588,
        25
      ],
      [
        1700,
        50
      ],
      [
        1815,
        85
      ],
      [
        1900,
        100
      ],
      [
        1931,
        70
      ],
      [
        1945,
        40
      ],
      [
        1965,
        18
      ],
      [
        1990,
        16
      ],
      [
        2020,
        14
      ]
    ],
    "events": [
      [
        1588,
        "Armada defeated",
        "England beats Spain’s Armada and begins its rise at sea."
      ],
      [
        1815,
        "Workshop of the world",
        "Industrial Revolution plus the Royal Navy after Waterloo."
      ],
      [
        1900,
        "Empire at its peak",
        "Rules roughly a quarter of the globe."
      ],
      [
        1947,
        "Empire dissolves",
        "Exhausted by two world wars, Britain grants India independence and withdraws from most colonies."
      ],
      [
        2016,
        "Brexit",
        "Britain votes to leave the European Union, which it joined in 1973; it formally exits in 2020."
      ]
    ]
  },
  {
    "id": "spa",
    "name": "Spain",
    "color": "#e8c75a",
    "description": "Gold and silver from the Americas made Spain the top power of the 1500s.",
    "power": [
      [
        1450,
        5
      ],
      [
        1500,
        50
      ],
      [
        1580,
        80
      ],
      [
        1650,
        40
      ],
      [
        1800,
        15
      ],
      [
        1931,
        5
      ],
      [
        1960,
        4
      ],
      [
        1985,
        5
      ],
      [
        1987,
        0
      ]
    ],
    "events": [
      [
        1520,
        "Charles V",
        "Habsburg Spain rules much of Europe and the New World."
      ],
      [
        1585,
        "Silver empire",
        "Philip II’s treasure fleets fund wars; the Armada is lost in 1588."
      ]
    ]
  },
  {
    "id": "fra",
    "name": "Franks & France",
    "color": "#a7b7e8",
    "description": "From Charlemagne’s Frankish realm to Louis XIV and Napoleon.",
    "power": [
      [
        450,
        5
      ],
      [
        800,
        50
      ],
      [
        850,
        30
      ],
      [
        1000,
        10
      ],
      [
        1300,
        35
      ],
      [
        1500,
        40
      ],
      [
        1660,
        70
      ],
      [
        1700,
        75
      ],
      [
        1815,
        60
      ],
      [
        1870,
        40
      ],
      [
        1931,
        45
      ],
      [
        1945,
        25
      ],
      [
        1951,
        22
      ],
      [
        1957,
        0
      ]
    ],
    "events": [
      [
        800,
        "Charlemagne",
        "Crowned emperor in 800; unites most of Western Europe."
      ],
      [
        1685,
        "Louis XIV",
        "The Sun King makes France Europe’s leading power."
      ],
      [
        1805,
        "Napoleon",
        "Conquers most of the continent before defeat in 1815."
      ]
    ]
  },
  {
    "id": "ger",
    "name": "Germany",
    "color": "#bdbdb4",
    "description": "The Holy Roman Empire, then a unified, industrial Germany from 1871.",
    "power": [
      [
        800,
        5
      ],
      [
        962,
        30
      ],
      [
        1200,
        40
      ],
      [
        1500,
        30
      ],
      [
        1648,
        10
      ],
      [
        1871,
        45
      ],
      [
        1914,
        65
      ],
      [
        1931,
        35
      ],
      [
        1940,
        60
      ],
      [
        1945,
        5
      ],
      [
        1951,
        8
      ],
      [
        1957,
        0
      ]
    ],
    "events": [
      [
        962,
        "Holy Roman Empire",
        "Otto I revives the empire in Germany and Italy."
      ],
      [
        1900,
        "German Empire",
        "Bismarck’s unification creates an industrial and military giant."
      ],
      [
        1940,
        "Third Reich",
        "Hitler’s Germany overruns most of Europe, then is crushed in 1945 and divided."
      ]
    ]
  },
  {
    "id": "eu",
    "name": "European Union",
    "color": "#7e9fd8",
    "description": "Born from the 1951 coal and steel community, European integration pooled the weight of France, Germany, Italy, Spain and others into one economic bloc.",
    "power": [
      [
        1951,
        14
      ],
      [
        1957,
        30
      ],
      [
        1973,
        45
      ],
      [
        1986,
        58
      ],
      [
        1993,
        70
      ],
      [
        2004,
        80
      ],
      [
        2015,
        76
      ],
      [
        2020,
        64
      ]
    ],
    "events": [
      [
        1957,
        "Treaty of Rome",
        "France, West Germany, Italy and the Benelux countries form the Common Market."
      ],
      [
        1993,
        "European Union",
        "The Maastricht Treaty creates the EU, with a single market and, later, the euro; Germany reunified in 1990 becomes its leading economy."
      ],
      [
        2012,
        "Euro crisis",
        "Debt crises in Greece and elsewhere shake the eurozone."
      ]
    ]
  },
  {
    "id": "rom",
    "name": "Romans",
    "color": "#e58a6a",
    "description": "From a city-state to master of the Mediterranean; the West fell in 476 AD.",
    "power": [
      [
        -500,
        5
      ],
      [
        -300,
        15
      ],
      [
        -200,
        35
      ],
      [
        -100,
        50
      ],
      [
        0,
        80
      ],
      [
        100,
        95
      ],
      [
        200,
        80
      ],
      [
        300,
        60
      ],
      [
        400,
        40
      ],
      [
        476,
        10
      ],
      [
        500,
        0
      ]
    ],
    "events": [
      [
        -200,
        "Carthage crushed",
        "Rome wins the Punic Wars and dominates the western Mediterranean."
      ],
      [
        100,
        "Pax Romana",
        "Trajan’s empire reaches its greatest extent and long peace."
      ],
      [
        400,
        "Barbarians at the gate",
        "Goths and Vandals sack Rome; the Western Empire ends in 476."
      ]
    ]
  },
  {
    "id": "gre",
    "name": "Greeks",
    "color": "#ef7d4b",
    "description": "Minoan and Mycenaean Aegeans, classical Greece, then the Byzantine Empire until 1453.",
    "power": [
      [
        -2000,
        22
      ],
      [
        -1600,
        40
      ],
      [
        -1450,
        20
      ],
      [
        -1150,
        6
      ],
      [
        -800,
        5
      ],
      [
        -500,
        30
      ],
      [
        -450,
        45
      ],
      [
        -336,
        60
      ],
      [
        -323,
        70
      ],
      [
        -200,
        25
      ],
      [
        -146,
        8
      ],
      [
        100,
        5
      ],
      [
        330,
        20
      ],
      [
        550,
        40
      ],
      [
        1000,
        35
      ],
      [
        1200,
        20
      ],
      [
        1453,
        0
      ]
    ],
    "events": [
      [
        -1600,
        "Minoan Crete",
        "Palaces at Knossos; sea-power over the Aegean until Thera’s eruption and Mycenaean takeover."
      ],
      [
        -450,
        "Golden Age",
        "Athens and Sparta defeat Persia; philosophy, drama and democracy flourish."
      ],
      [
        -325,
        "Alexander",
        "Macedonian conquest spreads Greek culture from Egypt to India."
      ],
      [
        550,
        "Justinian",
        "Byzantium reconquers parts of the West and builds Hagia Sophia."
      ]
    ]
  },
  {
    "id": "egy",
    "name": "Egyptians",
    "color": "#f3a6b9",
    "description": "Pharaonic Egypt peaks in the New Kingdom, then falls to Persia in 525 BC.",
    "power": [
      [
        -2000,
        45
      ],
      [
        -1700,
        35
      ],
      [
        -1500,
        60
      ],
      [
        -1300,
        70
      ],
      [
        -1100,
        30
      ],
      [
        -900,
        20
      ],
      [
        -700,
        15
      ],
      [
        -525,
        10
      ],
      [
        -500,
        0
      ]
    ],
    "events": [
      [
        -1950,
        "Middle Kingdom",
        "Twelfth Dynasty reunifies Egypt; Nubia is conquered and the Fayum reclaimed."
      ],
      [
        -1450,
        "Empire at its height",
        "Thutmose III conquers Syria and Palestine; wealth pours into Thebes."
      ],
      [
        -1270,
        "Ramesses II",
        "Great builder who fought the Hittites at Kadesh around 1274 BC."
      ],
      [
        -700,
        "Decline",
        "Divided, invaded by Assyria, then absorbed by Persia."
      ]
    ]
  },
  {
    "id": "hit",
    "name": "Hittites",
    "color": "#f6e36d",
    "description": "Anatolian chariot and iron-working power that rivaled Egypt, then vanished c. 1200 BC.",
    "power": [
      [
        -1800,
        5
      ],
      [
        -1600,
        25
      ],
      [
        -1350,
        50
      ],
      [
        -1200,
        5
      ],
      [
        -1180,
        0
      ]
    ],
    "events": [
      [
        -1500,
        "Indo-Europeans in Anatolia",
        "Hittites master chariot warfare and early ironworking."
      ],
      [
        -1350,
        "Suppiluliuma",
        "The greatest Hittite king contests Syria with Egypt."
      ]
    ]
  },
  {
    "id": "mes",
    "name": "Babylonians",
    "color": "#6fb28a",
    "description": "Hammurabi’s Babylon, fierce Assyria, then Nebuchadnezzar’s empire until Cyrus took the city in 539 BC.",
    "power": [
      [
        -2000,
        30
      ],
      [
        -1750,
        55
      ],
      [
        -1500,
        25
      ],
      [
        -1000,
        30
      ],
      [
        -800,
        45
      ],
      [
        -650,
        65
      ],
      [
        -600,
        60
      ],
      [
        -539,
        5
      ],
      [
        -530,
        0
      ]
    ],
    "events": [
      [
        -1750,
        "Hammurabi",
        "Babylonian king issues a famous law code; Babylon is Mesopotamia’s leading city."
      ],
      [
        -660,
        "Assyrian terror",
        "Iron-armed Assyrian armies rule from Egypt to Elam."
      ],
      [
        -600,
        "Nebuchadnezzar",
        "Rebuilds Babylon with the Ishtar Gate and destroys Jerusalem."
      ]
    ]
  },
  {
    "id": "per",
    "name": "Persians",
    "color": "#8fcbd8",
    "description": "Achaemenid Persia was the largest empire yet seen; Parthians and Sassanids later rivaled Rome.",
    "power": [
      [
        -700,
        5
      ],
      [
        -550,
        40
      ],
      [
        -500,
        70
      ],
      [
        -450,
        75
      ],
      [
        -330,
        40
      ],
      [
        -300,
        0
      ],
      [
        -250,
        10
      ],
      [
        100,
        30
      ],
      [
        226,
        35
      ],
      [
        500,
        45
      ],
      [
        620,
        40
      ],
      [
        651,
        0
      ]
    ],
    "events": [
      [
        -500,
        "Cyrus to Darius",
        "A royal road and provincial governors bind Egypt to India."
      ],
      [
        -330,
        "Alexander",
        "Macedonian conquest topples the Persian Empire."
      ],
      [
        400,
        "Sassanids",
        "A new Persian dynasty rivals Rome and Byzantium."
      ]
    ]
  },
  {
    "id": "ara",
    "name": "Arabs",
    "color": "#a6d46f",
    "description": "Within a century of 622 AD, Arab armies built an empire from Spain to Central Asia.",
    "power": [
      [
        600,
        5
      ],
      [
        650,
        45
      ],
      [
        750,
        80
      ],
      [
        900,
        60
      ],
      [
        1000,
        40
      ],
      [
        1258,
        15
      ],
      [
        1400,
        0
      ]
    ],
    "events": [
      [
        660,
        "Lightning conquest",
        "Syria, Egypt and Persia fall within decades."
      ],
      [
        770,
        "Abbasid Baghdad",
        "Golden age of mathematics, medicine, trade and learning."
      ]
    ]
  },
  {
    "id": "tur",
    "name": "Turks",
    "color": "#e6a35c",
    "description": "Took Constantinople in 1453 and dominated the eastern Mediterranean for centuries.",
    "power": [
      [
        1300,
        3
      ],
      [
        1453,
        40
      ],
      [
        1566,
        75
      ],
      [
        1700,
        50
      ],
      [
        1800,
        25
      ],
      [
        1914,
        10
      ],
      [
        1931,
        5
      ],
      [
        2020,
        6
      ]
    ],
    "events": [
      [
        1453,
        "Mehmed II",
        "Takes Constantinople and ends the Byzantine Empire."
      ],
      [
        1566,
        "Suleiman",
        "The Magnificent rules from Hungary to Yemen."
      ]
    ]
  },
  {
    "id": "rus",
    "name": "Russia",
    "color": "#b6c9d9",
    "description": "Peter the Great’s modernization, victory over Napoleon, then revolution in 1917.",
    "power": [
      [
        1500,
        3
      ],
      [
        1700,
        30
      ],
      [
        1815,
        60
      ],
      [
        1900,
        55
      ],
      [
        1917,
        30
      ],
      [
        1931,
        35
      ],
      [
        1945,
        70
      ],
      [
        1961,
        85
      ],
      [
        1975,
        90
      ],
      [
        1985,
        85
      ],
      [
        1991,
        55
      ],
      [
        1995,
        18
      ],
      [
        2020,
        35
      ]
    ],
    "events": [
      [
        1710,
        "Peter the Great",
        "Modernizes the state and wins access to the Baltic."
      ],
      [
        1812,
        "Defeats Napoleon",
        "Russia’s winter ends the French invasion."
      ],
      [
        1917,
        "Revolution",
        "The tsar falls and the Soviet state emerges."
      ],
      [
        1945,
        "Superpower",
        "The Red Army reaches Berlin; the USSR dominates Eastern Europe and rivals the US."
      ],
      [
        1961,
        "Space race",
        "Gagarin orbits Earth; Soviet power peaks during the Cold War."
      ],
      [
        1991,
        "USSR dissolves",
        "Economic stagnation ends the Soviet Union; Russia is weakened for a decade."
      ]
    ]
  },
  {
    "id": "ind",
    "name": "Indians",
    "color": "#b58fc0",
    "description": "Maurya and Gupta eras, then the Mughals, before British rule.",
    "power": [
      [
        -1500,
        5
      ],
      [
        -320,
        40
      ],
      [
        -250,
        60
      ],
      [
        -180,
        15
      ],
      [
        320,
        45
      ],
      [
        550,
        20
      ],
      [
        700,
        10
      ],
      [
        1526,
        50
      ],
      [
        1650,
        60
      ],
      [
        1750,
        30
      ],
      [
        1850,
        8
      ],
      [
        1931,
        5
      ],
      [
        1947,
        6
      ],
      [
        1990,
        10
      ],
      [
        2020,
        28
      ]
    ],
    "events": [
      [
        -260,
        "Ashoka",
        "Maurya emperor rules nearly all of India and spreads Buddhism."
      ],
      [
        400,
        "Gupta Age",
        "Classical era of mathematics, astronomy and art."
      ],
      [
        1630,
        "Mughals",
        "Akbar to Shah Jahan: the Taj Mahal and a rich empire."
      ],
      [
        1947,
        "Independence",
        "Britain leaves; India becomes the world’s largest democracy."
      ],
      [
        2015,
        "Rising India",
        "A fast-growing economy and the world’s largest population."
      ]
    ]
  },
  {
    "id": "mon",
    "name": "Mongolians",
    "color": "#ee9a5a",
    "description": "Genghis Khan’s successors ruled the largest contiguous land empire in history.",
    "power": [
      [
        1150,
        0
      ],
      [
        1206,
        30
      ],
      [
        1260,
        100
      ],
      [
        1300,
        80
      ],
      [
        1368,
        20
      ],
      [
        1400,
        0
      ]
    ],
    "events": [
      [
        1215,
        "Genghis Khan",
        "Unites the steppe tribes and storms China and Central Asia."
      ],
      [
        1270,
        "Kublai Khan",
        "Mongol rule stretches from Korea to Hungary."
      ]
    ]
  },
  {
    "id": "chi",
    "name": "Chinese",
    "color": "#e66a5e",
    "description": "Qin, Han, Tang, Song, Yuan, Ming and Qing: cycles of unity and fragmentation.",
    "power": [
      [
        -2000,
        10
      ],
      [
        -1000,
        15
      ],
      [
        -221,
        40
      ],
      [
        -100,
        60
      ],
      [
        100,
        65
      ],
      [
        220,
        25
      ],
      [
        600,
        70
      ],
      [
        750,
        85
      ],
      [
        900,
        40
      ],
      [
        1100,
        55
      ],
      [
        1279,
        60
      ],
      [
        1368,
        70
      ],
      [
        1644,
        85
      ],
      [
        1750,
        80
      ],
      [
        1850,
        40
      ],
      [
        1931,
        18
      ],
      [
        1949,
        15
      ],
      [
        1978,
        20
      ],
      [
        1990,
        24
      ],
      [
        2000,
        30
      ],
      [
        2010,
        40
      ],
      [
        2020,
        68
      ]
    ],
    "events": [
      [
        -210,
        "Qin & Han",
        "Qin Shi Huang unifies China; the Han dynasty follows."
      ],
      [
        720,
        "Tang golden age",
        "Cosmopolitan Chang’an, great poetry, trade and Buddhism."
      ],
      [
        1700,
        "Qing empire",
        "Manchu rulers govern a vast and populous empire."
      ],
      [
        1949,
        "People’s Republic",
        "Mao’s Communists win the civil war and reunify the mainland."
      ],
      [
        1985,
        "Reform and opening",
        "Deng Xiaoping’s market reforms launch decades of rapid growth."
      ],
      [
        2010,
        "Passes Japan",
        "Overtakes Japan as the world’s second-largest economy and begins to rival the US."
      ]
    ]
  },
  {
    "id": "jap",
    "name": "Japanese",
    "color": "#f5b6cc",
    "description": "Rapid modernization after 1868 made Japan Asia’s leading power.",
    "power": [
      [
        1850,
        2
      ],
      [
        1905,
        25
      ],
      [
        1931,
        35
      ],
      [
        1941,
        50
      ],
      [
        1945,
        3
      ],
      [
        1970,
        35
      ],
      [
        1990,
        55
      ],
      [
        2000,
        50
      ],
      [
        2010,
        38
      ],
      [
        2020,
        30
      ]
    ],
    "events": [
      [
        1905,
        "Defeats Russia",
        "First modern Asian power to beat a European one."
      ],
      [
        1931,
        "Manchuria",
        "Japan seizes Manchuria."
      ],
      [
        1945,
        "Defeat and rebirth",
        "Atomic bombs end the war; Japan is occupied, then rebuilds."
      ],
      [
        1985,
        "Economic miracle",
        "Second-largest economy and a world leader in cars and electronics."
      ]
    ]
  }
];
