# Checking the Albanian: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches standard Albanian, *ti* to a friend and *ju* to a stranger. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Mirëdita* → *mee-ruh-DEE-tah*). The rules and the list of exceptions, `SAID`, are in [app/lang.js](../app/lang.js).
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| *wifi* | The voices say VIGH-figh. Or do people say WIGH-figh? |
| *juaj*, *ruaj*, *rruaj*, *diell* | The guide says YOO-igh, ROO-igh, RROO-igh, DEE-ell: is the strong part right? |
| the guide | Is the strong syllable in the right place in every word? |
| `tung`, `hi-friend` | *Tungjatjeta*, *Ç'kemi*: used as the notes say? |
| `nice-to-meet` | *Gëzohem!* alone: natural? |
| `cash` | *Vetëm me para në dorë* |
| `takeaway` | *Për ta marrë me vete* |
| `how-get` | *Si shkohet te kalaja?* |
| `first-time` | *Jam këtu për herë të parë* |
| `miss-you` | *Më ka marrë malli për ty* |
| `call-later` | *Të marr më vonë*: clear without *në telefon*? |
| `wow`, `oh-no` | *Ua, sa bukur!*, *Obobo!* |
| `think-so` | *Besoj se po* |
| `guest`, `besa` | The two sayings and their stories |
| `lek-thousand` | Do people still count in old lek as the note says? |
| the faith unit | *Në dashtë Zoti*, *Zoti ju bekoftë*, *Po lutem për ty*: what believers say today? |
| Tricky sounds | Can you hear every pair in the two computer voices, above all *q* and *ç*? |
| `jani` (song) | The words to Frère Jacques were written for this course: is there a version children really sing? |
| `himni`, `more`, `nata` | The words as they are usually sung? *More* is written a little closer to the standard than the Arbëresh sing it. |
| `psalmi` | Psalm 23 is in our own simple words, not from one printed Bible. |
