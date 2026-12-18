"""Build the site's self-contained WOFF2 faces, leaving the source OTFs intact.

Run: uv run --with fonttools --with brotli scripts/build_accents.py
"""

from pathlib import Path
from unicodedata import normalize

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont


def bounds(glyph):
    pen = BoundsPen(None)
    glyph.draw(pen)
    return pen.bounds


def patch(font, style):
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap().copy()
    cff = font["CFF "].cff
    top = cff.topDictIndex[0]
    strings = top.CharStrings
    order = list(font.getGlyphOrder())
    metrics = font["hmtx"].metrics
    native_mark = 0xAF if style == "blast" else 0x304
    bar = glyphs[cmap[native_mark]]
    # The ink of the textured face extends past the stems. Use advance
    # widths instead of those ink bounds to center its accents.
    for letter in "AEIOUaeiou":
        base = cmap[ord(letter)]
        stem = glyphs[base]
        left, _, right, top_y = bounds(stem)
        advance = metrics[base][0]
        center = advance / 2 if style == "blast" else (left + right) / 2
        upper = letter.isupper()
        if letter == "i" and style == "blast":
            stem = glyphs[cmap[ord("í")]]
        for accent, suffix in [("\u0304", "macron"), ("\u0308", "dieresis")]:
            code = ord(normalize("NFC", letter + accent))
            name = cmap.get(code, letter + suffix)
            width = metrics.get(name, metrics[base])[0]
            pen = T2CharStringPen(width - top.Private.nominalWidthX, glyphs)
            if letter == "i" and style == "blast":
                # Reuse the existing dotless stem of i-acute.
                strokes = RecordingPen()
                stem.draw(strokes)
                contour = RecordingPen()
                for op, args in strokes.value:
                    contour.value.append((op, args))
                    if op == "closePath":
                        box = BoundsPen(None)
                        contour.replay(box)
                        if box.bounds[1] < 700:
                            contour.replay(pen)
                        contour = RecordingPen()
            else:
                stem.draw(pen)
            if style == "blast":
                # Two discrete ink dots replace the original joined shape.
                edge = 920 if upper else 725
                bar_width, bar_height = (260 if letter in "Ii" else 315), 115
                dot_width, dot_height, gap = 135, 162, 110
            else:  # Vanilla Cream, in 2048 units per em.
                edge = round(top_y) + 145
                bar_width, bar_height = (330 if letter in "Ii" else 480), 90
                dot_width, dot_height, gap = 106, 146, 204

            def place(mark, x, y, w, h):
                x0, y0, x1, y1 = bounds(mark)
                sx, sy = w / (x1 - x0), h / (y1 - y0)
                matrix = (sx, 0, 0, sy, x - sx * (x0 + x1) / 2, y - sy * y0)
                mark.draw(TransformPen(pen, matrix))

            if suffix == "macron":
                place(bar, center, edge, bar_width, bar_height)
            else:
                dot = glyphs[cmap[ord(".")]]
                for direction in (-1, 1):
                    x = center + direction * (gap + dot_width) / 2
                    place(dot, x, edge, dot_width, dot_height)
            char = pen.getCharString(private=top.Private, globalSubrs=cff.GlobalSubrs)
            if name in strings.charStrings:
                strings[name] = char
            else:
                strings.charStrings[name] = len(strings.charStringsIndex)
                strings.charStringsIndex.append(char)
                order.append(name)
            for table in font["cmap"].tables:
                if table.isUnicode():
                    table.cmap[code] = name
            metrics[name] = (width, round(char.calcBounds(None)[0]))
    top.charset = order
    font.setGlyphOrder(order)
    font["maxp"].numGlyphs = len(order)
    font["OS/2"].recalcUnicodeRanges(font)
    if "DSIG" in font:
        del font["DSIG"]
    font.flavor = "woff2"


def build(folder, out, sources):
    for file, style in sources:
        font = TTFont(folder / (file + ".otf"), recalcTimestamp=False)
        patch(font, style)
        target = out / (file + "-Latin.woff2")
        font.save(target)
        # Reopen the serialized font and verify the added characters.
        test = TTFont(target)
        for ch in "ÄËÏÖÜäëïöüĀĒĪŌŪāēīōū":
            key = test.getBestCmap()[ord(ch)]
            assert bounds(test.getGlyphSet()[key]), ch
        print(target, target.stat().st_size)


if __name__ == "__main__":
    folder = Path(__file__).resolve().parents[1] / "src/app/fonts"
    build(
        folder,
        folder,
        [
            ("bitblastsans-regular", "blast"),
            ("bitblastsans-textured", "blast"),
            ("VanillaCreamOx-Regular", "cream"),
        ],
    )
