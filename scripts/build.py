"""Build the portable single-file game served directly by GitHub Pages."""
from argparse import ArgumentParser
from pathlib import Path
import base64
import json
import re
import gzip

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
OUTPUT = ROOT / "index.html"


def portable_wrapper(html, encoded):
    head = html.split('<style>', 1)[0]
    loader = (SOURCE / 'portable-loader.js').read_text(encoding='utf-8')
    return (head + '<style>body{margin:0;background:#050b13;color:#ead8ae;font:14px serif}#portableLoading{position:fixed;inset:0;display:grid;place-items:center}</style></head><body><p id="portableLoading" role="status">起動しています…</p><script type="application/octet-stream" id="portablePayload">').encode('utf-8') + encoded + ('</script><script>' + loader + '</script></body></html>').encode('utf-8')


def decode_archive(encoded):
    lookup = {byte: i for i, byte in enumerate(b for b in range(1, 128) if b not in (13, 60))}
    decoded = bytearray()
    buffer = bits = 0
    value = -1
    for byte in encoded:
        digit = lookup[byte]
        if value < 0:
            value = digit
            continue
        value += digit * 125
        buffer |= value << bits
        bits += 13 if value & 8191 > 7432 else 14
        while bits >= 8:
            decoded.append(buffer & 255)
            buffer >>= 8
            bits -= 8
        value = -1
    if value >= 0:
        decoded.append((buffer | value << bits) & 255)
    return gzip.decompress(decoded)


def render(portable=True):
    html = (SOURCE / "shell.html").read_text(encoding="utf-8")
    for marker, filename in (("ENGINE_SOURCE", "engine.js"), ("STORAGE_SOURCE", "storage.js"), ("UI_SOURCE", "ui.js")):
        token = f"<!-- {marker} -->"
        if html.count(token) != 1:
            raise ValueError(f"Expected exactly one {token} in src/shell.html")
        javascript = (SOURCE / filename).read_text(encoding="utf-8")
        if filename == "ui.js":
            javascript = javascript.replace("// BACKUP_UI_SOURCE", (SOURCE / "backup-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// UI_ICONS_SOURCE", (SOURCE / "ui-icons.js").read_text(encoding="utf-8"))
            showcase = (SOURCE / "showcase.js").read_text(encoding="utf-8")
            placement = json.loads((ROOT / "assets/showcase/awakening/v03/placement-v03.json").read_text(encoding="utf-8"))
            showcase = showcase.replace("// SHOWCASE_DECORATION_SOURCE", "const SHOWCASE_DECORATION = Object.freeze(" + json.dumps(placement, ensure_ascii=False, separators=(",", ":")) + ");")
            javascript = javascript.replace("// SHOWCASE_SOURCE", showcase)
            javascript = javascript.replace("// WD_UI_SOURCE", (SOURCE / "royal-ui.js").read_text(encoding="utf-8") + "\n" + (SOURCE / "wd-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// LIBRARY_UI_SOURCE", (SOURCE / "library-visuals.js").read_text(encoding="utf-8") + "\n" + (SOURCE / "library-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// SUMMON_UI_SOURCE", "\n;\n".join((SOURCE / name).read_text(encoding="utf-8") for name in ["sister-motion.js","commerce-motion.js","commerce-parts.js","summon-media.js","summon-ten.js","summon-common.js","summon-compose.js","summon-connect.js","summon-animation.js","summon-ui.js"]))
            javascript = javascript.replace("// SHOP_UI_SOURCE", "\n;\n".join((SOURCE / name).read_text(encoding="utf-8") for name in ["shop-visuals.js","shop-media.js","shop-sale.js","shop-ui.js"]))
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
    html = re.sub(r"assets/(?:characters|board-skins|showcase|home|economy|library|summon|shop)/[^\s'\"<>]+\.webp", embed, html)
    crest = ROOT / "assets/board-skins/00001/originals/00001_royal_gold_emblem.png"
    html = html.replace(crest.relative_to(ROOT).as_posix(), "data:image/png;base64," + base64.b64encode(crest.read_bytes()).decode("ascii"))
    raw = html.encode("utf-8")
    if not portable or len(raw) < 100 * 1024 * 1024:
        return raw
    # GitHub rejects blobs above 100 MiB. Keep every original media byte inside
    # one offline HTML; the startup archive changes only its transport encoding.
    alphabet = bytes(i for i in range(1, 128) if i not in (13, 60))
    encoded = bytearray()
    buffer = bits = 0
    archive = bytearray(gzip.compress(raw, compresslevel=9, mtime=0))
    archive[9] = 255  # Stable gzip OS header across supported Python versions.
    for byte in archive:
        buffer |= byte << bits
        bits += 8
        if bits > 13:
            value = buffer & 8191
            take = 13 if value > 7432 else 14
            if take == 14:
                value = buffer & 16383
            buffer >>= take
            bits -= take
            encoded.extend((alphabet[value % 125], alphabet[value // 125]))
    if bits:
        encoded.append(alphabet[buffer % 125])
        if bits > 7 or buffer > 124:
            encoded.append(alphabet[buffer // 125])
    result = portable_wrapper(html, encoded)
    if len(result) >= 100 * 1024 * 1024:
        raise ValueError(f'Portable HTML ({len(result):,} bytes) exceeds the GitHub 100 MiB limit; optimize new derivatives before publishing.')
    return result


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check committed index.html matches src without writing")
    args = parser.parse_args()
    if args.check:
        expected = render(portable=False)
        actual = OUTPUT.read_bytes() if OUTPUT.exists() else b''
        packed = re.search(rb'<script type="application/octet-stream" id="portablePayload">([^<]*)</script>', actual)
        # Compare the complete decoded game and exact current bootstrap. Different
        # zlib versions may emit different valid gzip streams for identical bytes.
        if packed:
            matches = decode_archive(packed[1]) == expected and actual == portable_wrapper(expected.decode('utf-8'), packed[1]) and len(actual) < 100 * 1024 * 1024
        else:
            matches = actual == expected and len(actual) < 100 * 1024 * 1024
        if not matches:
            parser.exit(1, "index.html is out of date. Run npm run build and include index.html.\n")
        print(f"index.html matches complete source and bootstrap ({len(actual):,} bytes)")
    else:
        expected = render()
        OUTPUT.write_bytes(expected)
        print(f"Built index.html ({len(expected):,} bytes)")


if __name__ == "__main__":
    main()
