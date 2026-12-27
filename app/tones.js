// Albanian's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Albanian builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Albanian, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'the', title: 'The is at the end', note: 'A book is një libër; the book, libri. A man’s word takes i or u, a woman’s a or ja.',
      words: [W('libër', 'a book'), W('libri', 'the book'), W('mik', 'a friend'), W('miku', 'the friend'), W('vajzë', 'a girl'), W('vajza', 'the girl'), W('shtëpi', 'a house'), W('shtëpia', 'the house')] },
    { key: 'obj', title: 'What you want or see', note: 'The thing you see, want or lose takes n at the end.',
      words: [W('çelësi', 'the key'), W('kërkoj çelësin', 'I’m looking for the key'), W('drita', 'the light'), W('fike dritën', 'turn off the light'), W('kafeja', 'the coffee'), W('dua kafenë', 'I want the coffee')] },
    { key: 'ie', title: 'I and e in front', note: 'Many adjectives have a little word in front: i for a man’s word, e for a woman’s.',
      words: [W('i mirë', 'good (a man’s word)'), W('e mirë', 'good (a woman’s word)'), W('i ri', 'young, new'), W('e re', 'young, new'), W('i lodhur', 'tired (a man)'), W('e lodhur', 'tired (a woman)')] },
    { key: 'my', title: 'My and your come after', note: 'The thing first, then whose it is.',
      words: [W('vëllai im', 'my brother'), W('motra ime', 'my sister'), W('vëllai yt', 'your brother'), W('motra jote', 'your sister'), W('shtëpia jonë', 'our house')] },
    { key: 'te', title: 'Të: that I', note: 'After I want, I can and I must comes të, and the verb.',
      words: [W('shkoj', 'I go'), W('dua të shkoj', 'I want to go'), W('mund të shkoj', 'I can go'), W('duhet të shkoj', 'I must go')] },
    { key: 'will', title: 'Do të: will', note: 'Do të before the verb is the whole future.',
      words: [W('vij', 'I come'), W('do të vij', 'I will come'), W('punoj', 'I work'), W('do të punoj', 'I will work'), W('nuk do të vij', 'I won’t come')] },
    { key: 'now', title: 'Po: right now', note: 'Po alone is yes. Before a verb it means: at this moment.',
      words: [W('ha', 'I eat'), W('po ha', 'I’m eating'), W('lexoj', 'I read'), W('po lexoj', 'I’m reading'), W('bie shi', 'it rains'), W('po bie shi', 'it’s raining')] },
    { key: 'not', title: 'Nuk and s’', note: 'Nuk before a verb is not. In quick speech it is only s’.',
      words: [W('kam', 'I have'), W('nuk kam', 'I don’t have'), W('s’kam', 'I don’t have (quick)'), W('kuptoj', 'I understand'), W('nuk kuptoj', 'I don’t understand')] },
    { key: 'ask', title: 'A: a question', note: 'A at the front turns a sentence into a question.',
      words: [W('flisni shqip', 'you speak Albanian'), W('a flisni shqip?', 'do you speak Albanian?'), W('ka kohë', 'there is time'), W('a ka kohë?', 'is there time?')] },
    { key: 'who', title: 'I, you, he, she', note: 'The end of the verb says who. The little word can stay at home.',
      words: [W('punoj', 'I work'), W('punon', 'you work, he or she works'), W('punojmë', 'we work'), W('punoni', 'you work (politely, or several)'), W('punojnë', 'they work')] },
    { key: 'like', title: 'It pleases me', note: 'What you like is the one that does it.',
      words: [W('më pëlqen', 'I like it'), W('të pëlqen', 'you like it'), W('i pëlqen', 'he or she likes it'), W('na pëlqen', 'we like it'), W('më dhemb koka', 'my head hurts')] },
    { key: 'past', title: 'Yesterday', note: 'The most common ending for I is va; many short verbs have a past of their own.',
      words: [W('punova', 'I worked'), W('shkova', 'I went'), W('harrova', 'I forgot'), W('isha', 'I was'), W('pashë', 'I saw'), W('hëngra', 'I ate'), W('erdha', 'I came')] },
    { key: 'more', title: 'More and most', note: 'Më is more, and also the most.',
      words: [W('i madh', 'big'), W('më i madh', 'bigger'), W('më i madhi', 'the biggest'), W('mirë', 'well'), W('më mirë', 'better'), W('më i miri', 'the best')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'll-1', kind: 'll', title: 'pula or pulla', words: [W('pula', 'the hen'), W('pulla', 'the stamp')] },
    { key: 'll-2', kind: 'll', title: 'mal or mall', words: [W('mal', 'a mountain'), W('mall', 'longing')] },
    { key: 'rr-1', kind: 'rr', title: 'ara or arra', words: [W('ara', 'the field'), W('arra', 'the walnut')] },
    { key: 'rr-3', kind: 'rr', title: 'ruaj or rruaj', words: [W('ruaj', 'I keep, I guard'), W('rruaj', 'I shave')] },
    { key: 'y-2', kind: 'y', title: 'ti or ty', words: [W('ti', 'you'), W('ty', 'you (after for, with)')] },
    { key: 'q-1', kind: 'q', title: 'qaj or çaj', words: [W('qaj', 'I cry'), W('çaj', 'tea')] },
    { key: 'q-2', kind: 'q', title: 'qep or çep', words: [W('qep', 'I sew'), W('çep', 'a corner, a spout')] },
    { key: 'dh-2', kind: 'dh', title: 'edhe or ethe', words: [W('edhe', 'also'), W('ethe', 'a fever')] },
    { key: 'll-3', kind: 'll', title: 'fole or folle', words: [W('fole', 'a nest'), W('folle', 'you spoke')] },
    { key: 'y-1', kind: 'y', title: 'di or dy', words: [W('di', 'I know'), W('dy', 'two')] },
    { key: 'y-3', kind: 'y', title: 'kiç or kyç', words: [W('kiç', 'the stern of a boat'), W('kyç', 'a lock')] },
    { key: 'c-1', kind: 'c', title: 'cili or çili', words: [W('cili', 'which one'), W('çili', 'he opened, it bloomed')] },
    { key: 'c-2', kind: 'c', title: 'ca or ça', words: [W('ca', 'some, a few'), W('ça', 'what (in quick speech)')] },
    { key: 'e-1', kind: 'e', title: 'me or më', words: [W('me', 'with'), W('më', 'me, more')] },
    { key: 'e-2', kind: 'e', title: 'te or të', words: [W('te', 'at, to'), W('të', 'that, to')] },
  ];
  const KINDS = { ll: 'l or ll', rr: 'r or rr', y: 'i or y', q: 'q or ç', dh: 'dh or th', c: 'c or ç', e: 'e or ë' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
