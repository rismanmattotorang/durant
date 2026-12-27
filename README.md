<p align="center">
  <a href="https://rismanmattotorang.github.io/durant/book-1/"><img src="docs/media/journey.gif" width="100%" alt="An animated river journey past Göbekli Tepe, the ziggurat of Ur, Giza, the Ishtar Gate, Persepolis, Sanchi, Beijing, Mount Fuji and a 1935 skyline, ending at a radio telescope under the stars"></a>
</p>

<h1 align="center">The Story of Civilization, interactive</h1>

<p align="center"><b>Will Durant’s history of the world, retold so you can press the clay, tip the scales and decode the signal.</b><br>Book 1, <i>Our Oriental Heritage</i>, is open now. Free, no sign-up, works on a phone.</p>

<p align="center"><a href="https://rismanmattotorang.github.io/durant/book-1/"><img src="docs/media/read.svg" height="56" alt="Read Book 1 now"></a></p>

<p align="center"><a href="https://rismanmattotorang.github.io/durant/">All volumes</a> · <a href="docs/media/tour.mp4">Watch the 49-second tour</a> · <a href="docs/paper/paper.pdf">Read the paper</a> · <a href="guide/teaching.md">Teach with it</a> · <a href="guide/adding-a-volume.md">Add a volume</a></p>

---

## Learn by doing something

Most summaries tell you what a book says. This one hands you a working piece of each idea. Thirteen short chapters hold twenty interactive scenes, all drawn and coded for this edition.

<table>
<tr>
<td width="50%"><a href="https://rismanmattotorang.github.io/durant/book-1/#atlas"><img src="docs/media/map.jpg" alt="Map of civilizations with a timeline"></a><br><b>Travel six thousand years.</b> Watch the alphabet, paper and zero cross the map.</td>
<td width="50%"><a href="https://rismanmattotorang.github.io/durant/book-1/#scene-engine"><img src="docs/media/engine.jpg" alt="A mudbrick city controlled by six sliders"></a><br><b>Run a civilization.</b> Six conditions hold a city up. Take one away.</td>
</tr>
<tr>
<td><a href="https://rismanmattotorang.github.io/durant/book-1/#scene-clay"><img src="docs/media/clay.jpg" alt="Clay tablets showing a sign and pressed wedges"></a><br><b>Write in clay.</b> Turn a picture into cuneiform, then press your own.</td>
<td><a href="https://rismanmattotorang.github.io/durant/book-1/#scene-law"><img src="docs/media/law.jpg" alt="Balance scale comparing harm and penalty"></a><br><b>Test Hammurabi’s justice.</b> Same injury, different victim, different price.</td>
</tr>
<tr>
<td><a href="https://rismanmattotorang.github.io/durant/book-1/#scene-print"><img src="docs/media/print.jpg" alt="Woodblock print of a mountain, sun and sea"></a><br><b>Print a woodblock scene.</b> One carved block for every colour.</td>
<td><a href="https://rismanmattotorang.github.io/durant/book-1/#scene-signal"><img src="docs/media/signal.jpg" alt="A decoded pixel message showing a person and a ziggurat"></a><br><b>Decode a signal.</b> Find the width that turns noise into a picture.</td>
</tr>
</table>

<p align="center"><img src="docs/media/scenes.gif" width="85%" alt="Clips of the map, city, law, print, threads, signal and galaxy scenes in use"></p>

## Connect the dots

Durant ends Book 1 with a list of what the West owes to Asia and Egypt. This edition carries the threads forward, into the AI era and the search for other civilizations.

```mermaid
flowchart LR
  subgraph then [What Book 1 describes]
    S[Sumer: writing]
    B[Babylon: law and the sky]
    I[India: zero and the mind]
    P[Persia: administration]
    J[Judea: justice]
  end
  subgraph now [The AI era]
    L[Language models]
    G[AI governance]
    M[Machine minds]
    C[Digital computing]
  end
  subgraph next [If we make contact]
    R[Listening for signals]
    X[Messages to space]
    V[Contact protocols]
  end
  S --> L
  B --> G
  J --> G
  P --> G
  I --> M
  I --> C
  L -.-> X
  C -.-> R
  G -.-> V
```

