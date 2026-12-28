# How the sound is made

Everything the reader hears is a recording. Book 1 is in `docs/assets/audio`, and later books are in a numbered folder beside it, such as `docs/assets/audio/2`. Nothing is generated in the browser, and nothing downloads until the reader turns sound on.

| File | What it is |
| --- | --- |
| `<chapter>-voice.m4a` | The narration |
| `<chapter>.m4a` | The chapter's music |
| `<chapter>-touch.m4a` | Six soft notes that answer a touch on a scene |
| `voice.json` | Where each passage starts, so the page can mark it |

## Narration

The voice is **Kokoro-82M**, an open speech model under the Apache 2.0 licence. The narrator is `af_heart`. Quotations are read by a second voice, `am_michael`. It is a synthetic voice, not a recorded person.

1. Build the page and serve `docs/` on port 8123.
2. `node tools/audio/text.mjs 2 > text.json`, where 2 is the book number
3. `python tools/audio/narrate.py kokoro.onnx voices text.json out` (add chapter ids to record only those). Put Kokoro's voice `.bin` files and its `vocab.json` in `voices`.
4. `sh tools/audio/make.sh out 2`
5. Build the page again.

Names that a dictionary gets wrong, such as Göbekli Tepe or Eratosthenes, are listed at the top of `narrate.py`. **If you change a chapter's text, record that chapter again**, or the voice and the page will disagree. Step 4 needs the `.wav` and `.json` of every chapter, not only the new one.

## Music

`tools/audio/music.py` holds a two-part theme for each chapter and performs it with **MuseScore General**, a set of recorded instruments under the MIT licence (copyright Frank Wen, Michael Cowgill, S. Christian Collins and others). Its string section comes from Versilian Studios Chamber Orchestra 2 Community Edition (CC0).

The themes of later books are in files of their own, such as `themes_2.py` and `themes_10.py`.

The script plays like a small group and not like a grid: phrases lean forward and ease back, notes swell and fade, winds slide into long notes, and players land a few milliseconds apart. The scales are moods, not reconstructions of ancient music.

`python tools/audio/music.py --book 2 MuseScore_General_Full.sf2 work docs/assets/audio/2`

## Size

GitHub Pages allows a site 1 GB, and fifteen books have to fit. `tools/audio/encode.sh` masters and packs every recording with the Fraunhofer AAC encoder (`apt install fdkaac`), which stays clean at low rates and plays in every browser.

| Sound | Rate |
| --- | --- |
| Narration | 28 kbit/s, mono |
| Music | 56 kbit/s, stereo |
| Touch notes | 56 kbit/s, stereo |

A book of twenty chapters comes to about 42 MB, and all fifteen books must stay under the 1 GB limit of GitHub Pages. Always encode from the `.wav` files, never from an `.m4a`, or the sound gets worse each time.

## Levels

Narration is mastered to about -17 LUFS and music to about -20. While the narrator speaks, the music drops to 40 percent of its set level. The reader's two volume sliders sit on top of that, and the choice is saved in their browser.
