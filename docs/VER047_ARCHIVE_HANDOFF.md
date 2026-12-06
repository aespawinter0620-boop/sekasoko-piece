# VER.047 SHOWCASE装飾連携

Issue #52／TASK-00061・70／BL-00020（覚醒・お気に入り部分）。作業元v0.0.46（e498051）、コード`b091cfb0716e11ee47ac8688d2a882b25a0bebee`、保存版v0.0.47。

正式採用v06（Aのみv07）・実装用正式分割v01のZIP8798091 bytes／配置JSON35662 bytes、PNG10点の登録SHA256・寸法・容量、アトラス7＋月桂樹1のRGBAを照合。原本はartifacts/originals/ver047/へ無変更保持（Git対象外）。採用原本・旧candidate名／JSON旧statusを保持し、新しい正式採用・登録を優先する。新規画像生成なし、比較画面をゲーム素材として使わない。

## 公開素材

基点：https://aespawinter0620-boop.github.io/sekasoko-piece/

|対象|公開用相対パス|寸法|bytes|
|---|---|---|---:|
|F|`assets/showcase/awakening/scb-f-atlas-v01.webp`|480×328|111,816|
|E|`assets/showcase/awakening/scb-e-atlas-v01.webp`|480×304|113,840|
|D|`assets/showcase/awakening/scb-d-atlas-v01.webp`|480×788|181,754|
|C|`assets/showcase/awakening/scb-c-atlas-v01.webp`|480×789|188,482|
|B|`assets/showcase/awakening/scb-b-atlas-v01.webp`|480×843|196,294|
|A|`assets/showcase/awakening/scb-a-atlas-v01.webp`|480×344|129,490|
|S|`assets/showcase/awakening/scb-s-atlas-v01.webp`|480×748|207,314|
|favorite|`assets/showcase/awakening/favorite-v01.webp`|480×260|4,638|

公開配置マップ：`assets/showcase/awakening/placement-v01.json`。原本から必要な矩形・座標・順序・倍率等だけを公開用に独立管理。画像の原本／派生SHA256は `assets/showcase/ver047-manifest.json`。ZIP SHA256 be1564b3145dcd9c590ac97ef48bcf6fe8eafc2e9acd0dcc8a529261540c84ad、配置原本 eb3826e720bb695d7aa7a4d23cf2f9e329aa15acbf69f6784643e08e9095eb67。非公開原本URL・IDは公開しない。

## 実装

採用JSONの480×260へ本体→宝石→独立月桂樹を合成し、最後に本体alphaへ置換（乗算なし）。月桂樹alphaは元alphaとのmin。S〜Fのメイン宝石1〜5個、Aは口→右→左→右外→左外・先行固定・偶数非対称。bbox(32,33,448,227)・接地(240,74)・既存倍率/12枠/Piece/棚/文字/操作領域を維持。画像デコードとrank/★/favoriteの合成結果を再利用し、古い非同期完了を新枠へ反映しない。

集約・ソート・選択は従来通り、絞込後最高Lvの同じ実IDから★/favoriteを取得。同率は先の所有順。図鑑の未遭遇???と非公開、永久獲得⭐を維持。現未所有はクリーン台座・装飾なし、所有ありは実代表、王4形態は同じ所有王。KINGの原本・覚醒なし・現行favorite規則を維持。

Engine／Storage・戦闘・性能・成長・素材消費・図鑑解放・保存形式と既存キャラ/王/盤/アイコンの図柄は変更なし。戦闘台座撤廃・既存絵文字駒正式画像・BL49・他の新キャラは未実装のまま。

## 確認

正式ZIP/JSON・画像登録8点SHA256一致、lossless WebPは元RGBAと完全一致。Chromiumで7ランク★1〜5・代表混在防止・縦4×3/横2×6の12枠・favorite実操作/保存再開・現未所有/???/KINGを確認、例外0。実Canvasのalphaは7ランクの採用本体alphaと一致・外形保持。採用見本と縦横の実表示を簡潔に確認。既存必須CIと公開照合も完了。追加CIケース・全件監査・戦闘シミュレーション・独立検証・サブエージェントなし。

iPhone Safari／ホーム画面起動・縮小時の実機視認性/操作感とGoogle実画面は未確認。

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/47667926417（検証コミット91765aa9f25a128721d9fc0e91cf583a65d6fb9f）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを通過。公開HTML12,900,899 bytes・正式8WebPのHTTP/SHA256/デコード寸法・公開配置JSONが手元と一致。公開Chromiumで起動・12枠/装飾・favorite実操作と保存再開・縦横、例外0。

公開：https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.47&build=b091cfb

現行正本・累積履歴・TASK61/70・BL20対象部分・展示台座管理の同期をAPI読み戻しで確認済み。正本3表・履歴の旧全文・書式/入力規則・既存ID/原本・戦闘台座撤廃など別案件を保持。Google実画面の確認とは区別する。
