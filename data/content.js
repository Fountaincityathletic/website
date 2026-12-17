/* =====================================================================
   FOUNTAIN CITY ATHLETIC — SITE CONTENT (news, partners, links)
   Edit here; every page updates.
   ===================================================================== */
window.FCA_SITE = {
  // Fan Rewards backend (public values; safe to ship in the site)
  supabase: { url: "https://ehnihuqihwlpwzxbwppo.supabase.co", anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVobmlodXFpaHdscHd6eGJ3cHBvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMzcyMzMsImV4cCI6MjExMTcxMzIzM30.SKFH99UU4vO4JVSJ0Z-5d8mYEe5yKYS6rqqkIYRbIPM" },
  github: "fountaincityathletic",

  links: {
    tickets: "https://speakeasygo.com/fountain-city-athletic?vid=VN-6bed",   // ticketing must happen on SpeakEasy
    store: "https://fountaincityathleticshop.printful.me/",                  // Printful Quick Store
    donate: "https://www.zeffy.com/en-US/donation-form/fountain-city-athletic-foundation",          // paste your Zeffy donation link here
    foundersPay: null,     // paste your Stripe Payment Link here (e.g. https://buy.stripe.com/...)
    venmo: null,           // optional: your Venmo business handle, e.g. "@FountainCityAthletic"
    academyInterest: "https://forms.gle/GWsBRL8j2BzVSXX58",
    u19Interest: null,
    newsletter: null,      // paste your Mailchimp/Beehiiv form "action" URL here; until then signups open an email
    heroVideo: null,       // e.g. "video/cody-bland-flip.mp4" (short, silent, under ~8 MB)     // paste the U19 ID camp signup link here
    email: "info@fountaincityathletic.com",
    instagram: "https://www.instagram.com/fountaincityathletic/",
    youtube: "https://www.youtube.com/@FountainCityAthletic-kc",
    tiktok: "https://www.tiktok.com/@fountaincityathletic",
    league: "https://www.apslsoccer.com/",
    registration: null,       // Google Form share link for player registration + waiver
    tryout: { name: "APSL First Team Tryout", date: "Saturday, December 19 · 2:30 PM", location: "Paragon Star, Lee's Summit",
              price: "$15 early bird through Dec 4 · $25 through Dec 16", link: "https://www.zeffy.com/en-US/ticketing/upsl-tryout-saturday-dec-19-230-pm-paragon-star" },
    registrationFee: null     // payment link for the registration fee
  },

  /* FOUNDERS — 100 founding memberships, $500 each (supporter membership, no ownership). Add each new Founder in order. */
  founders: {
    total: 100, price: 500,
    members: [ { name: "Brad Bland" } ]
  },

  /* HISTORY TIMELINE — oldest first. big:true highlights a milestone. */
  history: [
    { date: "2025", title: "The club is founded", big: true, img: "img/crest.png",
      text: "Fountain City Athletic is founded in Kansas City with one vision: a club that belongs to the City of Fountains. The crest celebrates Kansas City landmarks and the fountains that give the city its name." },
    { date: "2025", title: "Joining the UPSL",
      text: "The club enters the UPSL Midwest South for its inaugural 2026 spring season." },
    { date: "Apr 12, 2026", title: "First match, first win, first goal", big: true, img: "img/players/jarod-glover.jpg",
      text: "Fountain City beats Athletic Wichita 2–0 at St. Pius X. Jarod Glover scores the first goal in club history, and Cody Bland adds the second.", link: "match.html?s=2026&m=w1", linkText: "Box score" },
    { date: "May 9, 2026", title: "Winning the Kansas City derby", img: "img/players/cody-bland.jpg",
      text: "A 4–1 win over KC Legends. Cody Bland scores twice and is named Most Outstanding Player, while Amir Pazhoohi and Miguel Carrasquinho make their debuts.", link: "article.html?id=kc-legends-recap", linkText: "Read the recap" },
    { date: "May 27, 2026", title: "The club's first hat trick", img: "img/players/alessandro-rubio.jpg",
      text: "Alessandro Rubio scores three in a 5–4 thriller at Emporia FC.", link: "match.html?s=2026&m=w8", linkText: "Box score" },
    { date: "May 30, 2026", title: "Taking down the unbeaten", 
      text: "A 2–1 home win over previously unbeaten Central Kansas United.", link: "match.html?s=2026&m=w9", linkText: "Box score" },
    { date: "Jun 13, 2026", title: "A Fannin hat trick seals second place", big: true, img: "img/players/kaleb-fannin.jpg",
      text: "Kaleb Fannin scores three against Al Madinah. Fountain City finishes the regular season 7-0-3, 2nd in the Midwest South, with a first-round playoff bye.", link: "standings.html?season=2026", linkText: "Final standings" },
    { date: "2026 Playoffs", title: "Conference semifinal",
      text: "The inaugural season ends in the conference semifinal against eventual champions Central Kansas United.", link: "standings.html?season=2026#bracket", linkText: "Playoff bracket" },
    { date: "Dec 15, 2026", title: "Joining the APSL", big: true,
      text: "Fountain City Athletic leaves the UPSL to join the American Premier Soccer League as part of its expansion into the Midwest, beginning play in the APSL Midwest in spring 2027.", link: "https://www.apslsoccer.com/", linkText: "About the APSL" },
    { date: "2027", title: "The next chapter",
      text: "Signings, schedule and new youth programs to be announced. The story continues.", link: "roster.html", linkText: "2027 roster" }
  ],

  /* CAMPS — add dates/links as they're set. status: "open" | "soon" | "full" */
  camps: [
    { name: "High School ID Camp", ages: "High School", status: "open", date: "Sat, Dec 19 · 12:00 PM", location: "Paragon Star, Lee's Summit", price: "$30 early bird thru Dec 4 · $40 thru Dec 16", link: "https://www.zeffy.com/en-US/ticketing/high-school-id-camp-saturday-dec-19-1200-pm-paragon-star",
      blurb: "Train with Fountain City's first team players and coaches in front of local college coaches." },
    { name: "Pre-Academy Summer League", ages: "Youth", status: "soon", date: null, location: null, price: null, link: null,
      blurb: "Weekly summer games built on fundamentals, fun and a love for the game." },
    { name: "Goalkeeper Training", ages: "GK", status: "soon", date: null, location: null, price: null, link: null,
      blurb: "Position-specific goalkeeper sessions led by Fountain City keeper Robby Schleichardt." },
    { name: "Youth Skills Camp", ages: "Youth", status: "soon", date: null, location: null, price: null, link: null,
      blurb: "Small-group training sessions with Fountain City players and coaches." }
  ],

  /* Photos shown in the homepage Instagram strip (swap for a live feed widget later) */
  instagramPhotos: ["img/team-huddle-derby.jpg","img/gallery-miguel-celebration.jpg","img/gallery-rubio-captain.jpg","img/players/robby-schleichardt.jpg","img/kit/reveal-mural.jpg","img/players/kaleb-fannin.jpg","img/kit/reveal-firetruck.jpg","img/players/jarod-glover.jpg","img/team-huddle.jpg","img/kit/reveal-eagle-sit.jpg"],

  loyalty: {
    live: false,   // false = 'Coming soon': no sign-up, no profiles. Flip to true once Supabase accounts are wired up.
    joinUrl: null,            // signup form link when ready; until then the join form emails the club
    perDollar: 20,            // 20 points = $1 off
    earn: [
      { pts: "1", unit: "per $1", what: "Every dollar spent on merch and tickets" },
      { pts: "+20", unit: "per ticket", what: "Buy a match ticket" },
      { pts: "+25", unit: "per camp", what: "Attend a Fountain City camp or clinic" },
      { pts: "+10", unit: "each", what: "Follow us on Instagram, TikTok and YouTube" },
      { pts: "+100", unit: "yearly", what: "Your birthday" },
      { pts: "+1000", unit: "one time", what: "Become a Founder" }
    ],
    // Players / staff who get the affiliate dashboard. Add one line per email.
    // code = their personal promo code for tickets & merch. The sample line is for the preview; replace it.
    affiliates: [
      { email: "player@example.com", playerId: "cody-bland", code: "BLAND",
        // sample numbers so the preview chart has something to draw; real numbers come from the store/ticket systems
        monthly: [ { m: "2027-02", uses: 4, sales: 118, profit: 41 }, { m: "2027-03", uses: 9, sales: 265, profit: 96 }, { m: "2027-04", uses: 14, sales: 402, profit: 151 },
                   { m: "2027-05", uses: 11, sales: 331, profit: 118 }, { m: "2027-06", uses: 17, sales: 498, profit: 184 }, { m: "2027-07", uses: 8, sales: 214, profit: 77 } ] }
    ],
    program: {
      // player's share of GROSS PROFIT on orders with their code. Move up when EITHER threshold is hit.
      // tickets and merch are separate checkouts, so each counts as its own code use.
      tiers: [
        { rate: 0.05 },
        { rate: 0.07, earned: 100, uses: 100 },
        { rate: 0.10, earned: 250, uses: 300 }
      ],
      codeDiscountPct: 0.05,      // fans get this off with a player code
      playerShopPct: 0.15,        // players' own discount on shop items
      maxDiscountPct: 0.20,       // discounts only stack up to 20% of what the fan is paying
      maxDiscountUsd: null,       // no dollar cap; the percent cap scales with the order
      maxPointsUsdPerOrder: 10    // Fan Rewards points: up to $10 per order
    },
    redeem: [
      { pts: 20, what: "$1 off your order" },
      { pts: 250, what: "Match ticket" },
      { pts: 600, what: "Fan shirt" },
      { pts: 500, what: "$25 gift card" },
      { pts: 1000, what: "Jersey" }
    ]
  },

  // Women's side overrides (used on fountaincityathletic.com/women/ pages). Anything not listed here is shared.
  women: {
    links: { tryout: null },   // add the women's tryout here when it's set (same format as links.tryout)
    // women's history timeline, oldest first (same format as history below)
    history: [
      { date: "2025", title: "The club is founded", big: true, img: "img/crest-women.png",
        text: "Fountain City Athletic is founded in Kansas City with one vision: a club that belongs to the City of Fountains. The crest celebrates Kansas City landmarks and the fountains that give the city its name." },
      { date: "2027", title: "Fountain City Athletic Women", big: true,
        text: "The club adds a women's first team, competing in the WPSL2. Signings, schedule and girls' youth programs to be announced.", link: "roster.html", linkText: "2027 roster" }
    ],
    news: [],      // women's news posts, same format as news below
    camps: [],     // girls' youth camps & clinics
    alumni: []     // former Fountain City Athletic Women players
  },

  // Former Fountains: id = player id from club.js, now = where they play now
  alumni: [],

  // add  why: "one line on the partnership"  to any partner to show it on the Partners page
  partners: [
    { name: "SpeakEasy", tier: "Home Kit & Ticketing Partner", url: "https://speakeasygo.com/fountain-city-athletic?vid=VN-6bed" },
    { name: "Charger GoGo", tier: "Away Kit Partner", url: "https://www.facebook.com/p/Charger-GoGo-KC-100088290700534/" },
    { name: "Equipt Studios", tier: "Partner", url: "https://equiptstudios.com/" },
    { name: "Cumpy's", tier: "Partner", url: "https://www.cumpys.com/" },
    { name: "Powerhouse Nutrition", tier: "Partner", url: "https://www.facebook.com/KcMoNutrition/" },
    { name: "CSDCU", tier: "Partner", url: "https://www.csdcu.org/" },
    { name: "Verts", tier: "Partner", url: "https://vertsdispensary.com" },
    { name: "Taco Rico", tier: "Partner", url: "https://www.facebook.com/p/Taco-Rico-100059881465088/" },
    { name: "In As Much Food Pantry", tier: "Community Partner", url: "https://www.inasmuchministry.org/" },
    { name: "Environmental Works", tier: "Partner", url: "https://www.environmentalworks.com/" },
    { name: "American Family Insurance", tier: "Partner", url: "https://www.amfam.com/agents/missouri/liberty/catherine-philipp-leatz" },
    { name: "WILL PWR", tier: "Partner", url: "https://willpwr.shop/" }
  ],

  products: [
    { name: "Derrick Carson Fan Jersey Shirt", price: 53, tag: "Fan Fave" },
    { name: "FCA Graphic Shorts", price: 50 },
    { name: "Kaleb Fannin Graphic Tee", price: 30 },
    { name: "Alessandro Rubio Graphic Tee", price: 30 },
    { name: "Nico Rivera Graphic Tee", price: 30 },
    { name: "Ricky Lopata Graphic Tee", price: 30 },
    { name: "Fannin Tee", price: 27 },
    { name: "Derrick Carson Fan Shirt", price: 27 },
    { name: "UPSL Inaugural Season Playoff Tee", price: 25, tag: "Inaugural" },
    { name: "UPSL Inaugural Season Playoff Onesie", price: 25, tag: "Inaugural" },
    { name: "Youth UPSL Playoff Tee", price: 22 }
  ],

  /* NEWS — newest first. body is HTML paragraphs. */
  news: [
    { id: "fannin-rubio-resign-2027", draft: true, date: "2026-11-30", cat: "Signings", author: "Fountain City Athletic",   // draft:true = hidden until announced
      title: "Fannin and Rubio re-sign for 2027", img: "img/players/alessandro-rubio.jpg",
      summary: "The club's top two scorers from the inaugural season are back.",
      body: `<p>Fountain City Athletic has re-signed midfielder Kaleb Fannin and Alessandro Rubio for the 2027 UPSL season.</p>
<p>Fannin led the club with six goals in 2026, including a hat trick in the Week 10 win over Al Madinah, and tied for the team lead with four assists. Rubio, who can play fullback or attacking midfield, scored five goals, including a hat trick in the 5-4 win at Emporia, and also recorded four assists.</p>
<p>More signings and re-signings will be announced in the coming weeks. Follow the <a href="roster.html">2027 roster</a> as it fills in.</p>` },
    { id: "2026-season-review", date: "2026-11-30", cat: "Club News", author: "Fountain City Athletic",
      title: "Inaugural season in review: 7-0-4 and a playoff run", img: "img/team-huddle.jpg",
      summary: "A first-round bye, two hat tricks and 23 regular-season goals in year one.",
      body: `<p>Fountain City Athletic's first season in the UPSL Midwest South ended with a 7-0-3 regular-season record, 21 points, and a first-round playoff bye. The club's run ended in the conference semifinal against Central Kansas United.</p>
<p>Kaleb Fannin led the club with six goals, including a hat trick in the Week 10 win over Al Madinah. Alessandro Rubio added five goals, among them a hat trick in the 5-4 win at Emporia, and shared the assist lead with Fannin at four apiece. John Konde Osongo played a club-high 902 minutes.</p>
<p>Full numbers are on the <a href="stats.html?season=2026">2026 stats page</a>, and every result is on the <a href="schedule.html?season=2026">schedule</a>. 2027 signings and re-signings will be announced soon.</p>` },
    { id: "rollercoaster-recap", date: "2026-06-14", cat: "Recap", author: "Landon Hinkle", match: "w10",
      title: "Rollercoaster run leaves playoff seeding up in the air", img: "img/players/kaleb-fannin.jpg",
      summary: "Four wins in five to close the regular season, capped by a Kaleb Fannin hat trick.",
      body: `<p><b>Week 6 — Al Madinah 4, FCA 1.</b> Suspended in May and completed more than a month later on June 13, the match turned when Al Madinah struck three times shortly after halftime. Amir Pazhoohi scored Fountain City's goal.</p>
<p><b>Week 7 — FCA 4, Ryogoku 1.</b> Fountain City answered with a convincing win. Alessandro Rubio scored twice, with Kaleb Fannin and Jarod Glover adding one each.</p>
<p><b>Week 8 — FCA 5, Emporia FC 4.</b> Rubio's hat trick plus goals from Fannin and Miguel Carrasquinho put FCA up 5-2 late. Emporia, down a man, scored twice in the closing minutes, but Fountain City held on.</p>
<p><b>Week 9 — FCA 2, CKU 1.</b> A statement home win over previously unbeaten Central Kansas United. Both goals came from the spot, by Carrasquinho and Nico Rivera. CKU finished with four red cards: three players and a coach.</p>
<p><b>Week 10 — FCA 3, Al Madinah 2.</b> Revenge for Week 6, and a hat trick for Kaleb Fannin.</p>
<p>The final playoff seed came down to results elsewhere in the division.</p>` },
    { id: "al-madinah-preview", date: "2026-05-13", cat: "Preview", author: "Landon Hinkle", match: "w6",
      title: "FCA faces Al Madinah in high-stakes matchup", img: "img/players/kelvin-osei.jpg",
      summary: "Fourth place versus fifth in Wichita, with playoff implications on the line.",
      body: `<p>Fountain City Athletic traveled to Wichita Collegiate School on Saturday, May 16 at 7:00 PM to face Al Madinah in a game with real playoff implications. FCA entered fourth in the division at 3-0-2, with Al Madinah fifth at 2-0-2 and a game in hand.</p>
<p>FCA came in on a two-game winning streak after beating Sporting Wichita 2-1 and KC Legends 4-1, while Al Madinah had bounced back from two losses with a 3-2 win over Dodge City.</p>
<p>Fountain City was short-handed, with several players out through injury or unavailability. Alessandro Rubio led the club with four assists, and Miguel Carrasquinho, who scored on his debut, was expected to start.</p>` },
    { id: "kc-legends-recap", date: "2026-05-12", cat: "Recap", author: "Landon Hinkle", match: "w5",
      title: "FCA dominates KC Legends 4-1 in local derby", img: "img/players/miguel-carrasquinho.jpg",
      summary: "Cody Bland scored twice and was named Most Outstanding Player in the Kansas City derby.",
      body: `<p>Fountain City Athletic took the Kansas City derby 4-1 at home on Saturday, May 9. Eighteen-year-old winger Amir Pazhoohi started on debut and caused problems all night with his pace and pressing.</p>
<p>The first half was even. Cody Bland had a goal ruled out for offside after a Kelvin Osei run, and KC Legends nearly scored from a late corner.</p>
<p>The second half belonged to Fountain City. Alessandro Rubio's corner found Bland's head for the opener in the 62nd minute, and four minutes later the pair combined again to make it 2-0. Miguel Carrasquinho came on for Bland, who was named Most Outstanding Player, and scored on debut in the 76th minute from a Ricky Lopata long throw.</p>
<p>DJ Gates pulled one back for the Legends, assisted by Dom Alvarado, but Kaleb Fannin sealed it in the 87th minute.</p>` }
  ]
};
