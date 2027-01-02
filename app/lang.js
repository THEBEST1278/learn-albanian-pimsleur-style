// The language this app teaches: Albanian (shqip). Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made from the spelling, because Albanian is written exactly as it is said. The strong
// syllable is in capitals: Mirëdita! mee-ruh-DEE-tah, Faleminderit! fah-le-meen-DE-reet.
//   ah, e, ee, o, oo; uh the weak ë; ü the u of French tu; igh as in high, ay as in say, oy as in boy;
//   dh the th of this, th the th of thin; ky and gy a k and a g melted with a y; ll the dark l of full, rr a rolled r.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words the rules get wrong: words that are strong somewhere else, and borrowed words.
  const SAID = {
    "familjen": "fah-MEEL-yen", "kuqen": "KOO-kyen", "premten": "PREM-ten", "uri": "oo-REE", "shkuam": "SHKOO-ahm",
    "gatuaj": "gah-TOO-igh", "juaj": "YOO-igh", "ruaj": "ROO-igh", "rruaj": "RROO-igh", "diell": "DEE-ell", "paguaj": "pah-GOO-igh", "thuaj": "THOO-igh", "luaj": "LOO-igh", "luan": "LOO-ahn",
    "gatuan": "gah-TOO-ahn", "majtas": "MIGH-tahs", "djathtas": "DYAHTH-tahs", "njëzet": "nyuh-ZET",
    "kujdes": "kooy-DES", "rregull": "RREH-gooll", "wifi": "VIGH-figh", "flamuri": "flah-MOO-ree",
    "flamurit": "flah-MOO-reet", "atij": "ah-TEE", "tatë": "TAH-tuh", "qëllim": "kyuh-LLEEM",
    "bariu": "bah-REE-oo", "punëtor": "poo-nuh-TOR", "gëzuar": "guh-ZOO-ahr", "ai": "igh", "ajo": "ah-YO",
    "këtu": "kuh-TOO", "atje": "aht-YEH", "këtë": "kuh-TUH", "atë": "ah-TUH", "kështu": "kuhsh-TOO",
    "këto": "kuh-TO", "tani": "tah-NEE", "sepse": "se-PSEH", "përse": "puhr-SEH", "kafe": "kah-FEH",
    "kala": "kah-LAH", "vëlla": "vuh-LLAH", "taksi": "tahk-SEE", "xhami": "jah-MEE", "muze": "moo-ZEH",
    "ide": "ee-DEH", "histori": "hees-to-REE", "mundësi": "moon-duh-SEE", "megjithatë": "me-gyee-thah-TUH",
    "dashuri": "dah-shoo-REE", "kinema": "kee-ne-MAH", "gjithçka": "gyeeth-CHKAH", "stuhi": "stoo-HEE",
    "shtëpi": "shtuh-PEE", "shqipëri": "shkyee-puh-REE", "bari": "bah-REE", "llogari": "llo-gah-REE",
    "asgjë": "ahs-GYUH", "telefono": "te-le-fo-NO", "ulu": "OO-loo", "gjashtë": "GYAHSH-tuh",
    "shtatë": "SHTAH-tuh", "është": "UHSH-tuh", "mirupafshim": "mee-roo-PAHF-sheem", "sigurt": "SEE-goort",
    "çelës": "CHE-luhs", "çelësi": "CHE-luh-see", "çelësin": "CHE-luh-seen", "çelësat": "CHE-luh-saht",
    "vërtet": "vuhr-TET", "kompjuter": "komp-YOO-ter", "kompjuteri": "komp-YOO-te-ree", "qytet": "kyü-TET",
    "mëngjes": "muhn-GYES", "mirëmëngjes": "mee-ruh-muhn-GYES", "njerëz": "NYE-ruhz",
    "prindërit": "PREEN-duh-reet", "mësuese": "muh-SOO-e-seh", "shkëlqyeshëm": "shkuhl-KYÜ-e-shuhm",
    "shkëlqyer": "shkuhl-KYÜ-er", "gruaja": "GROO-ah-yah", "muajin": "MOO-igh-een", "muaj": "MOO-igh",
    "diel": "DEE-el", "dielën": "DEE-e-luhn", "dielli": "DEE-e-llee", "arrave": "AH-rrah-veh",
    "mbajeni": "MBAH-ye-nee", "quajnë": "KYOO-igh-nuh", "wifi-t": "VIGH-fight", "alo": "ah-LO",
    "mamaja": "mah-MAH-yah", "dymbëdhjetë": "düm-buh-DHYE-tuh", "njëmbëdhjetë": "nyuhm-buh-DHYE-tuh",
    "shëndet": "shuhn-DET", "spital": "spee-TAHL", "shkruani": "SHKROO-ah-nee", "ujërave": "OO-yuh-rah-veh",
    "faleminderit": "fah-le-meen-DE-reet", "edhe": "E-dheh", "fundjavë": "foond-YAH-vuh",
    "përqafoj": "puhr-kyah-FOY", "vajtje": "VIGHT-yeh", "jetojnë": "ye-TOY-nuh", "ardhje": "AHRDH-yeh",
    "dritare": "dree-TAH-reh", "përkthyes": "puhr-KTHÜ-es", "shkruaj": "SHKROO-igh", "livadh": "lee-VAHDH",
    "kambanat": "kahm-BAH-naht", "dang": "dahng", "fight": "fight",
  };
  const PAIRS = ['dh', 'gj', 'll', 'nj', 'rr', 'sh', 'th', 'xh', 'zh'];
  const CONS = { c: 'ts', 'ç': 'ch', gj: 'gy', j: 'y', nj: 'ny', q: 'ky', x: 'dz', xh: 'j' };
  const VOW = { a: 'ah', e: 'e', 'ë': 'uh', i: 'ee', o: 'o', u: 'oo', y: 'ü' };
  // A vowel and the j after it, in one breath.
  const WITHJ = { a: 'igh', e: 'ay', o: 'oy', 'ë': 'uhy', i: 'ee', u: 'ooy', y: 'üy' };
  // Endings that never carry the strength: it stays on the syllable before.
  const LIGHT = /(ur|uar|ër|ël|ën|in|it|un|ut|et|ët|at|es|ës|ash|esh|ësh|em|ëm|ësht)$/;
  const ANTE = /(emi|eni|huni|hemi|heni)$/;
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const w = lower(wd).replace(/[’']/g, "'");
    if (SAID[w]) return SAID[w];
    if (wd.includes('-')) return wd.split('-').map(word).join('-');
    const t = [];
    const s = w.replace(/'/g, '');
    for (let i = 0; i < s.length;) { const p = PAIRS.find(x => s.startsWith(x, i)); t.push(p || s[i]); i += (p || ' ').length; }
    // syllables: one per vowel, with the consonants before it (a cluster that cannot open a word is split)
    const vs = t.map((c, i) => (VOW[c] ? i : -1)).filter(i => i >= 0);
    if (!vs.length) return t.map(c => CONS[c] || c).join('');
    const n = vs.length, ends = VOW[t[t.length - 1]];
    let strong = n - 1;
    if (n > 1 && (ends || LIGHT.test(s))) strong = n - 2;
    if (n > 2 && ANTE.test(s)) strong = n - 3;
    const starts = [0];
    for (let k = 1; k < n; k++) {
      const a = vs[k - 1] + 1, b = vs[k], mid = t.slice(a, b);
      let st = b - Math.min(1, mid.length);
      if (mid.length > 1) {
        const [x, y] = mid.slice(-2);
        if (y === 'j' ? x === 't' || x === 'd' : ((y === 'r' && !['l', 'll', 'rr', 'm', 'n', 'j', 'sh', 's'].includes(x)) || (y === 'l' && 'bpgkf'.includes(x)))) st = b - 2;
        if ((x === 'm' && y === 'b') || (x === 'n' && (y === 'd' || y === 'g'))) st = mid.length > 2 ? b - 2 : b - 1;
        if (mid.length > 2 && (x === 'sh' || x === 's') && ['t', 'k', 'q', 'p'].includes(y)) st = b - 2;
      }
      if (mid[0] === 'j' && st < vs[k - 1] + 2 && mid.length > 1) st = vs[k - 1] + 2;
      starts.push(st);
    }
    const S = starts.map((a, k) => {
      const e = k + 1 < n ? starts[k + 1] : t.length, v = vs[k];
      const head = t.slice(a, v).map(c => CONS[c] || c).join('');
      let rest = t.slice(v + 1, e), vow = VOW[t[v]];
      if (rest[0] === 'j') { vow = WITHJ[t[v]]; rest = rest.slice(1); }
      const y = head + (t[v] === 'e' && !rest.length && vow === 'e' ? 'eh' : vow) + rest.map(c => CONS[c] || c).join('');
      return n > 1 && k === strong ? upper(y) : y;
    });
    return S.join('-');
  }

  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/sq.py reads this list too.
  const NAMES = ['arben', 'elira', 'luan', 'drita', 'dritën', 'hoxha', 'zoti', 'zot', 'zotit', 'shqipëri', 'shqipërinë', 'shqipëria', 'amerika', 'londër', 'londra', 'tirana', 'tiranë', 'durrës', 'durrësi', 'berat', 'jezu', 'krishti', 'krishtlindjet', 'pashkët', 'bajramin', 'bibla', 'biblën', 'skënderbej', 'jani', 'more', 'sim'];
  const LET = 'A-Za-zÇËçë';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'sq',
    bcp47: 'sq-AL',
    name: 'Albanian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Ilir and Anila, until native
    // recordings replace them).
    speakers: { male: 'Arben', female: 'Elira' },
    testPhrase: 'Mirëdita! Si jeni?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-albanian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['sh']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Albanian sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÇË]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÇË]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Albanian changes for who is speaking and who is spoken to: Jam {i|e} lodhur (a man | a woman says "I'm
    // tired"), Pse je {>i|e} trishtuar? (to a man | to a woman). The same forms carry the learner's own name ({Arben|Elira}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
