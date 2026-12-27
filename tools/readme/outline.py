"""Turns text into SVG path data, so README images need no web fonts.

Usage: outline.py FONT_DIR < items.json > paths.json
Each item is {text, font: "display"|"text"|"bold", size}. Returns {d, w} at origin.
Needs: pip install fonttools brotli uharfbuzz
"""
import io, json, sys
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

d = sys.argv[1]


def load(name, wght=None):
    f = TTFont(f"{d}/{name}")
    if wght:
        f = instantiateVariableFont(f, {"wght": wght})
    f.flavor = None
    b = io.BytesIO()
    f.save(b)
    return f, hb.Font(hb.Face(b.getvalue()))


fonts = {
    "display": load("piazzolla-latin-wght-normal.woff2", 800),
    "text": load("alegreya-sans-latin-400-normal.woff2"),
    "bold": load("alegreya-sans-latin-700-normal.woff2"),
}
out = []
for it in json.load(sys.stdin):
    f, h = fonts[it["font"]]
    buf = hb.Buffer()
    buf.add_str(it["text"])
    buf.guess_segment_properties()
    hb.shape(h, buf, {"kern": True, "liga": True, "lnum": True})
    s = it["size"] / f["head"].unitsPerEm
    track = -0.02 * it["size"] if it["font"] == "display" and it["size"] > 60 else 0
    gs, x = f.getGlyphSet(), 0
    pen = SVGPathPen(gs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    for g, p in zip(buf.glyph_infos, buf.glyph_positions):
        gs[f.getGlyphName(g.codepoint)].draw(TransformPen(pen, (s, 0, 0, -s, x + p.x_offset * s, -p.y_offset * s)))
        x += p.x_advance * s + track
    out.append({"d": pen.getCommands(), "w": round(x, 1)})
json.dump(out, sys.stdout)
