# VER.055 — 毒属3体・七瀬 月・状態効果

- [Issue #60](https://github.com/aespawinter0620-boop/sekasoko-piece/issues/60)、BL15／66、TASK102／103／104。
- 作業元：公開・正本同期済みv0.0.54／e3b36d68e12a3062c556f5aeda1a11c87e07a65c。054必須CI48690727711成功・正式SCF10点／正本読戻し後に055着手。
- 実装コード：`3fc22b58e12a83ac4d86c12f7a883eb735d9e690`、保存版v0.0.55。
- 公開：https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.55&build=3fc22b5

## 実装キー

00034 七瀬 月luna／IDL-0001 S75/20/4/3、注目attention／PAS21・幻惑allure／PAS22・独擅場soloStage／SKL38。
00035 ミーリンmeilin／PSN-0001 A38/22/4/1、猛毒venom／PAS20・二刀／PAS8・百花毒蜜nectarBlossom／SKL35。
00036 ルクレシアlucrezia／PSN-0002 A42/18/2/4、猛毒・瞑想／PAS19・毒杯聖女poisonedChalice／SKL36。
00037 メリュジーヌmelusine／PSN-0003 S60/28/3/2、猛毒・反撃／PAS7・毒蛇王venomSerpent／SKL37。

全員NAMED・通常属性、共通支援・A51/S61／既存率・成長／獲得／育成／合成／図鑑／DEBUG、初期配布なし。現行仕様の全文・時計／帰属／反応／丸めは [CURRENT_SPEC.md](CURRENT_SPEC.md) の「毒属3体・七瀬 月・状態効果」。

毒poison／DEB3、注目attention／BUF12、魅了charm／DEB4。既存completedTurns、個体side／stacks／sourceId、charm.startsAfter／expiresAt、原子的保存を使用。毒は行動全反応後・相手移行前、魅了は付与された受け手陣営のターンを除く次10完了。捕獲等解除・付与元死亡持続／所属変更・消滅元への本人EXPなし。予測コピー・表示・AIは共通、100%魅了だけ確定自傷、live乱数不変。

## 正式16素材公開パス

|No.|役割|公開相対パス|
|---|---|---|
|00034|piece|`assets/characters/00034/00034_luna_piece.webp`|
|00034|art|`assets/characters/00034/00034_luna_art.webp`|
|00034|face|`assets/characters/00034/00034_luna_face.webp`|
|00034|attack|`assets/characters/00034/00034_luna_attack.webp`|
|00035|piece|`assets/characters/00035/00035_meilin_piece.webp`|
|00035|art|`assets/characters/00035/00035_meilin_art.webp`|
|00035|face|`assets/characters/00035/00035_meilin_face.webp`|
|00035|attack|`assets/characters/00035/00035_meilin_attack.webp`|
|00036|piece|`assets/characters/00036/00036_lucrezia_piece.webp`|
|00036|art|`assets/characters/00036/00036_lucrezia_art.webp`|
|00036|face|`assets/characters/00036/00036_lucrezia_face.webp`|
|00036|attack|`assets/characters/00036/00036_lucrezia_attack.webp`|
|00037|piece|`assets/characters/00037/00037_melusine_piece.webp`|
|00037|art|`assets/characters/00037/00037_melusine_art.webp`|
|00037|face|`assets/characters/00037/00037_melusine_face.webp`|
|00037|attack|`assets/characters/00037/00037_melusine_attack.webp`|

画像管理の最新正式登録PNGのみ、採用登録＝Drive＝取得SHA256全一致・RGBA。原本をartifacts/originals/ver055/へ無変更保持（非公開）、従来LANCZOS／透過等比WebP quality86 method6。詳細は [ver055-manifest.json](../assets/characters/ver055-manifest.json)。heroBounds／pieceBoundsで可視範囲・全身／足元を整列、既存素材／054SCF不変。採用版はファイルハッシュで一意化し旧Face／JPEG／試作を上書きしない。

4技演出：百花毒蜜slash #d68cff、毒杯聖女magic #b98cff、毒蛇王magic #8be394、独擅場magic #ff93d4。共通Art→Attack・1500ms／750ms／OFF／スキップ・イベント順のHP／反応／捕獲を維持。新規画像／SEなし。

## 検証・公開

短い差分11群で4体／16素材・解禁／既存マスター不変、猛毒の実受け手／二刀／回避0、反応後の同一自軍毒、3必殺の範囲・毒3/2/2、毒のID順／最低1／捕獲EXP／王停止、死亡／所属変更／消滅元の帰属、注目の最寄り／ID／射程・状態条件フォールバック／支援、守護転送／回避0／魅了10完了、1抽選／二刀自傷・防護回避反応支援なし、独擅場固定ATK／後加算・状態併存、原子的保存再開／旧054互換／予測AI純粋性を確認。Chromiumで4技の正式Art→Attack・縦横／状態説明／スキップ／保存再起動の一度処理、054王装飾継続、例外0を確認。ローカル既存engine73件合格。既存必須CIは同規模・必要期待値のみ更新、新CIケースなし。必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/48694423621（検証コミット74350eb0e68decd4906345a57ca1b98ff2833523）はverify／package_site／deploy全成功。engine73／UI25／responsive32、既存固定oracle500盤13,264攻撃／inventory80を通過。公開HTML23,488,637 bytesが手元と一致、追加16WebPはHTTP200／SHA256一致。公開Chromiumで055／HOME名、4体キー・ランク／必殺と38所有種類、054王装飾／通常状態行廃止、縦横起動・編成保存再開、既存053性能／解禁・例外0を確認。

実機iPhone Safari／ホーム画面、Google実画面、商用権利未確認。既存未確認事項・採用原本／旧版／別案件は維持。初期化事故防止・初心者UI・低数値化・契約リンク等は実装しない。関連正本・マスター／BL15・66・TASK102〜104を実績同期する。

正本同期：現行仕様／累積履歴のNative Docs、キャラ／画像／制作進捗／パッシブ／スキル／状態異常／演出／戦闘規格・BL15／66・関連TASKを更新し、API読戻しで内容・書式／検証規則／履歴保持を確認。Google実画面未確認。
