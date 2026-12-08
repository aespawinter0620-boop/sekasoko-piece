# VER.053 — 上位魔法型3体・瞑想・必殺

- 指示：[Issue #58](https://github.com/aespawinter0620-boop/sekasoko-piece/issues/58)、BL58、TASK78／94／95／98／99。
- 作業元v0.0.52／d16dfce830c99ba9b49485738127524e14ee18ba。
- 実装コード：`f38d2467434eb720915cf6e8e89f985816512bc0`、保存版v0.0.53。
- 公開：https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.53&build=f38d246

現行全文は [CURRENT_SPEC.md](CURRENT_SPEC.md)「上位魔法型3体・瞑想・必殺」。lichLord／UND-0002／A29/33/1/5、iceWitch／HUM-0012／A46/28/3/4、magicGolem／GOL-0004／B38/18/1/2。全通常属性・非NAMED、個別瞑想／瞑想／鉄壁と共通支援。既存成長／獲得／合成／SHOWCASE／DEBUG、A51F・B41F、初期付与なし。

瞑想meditation／PAS-00019、necromancy／SKL-00032（距離5単体350%）、absoluteZero／SKL-00033（距離3全敵200%・実受け手足止め2完了・長期維持）、magicCannon／SKL-00034（論理方向→直線4貫通→確認確定）。共通ゲージ5／1行動、発動時ATK固定・安定ID順／Hit再検証／防護／反応／停止・コピー予測／原子的保存を流用。

## 正式素材の公開パス

12点の採用登録＝Drive＝取得原本SHA256が全一致。原本はartifacts/originals/ver053/へ無変更保持（非公開）、全PNG RGBA。既存Pillow LANCZOS／WebP quality86 method6、透過／等比、heroBounds／pieceBoundsで全身／足元整列。魔女Attack右向きv02、他v01。詳細は [ver053-manifest.json](../assets/characters/ver053-manifest.json)。既存素材不変。

|No.|役割|公開相対パス|採用版|
|---|---|---|---|
|00031|piece|`assets/characters/00031/00031_lichLord_piece.webp`|v01|
|00031|art|`assets/characters/00031/00031_lichLord_art.webp`|v01|
|00031|face|`assets/characters/00031/00031_lichLord_face.webp`|v01|
|00031|attack|`assets/characters/00031/00031_lichLord_attack.webp`|v01|
|00032|piece|`assets/characters/00032/00032_iceWitch_piece.webp`|v01|
|00032|art|`assets/characters/00032/00032_iceWitch_art.webp`|v01|
|00032|face|`assets/characters/00032/00032_iceWitch_face.webp`|v01|
|00032|attack|`assets/characters/00032/00032_iceWitch_attack.webp`|v02|
|00033|piece|`assets/characters/00033/00033_magicGolem_piece.webp`|v01|
|00033|art|`assets/characters/00033/00033_magicGolem_art.webp`|v01|
|00033|face|`assets/characters/00033/00033_magicGolem_face.webp`|v01|
|00033|attack|`assets/characters/00033/00033_magicGolem_attack.webp`|v01|

演出はSKILL_VISUALSの既存magic＋Art→Attack、死霊#bd80ff／氷#9beaff／砲#63cfff。1500ms／750ms／OFF・スキップ、実イベント順のダメージ／反応／捕獲表示を維持。新規画像なし。

## 検証・公開

短い差分6群で3体登録／解禁／既存マスター不変、瞑想本人待機・上限／再読込、死霊射程／倍率／防護、絶対零度の実受け手・足止め2完了／長期期限維持／回避・0除外、魔導砲4方向／4マス／貫通／味方除外／取消無消費／途中Lv上昇でもATK固定、AI合法／コピー予測純粋性を確認。Chromiumで起動・縦待機と必殺の非重複、瞑想確定保存／再起動、魔導砲の方向／範囲確認／回転／確定／スキップ・HP保存を確認、例外なし。ローカルengine73/73。既存必須CIは同規模・必要期待値のみ更新、新CIケースなし。CI／公開結果は完了後記録する。

iPhone Safari／ホーム画面の実機、難易度／操作感・Google実画面・商用権利未確認。追加シミュレーション・独立監査・サブエージェントなし。毒属・七瀬月・SHOWCASE新装飾・契約リンクは別案件。Docs／Sheetsを実績同期しAPI読戻しと実画面未確認を区別する。
