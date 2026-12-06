# VER.043 archive連携

Issue #47／コード：`3a2d09aa9e0ce8d61e6238b5a6ddfffdd7280599`／保存版：v0.0.43。作業元v0.0.42.1（21e047b）。

7種の正式性能は [CURRENT_SPEC.md](CURRENT_SPEC.md)。全員共通支援・奇襲、降臨王の特性除外を維持。雷撃thunderstrike/SKL-00015と手裏剣shuriken/SKL-00016を共通必殺へ追加。その他の5割当は既存定義を使用。

## 正式素材の公開用パス

原本PNGは無変更保持、WebPのみ公開。寸法・容量・SHA-256・採用版は `assets/characters/ver043-manifest.json`。非公開原本のリンク・IDは記載しない。

|No.|実装キー|Piece / Art / Face / Attack|
|---|---|---|
|00009|kirin|`assets/characters/00009/00009_kirin_piece.webp`<br>`assets/characters/00009/00009_kirin_art.webp`<br>`assets/characters/00009/00009_kirin_face.webp`<br>`assets/characters/00009/00009_kirin_attack.webp`|
|00010|fenrir|`assets/characters/00010/00010_fenrir_piece.webp`<br>`assets/characters/00010/00010_fenrir_art.webp`<br>`assets/characters/00010/00010_fenrir_face.webp`<br>`assets/characters/00010/00010_fenrir_attack.webp`|
|00011|dullahan|`assets/characters/00011/00011_dullahan_piece.webp`<br>`assets/characters/00011/00011_dullahan_art.webp`<br>`assets/characters/00011/00011_dullahan_face.webp`<br>`assets/characters/00011/00011_dullahan_attack.webp`|
|00012|kunoichi|`assets/characters/00012/00012_kunoichi_piece.webp`<br>`assets/characters/00012/00012_kunoichi_art.webp`<br>`assets/characters/00012/00012_kunoichi_face.webp`<br>`assets/characters/00012/00012_kunoichi_attack.webp`|
|00013|wyvern|`assets/characters/00013/00013_wyvern_piece.webp`<br>`assets/characters/00013/00013_wyvern_art.webp`<br>`assets/characters/00013/00013_wyvern_face.webp`<br>`assets/characters/00013/00013_wyvern_attack.webp`|
|00014|bandit|`assets/characters/00014/00014_bandit_piece.webp`<br>`assets/characters/00014/00014_bandit_art.webp`<br>`assets/characters/00014/00014_bandit_face.webp`<br>`assets/characters/00014/00014_bandit_attack.webp`|
|00015|wolf|`assets/characters/00015/00015_wolf_piece.webp`<br>`assets/characters/00015/00015_wolf_art.webp`<br>`assets/characters/00015/00015_wolf_face.webp`<br>`assets/characters/00015/00015_wolf_attack.webp`|

Attack採用版：麒麟v01、フェンリルv05、デュラハンv02、くノ一v02、ワイバーンv03、山賊v01、ウルフv01。原本SHA-256全28件を登録値と照合。等比縮小のみ、Art/Attackのα可視範囲で人物高さ・全身・足元を合わせる。

## 検証

ローカルbuild/check・engine73/73・UI25/25・responsive32/32・oracle500盤面/15324予測・inventory80局。新7種/移動/技の短い差分確認とChromium縦横/中心選択/取消/保存再開/通常・高速・OFF/28画像decode/奇襲を確認、例外0。CI／公開結果は完了後追記。実機Safari・Google正本実画面未確認。

必須CI全ジョブ成功（https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/47515302638）：build/check・engine73/73・UI25/25・responsive32/32・oracle500盤面/15324予測・inventory80局。Pages HTTP200・検証済みHTML一致、公開28WebP全件SHA-256一致。Chromium縦横起動・再読込・VER.043/アプリ名・26種類/新規付与なし・28素材decode・例外0を確認。公開 https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.43&build=3a2d09a 。

2026年12月6日（JST）：専用Driveの現行正本・累積履歴・BL-00040・関連マスターを同期しAPIで読み戻し確認。実機SafariおよびGoogle実画面は未確認。
