export const GTA_AGENTS = [
  "Trevor Philips", "Michael De Santa", "Franklin Clinton",
  "Lamar Davis", "Lester Crest", "Ron Jakowski", "Wade Hebert",
  "Amanda De Santa", "Tracy De Santa", "Jimmy De Santa",
  "Simeon Yetarian", "Martin Madrazo", "Dave Norton (FIB)",
  "Steve Haines (IAA)", "Molly Schultz", "Devin Weston",
  "Wei Cheng", "Stretch (Harold Joseph)", "Tonya Wiggins",
  "Floyd Herbert", "Dom Beasley", "Maude Eccles",
  "Solomon Richards", "Dr. Friedlander", "Barry",
  "CJ (San Andreas)", "Big Smoke", "Sweet Johnson",
  "Ryder", "Officer Tenpenny", "Cesar Vialpando",
  "Tommy Vercetti (Vice City)", "Lance Vance", "Ken Rosenberg",
  "Niko Bellic (GTA IV)", "Roman Bellic", "Little Jacob",
  "Luis Lopez (TBOGT)", "Johnny Klebitz (TLAD)",
  "Claude (GTA III)", "Agent 14", "Brucie Kibbutz",
  "Playboy X", "Dwayne Forge", "Patrick McReary",
  "Pegorino (GTA IV)", "Dimitri Rascalov", "Ray Bulgarin",
  "Tommy (GTA III Shoreside)", "8-Ball", "El Burro",
  "Catalina (GTA III)", "Asuka Kasen", "Maria Latore"
]

