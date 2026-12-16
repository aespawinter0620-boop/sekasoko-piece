"""Build the portable single-file game served directly by GitHub Pages."""
from argparse import ArgumentParser
from pathlib import Path
import base64
import json
import re

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
OUTPUT = ROOT / "index.html"


def render():
    html = (SOURCE / "shell.html").read_text(encoding="utf-8")
    for marker, filename in (("ENGINE_SOURCE", "engine.js"), ("STORAGE_SOURCE", "storage.js"), ("UI_SOURCE", "ui.js")):
        token = f"<!-- {marker} -->"
        if html.count(token) != 1:
            raise ValueError(f"Expected exactly one {token} in src/shell.html")
        javascript = (SOURCE / filename).read_text(encoding="utf-8")
        if filename == "ui.js":
            showcase = (SOURCE / "showcase.js").read_text(encoding="utf-8")
            placement = json.loads((ROOT / "assets/showcase/awakening/v03/placement-v03.json").read_text(encoding="utf-8"))
            showcase = showcase.replace("// SHOWCASE_DECORATION_SOURCE", "const SHOWCASE_DECORATION = Object.freeze(" + json.dumps(placement, ensure_ascii=False, separators=(",", ":")) + ");")
            javascript = javascript.replace("// SHOWCASE_SOURCE", showcase)
            javascript = javascript.replace("// EXPEDITION_UI_SOURCE", (SOURCE / "expedition-ui.js").read_text(encoding="utf-8"))
            home = (SOURCE / "home-motion.js").read_text(encoding="utf-8") + "\n" + (SOURCE / "home-ui.js").read_text(encoding="utf-8")
            guide = json.loads((ROOT / "assets/home/guide/00070/rig-v01.json").read_text(encoding="utf-8"))
            home = home.replace("null; // HOME_GUIDE_DATA", json.dumps(guide, ensure_ascii=False, separators=(",", ":")) + ";")
            javascript = javascript.replace("// HOME_UI_SOURCE", home)

        html = html.replace(token, "<script>\n" + javascript + "\n</script>")
    def embed(match):
        asset = ROOT / match.group(0)
        if not asset.is_file():
            return match.group(0)  # Optional future media can fall back at runtime.
        return "data:image/webp;base64," + base64.b64encode(asset.read_bytes()).decode("ascii")
    html = re.sub(r"assets/(?:characters|board-skins|showcase|home)/[^\s'\"<>]+\.webp", embed, html)
    crest = ROOT / "assets/board-skins/00001/originals/00001_royal_gold_emblem.png"
    html = html.replace(crest.relative_to(ROOT).as_posix(), "data:image/png;base64," + base64.b64encode(crest.read_bytes()).decode("ascii"))
    return html.encode("utf-8")


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check committed index.html matches src without writing")
    args = parser.parse_args()
    expected = render()
    if args.check:
        if not OUTPUT.exists() or OUTPUT.read_bytes() != expected:
            parser.exit(1, "index.html is out of date. Run npm run build and include index.html.\n")
        print(f"index.html matches src ({len(expected):,} bytes)")
    else:
        OUTPUT.write_bytes(expected)
        print(f"Built index.html ({len(expected):,} bytes)")


if __name__ == "__main__":
    main()
