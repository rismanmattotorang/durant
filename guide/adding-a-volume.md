# Adding a volume

1. **Copy the content file.** Duplicate `content/book-15.mjs` as `content/book-16.mjs`. Each chapter has a title, dates, a lead, body text, scenes, key dates, people, a quotation, a then/now/next strip, a “since” note and one question. Give every chapter its own id. (Book 1 is split over three files, because it grew over time.)
2. **Teach the build script about it.** Copy `content/book-15-page.mjs` for the words that belong to the page and not to a chapter: the opening, the map, the keepsake at the end and the list of scripts. Then import both files in `tools/build.mjs` and add a `bookPage` call. The new map comes from a script like `tools/map-15.mjs`.
3. **Draw the scenes.** A scene is a function on `D.scenes` that receives an empty element and fills it. Element ids must be unique in the whole book, so start each one with two letters that no other scene uses. See `docs/assets/faith-3.js`. The opening voyage is a list of stops passed to `D.voyage`, as in `docs/assets/faith-hero.js`. Use `D.loop` for animation so it stops off screen, and `D.tween` so reduced motion is respected.
4. **Add an opener.** Add one drawing per chapter id to `D.motifs`, as `docs/assets/faith-hero.js` does.
5. **Open it in the library.** Set `path` for the volume in `content/series.mjs`. The home page then lights its alcove and links to it. The release date for the countdown is in the same file, and the drawings are in `content/emblems.mjs`.
   Add the book to the `books` list in `tools/build.mjs`, so its chapters appear on the home page and in search. Give it a stop or two in `content/paths.mjs`, the ideas that cross books.
6. **Give each chapter a voice and a piece of music.** Follow [how the sound is made](audio.md).
7. **Build and check.** Run `node tools/build.mjs`, then look at the page at phone and desktop widths, in light and dark.

## House rules for text

- Write original summary. Do not paste passages from the book.
- Say whose claim it is: Durant’s, later scholarship’s, or this edition’s.
- Label speculation as speculation.
- Add a source for any fact about the present.

## The map

The maps in `content/` are already generated. To change an area or its cities, edit `tools/map.mjs`, or the numbered file for a later book, such as `tools/map-5.mjs`, and follow the note at the top.

## The README images

`tools/readme/draw.mjs` draws the header, buttons and thread diagram. `tools/readme/film.mjs` films the feature cards from the live scenes and photographs the chapter tiles and the library. Each file says at the top what it needs. Run them after changing a scene that appears there.
