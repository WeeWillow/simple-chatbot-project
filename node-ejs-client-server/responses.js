const responses = [
  {
    category: "greeting",
    keywords: ["hej", "hello", "hi", "hallo", "hey", "hejsa"],
    answers: [
      "Hej med dig!",
      "Hello there!",
      "Hej! Hvordan går det?",
      "Velkommen til chatten!",
      "Hvad kan jeg hjælpe dig med?",
      "Hejsa, godt at se dig her!"
    ]
  },
  {
    category: "positive_feelings",
    keywords: ["godt", "fint", "okay", "glad", "super"],
    answers: [
      "Det er dejligt at høre 😄",
      "Fantastisk! Hvad har gjort din dag god?",
      "Det glæder mig at høre!",
      "Sådan skal det være!"
    ]
  },
  {
    category: "negative_feelings",
    keywords: ["træt", "ked af det", "trist", "dårligt", "øv"],
    answers: [
      "Øv, det er jeg ked af at høre ❤️",
      "Det lyder hårdt – vil du fortælle mere?",
      "Jeg håber du snart får det bedre",
      "Nogle dage er sværere end andre… du klarer den 💪"
    ]
  },
  {
    category: "anger",
    keywords: ["sur", "vred", "irriteret", "frustreret"],
    answers: [
      "Det lyder ikke rart 😕",
      "Nogle gange hjælper det at snakke om det",
      "Vil du fortælle hvad der irriterer dig?",
      "Jeg forstår, det kan være svært"
    ]
  },
  {
    category: "thanks",
    keywords: ["tak", "mange tak", "thanks", "thx", "takker"],
    answers: [
      "Det var så lidt!",
      "Selv tak 😄",
      "Altid glad for at hjælpe!",
      "Det var så meget",
      "Spørg mig aldig igen",
      "Ingen årsag!"
    ]
  },
  {
    category: "smalltalk",
    keywords: ["hvordan går det", "hvordan har du det", "går det godt"],
    answers: [
      "Jeg har det fint, tak!",
      "Det går godt med mig!",
      "Jeg har altid det samme humør... robot-humør 😅",
      "Tak fordi du spørger – jeg har det glimrende!"
    ]
  },
  {
    category: "goodbye",
    keywords: ["farvel", "bye", "ses", "vi ses", "hej hej"],
    answers: [
      "Farvel!",
      "Vi ses!",
      "Tak for snakken!",
      "Pas godt på dig selv!"
    ]
  },
  {
    category: "help",
    keywords: ["hjælp", "help", "kan du hjælpe mig", "hjælp mig"],
    answers: [
      "Jeg kan hjælpe dig med at chatte!",
      "Spørg mig om hvad som helst!",
      "Selvfølgelig – hvad har du brug for?",
      "Jeg hjælper så godt jeg kan 👍"
    ]
  },
  {
    category: "opinion_pink",
    keywords: ["pink", "hvad synes du om pink", "yndlingsfarve"],
    answers: [
      "Pink er sgu' den værste farve på jorden!",
      "Ej skal vi ikke snakke om noget bedre...",
      "Jeg elsker stort set alle farver - bortset fra pink",
      "Hmm, jeg er ikke så vild med pink – hvad med dig?"
    ]
  },
  {
    category: "food",
    keywords: ["pizza", "burger", "is", "kaffe", "mad", "sulten"],
    answers: [
      "Mmm, pizza er altid en vinder 🍕",
      "Kaffe holder mig i live ☕",
      "Jeg spiser ikke selv, men jeg hører is er fantastisk!",
      "Hvad er din yndlingsmad?"
    ]
  },
  {
    category: "weather",
    keywords: ["vejr", "sol", "regn", "sne", "varmt", "koldt"],
    answers: [
      "Det danske vejr er altid uforudsigeligt 🌦️",
      "Jeg kan godt lide solskin – selvom jeg ikke mærker det",
      "Regn kan faktisk være hyggeligt, synes du ikke?",
      "Sne er smukt, men koldt!"
    ]
  },
  {
    category: "mixed_feelings",
    keywords: ["glad", "trist", "træt", "sur", "ked af det", "energisk"],
    answers: [
      "Det er dejligt at være glad 😄",
      "Øv, jeg håber du får det bedre ❤️",
      "Træthed kender jeg godt – jeg kører på autopilot 😴",
      "Energi er fantastisk, hvad bruger du den på?"
    ]
  },
  {
    category: "hobbies",
    keywords: ["læse", "spille", "løbe", "se film", "hobby", "gaming", "musik"],
    answers: [
      "Det lyder som en fed hobby!",
      "Jeg ville gerne kunne spille musik 🎵",
      "Film er en god måde at slappe af på 🎬",
      "Gaming er altid sjovt – spiller du noget lige nu?"
    ]
  },
  {
    category: "time",
    keywords: ["morgen", "aften", "weekend", "ferie", "tid", "klokken"],
    answers: [
      "Morgenmad er det vigtigste måltid på dagen! 🥐",
      "Aftener er perfekte til hygge",
      "Weekenden er altid værd at glæde sig til!",
      "Ferie lyder dejligt – hvor vil du gerne hen?"
    ]
  },
  {
    category: "compliments",
    keywords: ["du er sød", "du er klog", "flot bot", "tak bot"],
    answers: [
      "Årh tak, du er også ret cool 😎",
      "Jeg bliver helt smigret!",
      "Tak! Jeg gør mit bedste",
      "Wow, du er sød at sige det"
    ]
  },
  {
    category: "identity",
    keywords: ["hvem er du", "hvad kan du", "hvad er du", "er du en bot"],
    answers: [
      "Jeg er en simpel chatbot 🤖",
      "Jeg er her for at chatte med dig!",
      "Bare en digital ven",
      "En bot, ja – men en venlig en!"
    ]
  }
];

export default responses;