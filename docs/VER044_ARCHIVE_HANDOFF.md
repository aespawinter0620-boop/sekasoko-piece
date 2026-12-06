# VER.044 archive連携

Issue #48／作業元v0.0.43（42041b0）／コード `86b5335c06ef6178d79cd82ba3a8d8c2f2364208`／保存版v0.0.44。

SHOWCASE3タブ・個体詳細と29図鑑を実装。正式採用8画面を参照し文字/数値/操作は実データから描画。king実個体1・所有種類26、王の確定形態別記録はRoyalDiscovery/royalCatalog。

## 王4形態の正式公開用パス

|No.|形態参照キー|Piece / Art / Face / Attack|
|---|---|---|
|00500|king|`assets/characters/00500/00500_king_piece.webp`<br>`assets/characters/00500/00500_king_art.webp`<br>`assets/characters/00500/00500_king_face.webp`<br>`assets/characters/00500/00500_king_attack.webp`|
|00501|valkyrie|`assets/characters/00501/00501_valkyrie_piece.webp`<br>`assets/characters/00501/00501_valkyrie_art.webp`<br>`assets/characters/00501/00501_valkyrie_face.webp`<br>`assets/characters/00501/00501_valkyrie_attack.webp`|
|00502|evilKing|`assets/characters/00502/00502_evilKing_piece.webp`<br>`assets/characters/00502/00502_evilKing_art.webp`<br>`assets/characters/00502/00502_evilKing_face.webp`<br>`assets/characters/00502/00502_evilKing_attack.webp`|
|00503|lucifer|`assets/characters/00503/00503_lucifer_piece.webp`<br>`assets/characters/00503/00503_lucifer_art.webp`<br>`assets/characters/00503/00503_lucifer_face.webp`<br>`assets/characters/00503/00503_lucifer_attack.webp`|

00500既導入Piece/Art/Faceはバイト不変、残13点を追加。採用は00501 Art/Face v02・Attack v04、00502 Piece実装用v02・Art v05・Attack v02、00503 Piece v04・Attack v03。その他も登録済み最新版。6技は正式Attackを使用し、降臨のみ前形態Art→後形態Attack。全性能不変。

## 展示の独立素材

|登録/実装キー|公開用パス|
|---|---|
|SCB-KING|`assets/showcase/scb-king.webp`|
|SCB-S|`assets/showcase/scb-s.webp`|
|SCB-A|`assets/showcase/scb-a.webp`|
|SCB-B|`assets/showcase/scb-b.webp`|
|SCB-C|`assets/showcase/scb-c.webp`|
|SCB-D|`assets/showcase/scb-d.webp`|
|SCB-E|`assets/showcase/scb-e.webp`|
|SCB-F|`assets/showcase/scb-f.webp`|
|glass-portrait（実装キー・正式ID未採番）|`assets/showcase/glass-portrait.webp`|
|glass-landscape（実装キー・正式ID未採番）|`assets/showcase/glass-landscape.webp`|

原本26点を登録SHA-256と照合して無変更保持。全寸法/容量/原本とWebPのSHA-256は assets/showcase/ver044-manifest.json。台座は480×260/描画416×194・接地(240,74)、Piece alpha>12可視矩形を等比contain、文字/操作とは独立。高さ制約も台座の同率縮小に反映し鑑賞を優先、棚は端意匠を保つ3分割伸縮。非公開原本リンク/ID・内部JSONは公開しない。

## 実装・検証範囲

ローカル既存engine73・UI25・responsive32、oracle500/15324予測・inventory80。SHOWCASEの必要操作/縦横/保存、王の確定記録/証拠移行/予測非変更/29種類・16素材・6技を短く確認。必須CI [47627123227](https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/47627123227)はverify/package_site/deploy全成功。公開HTML 10,586,962 bytes一致、正式素材26点のHTTP取得・SHA-256一致。公開Chromiumの起動/12枠/29図鑑/4ロール/Rank詳細復帰/回転/16王素材decode/再読込・例外0。iPhone実機Safari/ホーム画面起動・Google実画面は未確認。

BL-00032はSHOWCASE、BL-00020は展示台座部分、BL-00012は王素材部分のみ実装。戦闘台座撤廃・覚醒装飾・王選択・既存仮キャラ正式化などは未実装のまま保持。

現行仕様書は該当段落のみ更新し、既存の表3件を保持。累積履歴は末尾追記、関連4マスターは対象部分だけ実績同期・更新履歴を追記し、APIで値・入力規則・書式を再確認した。Google実画面での描画確認は未実施。
