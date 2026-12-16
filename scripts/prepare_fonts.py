"""Create compact, licensed web fonts from the locked Fontsource packages.

Run after updating the font packages or adding characters outside the current
Latin set. The files are committed, so deployment needs neither Python nor pip.
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
VENDOR = ROOT / "node_modules" / "@fontsource-variable"
DEST = ROOT / "src" / "app" / "fonts"
LICENSES = ROOT / "public" / "fonts"

# Keep ASCII, Western European accents and typographic punctuation. The italic
# face is used only for the role in the hero, at one exact weight.
CHARACTERS = set(range(32, 127)) | set(range(160, 256)) | set(range(0x2000, 0x2070))
CHARACTERS.update(map(ord, "€™"))


def prepare(package: str, family: str, italic: bool = False) -> None:
    style = "italic" if italic else "normal"
    path = VENDOR / package / "files" / f"{package}-latin-wght-{style}.woff2"
    font = TTFont(path, recalcTimestamp=False)
    copyright_text = font["name"].getDebugName(0)
    if italic:
        instantiateVariableFont(font, {"wght": 460}, inplace=True)
    options = subset.Options()
    options.layout_features = ["kern", "liga", "clig", "calt", "ccmp", "locl", "mark", "mkmk"]
    options.name_IDs += [13, 14]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=CHARACTERS)
    subsetter.subset(font)
    # Give these modified subsets distinct names, including the PostScript name.
    subfamily = "Italic" if italic else "Regular"
    full_name = f"{family} {subfamily}"
    names = {1: family, 2: subfamily, 3: full_name, 4: full_name,
             6: full_name.replace(" ", "-"), 16: family, 17: subfamily}
    table = font["name"]
    for name_id, value in names.items():
        table.removeNames(nameID=name_id)
        table.setName(value, name_id, 3, 1, 0x409)
    if "fvar" in font:
        for instance in font["fvar"].instances:
            instance.postscriptNameID = 0xFFFF
    output = DEST / f"{family.lower().replace(' ', '-')}-{style}.woff2"
    font.save(output)
    print(f"{output.name}: {path.stat().st_size} -> {output.stat().st_size} bytes")
    license_text = (VENDOR / package / "LICENSE").read_text(encoding="utf-8")
    (LICENSES / f"{package}-OFL.txt").write_text(
        f"{copyright_text}\n\n{license_text.strip()}\n", encoding="utf-8", newline="\n"
    )


if __name__ == "__main__":
    DEST.mkdir(parents=True, exist_ok=True)
    LICENSES.mkdir(parents=True, exist_ok=True)
    prepare("dm-sans", "Portfolio Sans")
    prepare("source-serif-4", "Portfolio Serif")
    prepare("source-serif-4", "Portfolio Serif", italic=True)