Solid lines are history or present fact, read through Durant. Dotted lines are speculation, and the book labels them that way every time.

## What is inside

| | Chapter | You will | Durant |
|---|---|---|---|
| 1 | What a civilization needs | Balance six conditions | Intro, I to VI |
| 2 | Sumer writes it down | Press cuneiform into clay | VII |
| 3 | Egypt keeps time by a river | Turn a year on the Nile | VIII |
| 4 | Babylon measures and judges | Weigh a law, read a base-60 clock | IX |
| 5 | An army falls, an alphabet travels | Spell your name in Phoenician | X, XI |
| 6 | Judea argues with power | Widen the circle of who counts | XII |
| 7 | Persia runs a world | Race a message from Sardis to the stars | XIII |
| 8 | India looks inward, and counts | Turn the eightfold wheel, compare number systems | XIV to XXII |
| 9 | China asks how to live together | Put modern problems to six philosophers | XXIII to XXVII |
| 10 | Japan borrows and transforms | Print a view, block by block | XXVIII to XXXI |
| 11 | What we inherited | Follow threads across 5,000 years | Envoi |
| 12 | The eight elements, now | Debate Durant’s checklist for AI | Beyond the book |
| 13 | If someone is listening | Decode, estimate, and pack a message | Beyond the book |

Each history chapter also has a short “since 1935” note on what later research changed, a question to check yourself, and an optional read-aloud. Correct answers carve a figure into your own cylinder seal.

## How honest is it?

- **Original words.** The text summarizes Durant and does not reproduce him, apart from his one-sentence definition of civilization. Buy or borrow the book for the real prose.
- **Corrected where needed.** Durant wrote in 1935. Göbekli Tepe, ancient DNA and the Persepolis archives have changed parts of the story, and the chapters say so.
- **Three voices, kept apart.** Durant’s view, this edition’s modern reading, and speculation about contact are labelled separately.
- **Not yet tested in classrooms.** The [paper](docs/paper/paper.pdf) explains the design choices and their limits.

Sources are listed at the end of the book.

## How it is built

Plain HTML, CSS and SVG. No framework, no tracking, no external requests. Text lives in one content file, and a small script turns it into the page.

```mermaid
flowchart LR
  A[content/book-1.mjs<br>text, questions, sources] --> B[tools/build.mjs]
  D[content/map.json<br>map outline] --> B
  B --> E[docs/book-1/index.html]
  F[docs/assets<br>scenes, river, styles, fonts] --> E
  E --> W[Pages workflow] --> G[GitHub Pages]
```

```sh
node tools/build.mjs                       # rebuild docs/ (Node 18 or later, nothing to install)
python3 -m http.server 8000 -d docs        # preview at http://localhost:8000
```

**Publishing.** Every push to the default branch publishes `docs/` through [the Pages workflow](.github/workflows/pages.yml). In Settings, then Pages, the source is set to “GitHub Actions”.

## The road ahead

Book 1 is the first of eleven. The other volumes are on the shelf as planned, and [adding one](guide/adding-a-volume.md) starts with a new content file.

1. **Our Oriental Heritage** (open)
2. The Life of Greece
3. Caesar and Christ
4. The Age of Faith
5. The Renaissance
6. The Reformation
7. The Age of Reason Begins
8. The Age of Louis XIV
9. The Age of Voltaire
10. Rousseau and Revolution
11. The Age of Napoleon

## Credits

*The Story of Civilization* is by Will and Ariel Durant, published by Simon and Schuster. This is an independent study guide, not affiliated with or endorsed by the Durant estate or the publisher. Typefaces are Piazzolla, Alegreya Sans and Noto, under the SIL Open Font License. The map outline is from Natural Earth.
