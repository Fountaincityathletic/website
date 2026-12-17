/* =====================================================================
   FOUNTAIN CITY ATHLETIC — CLUB DATA  (powers Roster, Schedule, Stats, Records, Player pages)

   NEW SEASON CHECKLIST
   1. Add the year to `seasons` (and set currentSeason).
   2. Add the roster:   rosters["2027"] = [{id:"kaleb-fannin", num:10}, ...]
      -> players on the CURRENT roster get clickable profile pages.
   3. Add matches as they're played (format below). Records update automatically.
   4. Add stats per phase: stats["2027"] = {regular:[...], playoffs:[...]}

   KITS: home matches show the black kit, away matches the cream kit. Override per match with kit:"home" or kit:"away".

   MATCH FORMAT
   {week:1, date:"2027-04-11", time:"4:00 PM", opponent:"Athletic Wichita", home:true,
    venue:"St. Pius X High School", phase:"regular" | "playoffs" | "cup", round:"Conference Semifinal",
    gf:2, ga:0,                          <- leave gf/ga out for upcoming matches
    goals:[{id:"cody-bland"}, {id:"jarod-glover", gw:true}, {id:"x", pk:true}],
    reds:["scott-jarvis"], recap:"https://..." (write-up), note:"...",
    // BOX SCORE (optional — the match page fills in automatically once added):
    starters:[{id:"ethan-uhlrig", min:90}, ...],
    subs:[{id:"cody-bland", on:60, min:30}, ...],          <- on = minute subbed in
    goals can also carry minute + assist: {id:"kaleb-fannin", min:34, assist:"alessandro-rubio"}
    yellows:["kelvin-osei"], saves:{"harrison-ennis":4}}

   ANNOUNCEMENTS: roster entries with announced:false stay hidden until you flip them to true.

   PLAYER FORMAT
   "kaleb-fannin": {name, positions, dob:"2006-03-13", hometown, college, height:"5-10", weight:150,
                    photo:"img/players/kaleb-fannin.jpg" (action shot), photoPos:"62% 30%" (focal point),
                    headshot:"img/headshots/kaleb-fannin.jpg" (goes in the arch), bio:"..."}
   ===================================================================== */