export const ROSTER = [
  {
    num: "01",
    ign: "xun",
    photo: "/assets/xun.jpg",
    role: "Duelist",
    status: "shig",
    statusLabel: "Shig",
    tagline: "the carry. the ego. the buffalo.",
    quote: "drops 30 every map, breaks one keyboard per map. the ego is the fifth enemy.",
    attr: "vc, every round 8",
    agents: [
      { name: "Jett", img: "/assets/agents/Jett.png" },
      { name: "Raze", img: "/assets/agents/Raze.png" }
    ],
    abilities: [
      { key: "C", name: "BUFFALO RAGE", desc: "Activates when teammates breathe wrong. Cannot be cancelled or reasoned with." },
      { key: "Q", name: "EGO PEEK", desc: "Peek any angle, no util. Guaranteed frag or guaranteed 4-paragraph debrief." },
      { key: "E", name: "SCOREBOARD CHECK", desc: "Reviews own KDA mid-round, minimum twice per round. No cooldown." },
      { key: "X", name: "30-BOMB", desc: "30 kills per map or the debrief never ends. The debrief never ends." }
    ],
    economy: { weapon: "Vandal", credits: "3900", tag: "FULL BUY · EVERY ROUND" },
    scoreRow: { acs: "298", kda: "28/5/3", fb: "8", clutch: "3", accountability: "0%" },
    chips: [
      { lbl: "ACS", val: "298" },
      { lbl: "K/D", val: "1.42" },
      { lbl: "EGO", val: "MOUNT" }
    ],
    sideRoasts: [
      "scoreboard says 28-5-3. mic says 'GUYS ARE U EVEN PLAYING'. classic round 6 of his own match.",
      "rages like a buffalo at every comm he didn't make himself.",
      "'nice clutch' followed by a four-paragraph essay on what you did wrong before the clutch."
    ]
  },
  {
    num: "02",
    ign: "Feyr",
    photo: "/assets/lolumad.png",
    pronouns: "she/her",
    role: "Duelist · 2nd Entry",
    status: "shig",
    statusLabel: "Shig",
    tagline: "every flick: radiant. every retake: bronze 2.",
    quote: "plays like Tenz for 4 rounds, then plays like Tenz uninstalled the game. the swing is the gameplay.",
    attr: "vod review, in tears",
    agents: [
      { name: "Reyna", img: "/assets/agents/Reyna.png" },
      { name: "Jett", img: "/assets/agents/Jett.png" }
    ],
    abilities: [
      { key: "C", name: "FLICK SEQUENCE", desc: "Four rounds of Radiant-tier aim. Then it vanishes. Nobody knows where it goes." },
      { key: "Q", name: "MENTAL RESET", desc: "Automatic. Costs nothing. Resets mental health to absolute zero mid-round." },
      { key: "E", name: "VOD REVIEW", desc: "Opens worst round mid-game, reviews in real time, in tears. Every time." },
      { key: "X", name: "IMM3 CITATION", desc: "References the one Immortal 3 act to invalidate any criticism. Unlimited charges." }
    ],
    economy: { weapon: "Operator (sometimes)", credits: "VOLATILE", tag: "FULL BUY → PISTOL NEXT ROUND" },
    scoreRow: { acs: "274", kda: "—", fb: "2", clutch: "0", accountability: "MIA" },
    chips: [
      { lbl: "ACS", val: "274" },
      { lbl: "PEAK", val: "IMM3*" },
      { lbl: "MENTAL", val: "MIA" }
    ],
    sideRoasts: [
      "pfp is a wolf. peeks like a wolf. dies like the lamb. duality is the dynasty.",
      "once hit Immortal 3 in a fluke act. has been mentally citing it for two episodes.",
      "good aim. zero mentality. flicks like Tenz, retakes like she just installed.",
      "after a bad round, she doesn't apologise — she opens a thinkpiece in team chat."
    ]
  },
  {
    num: "03",
    ign: "LOLUMAD",
    photo: "/assets/feyr.png",
    role: "Sentinel · IGL",
    status: "former",
    statusLabel: "Former Shig",
    tagline: "former shig. current ping. eternal cope.",
    quote: "by the time you peek him, he's already dead in his country. then he calls a strat for the next round.",
    attr: "every demo since 2023",
    agents: [
      { name: "Fade", img: "/assets/agents/Fade.png" },
      { name: "Cypher", img: "/assets/agents/Cypher.png" }
    ],
    abilities: [
      { key: "C", name: "STRAT CALL", desc: "Calls a strat from a position he already died from in round 1. Full confidence." },
      { key: "Q", name: "PING EXCUSE", desc: "187ms explains everything. No notes. No follow-up questions accepted." },
      { key: "E", name: "TOUCH RETURN", desc: "'Getting touch back.' Active since Episode 4. Still ongoing. No end date." },
      { key: "X", name: "FORMER SHIG", desc: "Was shig. This is the personality now. Passive. Permanent. Cannot be removed." }
    ],
    economy: { weapon: "Ghost", credits: "187ms", tag: "FORCE BUY · PING EXPLAINS ALL" },
    scoreRow: { acs: "94", kda: "12/14/6", fb: "0", clutch: "1", accountability: "12%" },
    chips: [
      { lbl: "PING", val: "187ms" },
      { lbl: "K/D", val: "0.94" },
      { lbl: "COPIUM", val: "MAX" }
    ],
    sideRoasts: [
      "once told Munshi 'teri sheriff achi hai' as a joke. created a 3-year delusion. cannot take it back.",
      "has been 'getting his touch back' since Episode 4. this is the arc. there is no episode 5.",
      "calls a strat for the round he died in round one of. the cope is the comms.",
      "his IGL voice goes up two octaves when his ping does."
    ]
  },
  {
    num: "04",
    ign: "tuff pigeon",
    photo: "/assets/arzu.png",
    pronouns: "she/her",
    role: "Sentinel · Sage Main",
    status: "regular",
    statusLabel: "Pending Accountability",
    tagline: "locks Sage on Split. does the rest in spirit.",
    quote: "when Accountability was taking birth, tuff pigeon was out roaming the streets.",
    attr: "team origin myth, undisputed",
    agents: [
      { name: "Sage", img: "/assets/agents/Sage.png" },
      { name: "Sova", img: "/assets/agents/Sova.png" }
    ],
    abilities: [
      { key: "C", name: "SAGE LOCK", desc: "Locks Sage on Split every map. Proceeds to play in spirit form only." },
      { key: "Q", name: "ZERO ACCOUNTABILITY", desc: "Passive. Always active. Has never once executed 'my bad' without retracting it." },
      { key: "E", name: "COUNTER-ACCUSATION", desc: "Converts any incoming criticism into the other person's fault before impact." },
      { key: "X", name: "UNDETECTABLE", desc: "Does not appear on the ledger. Statistically. Confirmed by Munshi." }
    ],
    economy: { weapon: "Sage Wall (theoretical)", credits: "???", tag: "SAGE · NO WALL · NO RES · NO SLOW" },
    scoreRow: { acs: "0", kda: "0/0/0", fb: "0", clutch: "0", accountability: "INSUFFICIENT DATA" },
    chips: [
      { lbl: "MAP", val: "SPLIT" },
      { lbl: "AGENT", val: "SAGE" },
      { lbl: "WALL", val: "NEVER" }
    ],
    sideRoasts: [
      "locks Sage on Split. doesn't wall. doesn't res. doesn't slow. somehow you owe HER an apology.",
      "0/0/0 on the scoreboard. 9/9/9 on the cry-o-meter. statistically the most consistent player on the team.",
      "last 'my bad' was a typo. she immediately took it back in the same message.",
      "every kill cam ends with the same review: 'he was definitely cheating, like obviously'."
    ]
  },
  {
    num: "05",
    ign: "Munshi",
    photo: "/assets/munshi.png",
    role: "Controller · Sheriff Specialist*",
    status: "regular",
    statusLabel: "Delusional",
    tagline: "300% brain. wrong angle. every time.",
    quote: "LOLUMAD said 'teri sheriff achi hai' ONCE in 2023. Munshi has been one-tapping with Sheriff ever since. seek help.",
    attr: "the ledger, vol. III",
    agents: [
      { name: "Harbor", img: "/assets/agents/Harbor.png" },
      { name: "Kayo", img: "/assets/agents/Kayo.png" }
    ],
    abilities: [
      { key: "C", name: "SHERIFF BUY", desc: "800 credits. Every round. Full save or full send — there is only Sheriff." },
      { key: "Q", name: "WRONG ANGLE", desc: "Predicts enemy with 300% brain. Wrong 100% of the time. Perfect inverse." },
      { key: "E", name: "SMOKE TIMING", desc: "Mathematically calculated smoke. Off by exactly 2 seconds. Every time." },
      { key: "X", name: "HARBOR FANTASY", desc: "Activates ideal Harbor/Kayo synergy. Exclusively in his own mind." }
    ],
    economy: { weapon: "Sheriff", credits: "800", tag: "SHERIFF EVERY ROUND · LEDGER KEEPER" },
    scoreRow: { acs: "—", kda: "4/612 (sheriff)", fb: "0", clutch: "0", accountability: "SELF-REPORTED" },
    chips: [
      { lbl: "BRAIN", val: "300%" },
      { lbl: "PREDICT", val: "WRONG" },
      { lbl: "SHERIFF", val: "DELUDED" }
    ],
    sideRoasts: [
      "predicts enemies with 300% of his brain. they go the other way 100% of the time. statistically perfect inverse.",
      "Controller by role. Sheriff main by self-belief. Vandal main by necessity.",
      "openly wants to be in a relationship with Kayo. and Harbor. simultaneously. it's a love triangle and you're the third wheel.",
      "calls every smoke timing 'math'. the math is consistently off by 2 seconds. consistently."
    ]
  },
  {
    num: "06",
    ign: "Kiwi",
    aka: "The Founding Nasoor",
    photo: "/assets/kiwi.png",
    role: "Flex · Backseat Gamer",
    status: "founder",
    statusLabel: "Founding Nasoor",
    tagline: "founded the team. has never founded a kill.",
    quote: "speaks like a 3-time Radiant. plays like he installed Valorant yesterday. both facts on the same scoreboard.",
    attr: "the team, daily",
    agents: [
      { name: "Michael", img: "/assets/agents/mihcael.png" },
      { name: "Franklin", img: "/assets/agents/franklin.png" }
    ],
    gtaAgents: GTA_AGENTS,
    abilities: [
      { key: "C", name: "BACKSEAT CALL", desc: "Issues tactical advice from spectator position. Has not played correctly." },
      { key: "Q", name: "DEMO REVIEW", desc: "Finds one bad shot from Round 2. It's your entire identity for the week." },
      { key: "E", name: "RADIANT SPEECH", desc: "Speaks with authority of a 3x Radiant. Current rank: Gold 2. Once. Smurf." },
      { key: "X", name: "WRONG GAME", desc: "Joins lobby with GTA V agents. Refuses to acknowledge the distinction. Ever." }
    ],
    economy: { weapon: "GTA V Keyboard", credits: "404", tag: "AIM: NOT FOUND · GAME: WRONG" },
    scoreRow: { acs: "404", kda: "wrong game", fb: "0", clutch: "0", accountability: "N/A · SPECTATING" },
    chips: [
      { lbl: "AIM", val: "404" },
      { lbl: "COACHING", val: "UNREQ" },
      { lbl: "PEAK", val: "GOLD 2" }
    ],
    sideRoasts: [
      "founded the team. has never founded a kill. has founded eleven (11) post-match arguments.",
      "babysits the lobby like he's hit Radiant three times. has hit Gold 2. once. on a smurf. that wasn't his.",
      "watches your demo, finds a missed shot from round 2, and makes it your entire personality for the week.",
      "doesn't know how to play. knows exactly how YOU should play. the imbalance is the energy."
    ]
  }
]

