"""Build the ÄGAPĒ accent supplements with uv run --with fonttools scripts/macrons.py."""
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

folder = Path(__file__).resolve().parents[1] / "src/app/fonts"


def bounds(glyph):
    pen = BoundsPen(None)
    glyph.draw(pen)
    return pen.bounds


def draw_umlaut(chars, pen):
    # Keep both original handwritten dots. At mobile sizes the native gap
    # is just 20/2048 em, so move each dot out by 96 units.
    recorded = RecordingPen()
    chars["Adieresis"].draw(recorded)
    contour = RecordingPen()
    for op, points in recorded.value:
        contour.value.append((op, points))
        if op not in ("closePath", "endPath"):
            continue
        box = BoundsPen(None)
        contour.replay(box)
        left, bottom, right, _ = box.bounds
        shift = 0
        if bottom > bounds(chars["A"])[3]:
            shift = -96 if left + right < chars["A"].width else 96
        contour.replay(TransformPen(pen, (1, 0, 0, 1, shift, 0)))
        contour = RecordingPen()


def build(file, family, style, letters, macron):
    source = TTFont(folder / file)
    chars = source.getGlyphSet()
    mark = chars[source.getBestCmap()[macron]]
    stem = family.replace(" ", "")
    ps_name = stem + "-" + style
    outlines, metrics, cmap = {}, {}, {}
    for code, name, base in [(None, ".notdef", ".notdef"), *letters]:
        metrics[name] = source["hmtx"][base]
        pen = T2CharStringPen(metrics[name][0], chars)
        if code is not None:
            cmap[code] = name
        if name == "Adieresis":
            draw_umlaut(chars, pen)
        else:
            chars[base].draw(pen)
            if code is not None:
                left, _, right, top = bounds(chars[base])
                x0, _, x1, _ = bounds(mark)
                offset = round((left + right - x0 - x1) / 2)
                lift = top - bounds(chars["e"])[3]
                mark.draw(TransformPen(pen, (1, 0, 0, 1, offset, lift)))
        outlines[name] = pen.getCharString()

    font = FontBuilder(source["head"].unitsPerEm, isTTF=False)
    font.setupGlyphOrder(list(outlines))
    font.setupCharacterMap(cmap)
    font.setupCFF(ps_name, {"FullName": family, "FamilyName": family, "Weight": style}, outlines, {})
    font.setupHorizontalMetrics(metrics)
    font.setupHorizontalHeader(**{k: getattr(source["hhea"], k) for k in ("ascent", "descent", "lineGap")})
    names = {
        "familyName": family, "styleName": style, "psName": ps_name, "fullName": family + " " + style,
        "copyright": source["name"].getDebugName(0), "designer": source["name"].getDebugName(9),
    }
    font.setupNameTable({k: v for k, v in names.items() if v})
    font.setupOS2(**{k: getattr(source["OS/2"], k) for k in (
        "sTypoAscender", "sTypoDescender", "sTypoLineGap", "usWinAscent", "usWinDescent",
        "sxHeight", "sCapHeight", "usWeightClass", "fsType")})
    font.setupPost()
    font.font.flavor = "woff"
    font.font.recalcTimestamp = False
    font.font["head"].created = font.font["head"].modified = source["head"].modified
    font.save(folder / (stem + ".woff"))


build("ASSerifSans.otf", "Agape Macrons", "Bold",
      [(0x112, "Emacron", "E"), (0x113, "emacron", "e")], 0x02C9)
build("VanillaCreamOx-Regular.otf", "Vanilla Accents", "Regular",
      [(0xC4, "Adieresis", "Adieresis"), (0x112, "Emacron", "E")], 0x0304)
