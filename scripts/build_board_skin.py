"""Optimize approved board-skin PNG originals without modifying them."""
from pathlib import Path
from argparse import ArgumentParser
import hashlib
import json
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "assets/board-skins/00001"
parser = ArgumentParser(description=__doc__)
parser.add_argument("--v2", action="store_true", help="Convert only the nine v2 parts; preserve legacy derivatives")
args = parser.parse_args()
manifest_path = ROOT / "manifest.json"
manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {"id":"00001","name":"黄金の王盤","status":"approved","palette":"gold-sapphire","assets":[]}
roles = ["v2_corner_tl","v2_corner_tr","v2_corner_bl","v2_corner_br","v2_edge_top","v2_edge_bottom","v2_edge_left","v2_edge_right","v2_divider"] if args.v2 else ["corner","edge","floor","emblem","tray"]
records = {item["role"]: item for item in manifest["assets"]}
for role in roles:
    source = ROOT / "originals" / f"00001_royal_gold_{role}.png"
    target = ROOT / f"00001_royal_gold_{role}.webp"
    with Image.open(source) as image:
        image.save(target, "WEBP", quality=88, method=6, exact=True)
        records[role] = {"role":role,"original":"originals/"+source.name,"sha256":hashlib.sha256(source.read_bytes()).hexdigest(),"width":image.width,"height":image.height,"mode":image.mode,"game":target.name,"gameBytes":target.stat().st_size}
manifest["assets"] = list(records.values())
if args.v2:
    manifest["frameVersion"] = 2
    manifest["activeRoles"] = ["floor","emblem","tray",*roles]
manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
print(f"Optimized {len(roles)} approved skin assets; PNG originals unchanged.")
