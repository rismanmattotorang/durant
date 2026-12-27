# Adding a volume

1. **Copy the content file.** Duplicate `content/book-1.mjs` as `content/book-2.mjs`. Each chapter has a title, dates, a lead, body text, scenes, a then/now/next strip, a “since” note and one question. Key dates, people and quotations are in `content/book-1-more.mjs`. The two chapters that run across the book are in `content/book-1-themes.mjs`.
2. **Teach the build script about it.** `tools/build.mjs` currently builds Book 1. Import the new file and call the page template for it. The opening journey, the map and the seal text in that template are written for Book 1, so give the new volume its own.
3. **Draw the scenes.** A scene is a function on `D.scenes` that receives an empty element and fills it. See `docs/assets/scenes-1.js`. Use `D.loop` for animation so it stops off screen, and `D.tween` so reduced motion is respected.
4. **Add an opener.** `D.motif` in `docs/assets/core.js` holds one emblem per chapter id.
5. **Open it in the library.** Set `path` for the volume in `content/series.mjs`. The home page then lights its alcove and links to it. The release date for the countdown is in the same file, and the drawings are in `content/emblems.mjs`.
6. **Give each chapter a mood.** `docs/assets/music.js` holds a root note, a scale and a lead voice per chapter id.
7. **Build and check.** Run `node tools/build.mjs`, then look at the page at phone and desktop widths, in light and dark.

## House rules for text

- Write original summary. Do not paste passages from the book.
- Say whose claim it is: Durant’s, later scholarship’s, or this edition’s.
- Label speculation as speculation.
- Add a source for any fact about the present.

## The map

`content/map.json` is already generated. To change its area or cities, edit `tools/map.mjs` and follow the note at the top.

## The README images

`tools/readme/draw.mjs` draws the header, buttons and thread diagram. `tools/readme/film.mjs` films the feature cards from the live scenes and photographs the chapter tiles and the library. Each file says at the top what it needs. Run them after changing a scene that appears there.
