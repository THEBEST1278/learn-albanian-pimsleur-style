// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Albanian), en (meaning), gloss: [English, Albanian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jani",
    title: "Vëlla Jani",
    titleEn: "Brother John",
    artist: "Traditional · a children’s round",
    source: yt("Vëlla Jani këngë për fëmijë"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "vëlla Jani, vëlla Jani", en: "brother John, brother John", gloss: [["brother", "vëlla"], ["John", "Jani"]] },
        { th: "a po fle? a po fle?", en: "are you sleeping? are you sleeping?", gloss: [["sleeping", "fle"]] },
        { th: "bien kambanat, bien kambanat", en: "the bells are ringing, the bells are ringing", gloss: [["ringing", "bien"], ["bells", "kambanat"]] },
        { th: "ding, dang, dong", en: "ding, dang, dong", gloss: [["ding", "ding"], ["dang", "dang"], ["dong", "dong"]] },
      ] },
    ],
    words: [
      { id: "song-asleep", en: "are you sleeping?", th: "A po fle?" },
      { id: "song-bells", en: "the bells", th: "Kambanat." },
    ],
  },
  {
    id: "himni",
    title: "Himni i Flamurit",
    titleEn: "The hymn to the flag",
    artist: "Asdreni · 1912",
    source: yt("Himni i Flamurit"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Albanian anthem. The flag is red, with a black eagle that has two heads. In the last line stands the old word of honour, the besa.",
    sections: [
      { name: "The first verse", lines: [
        { th: "rreth flamurit të përbashkuar", en: "united around the flag", gloss: [["around", "rreth"], ["the flag", "flamurit"], ["united", "përbashkuar"]] },
        { th: "me një dëshirë dhe një qëllim", en: "with one wish and one goal", gloss: [["with", "me"], ["wish", "dëshirë"], ["one", "një"], ["and", "dhe"], ["goal", "qëllim"]] },
        { th: "të gjithë atij duke iu betuar", en: "all of us swearing to it", gloss: [["all", "gjithë"], ["to it", "atij"], ["swearing", "betuar"]] },
        { th: "të lidhim besën për shpëtim", en: "let us give our word for its salvation", gloss: [["give", "lidhim"], ["word", "besën"], ["for", "për"], ["salvation", "shpëtim"]] },
      ] },
    ],
    words: [
      { id: "song-flag", en: "the flag", th: "Flamuri." },
      { id: "song-wish", en: "one wish", th: "Një dëshirë." },
      { id: "song-all-of-us", en: "all of us", th: "Të gjithë ne." },
    ],
  },
  {
    id: "more",
    title: "O e bukura More",
    titleEn: "Oh beautiful Morea",
    artist: "Traditional · the Arbëresh of Italy",
    source: yt("Moj e bukura More"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Five hundred years ago Albanians fled over the sea to southern Italy. Their children’s children still sing this song about the land they left, in the old words: nëng is nuk, and u is unë.",
    sections: [
      { name: "Song", lines: [
        { th: "o e bukura More", en: "oh beautiful Morea", gloss: [["oh", "o"], ["beautiful", "bukura"], ["Morea", "More"]] },
        { th: "që kur të lashë më nuk të pashë", en: "since I left you I never saw you again", gloss: [["since", "që kur"], ["left", "lashë"], ["again", "më"], ["never", "nuk"], ["saw", "pashë"]] },
        { th: "atje kam unë zotin tatë", en: "there I have my father", gloss: [["there", "atje"], ["have", "kam"], ["I", "unë"], ["father", "tatë"]] },
        { th: "atje kam unë zonjën mëmë", en: "there I have my mother", gloss: [["there", "atje"], ["have", "kam"], ["I", "unë"], ["mother", "mëmë"]] },
        { th: "atje kam edhe tim vëlla", en: "there I have my brother too", gloss: [["there", "atje"], ["have", "kam"], ["too", "edhe"], ["my", "tim"], ["brother", "vëlla"]] },
      ] },
    ],
    words: [
      { id: "song-left", en: "I left you", th: "Të lashë." },
      { id: "song-never-saw", en: "I never saw you again", th: "Më nuk të pashë." },
    ],
  },
  {
    id: "nata",
    title: "Nata e qetë",
    titleEn: "Silent Night",
    artist: "Franz Gruber · 1818",
    source: yt("Natë e qetë natë e shenjtë këngë"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Silent Night in Albanian, for Christmas Eve.",
    sections: [
      { name: "First line", lines: [
        { th: "natë e qetë, natë e shenjtë", en: "silent night, holy night", gloss: [["silent", "qetë"], ["night", "natë"], ["holy", "shenjtë"]] },
      ] },
    ],
    words: [
      { id: "song-silent-night", en: "a quiet night", th: "Natë e qetë." },
      { id: "song-holy", en: "holy", th: "I shenjtë." },
    ],
  },
  {
    id: "psalmi",
    title: "Zoti është bariu im",
    titleEn: "Psalm 23",
    artist: "Psalm 23",
    source: yt("Zoti është bariu im Psalmi 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Lord is my shepherd, in simple Albanian. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Zoti është bariu im", en: "the Lord is my shepherd", gloss: [["the Lord", "Zoti"], ["is", "është"], ["shepherd", "bariu"], ["my", "im"]] },
        { th: "asgjë nuk do të më mungojë", en: "nothing will be missing for me", gloss: [["nothing", "asgjë"], ["will", "do"], ["me", "më"], ["missing", "mungojë"]] },
        { th: "më shtrin në livadhe të gjelbra", en: "he lays me down in green meadows", gloss: [["me", "më"], ["lays", "shtrin"], ["in", "në"], ["green", "gjelbra"], ["meadows", "livadhe"]] },
        { th: "më çon pranë ujërave të qeta", en: "he leads me beside quiet waters", gloss: [["me", "më"], ["leads", "çon"], ["beside", "pranë"], ["quiet", "qeta"], ["waters", "ujërave"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd", th: "Bari." },
      { id: "song-nothing", en: "nothing", th: "Asgjë." },
      { id: "song-meadow", en: "a green meadow", th: "Livadh i gjelbër." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
