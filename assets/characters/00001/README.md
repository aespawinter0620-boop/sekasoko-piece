# 00001 名切 命（HUM-0001）

Piece／ArtはVER.017で正式採用。Face／AttackはVER.031追加連携でatelier正式採用素材を登録。

| 用途 | 公開ファイル | 寸法 | サイズ |
| --- | --- | --- | --- |
| 盤面・編成・獲得一覧 | `00001_mikoto_piece.webp` | 384×378 | 50,088バイト |
| 横ステータス・個体詳細・必殺前半 | `00001_mikoto_art.webp` | 512×807 | 86,302バイト |

| 顔アイコン | `00001_mikoto_face.webp` | 512×512 | 60,484バイト |
| 必殺後半の攻撃立ち絵 | `00001_mikoto_attack.webp` | 725×850 | 97,370バイト |

原本Faceは `00001名切命_face.png`（512×512・RGBA）、Attackは `00001名切命_attack.png`（1159×1358・RGBA）。縦横比と透過を維持してWebPへ変換し、既存Piece／Artは変更しない。

原本は `00001名切命_piece.png`（1265×1244・RGBA）、`00001名切命_art.png`（761×1200・RGBA）。非公開原本を保持し、公開用は透過WebPのみ。新規生成・台座追加・背景合成は行わない。敵味方の台座は既存CSSの独立レイヤーで表示する。

再生成は `python3 scripts/build_character_assets.py /path/to/private/originals`（開発時のみPillowが必要）。`CHARACTER_MEDIA`で共通参照し、`npm run build`がHTMLへ埋め込む。新素材だけを変換するときは `--kinds face attack` を付ける。Pagesでも4ファイルを配信する。画像の可視範囲メタデータを使い、必殺のArt／Attackを共通高・足元で配置する。斬撃はゲーム側で合成する。
