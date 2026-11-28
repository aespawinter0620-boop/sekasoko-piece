# 00001 名切 命（HUM-0001）

VER.017で正式採用。キャラクターマスターと画像管理の採用済み原本2点を照合。

| 用途 | 公開ファイル | 寸法 | サイズ |
| --- | --- | --- | --- |
| 駒・編成・手駒 | `00001_mikoto_piece.webp` | 384×378 | 50,088バイト |
| ステータス・個体詳細の立ち絵 | `00001_mikoto_art.webp` | 512×807 | 86,302バイト |

原本は `00001名切命_piece.png`（1265×1244・RGBA）、`00001名切命_art.png`（761×1200・RGBA）。非公開原本を保持し、公開用は透過WebPのみ。新規生成・台座追加・背景合成は行わない。敵味方の台座は既存CSSの独立レイヤーで表示する。

再生成は `python3 scripts/build_character_assets.py /path/to/private/originals`（開発時のみPillowが必要）。`CHARACTER_MEDIA`で共通参照し、`npm run build`がHTMLへ埋め込む。Pagesでもこの2ファイルを配信する。