export const CHOACH = {
  ign: "C1umsy",
  photo: "/assets/c1umsy.png",
  tagline: "coached a real team. for one (1) game. they sent him home.",
  quote: "call him Coach: he smiles. call him Choach: he leaves VC. it has been 4 acts. it still works.",
  sideRoasts: [
    "lasted exactly one (1) game as an actual coach. KDA of the team that match: −7. they sent him home in a taxi.",
    "we've been calling him 'Choach' ever since. he claims he's over it. he is not over it.",
    "the playbook is one (1) MS Paint file. title: 'dont die'. content: one (1) red arrow.",
    "spells Coach with a 1 because he ran out of letters and respect at the same time."
  ],
  stats: [
    { lbl: "GAMES COACHED (PRO)", val: "1" },
    { lbl: "GAMES COACHED (PRO, AFTER)", val: "0" },
    { lbl: "'CHOACH' TRIGGER RATE", val: "100", small: "%" }
  ]
}

export const AUDIT = [
  { lbl: "BUFFALO RAGES THIS ACT", val: "47", who: "xun" },
  { lbl: "TIMES 'CHOACH' WAS USED", val: "891", who: "the team" },
  { lbl: "ACCOUNTABILITY %, TEAM AVG", val: "12", small: "%", who: "audit" },
  { lbl: "ACCOUNTABILITY %, T. PIGEON EXCLUDED", val: "84", small: "%", who: "audit" },
  { lbl: "MUNSHI SHERIFF HEADSHOTS", val: "4", who: "munshi" },
  { lbl: "MUNSHI SHERIFF ATTEMPTS", val: "612", who: "munshi" },
  { lbl: "FEYR MENTAL RESETS / GAME", val: "2.4", who: "feyr" },
  { lbl: "WIFI ROUTERS REPLACED, LOLUMAD", val: "3", who: "lolumad" },
  { lbl: "SAGE WALLS PLACED ON SPLIT", val: "0", who: "tuff pigeon" },
  { lbl: "KIWI COACHING SESSIONS REQUESTED", val: "∞", who: "kiwi" },
  { lbl: "KIWI COACHING SESSIONS ATTENDED", val: "0", who: "kiwi" },
  { lbl: "KAYO/HARBOR SIMP RATING", val: "MAX", who: "munshi" }
]
