// Albanian sounds and spelling, for the Sounds tab. Albanian is written exactly as it is said: thirty-six letters,
// nine of them made of two signs (dh, gj, ll, nj, rr, sh, th, xh, zh), each with one sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Albanian voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Seven vowels",
        items: [
          S("a", "vowel", "a", "kafe", "ah", "As in father. Never ay", ex("Çaj apo kafe?", "Tea or coffee?")),
          S("e", "vowel", "e", "det", "eh", "As in bed", ex("Edhe pak.", "A little more.")),
          S("eh", "vowel", "ë", "një", "uh", "The most common letter of all: the a in about. At the end of a word you hardly hear it", ex("Një, dy, tre.", "One, two, three.")),
          S("i", "vowel", "i", "mirë", "ee", "As in see", ex("Mirë.", "All right.")),
          S("o", "vowel", "o", "po", "o", "As in more", ex("Po, por pse?", "Yes, but why?")),
          S("u", "vowel", "u", "bukur", "oo", "As in moon", ex("Unë.", "I.")),
          S("y", "vowel", "y", "dy", "ü", "Say ee and round your lips. It is the u of French tu", ex("Shkëlqyeshëm!", "Excellent!")),
        ],
      },
      {
        key: "hats", title: "Sounds 2 · Hats and hooks",
        items: [
          S("c", "cons", "c", "cili", "ts", "Always ts, as in cats", ex("Cili?", "Which one?"), ["C", "c"]),
          S("ch", "cons", "ç", "çaj", "ch", "C with a hook is the ch of church", ex("Çfarë?", "What?")),
          S("j", "cons", "j", "jo", "y", "J is the y of yes", ex("Jam mirë.", "I'm fine."), ["J", "j"]),
          S("x", "cons", "x", "nxehtë", "dz", "As in adze, or the ds in beds", ex("Nxehtë.", "Hot.")),
          S("xh", "cons", "xh", "xhami", "j", "The j of jam", ex("Xhami.", "A mosque.")),
        ],
      },
      {
        key: "pairs", title: "Sounds 3 · Two letters, one sound",
        items: [
          S("dh", "cons", "dh", "dhe", "dh", "The th of this", ex("Çaj dhe kafe.", "Tea and coffee.")),
          S("th", "cons", "th", "thotë", "th", "The th of thin", ex("Çfarë do të thotë?", "What does it mean?")),
          S("sh", "cons", "sh", "shi", "sh", "As in shop", ex("Shumë.", "Very, much.")),
          S("zh", "cons", "zh", "zhurmë", "zh", "The s in pleasure", ex("Zhurmë.", "Noise.")),
          S("gj", "cons", "gj", "gjashtë", "gy", "A g and a y melted together. Many people say it like j", ex("Gjashtë.", "Six.")),
          S("q", "cons", "q", "qytet", "ky", "A k and a y melted together. Many people say it like ch", ex("Qytet i bukur.", "A beautiful town.")),
          S("nj", "cons", "nj", "njerëz", "ny", "The ny of canyon", ex("Shumë njerëz.", "A lot of people.")),
        ],
      },
      {
        key: "twins", title: "Sounds 4 · One letter or two",
        items: [
          S("ll", "cons", "ll", "llogari", "ll", "A dark l, far back, as in full", ex("Llogarinë, ju lutem.", "The bill, please.")),
          S("l", "cons", "l", "lule", "l", "One l is light, as in leaf", ex("Lule.", "A flower."), ["l", "L"]),
          S("rr", "cons", "rr", "rrugë", "rr", "Two r's roll, as in Spanish perro", ex("Rrugë.", "A road.")),
          S("r", "cons", "r", "bar", "r", "One r is only a tap", ex("Në të djathtë.", "On the right.")),
        ],
      },
      {
        key: "front", title: "Sounds 5 · Two at the start",
        items: [
          S("mb", "spell", "mb", "mbret", "mb", "Say m and b together, with no vowel in front", ex("Mbret.", "A king.")),
          S("nd", "spell", "nd, ng", "ndihmë", "nd, ng", "The same with n: nd and ng can open a word", ex("Ndihmë!", "Help!")),
          S("sq", "spell", "shq", "shqip", "shky", "The start of the language's own name: sh, and straight into the soft k", ex("Flas pak shqip.", "I speak a little Albanian.")),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