window.FCA = {
 "currentSeason": 2027,
 "seasons": [
  {
   "year": 2027,
   "league": "APSL",
   "division": "Midwest",
   "finish": null
  },
  {
   "year": 2026,
   "league": "UPSL",
   "division": "Midwest South",
   "finish": "Conference Semifinal",
   "note": "Inaugural season"
  }
 ],
 "coaches": [
  {
   "id": "geoff-ferguson",
   "name": "Geoff Ferguson",
   "role": "Head Coach",
   "seasons": [
    2026
   ],
   "playerId": "geoffery-ferguson"
  }
 ],
 "staff": {
  "2027": [],
  "2026": [
   {
    "name": "Geoff Ferguson",
    "role": "Head Coach · Player-Coach",
    "playerId": "geoffery-ferguson",
    "hometown": "Dallas, TX"
   },
   {
    "name": "Alex Drambour",
    "role": "Assistant Coach · Goalkeeper",
    "playerId": "alex-drambour",
    "hometown": "Kansas City, MO"
   }
  ]
 },
 "frontOffice": [
  {
   "name": "Jeremy Skinner",
   "role": "Co-Owner · President & CFO",
   "photo": "img/people/jeremy-skinner.jpg"
  },
  {
   "name": "Landon Hinkle",
   "role": "Co-Owner · CMO"
  }
 ],
 "standings": {
  "2026": {
   "title": "2026 Spring · UPSL Midwest South",
   "note": "Order as published by the league. Top six qualify for the playoffs; top two earn first-round byes.",
   "playoffSpots": 6,
   "byes": 2,
   "champion": "Chivas Kansas",
   "playoffChampion": "Central Kansas United",
   "bracket": [
    {
     "round": "Wild Card",
     "games": [
      {
       "a": "Central Kansas United",
       "sa": 3,
       "b": "Al-Madinah Wichita",
       "sb": 6,
       "w": "a"
      },
      {
       "a": "Dodge City Toros FC",
       "sa": 4,
       "b": "Emporia FC",
       "sb": 5,
       "w": "a"
      }
     ]
    },
    {
     "round": "Conference Semifinals",
     "games": [
      {
       "a": "Chivas Kansas",
       "sa": 1,
       "b": "Dodge City Toros FC",
       "sb": 4,
       "w": "b"
      },
      {
       "a": "Fountain City Athletic",
       "sa": 2,
       "b": "Central Kansas United",
       "sb": 3,
       "w": "b",
       "score": "2–7"
      }
     ]
    },
    {
     "round": "Final",
     "games": [
      {
       "a": "Central Kansas United",
       "sa": 3,
       "b": "Dodge City Toros FC",
       "sb": 4,
       "w": "a"
      }
     ]
    }
   ],
   "rows": [
    {
     "team": "Chivas Kansas",
     "gp": 10,
     "w": 6,
     "d": 3,
     "l": 1,
     "gd": 14,
     "pts": 21
    },
    {
     "team": "Fountain City Athletic",
     "gp": 10,
     "w": 7,
     "d": 0,
     "l": 3,
     "gd": 3,
     "pts": 21,
     "us": true
    },
    {
     "team": "Central Kansas United",
     "gp": 10,
     "w": 6,
     "d": 3,
     "l": 1,
     "gd": 13,
     "pts": 21
    },
    {
     "team": "Dodge City Toros FC",
     "gp": 10,
     "w": 6,
     "d": 2,
     "l": 2,
     "gd": 25,
     "pts": 20
    },
    {
     "team": "Emporia FC",
     "gp": 10,
     "w": 5,
     "d": 1,
     "l": 4,
     "gd": 7,
     "pts": 16
    },
    {
     "team": "Al-Madinah Wichita",
     "gp": 10,
     "w": 5,
     "d": 1,
     "l": 4,
     "gd": 9,
     "pts": 16
    },
    {
     "team": "Sporting Wichita",
     "gp": 10,
     "w": 5,
     "d": 0,
     "l": 5,
     "gd": 3,
     "pts": 15
    },
    {
     "team": "KC Legends",
     "gp": 10,
     "w": 3,
     "d": 1,
     "l": 6,
     "gd": -8,
     "pts": 10
    },
    {
     "team": "Ryogoku Academy",
     "gp": 10,
     "w": 2,
     "d": 0,
     "l": 8,
     "gd": -22,
     "pts": 6
    },
    {
     "team": "Athletic Wichita",
     "gp": 10,
     "w": 0,
     "d": 0,
     "l": 10,
     "gd": -43,
     "pts": 0
    }
   ]
  }
 },
 "players": {
  "ricky-lopata-iii": {
   "name": "Ricky Lopata III",
   "positions": "Fullback, Centerback",
   "dob": "2007-02-06",
   "hometown": "Kansas City, MO",
   "college": "Avila",
   "height": "5-11",
   "weight": 175,
   "photo": null,
   "bio": "",
   "collegeAlum": false
  },
  "frank-robinson": {
   "name": "Frank Robinson",
   "positions": "Centerback, Holding mid",
   "dob": "2005-10-07",
   "hometown": "Kansas City, MO",
   "college": "Truman State",
   "height": "6-3",
   "weight": 185,
   "photo": null,
   "bio": "",
   "collegeAlum": false
  },
  "chase-ferguson": {
   "name": "Chase Ferguson",
   "positions": "Centerback",
   "dob": "2004-09-29",
   "hometown": "Lee's Summit, MO",
   "college": null,
   "height": null,
   "weight": null,
   "photo": null,
   "bio": ""
  },
  "kelvin-osei": {
   "name": "Kelvin Osei",
   "positions": "Centerback, Holding mid",
   "dob": "1998-03-18",
   "hometown": "Kumasi, Ghana",
   "college": "Lincoln (MO)",
   "height": "6-0",
   "weight": 165,
   "photo": "img/players/kelvin-osei.jpg",
   "bio": "",
   "photoPos": "52% 18%",
   "collegeAlum": true
  },
  "indigo-comfort": {
   "name": "Indigo Comfort",
   "positions": "Attacking mid, Striker/winger",
   "dob": "2008-01-22",
   "hometown": "Lawrence, KS",
   "college": "Avila",
   "height": null,
   "weight": null,
   "photo": "img/players/indigo-comfort.jpg",
   "bio": "",
   "photoPos": "60% 25%",
   "collegeAlum": false
  },
  "nico-rivera": {
   "name": "Nico Rivera",
   "positions": "Striker/winger, Attacking mid",
   "dob": "2005-09-29",
   "hometown": "Liberty, MO",
   "college": "William Jewell",
   "height": null,
   "weight": null,
   "photo": "img/players/nico-rivera.jpg",
   "bio": "",
   "photoPos": "55% 22%",
   "collegeAlum": false
  },
  "ocean-comfort": {
   "name": "Ocean Comfort",
   "positions": "Attacking mid, Holding mid",
   "dob": "2006-02-02",
   "hometown": "Lawrence, KS",
   "college": "William Jewell",
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "",
   "collegeAlum": false
  },
  "jarod-glover": {
   "name": "Jarod Glover",
   "positions": "Striker/winger",
   "dob": "1997-01-18",
   "hometown": "Kernersville, NC",
   "college": "Tufts",
   "height": null,
   "weight": null,
   "photo": "img/players/jarod-glover.jpg",
   "bio": "",
   "photoPos": "45% 15%",
   "collegeAlum": true
  },
  "kaleb-fannin": {
   "name": "Kaleb Fannin",
   "positions": "Attacking mid, Holding mid",
   "dob": "2006-03-13",
   "hometown": "Kansas City, MO",
   "college": "William Jewell",
   "height": "5-10",
   "weight": 150,
   "photo": "img/players/kaleb-fannin.jpg",
   "bio": "",
   "photoPos": "62% 30%",
   "collegeAlum": false
  },
  "chris-fannin": {
   "name": "Chris Fannin",
   "positions": "Holding mid, Attacking mid",
   "dob": "2007-12-18",
   "hometown": "Kansas City, MO",
   "college": "Truman State",
   "height": "6-2",
   "weight": 165,
   "photo": null,
   "bio": "",
   "collegeAlum": false
  },
  "jake-farmer": {
   "name": "Jake Farmer",
   "positions": "Defender",
   "dob": null,
   "hometown": null,
   "college": "Williams College",
   "height": null,
   "weight": null,
   "photo": "img/players/jake-farmer.jpg",
   "bio": "",
   "photoPos": "50% 20%",
   "collegeAlum": false
  },
  "cody-bland": {
   "name": "Cody Bland",
   "positions": "Striker/winger, Attacking mid",
   "dob": "2008-01-21",
   "hometown": "Kansas City, MO",
   "college": "Truman State",
   "height": "6-2",
   "weight": 160,
   "photo": "img/players/cody-bland.jpg",
   "bio": "",
   "photoPos": "62% 30%",
   "collegeAlum": false
  },
  "patrick-musore": {
   "name": "Patrick Musore",
   "positions": "Centerback, Fullback",
   "dob": "2006-01-31",
   "hometown": "Kansas City, MO",
   "college": "Neosho CC",
   "height": null,
   "weight": null,
   "photo": "img/players/patrick-musore.jpg",
   "bio": "",
   "photoPos": "46% 10%",
   "collegeAlum": false
  },
  "stephen-hodes-iii": {
   "name": "Stephen Hodes III",
   "positions": "Holding mid, Fullback, Centerback",
   "dob": "2003-12-26",
   "hometown": "Overland Park, KS",
   "college": null,
   "height": null,
   "weight": null,
   "photo": null,
   "bio": ""
  },
  "abu-makamba": {
   "name": "Abu Makamba",
   "positions": "Striker/winger, Fullback",
   "dob": "2005-09-17",
   "hometown": "Kigoma, Tanzania",
   "college": "Avila",
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "",
   "collegeAlum": true
  },
  "alessandro-rubio": {
   "name": "Alessandro Rubio",
   "positions": "Fullback, Attacking mid",
   "dob": "2001-03-02",
   "hometown": "Mexico City, Mexico",
   "college": "Hastings College",
   "height": null,
   "weight": null,
   "photo": "img/players/alessandro-rubio.jpg",
   "bio": "",
   "photoPos": "55% 25%",
   "collegeAlum": true
  },
  "nasiru-banahene": {
   "name": "Nasiru Banahene",
   "positions": "Fullback, Holding mid",
   "dob": "2000-07-08",
   "hometown": "Accra, Ghana",
   "college": null,
   "height": "5-8",
   "weight": null,
   "photo": null,
   "bio": "",
   "prevClub": "FC Honka"
  },
  "daniel-varela": {
   "name": "Daniel Varela",
   "positions": "Attacking mid, Striker/winger",
   "dob": "2006-03-04",
   "hometown": "Independence, MO",
   "college": "William Jewell",
   "height": null,
   "weight": null,
   "photo": "img/players/daniel-varela.jpg",
   "bio": "",
   "photoPos": "26% 14%",
   "collegeAlum": false
  },
  "john-konde-osongo": {
   "name": "John Konde Osongo",
   "positions": "Centerback",
   "dob": "2002-11-09",
   "hometown": "Lusaka, Zambia",
   "college": "Metropolitan CC",
   "height": "6-3",
   "weight": 185,
   "photo": "img/players/john-konde-osongo.jpg",
   "bio": "",
   "photoPos": "38% 22%",
   "collegeAlum": false
  },
  "albert-kemeh": {
   "name": "Albert Kemeh",
   "positions": "Striker/winger, Fullback",
   "dob": "1999-11-09",
   "hometown": "Atlanta, GA",
   "college": "Lincoln (MO)",
   "height": "5-5",
   "weight": 145,
   "photo": "img/players/albert-kemeh.jpg",
   "bio": "",
   "photoPos": "38% 18%",
   "collegeAlum": true
  },
  "gael-perez": {
   "name": "Gael Perez",
   "positions": "Striker/winger, Attacking mid",
   "dob": "2002-12-02",
   "hometown": "Oak Grove, MO",
   "college": "Metropolitan CC",
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "",
   "collegeAlum": true
  },
  "jordan-roach": {
   "name": "Jordan Roach",
   "positions": "Attacking mid, Fullback, Holding mid",
   "dob": null,
   "hometown": "Kansas City, MO",
   "college": null,
   "height": null,
   "weight": null,
   "photo": null,
   "bio": ""
  },
  "scott-jarvis": {
   "name": "Scott Jarvis",
   "positions": "Striker/winger, Attacking mid",
   "dob": "2005-01-27",
   "hometown": "Liberty, MO",
   "college": null,
   "height": null,
   "weight": null,
   "photo": null,
   "bio": ""
  },
  "gleb-sharapov": {
   "name": "Gleb Sharapov",
   "positions": "Holding mid, Attacking mid",
   "dob": "2001-12-04",
   "hometown": "Krasnoyarsk, Russia",
   "college": "SMU",
   "height": "6-0",
   "weight": 185,
   "photo": "img/players/gleb-sharapov.jpg",
   "bio": "",
   "photoPos": "50% 25%",
   "collegeAlum": true
  },
  "derrick-carson": {
   "name": "Derrick Carson",
   "positions": "Fullback",
   "dob": "1991-11-16",
   "hometown": "Liberty, MO",
   "college": null,
   "height": "5-11",
   "weight": 175,
   "photo": null,
   "bio": "",
   "prevClub": "Sunflower State FC"
  },
  "mikey-delgadillo": {
   "name": "Mikey Delgadillo",
   "positions": "Striker/winger, Fullback",
   "dob": "2001-12-05",
   "hometown": "Kansas City, MO",
   "college": "Metropolitan CC",
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "",
   "collegeAlum": true
  },
  "samuel-atta-mensah": {
   "name": "Samuel Atta Mensah",
   "positions": "Attacking mid, Striker/winger",
   "dob": "1999-12-10",
   "hometown": "Tema, Ghana",
   "college": null,
   "height": "6-0",
   "weight": 165,
   "photo": null,
   "bio": "Played professionally in Uruguay with Colón before joining Fountain City. Missed the 2026 season through injury.",
   "prevClub": "Colón (Uruguay)"
  },
  "calvin-knust": {
   "name": "Calvin Knust",
   "positions": "Midfield",
   "dob": null,
   "hometown": null,
   "college": "Truman State",
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "",
   "collegeAlum": false
  },
  "harrison-ennis": {
   "name": "Harrison Ennis",
   "positions": "Goalkeeper",
   "dob": "2003-06-30",
   "hometown": "Fayetteville, AR",
   "college": "Avila",
   "height": "6-3",
   "weight": 195,
   "photo": "img/players/harrison-ennis.jpg",
   "bio": "",
   "photoPos": "64% 20%",
   "collegeAlum": true
  },
  "ethan-uhlrig": {
   "name": "Ethan Uhlrig",
   "positions": "Goalkeeper",
   "dob": "2005-10-03",
   "hometown": "Topeka, KS",
   "college": "St. Mary's",
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "",
   "collegeAlum": false
  },
  "geoffery-ferguson": {
   "name": "Geoffery Ferguson",
   "positions": "Fullback, Holding mid, Centerback",
   "dob": "1978-03-14",
   "hometown": "Dallas, TX",
   "college": null,
   "height": "5-9",
   "weight": 195,
   "photo": "img/players/geoffery-ferguson.jpg",
   "bio": "Player-coach and the club's first head coach. A Dallas native who played club soccer in Texas, winning Texas State Club Championships from 1990–1994, and has played in 12 countries across three continents. Honors include selection to the 2002 U.S. All Armed Forces team and the 2011 JTF Uruzgan Futsal Championship.",
   "photoPos": "45% 20%",
   "prevClub": "U.S. Army"
  },
  "gibson-hanke": {
   "name": "Gibson Hanke",
   "positions": "Striker/winger, Attacking mid",
   "dob": "2000-01-01",
   "hometown": "Kansas City, MO",
   "college": "Missouri (Club)",
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "",
   "collegeAlum": true
  },
  "nolan-mckeever": {
   "name": "Nolan McKeever",
   "positions": "Striker/winger",
   "dob": "2001-03-03",
   "hometown": "Albuquerque, NM",
   "college": null,
   "height": null,
   "weight": null,
   "photo": null,
   "bio": ""
  },
  "miguel-carrasquinho": {
   "name": "Miguel Carrasquinho",
   "positions": "Attacking mid, Striker/winger",
   "dob": "2004-07-12",
   "hometown": "Lisbon, Portugal",
   "college": "Northeastern State",
   "height": "5-11",
   "weight": 165,
   "photo": "img/players/miguel-carrasquinho.jpg",
   "bio": "",
   "photoPos": "40% 25%",
   "collegeAlum": false,
   "debut": "2026-05-09"
  },
  "amir-pazhoohi": {
   "name": "Amir Pazhoohi",
   "positions": "Winger",
   "dob": null,
   "hometown": null,
   "college": null,
   "height": null,
   "weight": null,
   "photo": "img/players/amir-pazhoohi.jpg",
   "bio": "",
   "photoPos": "38% 17%",
   "debut": "2026-05-09"
  },
  "alex-drambour": {
   "name": "Alex Drambour",
   "positions": "Goalkeeper",
   "dob": "1989-11-12",
   "hometown": "Kansas City, MO",
   "college": "McPherson CC",
   "height": null,
   "weight": null,
   "photo": "img/players/alex-drambour.jpg",
   "bio": "",
   "photoPos": "62% 18%",
   "collegeAlum": true
  },
  "robby-schleichardt": {
   "name": "Robby Schleichardt",
   "positions": "Goalkeeper",
   "dob": "2008-02-12",
   "hometown": "Kansas City, MO",
   "college": "Benedictine",
   "height": null,
   "weight": null,
   "photo": "img/players/robby-schleichardt.jpg",
   "bio": "",
   "photoPos": "56% 20%",
   "collegeAlum": false,
   "kitName": "Swank"
  },
  "gabe-porras": {
   "name": "Gabe Porras",
   "positions": "",
   "dob": null,
   "hometown": null,
   "college": null,
   "height": null,
   "weight": null,
   "photo": null,
   "bio": "Appeared in Week 2 at Dodge City before being traded to Emporia FC."
  }
 },
 "rosters": {
  "2027": [
   {
    "id": "kaleb-fannin",
    "num": 10,
    "tag": "Re-signed",
    "announced": false
   },
   {
    "id": "alessandro-rubio",
    "num": 19,
    "tag": "Re-signed",
    "announced": false
   }
  ],
  "2026": [
   {
    "id": "ricky-lopata-iii",
    "num": 2
   },
   {
    "id": "frank-robinson",
    "num": 3
   },
   {
    "id": "chase-ferguson",
    "num": 4
   },
   {
    "id": "kelvin-osei",
    "num": 5
   },
   {
    "id": "indigo-comfort",
    "num": 6
   },
   {
    "id": "nico-rivera",
    "num": 7
   },
   {
    "id": "ocean-comfort",
    "num": 8
   },
   {
    "id": "jarod-glover",
    "num": 9
   },
   {
    "id": "kaleb-fannin",
    "num": 10
   },
   {
    "id": "chris-fannin",
    "num": 11
   },
   {
    "id": "jake-farmer",
    "num": 13
   },
   {
    "id": "cody-bland",
    "num": 14
   },
   {
    "id": "patrick-musore",
    "num": 15
   },
   {
    "id": "stephen-hodes-iii",
    "num": 16
   },
   {
    "id": "abu-makamba",
    "num": 17
   },
   {
    "id": "alessandro-rubio",
    "num": 19
   },
   {
    "id": "nasiru-banahene",
    "num": 20
   },
   {
    "id": "daniel-varela",
    "num": 21
   },
   {
    "id": "john-konde-osongo",
    "num": 22
   },
   {
    "id": "albert-kemeh",
    "num": 23
   },
   {
    "id": "gael-perez",
    "num": 25
   },
   {
    "id": "jordan-roach",
    "num": 26
   },
   {
    "id": "scott-jarvis",
    "num": 27
   },
   {
    "id": "gleb-sharapov",
    "num": 28
   },
   {
    "id": "derrick-carson",
    "num": 29
   },
   {
    "id": "mikey-delgadillo",
    "num": 30
   },
   {
    "id": "calvin-knust",
    "num": 32
   },
   {
    "id": "samuel-atta-mensah",
    "num": 32
   },
   {
    "id": "ethan-uhlrig",
    "num": 34
   },
   {
    "id": "harrison-ennis",
    "num": 34
   },
   {
    "id": "geoffery-ferguson",
    "num": 47
   },
   {
    "id": "gibson-hanke",
    "num": 51
   },
   {
    "id": "nolan-mckeever",
    "num": 77
   },
   {
    "id": "miguel-carrasquinho",
    "num": 79
   },
   {
    "id": "amir-pazhoohi",
    "num": 80
   },
   {
    "id": "alex-drambour",
    "num": 98
   },
   {
    "id": "robby-schleichardt",
    "num": 99
   },
   {
    "id": "gabe-porras",
    "num": "",
    "tag": "Traded to Emporia FC"
   }
  ]
 },
 "stats": {
  "2026": {
   "regular": [
    {
     "id": "ricky-lopata-iii",
     "gp": 6,
     "gs": 6,
     "min": 496,
     "g": 0,
     "a": 1,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "frank-robinson",
     "gp": 3,
     "gs": 3,
     "min": 165,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "chase-ferguson",
     "gp": 1,
     "gs": 1,
     "min": 56,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "kelvin-osei",
     "gp": 9,
     "gs": 9,
     "min": 703,
     "g": 0,
     "a": 0,
     "yc": 2,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 3,
     "sot": 1
    },
    {
     "id": "indigo-comfort",
     "gp": 8,
     "gs": 2,
     "min": 257,
     "g": 0,
     "a": 2,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "nico-rivera",
     "gp": 8,
     "gs": 8,
     "min": 667,
     "g": 1,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 4,
     "sot": 1
    },
    {
     "id": "ocean-comfort",
     "gp": 8,
     "gs": 6,
     "min": 529,
     "g": 1,
     "a": 3,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 2,
     "sot": 2
    },
    {
     "id": "jarod-glover",
     "gp": 6,
     "gs": 6,
     "min": 424,
     "g": 2,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "kaleb-fannin",
     "gp": 9,
     "gs": 9,
     "min": 678,
     "g": 6,
     "a": 4,
     "yc": 1,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 9,
     "sot": 5
    },
    {
     "id": "chris-fannin",
     "gp": 3,
     "gs": 1,
     "min": 170,
     "g": 1,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 1,
     "sot": 1
    },
    {
     "id": "jake-farmer",
     "gp": 3,
     "gs": 2,
     "min": 190,
     "g": 0,
     "a": 0,
     "yc": 1,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "cody-bland",
     "gp": 3,
     "gs": 3,
     "min": 227,
     "g": 3,
     "a": 0,
     "yc": 1,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 5,
     "sot": 2
    },
    {
     "id": "patrick-musore",
     "gp": 5,
     "gs": 4,
     "min": 307,
     "g": 0,
     "a": 0,
     "yc": 1,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 1,
     "sot": 0
    },
    {
     "id": "stephen-hodes-iii",
     "gp": 2,
     "gs": 1,
     "min": 124,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "abu-makamba",
     "gp": 1,
     "gs": 1,
     "min": 70,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "alessandro-rubio",
     "gp": 9,
     "gs": 9,
     "min": 604,
     "g": 5,
     "a": 4,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 4,
     "sot": 0
    },
    {
     "id": "nasiru-banahene",
     "gp": 1,
     "gs": 1,
     "min": 10,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "daniel-varela",
     "gp": 8,
     "gs": 3,
     "min": 319,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 1,
     "sot": 0
    },
    {
     "id": "john-konde-osongo",
     "gp": 10,
     "gs": 10,
     "min": 902,
     "g": 0,
     "a": 1,
     "yc": 2,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 2,
     "sot": 0
    },
    {
     "id": "albert-kemeh",
     "gp": 8,
     "gs": 6,
     "min": 519,
     "g": 0,
     "a": 1,
     "yc": 1,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 2,
     "sot": 1
    },
    {
     "id": "harrison-ennis",
     "gp": 6,
     "gs": 6,
     "min": 502,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 14,
     "cs": 1,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "alex-drambour",
     "gp": 2,
     "gs": 1,
     "min": 57,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "gael-perez",
     "gp": 1,
     "gs": 0,
     "min": 20,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "jordan-roach",
     "gp": 5,
     "gs": 1,
     "min": 138,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "scott-jarvis",
     "gp": 2,
     "gs": 1,
     "min": 69,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 1,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "gleb-sharapov",
     "gp": 3,
     "gs": 1,
     "min": 106,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "derrick-carson",
     "gp": 2,
     "gs": 1,
     "min": 72,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "mikey-delgadillo",
     "gp": 1,
     "gs": 0,
     "min": 20,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "calvin-knust",
     "gp": 4,
     "gs": 3,
     "min": 186,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "geoffery-ferguson",
     "gp": 2,
     "gs": 0,
     "min": 25,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "gibson-hanke",
     "gp": 4,
     "gs": 0,
     "min": 120,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "miguel-carrasquinho",
     "gp": 6,
     "gs": 5,
     "min": 406,
     "g": 3,
     "a": 3,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 3,
     "sot": 3
    },
    {
     "id": "amir-pazhoohi",
     "gp": 6,
     "gs": 2,
     "min": 206,
     "g": 1,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 2,
     "sot": 1
    },
    {
     "id": "robby-schleichardt",
     "gp": 2,
     "gs": 2,
     "min": 168,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 4,
     "cs": 1,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "ethan-uhlrig",
     "gp": 3,
     "gs": 2,
     "min": 165,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    },
    {
     "id": "gabe-porras",
     "gp": 1,
     "gs": 0,
     "min": 33,
     "g": 0,
     "a": 0,
     "yc": 0,
     "rc": 0,
     "sv": 0,
     "cs": 0,
     "sh": 0,
     "sot": 0
    }
   ],
   "playoffs": []
  }
 },
 "matches": {
  "2027": [],
  "2026": [
   {
    "week": 1,
    "motm": "alessandro-rubio",
    "date": "2026-04-12",
    "time": "4:00 PM",
    "opponent": "Athletic Wichita",
    "home": true,
    "venue": "St. Pius X High School",
    "gf": 2,
    "ga": 0,
    "goals": [
     {
      "id": "jarod-glover",
      "min": 9,
      "assist": "alessandro-rubio",
      "gw": true
     },
     {
      "id": "cody-bland",
      "min": 55,
      "assist": "alessandro-rubio"
     }
    ],
    "formation": "4-3-3",
    "starters": [
     {
      "id": "harrison-ennis",
      "pos": "GK",
      "min": 90
     },
     {
      "id": "ricky-lopata-iii",
      "pos": "LB",
      "min": 90
     },
     {
      "id": "chase-ferguson",
      "pos": "CB",
      "min": 56,
      "off": 56
     },
     {
      "id": "john-konde-osongo",
      "pos": "CB",
      "min": 90
     },
     {
      "id": "nico-rivera",
      "pos": "RB",
      "min": 80,
      "off": 80
     },
     {
      "id": "kelvin-osei",
      "pos": "CDM",
      "min": 90
     },
     {
      "id": "kaleb-fannin",
      "pos": "CM",
      "min": 80,
      "off": 80
     },
     {
      "id": "alessandro-rubio",
      "pos": "CM",
      "min": 70,
      "off": 70
     },
     {
      "id": "albert-kemeh",
      "pos": "LW",
      "min": 90,
      "capt": true
     },
     {
      "id": "cody-bland",
      "pos": "ST",
      "min": 90
     },
     {
      "id": "jarod-glover",
      "pos": "RW",
      "min": 75,
      "off": 75
     }
    ],
    "subs": [
     {
      "id": "stephen-hodes-iii",
      "on": 56,
      "min": 34,
      "forId": "chase-ferguson"
     },
     {
      "id": "chris-fannin",
      "on": 70,
      "min": 20,
      "forId": "alessandro-rubio"
     },
     {
      "id": "scott-jarvis",
      "on": 75,
      "min": 15,
      "forId": "jarod-glover"
     },
     {
      "id": "daniel-varela",
      "on": 80,
      "min": 10,
      "forId": "kaleb-fannin"
     },
     {
      "id": "gibson-hanke",
      "on": 80,
      "min": 10,
      "forId": "nico-rivera"
     }
    ],
    "unused": [
     "ocean-comfort",
     "indigo-comfort",
     "alex-drambour"
    ],
    "yellows": [
     {
      "id": "cody-bland",
      "min": 39
     }
    ],
    "saves": {
     "harrison-ennis": 4
    },
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 2,
    "motm": "john-konde-osongo",
    "date": "2026-04-18",
    "time": "5:00 PM",
    "opponent": "Dodge City Toros",
    "home": false,
    "venue": "Dodge City High School",
    "gf": 0,
    "ga": 5,
    "goals": [],
    "formation": "4-4-1-1",
    "starters": [
     {
      "id": "harrison-ennis",
      "pos": "GK",
      "min": 90
     },
     {
      "id": "ricky-lopata-iii",
      "pos": "LB",
      "min": 90
     },
     {
      "id": "stephen-hodes-iii",
      "pos": "CB",
      "min": 90
     },
     {
      "id": "john-konde-osongo",
      "pos": "CB",
      "min": 90
     },
     {
      "id": "albert-kemeh",
      "pos": "RB",
      "min": 90,
      "capt": true
     },
     {
      "id": "abu-makamba",
      "pos": "LM",
      "min": 57,
      "off": 57
     },
     {
      "id": "kelvin-osei",
      "pos": "CM",
      "min": 90
     },
     {
      "id": "jordan-roach",
      "pos": "CM",
      "min": 68,
      "off": 68
     },
     {
      "id": "indigo-comfort",
      "pos": "RM",
      "min": 90
     },
     {
      "id": "gleb-sharapov",
      "pos": "CAM",
      "min": 68,
      "off": 68
     },
     {
      "id": "patrick-musore",
      "pos": "ST",
      "min": 68,
      "off": 68
     }
    ],
    "subs": [
     {
      "id": "gabe-porras",
      "pos": "LM",
      "on": 57,
      "min": 33,
      "forId": "abu-makamba"
     },
     {
      "id": "mikey-delgadillo",
      "pos": "RW",
      "on": 68,
      "min": 22,
      "forId": "jordan-roach",
      "note": "Delgadillo to RW, Comfort to CAM"
     },
     {
      "id": "gael-perez",
      "pos": "CM",
      "on": 68,
      "min": 22,
      "forId": "gleb-sharapov",
      "note": "Perez to CM"
     },
     {
      "id": "geoffery-ferguson",
      "pos": "ST",
      "on": 68,
      "min": 22,
      "forId": "patrick-musore"
     }
    ],
    "unused": [
     "alex-drambour"
    ],
    "oppGoals": [
     {
      "min": 27
     },
     {
      "min": 34
     },
     {
      "min": 50
     },
     {
      "min": 85
     },
     {
      "min": 90,
      "pk": true
     }
    ],
    "yellows": [
     {
      "id": "albert-kemeh",
      "min": 89
     }
    ],
    "saves": {
     "harrison-ennis": 7
    },
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 3,
    "motm": "harrison-ennis",
    "date": "2026-04-26",
    "time": "6:00 PM",
    "opponent": "Chivas Kansas",
    "home": true,
    "venue": "St. Pius X High School",
    "gf": 0,
    "ga": 1,
    "goals": [],
    "length": 70,
    "note": "Match called after 70 minutes due to lightning.",
    "formation": "4-3-3",
    "starters": [
     {
      "id": "harrison-ennis",
      "pos": "GK",
      "min": 70
     },
     {
      "id": "derrick-carson",
      "pos": "LB",
      "min": 60,
      "off": 60
     },
     {
      "id": "nasiru-banahene",
      "pos": "CB",
      "min": 10,
      "off": 10
     },
     {
      "id": "john-konde-osongo",
      "pos": "CB",
      "min": 70
     },
     {
      "id": "nico-rivera",
      "pos": "RB",
      "min": 70
     },
     {
      "id": "kelvin-osei",
      "pos": "CDM",
      "min": 70
     },
     {
      "id": "alessandro-rubio",
      "pos": "CM",
      "min": 70
     },
     {
      "id": "kaleb-fannin",
      "pos": "CM",
      "min": 70
     },
     {
      "id": "scott-jarvis",
      "pos": "LW",
      "min": 53
     },
     {
      "id": "cody-bland",
      "pos": "ST",
      "min": 70
     },
     {
      "id": "albert-kemeh",
      "pos": "RW",
      "min": 70,
      "capt": true
     }
    ],
    "subs": [
     {
      "id": "chris-fannin",
      "pos": "CDM",
      "on": 10,
      "min": 60,
      "forId": "nasiru-banahene",
      "note": "Banahene off injured, Osei to CB"
     },
     {
      "id": "ocean-comfort",
      "pos": "CM",
      "on": 60,
      "min": 10,
      "forId": "derrick-carson",
      "note": "Comfort into midfield, back three after the red card"
     }
    ],
    "unused": [
     "daniel-varela",
     "robby-schleichardt",
     "gleb-sharapov"
    ],
    "oppGoals": [
     {
      "min": 45,
      "stoppage": 1,
      "by": "Daniel Malhue",
      "pk": true
     }
    ],
    "reds": [
     {
      "id": "scott-jarvis",
      "min": 53
     }
    ],
    "staffCards": [
     {
      "id": "geoffery-ferguson",
      "role": "Head Coach",
      "min": 63,
      "c": "y"
     },
     {
      "id": "alex-drambour",
      "role": "Assistant Coach",
      "min": 63,
      "c": "y"
     }
    ],
    "saves": {
     "harrison-ennis": 3
    },
    "teamStats": {
     "poss": [
      41,
      59
     ],
     "shots": [
      7,
      9
     ],
     "sot": [
      4,
      4
     ],
     "saves": [
      3,
      4
     ],
     "corners": [
      1,
      5
     ],
     "fouls": [
      9,
      9
     ],
     "yc": [
      2,
      2
     ],
     "rc": [
      1,
      0
     ]
    },
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 4,
    "motm": "chris-fannin",
    "date": "2026-05-03",
    "time": "4:00 PM",
    "opponent": "Sporting Wichita",
    "home": false,
    "venue": "Butler Community College",
    "gf": 2,
    "ga": 1,
    "goals": [
     {
      "id": "ocean-comfort",
      "min": 47,
      "pk": true
     },
     {
      "id": "chris-fannin",
      "min": 55,
      "assist": "indigo-comfort",
      "gw": true
     }
    ],
    "formation": "4-3-3",
    "starters": [
     {
      "id": "robby-schleichardt",
      "pos": "GK",
      "min": 90
     },
     {
      "id": "albert-kemeh",
      "pos": "LB",
      "min": 90,
      "capt": true
     },
     {
      "id": "patrick-musore",
      "pos": "CB",
      "min": 90
     },
     {
      "id": "john-konde-osongo",
      "pos": "CB",
      "min": 90
     },
     {
      "id": "nico-rivera",
      "pos": "RB",
      "min": 90
     },
     {
      "id": "kelvin-osei",
      "pos": "CDM",
      "min": 81,
      "off": 81
     },
     {
      "id": "chris-fannin",
      "pos": "CM",
      "min": 90
     },
     {
      "id": "ocean-comfort",
      "pos": "CM",
      "min": 90
     },
     {
      "id": "daniel-varela",
      "pos": "LW",
      "min": 68,
      "off": 68
     },
     {
      "id": "kaleb-fannin",
      "pos": "ST",
      "min": 90
     },
     {
      "id": "indigo-comfort",
      "pos": "RW",
      "min": 68,
      "off": 68
     }
    ],
    "subs": [
     {
      "id": "jordan-roach",
      "pos": "RW",
      "on": 68,
      "min": 22,
      "forId": "indigo-comfort"
     },
     {
      "id": "gleb-sharapov",
      "pos": "CM",
      "on": 68,
      "min": 22,
      "forId": "daniel-varela",
      "note": "Sharapov to CM, Chris Fannin to LW"
     },
     {
      "id": "geoffery-ferguson",
      "pos": "ST",
      "on": 81,
      "min": 9,
      "forId": "kelvin-osei",
      "note": "Ferguson to ST, Kaleb Fannin to CM"
     }
    ],
    "unused": [
     "alex-drambour"
    ],
    "oppGoals": [
     {
      "min": 15,
      "by": "#10",
      "pk": true
     }
    ],
    "yellows": [
     {
      "id": "patrick-musore",
      "min": 31
     }
    ],
    "saves": {
     "robby-schleichardt": 2
    },
    "playerStats": {
     "chris-fannin": {
      "sh": 1,
      "sot": 1
     },
     "ocean-comfort": {
      "sh": 1,
      "sot": 1
     },
     "kaleb-fannin": {
      "sh": 3,
      "sot": 2
     },
     "nico-rivera": {
      "sh": 3,
      "sot": 1
     },
     "kelvin-osei": {
      "sh": 2,
      "sot": 1
     },
     "albert-kemeh": {
      "sh": 2,
      "sot": 1
     },
     "john-konde-osongo": {
      "sh": 1,
      "sot": 0
     }
    },
    "teamStats": {
     "poss": [
      60,
      40
     ],
     "shots": [
      13,
      7
     ],
     "sot": [
      7,
      3
     ],
     "saves": [
      2,
      5
     ],
     "corners": [
      3,
      2
     ],
     "fouls": [
      9,
      20
     ],
     "off": [
      2,
      5
     ],
     "yc": [
      1,
      2
     ],
     "rc": [
      0,
      0
     ]
    },
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 5,
    "date": "2026-05-09",
    "time": null,
    "opponent": "KC Legends",
    "home": true,
    "venue": "St. Pius X High School",
    "gf": 4,
    "ga": 1,
    "goals": [
     {
      "id": "cody-bland",
      "min": 62,
      "assist": "alessandro-rubio"
     },
     {
      "id": "cody-bland",
      "min": 66,
      "assist": "alessandro-rubio",
      "gw": true
     },
     {
      "id": "miguel-carrasquinho",
      "min": 76,
      "assist": "ricky-lopata-iii"
     },
     {
      "id": "kaleb-fannin",
      "min": 88
     }
    ],
    "oppGoals": [
     {
      "min": 81,
      "by": "DJ Gates",
      "assist": "Dom Alvarado"
     }
    ],
    "motm": "cody-bland",
    "formation": "4-3-3",
    "starters": [
     {
      "id": "robby-schleichardt",
      "pos": "GK",
      "min": 78,
      "off": 78
     },
     {
      "id": "nico-rivera",
      "pos": "LB",
      "min": 90
     },
     {
      "id": "patrick-musore",
      "pos": "CB",
      "min": 90
     },
     {
      "id": "john-konde-osongo",
      "pos": "CB",
      "min": 90
     },
     {
      "id": "ricky-lopata-iii",
      "pos": "RB",
      "min": 90
     },
     {
      "id": "kelvin-osei",
      "pos": "CDM",
      "min": 90
     },
     {
      "id": "kaleb-fannin",
      "pos": "CM",
      "min": 90
     },
     {
      "id": "ocean-comfort",
      "pos": "CM",
      "min": 67,
      "off": 67
     },
     {
      "id": "alessandro-rubio",
      "pos": "LW",
      "min": 75,
      "off": 75,
      "capt": true
     },
     {
      "id": "cody-bland",
      "pos": "ST",
      "min": 67,
      "off": 67
     },
     {
      "id": "amir-pazhoohi",
      "pos": "RW",
      "min": 75,
      "off": 75,
      "num": 12
     }
    ],
    "subs": [
     {
      "id": "miguel-carrasquinho",
      "pos": "ST",
      "on": 67,
      "min": 23,
      "forId": "cody-bland"
     },
     {
      "id": "daniel-varela",
      "pos": "CM",
      "on": 67,
      "min": 23,
      "forId": "ocean-comfort"
     },
     {
      "id": "indigo-comfort",
      "pos": "RW",
      "on": 75,
      "min": 15,
      "forId": "amir-pazhoohi"
     },
     {
      "id": "gibson-hanke",
      "pos": "LW",
      "on": 75,
      "min": 15,
      "forId": "alessandro-rubio"
     },
     {
      "id": "alex-drambour",
      "pos": "GK",
      "on": 78,
      "min": 12,
      "forId": "robby-schleichardt"
     }
    ],
    "unused": [
     "stephen-hodes-iii",
     "chris-fannin",
     "frank-robinson",
     "derrick-carson"
    ],
    "saves": {
     "robby-schleichardt": 2,
     "alex-drambour": 0
    },
    "playerStats": {
     "cody-bland": {
      "sh": 5,
      "sot": 2
     },
     "kaleb-fannin": {
      "sh": 6,
      "sot": 3
     },
     "miguel-carrasquinho": {
      "sh": 3,
      "sot": 3
     },
     "alessandro-rubio": {
      "sh": 4,
      "sot": 0
     },
     "amir-pazhoohi": {
      "sh": 2,
      "sot": 1
     },
     "ocean-comfort": {
      "sh": 1,
      "sot": 1
     },
     "john-konde-osongo": {
      "sh": 1,
      "sot": 0
     },
     "patrick-musore": {
      "sh": 1,
      "sot": 0
     },
     "nico-rivera": {
      "sh": 1,
      "sot": 0
     },
     "kelvin-osei": {
      "sh": 1,
      "sot": 0
     },
     "daniel-varela": {
      "sh": 1,
      "sot": 0
     }
    },
    "teamStats": {
     "poss": [
      55,
      45
     ],
     "shots": [
      26,
      9
     ],
     "sot": [
      10,
      3
     ],
     "saves": [
      2,
      6
     ],
     "corners": [
      9,
      6
     ],
     "fouls": [
      10,
      11
     ],
     "off": [
      3,
      1
     ],
     "yc": [
      0,
      1
     ],
     "rc": [
      0,
      0
     ]
    },
    "note": "Cody Bland named Most Outstanding Player. Amir Pazhoohi and Miguel Carrasquinho made their debuts.",
    "recap": "https://www.fountaincityathletic.com/post/fountain-city-athletic-dominates-kc-legends-in-local-derby-victory-4-1-recap",
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 6,
    "motm": "amir-pazhoohi",
    "date": "2026-05-16",
    "time": "7:00 PM",
    "opponent": "Al Madinah",
    "home": false,
    "venue": "Wichita Collegiate",
    "gf": 1,
    "ga": 4,
    "goals": [
     {
      "id": "amir-pazhoohi"
     }
    ],
    "note": "Suspended before the 70th minute; the second half was completed on June 13 at Lee's Summit West, before the Week 10 rematch (115 minutes total).",
    "makeupXI": [
     "ethan-uhlrig",
     "kaleb-fannin",
     "jarod-glover",
     "alessandro-rubio",
     "miguel-carrasquinho",
     "calvin-knust",
     "ocean-comfort",
     "kelvin-osei",
     "john-konde-osongo",
     "amir-pazhoohi",
     "nico-rivera"
    ],
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 7,
    "motm": "alessandro-rubio",
    "date": "2026-05-23",
    "time": null,
    "opponent": "Ryogoku",
    "home": false,
    "venue": "9th & Van Brunt",
    "gf": 4,
    "ga": 1,
    "goals": [
     {
      "id": "alessandro-rubio"
     },
     {
      "id": "alessandro-rubio"
     },
     {
      "id": "kaleb-fannin"
     },
     {
      "id": "jarod-glover"
     }
    ],
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 8,
    "motm": "alessandro-rubio",
    "date": "2026-05-27",
    "time": null,
    "opponent": "Emporia FC",
    "home": false,
    "venue": "Emporia Middle School",
    "gf": 5,
    "ga": 4,
    "note": "Led 5-2 late before Emporia scored twice in the closing minutes.",
    "goals": [
     {
      "id": "alessandro-rubio"
     },
     {
      "id": "alessandro-rubio"
     },
     {
      "id": "alessandro-rubio"
     },
     {
      "id": "kaleb-fannin"
     },
     {
      "id": "miguel-carrasquinho"
     }
    ],
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 9,
    "motm": "miguel-carrasquinho",
    "date": "2026-05-30",
    "time": null,
    "opponent": "CKU",
    "home": true,
    "venue": "St. Pius X High School",
    "gf": 2,
    "ga": 1,
    "goals": [
     {
      "id": "nico-rivera",
      "pk": true
     },
     {
      "id": "miguel-carrasquinho",
      "pk": true
     }
    ],
    "note": "CKU, unbeaten coming in, had four red cards (three players and a coach).",
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "week": 10,
    "motm": "kaleb-fannin",
    "date": "2026-06-13",
    "time": null,
    "opponent": "Al Madinah",
    "home": true,
    "venue": "Lee's Summit West High School",
    "gf": 3,
    "ga": 2,
    "goals": [
     {
      "id": "kaleb-fannin"
     },
     {
      "id": "kaleb-fannin"
     },
     {
      "id": "kaleb-fannin"
     }
    ],
    "recap": "https://www.fountaincityathletic.com/post/recap-of-recent-matches-rollercoaster-performance-leading-to-playoff-seed-dilemma",
    "phase": "regular",
    "comp": "UPSL"
   },
   {
    "phase": "playoffs",
    "round": "First Round",
    "bye": true,
    "date": null,
    "opponent": null,
    "comp": "UPSL",
    "goals": []
   },
   {
    "phase": "playoffs",
    "round": "Conference Semifinal",
    "date": "2026-06-21",
    "time": "4:00 PM",
    "opponent": "CKU",
    "home": true,
    "venue": "Lee's Summit West High School",
    "gf": 2,
    "ga": 7,
    "goals": [],
    "comp": "UPSL"
   }
  ]
 }
};
