# 00001《黄金の王盤》v2

VER.037からの表示用素材。VER.038は横の外寸追従だけを調整し、原本とWebPは変更しない。正式採用PNGはoriginals/に無変更で保持し、ゲームは以下の12点を独立参照する。旧Corner／Edgeも原本・派生を保持するがv2では表示しない。

| 用途 | 公開用パス | 原本寸法 | WebP bytes |
| --- | --- | --- | --- |
| floor | `assets/board-skins/00001/00001_royal_gold_floor.webp` | 600×600 | 38,352 |
| emblem | `assets/board-skins/00001/00001_royal_gold_emblem.webp` | 578×586 | 91,680 |
| tray | `assets/board-skins/00001/00001_royal_gold_tray.webp` | 1272×176 | 23,034 |
| v2_corner_tl | `assets/board-skins/00001/00001_royal_gold_v2_corner_tl.webp` | 260×350 | 18,550 |
| v2_corner_tr | `assets/board-skins/00001/00001_royal_gold_v2_corner_tr.webp` | 260×350 | 20,302 |
| v2_corner_bl | `assets/board-skins/00001/00001_royal_gold_v2_corner_bl.webp` | 260×350 | 19,218 |
| v2_corner_br | `assets/board-skins/00001/00001_royal_gold_v2_corner_br.webp` | 260×350 | 19,216 |
| v2_edge_top | `assets/board-skins/00001/00001_royal_gold_v2_edge_top.webp` | 540×52 | 3,788 |
| v2_edge_bottom | `assets/board-skins/00001/00001_royal_gold_v2_edge_bottom.webp` | 540×52 | 3,690 |
| v2_edge_left | `assets/board-skins/00001/00001_royal_gold_v2_edge_left.webp` | 76×784 | 8,038 |
| v2_edge_right | `assets/board-skins/00001/00001_royal_gold_v2_edge_right.webp` | 76×784 | 8,710 |
| v2_divider | `assets/board-skins/00001/00001_royal_gold_v2_divider.webp` | 890×19 | 3,126 |

全14原本のSHA-256・寸法・派生情報は [manifest.json](manifest.json)。新9点だけの再生成は `python3 scripts/build_board_skin.py --v2`（開発時Pillow）。旧素材を再生成せず、画像原本を上書きしない。単一HTMLにも表示用12点を埋め込む。

[接続仕様原本](originals/00001_royal_gold_v2_connection_spec.txt) の末尾の登録／実装状態は制作時点の記録。現行実装は [CURRENT_SPEC](../../../docs/CURRENT_SPEC.md) を参照する。縦基準1060×1484は試作座標で、マス比率は既存0.9のまま。Cornerのキャンバス・等比を保持し、上下辺は長さのみ、左右辺は0–260／260–524固定／524–784の3分割で合成。横は外周を反時計回り90度回転する。原本内の内装断片は表示マスクで隠し、Floor／Tray／20% Emblemは別層へ。原本の改変・追加の画像生成は行わない。
