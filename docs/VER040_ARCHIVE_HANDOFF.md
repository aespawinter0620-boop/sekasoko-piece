# VER.040 archive 実装連携

基準：Issue #41。既存素材・公開パスは無変更。No.00002のRNGだけ2へ更新。

|特性ID|実装キー|名称|
|---|---|---|
|PAS-00001|`meikyoShisui`|明鏡|
|PAS-00002|`evasionCounter`|見切|
|PAS-00003|`ambush`|奇襲|
|PAS-00004|`taunt`|挑発|
|PAS-00005|`stoneWall`|守護|
|PAS-00006|`ironWall`|鉄壁|
|PAS-00007|`counter`|反撃|
|PAS-00008|`dualWield`|二刀|
|PAS-00009|`merge`|合体|
|PAS-00010|`heavyArmor`|重装甲|
|PAS-00011|`inspiration`|鼓舞|

|スキルID|実装キー|名称|
|---|---|---|
|SKL-00003|`absoluteGuard`|絶対守護|
|SKL-00004|`mightyBlow`|豪腕|
|SKL-00005|`indomitableStrike`|不屈の一撃|
|SKL-00007|`positionSwap`|位置交換|
|SKL-00008|`immobilize`|足止め|
|SKL-00009|`escort`|護衛|
|SKL-00010|`unyieldingStance`|仁王立ち|
|SKL-00011|`absoluteRelease`|絶対領域解放|
|SKL-00012|`royalAspiration`|王への憧れ|
|SKL-00013|`heavyStrike`|強撃|

全10必殺はゲージ5。鉄壁・展開・合体の手動固有、旧必殺挑発は実行割当から除外しID／定義履歴保持。奇襲は基盤実装のみ割当なし。
ゲージ：個体ultimateGauge、探索内所有ID別expeditionGauges。保存schema1・旧キー維持、探索内継続、新規探索0。明鏡BUF-00001は最大10・各10%・成功時半減、旧BUF-00002／DEB-00001は移行で無効化。
特性割当・技効果・確率予測の仮定はCURRENT_SPEC.md。画像は新規生成／変換せず、VER039_ARCHIVE_HANDOFF.mdの既存28パスとNo.00001を継続使用。
