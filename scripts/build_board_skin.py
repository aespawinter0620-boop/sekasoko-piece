"""Optimize approved board-skin PNG originals without modifying them."""
from pathlib import Path
import hashlib
import json
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "assets/board-skins/00001"
records = []
for role in ("corner", "edge", "floor", "emblem", "tray"):
    source = ROOT / "originals" / f"00001_royal_gold_{role}.png"
    target = ROOT / f"00001_royal_gold_{role}.webp"
    with Image.open(source) as image:
        image.save(target, "WEBP", quality=88, method=6, exact=True)
        records.append({"role": role, "original": "originals/" + source.name,
                        "sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
                        "width": image.width, "height": image.height,
                        "mode": image.mode, "game": target.name,
                        "gameBytes": target.stat().st_size})
(ROOT / "manifest.json").write_text(json.dumps({"id": "00001", "name": "黄金の王盤",
    "status": "approved", "palette": "gold-sapphire", "assets": records},
    ensure_ascii=False, indent=2) + "\n")
print(f"Optimized {len(records)} approved skin assets; PNG originals unchanged.")
