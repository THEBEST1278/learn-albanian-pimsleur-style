// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Albanian, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "përshëndetje": { en: "hello", parts: [["shëndet", null, "health"]], note: "You wish the other health." },
  "tungjatjeta": { en: "hello", parts: [["t'u ngjat jeta", null, "may your life grow long"]] },
  "mirëmëngjes": { en: "good morning", parts: [["mirë", null, "good"], ["mëngjes", null, "a morning"]] },
  "mirëdita": { en: "good day", parts: [["mirë", null, "good"], ["dita", null, "the day"]] },
  "mirupafshim": { en: "goodbye", parts: [["mirë", null, "well"], ["u pafshim", null, "may we see each other"]] },
  "faleminderit": { en: "thank you", parts: [["fal", null, "to give, to bow"], ["nder", null, "honour"]], note: "I bow to your honour." },
  "shqipëri": { en: "Albania", parts: [["shqip", null, "Albanian"], ["ëri", null, "(a land, a thing of)"]] },
  "shqiponjë": { en: "an eagle", parts: [["shqiponjë", null, "an eagle"]], note: "People like to say that Shqipëri is the land of the eagles." },
  "njëzet": { en: "twenty", parts: [["një", null, "one"], ["zet", null, "a score"]] },
  "dyzet": { en: "forty", parts: [["dy", null, "two"], ["zet", null, "a score"]], note: "Two scores, as in French quatre-vingts." },
  "njëmbëdhjetë": { en: "eleven", parts: [["një", null, "one"], ["mbë", null, "on"], ["dhjetë", null, "ten"]] },
  "qind": { en: "a hundred", parts: [["centum", null, "a hundred (Latin)"]] },
  "pasdite": { en: "afternoon", parts: [["pas", null, "after"], ["ditë", null, "a day"]] },
  "pasnesër": { en: "the day after tomorrow", parts: [["pas", null, "after"], ["nesër", null, "tomorrow"]] },
  "fundjavë": { en: "a weekend", parts: [["fund", null, "an end"], ["javë", null, "a week"]] },
  "gjithçka": { en: "everything", parts: [["gjithë", null, "all"], ["çka", null, "what"]] },
  "fjalëkalim": { en: "a password", parts: [["fjalë", null, "a word"], ["kalim", null, "a passing"]] },
  "fjalor": { en: "a dictionary", parts: [["fjalë", null, "a word"], ["or", null, "(a book of)"]] },
  "shtëpi": { en: "a house", parts: [["hospitium", null, "a guest house (Latin)"]] },
  "qytet": { en: "a town", parts: [["civitatem", null, "a city (Latin)"]] },
  "mik": { en: "a friend, a guest", parts: [["amicus", null, "a friend (Latin)"]], note: "Friend and guest are one word." },
  "shok": { en: "a friend, a comrade", parts: [["socius", null, "a companion (Latin)"]] },
  "prind": { en: "a parent", parts: [["parentem", null, "a parent (Latin)"]] },
  "shëndet": { en: "health", parts: [["sanitatem", null, "health (Latin)"]] },
  "gaz": { en: "joy", parts: [["gaudium", null, "joy (Latin)"]], note: "The cheers word, gëzuar, is of this family." },
  "mbret": { en: "a king", parts: [["imperator", null, "an emperor (Latin)"]] },
  "qytetar": { en: "a citizen", parts: [["qytet", null, "a town"], ["ar", null, "(a person of)"]] },
  "mësues": { en: "a teacher", parts: [["mësoj", null, "to learn, to teach"], ["ues", null, "(the one who does it)"]] },
  "përkthyes": { en: "a translator", parts: [["përkthej", null, "to translate"], ["yes", null, "(the one who does it)"]] },
  "xhep": { en: "a pocket", parts: [["cep", null, "a pocket (Turkish)"]] },
  "çaj": { en: "tea", parts: [["çay", null, "tea (Turkish)"]] },
  "kusur": { en: "the change", parts: [["kusur", null, "what is missing (Turkish)"]] },
  "pazar": { en: "a market", parts: [["bazar", null, "a market (Persian, through Turkish)"]] },
  "çadër": { en: "an umbrella, a tent", parts: [["çadır", null, "a tent (Turkish)"]] },
  "hajde": { en: "come on", parts: [["hayde", null, "come on (Turkish)"]], note: "You hear it from Albania to Istanbul." },
  "zemërim": { en: "anger", parts: [["zemër", null, "a heart"], ["im", null, "(a thing done)"]] },
  "dritare": { en: "a window", parts: [["dritë", null, "light"], ["are", null, "(a thing for)"]] },
  "punëtor": { en: "a worker", parts: [["punë", null, "work"], ["tor", null, "(a person of)"]] },
  "vjeshtë": { en: "autumn", parts: [["vjel", null, "to harvest"]] },
  "autobus": { en: "a bus", parts: [["autobus", null, "a bus"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "dritë", en: "light", words: [["Drita", null, "Drita, a woman's name"], ["dritare", null, "a window"], ["ndriçoj", null, "to light up"]] },
  { root: "punë", en: "work", words: [["punoj", null, "I work"], ["punëtor", null, "a worker"], ["i papunë", null, "out of work"]] },
  { root: "shkruaj", en: "to write", words: [["shkrim", null, "writing"], ["shkrimtar", null, "a writer"], ["shkronjë", null, "a letter"]] },
  { root: "mësoj", en: "to learn, to teach", words: [["mësues", null, "a teacher (man)"], ["mësuese", null, "a teacher (woman)"], ["mësim", null, "a lesson"]] },
  { root: "im", en: "a thing done", words: [["takim", null, "a meeting"], ["gabim", null, "a mistake"], ["rezervim", null, "a reservation"], ["besim", null, "faith"], ["shërim", null, "a healing"]] },
  { root: "pas", en: "after", words: [["pasdite", null, "an afternoon"], ["pasnesër", null, "the day after tomorrow"], ["pastaj", null, "then"]] },
  { root: "zet", en: "a score, twenty", words: [["njëzet", null, "twenty: one score"], ["dyzet", null, "forty: two scores"]] },
  { root: "English cousins", en: "the same old words", words: [["natë", null, "night"], ["motër", null, "a sister (mother)"], ["emër", null, "a name"], ["derë", null, "a door"], ["tre", null, "three"], ["ti", null, "you (thou)"]] },
  { root: "Latin gifts", en: "from the Romans", words: [["qytet", null, "a town: city"], ["mik", null, "a friend: amigo"], ["qind", null, "a hundred: century"], ["kalë", null, "a horse: cavalry"], ["peshk", null, "fish: Pisces"], ["ar", null, "gold: Oro"]] },
  { root: "from Turkish", en: "five hundred years as neighbours", words: [["xhep", null, "a pocket"], ["kusur", null, "the change"], ["çadër", null, "an umbrella"], ["hajde", null, "come on"], ["xhami", null, "a mosque"], ["jastëk", null, "a pillow"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
