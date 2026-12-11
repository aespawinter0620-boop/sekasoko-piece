# VER.054 — SHOWCASE王・出撃装飾

- [Issue #59](https://github.com/aespawinter0620-boop/sekasoko-piece/issues/59)、BL68／TASK89・100。
- 作業元v0.0.53／76075d54f0c6a7aaa67a247002f6643ef5b88ad0。
- 実装コード：`007233ba8cd1478e06aed0ec2993cdc5e14ac6ba`、保存版v0.0.54。
- 公開：https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.54&build=007233b

[現行仕様全文](CURRENT_SPEC.md)のSHOWCASE装飾節を参照。王→出撃不可→出撃中→探索ストック→控え、代表実IDで判定。王／出撃のみ正式四隅・上中央、他無装飾・例外文字上部。Piece／台座／棚・接地と全操作／補助情報は維持。装飾は背面・非入力・狭幅狭高だけ装飾縮小。

## 正式素材公開パス

|正式ID|公開相対パス|
|---|---|
|SCF-DEP-TL|`assets/showcase/status/scf-dep-tl-v01.webp`|
|SCF-DEP-TR|`assets/showcase/status/scf-dep-tr-v01.webp`|
|SCF-DEP-BL|`assets/showcase/status/scf-dep-bl-v01.webp`|
|SCF-DEP-BR|`assets/showcase/status/scf-dep-br-v01.webp`|
|SCF-DEP-PLATE|`assets/showcase/status/scf-dep-plate-v01.webp`|
|SCF-KING-TL|`assets/showcase/status/scf-king-tl-v01.webp`|
|SCF-KING-TR|`assets/showcase/status/scf-king-tr-v01.webp`|
|SCF-KING-BL|`assets/showcase/status/scf-king-bl-v01.webp`|
|SCF-KING-BR|`assets/showcase/status/scf-king-br-v01.webp`|
|SCF-KING-PLATE|`assets/showcase/status/scf-king-plate-v01.webp`|

正式candidate名PNG10点・配置JSONを登録／Drive／取得／JSON記載SHA256で照合、原本をartifacts/originals/ver054/へ無変更保持（非公開）。RGBAの画素を完全維持したlossless WebP、元ファイル名／寸法／ハッシュは [ver054-manifest.json](../assets/showcase/ver054-manifest.json)。旧素材変更・新規画像生成なし。

## 検証・公開

差分はChromiumの390×844／844×390／320×568／844×330で053とPiece／台座／ステージの座標・寸法が完全一致、出撃切替前後も不変。背面レイヤー・王／出撃／控え・出撃不可／探索ストック表示、通常状態行の撤廃・例外0を確認。採用SCF10点は登録／Drive／取得／配置JSONのハッシュ一致、lossless WebP画素一致。既存必須CIは同規模・新ケースなし。必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/48690727711（検証コミットebe412992ebc35d413a90d52545c64824fb86168）はverify／package_site／deploy全成功。engine73／UI25／responsive32、既存固定oracle500盤13,264攻撃／inventory80を通過。公開HTML21,155,330 bytesが手元と一致、SCF10派生はHTTP200／SHA256一致。公開Chromiumで054／HOME名、王装飾・通常状態行廃止、縦横起動・編成保存再開、既存053性能・例外0を確認。

既存必須CIのみ・新ケース／大規模検証／シミュレーション／独立監査／サブエージェントなし。iPhone Safari／ホーム画面・Google実画面は未確認。正本／履歴・BL68／TASK89・100・スキン／Designを実績同期する。055は054の公開と同期後に別版として着手する。

正本同期：現行仕様／累積履歴Native Docs、BL68／TASK89・100・盤面スキン規格／Designの実装状態・公開パスを更新、API読戻しで反映と書式・検証規則／履歴保持を確認。Google実画面は未確認。
