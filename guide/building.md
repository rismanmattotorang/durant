# Running and building the library

## Run it on your computer

You need Python 3 to preview, and Node 18 or later to rebuild. There is nothing to install.

```sh
git clone https://github.com/rismanmattotorang/durant.git
cd durant
python3 -m http.server 8000 -d docs     # open http://localhost:8000
node tools/build.mjs                    # rebuild after changing content/
```

## How it is built

Plain HTML, CSS and SVG. No framework, no tracking, no external requests. The illustrations are drawn in code, and scenes pause when they leave the screen.

```mermaid
flowchart LR
  A["content/<br>text, questions, sources"] --> B["tools/build.mjs"]
  B --> C["docs/<br>the finished site"]
  D["docs/assets/<br>scenes, art, type"] --> C
  C --> E["Pages workflow"] --> F["Live web book"]
```

| Folder | What it holds |
|---|---|
| `content/` | The text of each volume, the volume list and the map outline |
| `docs/` | The published site, including `assets/`, `media/` and the paper |
| `tools/` | The site builder, plus `readme/`, which draws and films the images for the README |
| `tools/audio/` | Scripts that record the narration and perform the music. See [how the sound is made](audio.md) |
| `guide/` | Notes for teachers and for adding a volume |

Every push to the default branch publishes the site through [this workflow](../.github/workflows/pages.yml).

## Add to it

Text lives apart from code, so a new volume starts with one content file. The [volume guide](adding-a-volume.md) walks through it. Corrections are welcome: please open an issue with a source.

Typefaces: Piazzolla, Alegreya Sans and Noto, under the SIL Open Font License. Map outline: Natural Earth.
