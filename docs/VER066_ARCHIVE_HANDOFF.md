# VER.066 archive連携

正式PNG原本は無変更保持。公開物は透過WebP派生のみ。00081〜00083のPieceは採用v02、他はv01。既存画像・台座・アイコン図柄は維持。

|No.|実装キー|Piece|Art|Face|Attack|
|---|---|---|---|---|---|
|00074|celestia|`assets/characters/00074/00074_celestia_piece.webp`|`assets/characters/00074/00074_celestia_art.webp`|`assets/characters/00074/00074_celestia_face.webp`|`assets/characters/00074/00074_celestia_attack.webp`|
|00075|mireia|`assets/characters/00075/00075_mireia_piece.webp`|`assets/characters/00075/00075_mireia_art.webp`|`assets/characters/00075/00075_mireia_face.webp`|`assets/characters/00075/00075_mireia_attack.webp`|
|00076|lynette|`assets/characters/00076/00076_lynette_piece.webp`|`assets/characters/00076/00076_lynette_art.webp`|`assets/characters/00076/00076_lynette_face.webp`|`assets/characters/00076/00076_lynette_attack.webp`|
|00077|calicoCat|`assets/characters/00077/00077_calicoCat_piece.webp`|`assets/characters/00077/00077_calicoCat_art.webp`|`assets/characters/00077/00077_calicoCat_face.webp`|`assets/characters/00077/00077_calicoCat_attack.webp`|
|00078|shibaDog|`assets/characters/00078/00078_shibaDog_piece.webp`|`assets/characters/00078/00078_shibaDog_art.webp`|`assets/characters/00078/00078_shibaDog_face.webp`|`assets/characters/00078/00078_shibaDog_attack.webp`|
|00079|whiteRabbit|`assets/characters/00079/00079_whiteRabbit_piece.webp`|`assets/characters/00079/00079_whiteRabbit_art.webp`|`assets/characters/00079/00079_whiteRabbit_face.webp`|`assets/characters/00079/00079_whiteRabbit_attack.webp`|
|00080|bat|`assets/characters/00080/00080_bat_piece.webp`|`assets/characters/00080/00080_bat_art.webp`|`assets/characters/00080/00080_bat_face.webp`|`assets/characters/00080/00080_bat_attack.webp`|
|00081|farmer|`assets/characters/00081/00081_farmer_piece.webp`|`assets/characters/00081/00081_farmer_art.webp`|`assets/characters/00081/00081_farmer_face.webp`|`assets/characters/00081/00081_farmer_attack.webp`|
|00082|villageGirl|`assets/characters/00082/00082_villageGirl_piece.webp`|`assets/characters/00082/00082_villageGirl_art.webp`|`assets/characters/00082/00082_villageGirl_face.webp`|`assets/characters/00082/00082_villageGirl_attack.webp`|
|00083|merchant|`assets/characters/00083/00083_merchant_piece.webp`|`assets/characters/00083/00083_merchant_art.webp`|`assets/characters/00083/00083_merchant_face.webp`|`assets/characters/00083/00083_merchant_attack.webp`|
|00084|willOWisp|`assets/characters/00084/00084_willOWisp_piece.webp`|`assets/characters/00084/00084_willOWisp_art.webp`|`assets/characters/00084/00084_willOWisp_face.webp`|`assets/characters/00084/00084_willOWisp_attack.webp`|
|00085|ghost|`assets/characters/00085/00085_ghost_piece.webp`|`assets/characters/00085/00085_ghost_art.webp`|`assets/characters/00085/00085_ghost_face.webp`|`assets/characters/00085/00085_ghost_attack.webp`|
|00086|poisonMushroom|`assets/characters/00086/00086_poisonMushroom_piece.webp`|`assets/characters/00086/00086_poisonMushroom_art.webp`|`assets/characters/00086/00086_poisonMushroom_face.webp`|`assets/characters/00086/00086_poisonMushroom_attack.webp`|
|00087|ogre|`assets/characters/00087/00087_ogre_piece.webp`|`assets/characters/00087/00087_ogre_art.webp`|`assets/characters/00087/00087_ogre_face.webp`|`assets/characters/00087/00087_ogre_attack.webp`|

公開URLは各パスの前に `https://aespawinter0620-boop.github.io/sekasoko-piece/` を付ける。詳細な容量・寸法・SHA256は [素材マニフェスト](VER066_ASSET_MANIFEST.json)。

《反撃開始》counterStart／SKL-00054／BUF-00021は既存selfBuff・shield、《毒胞子》poisonSpores／SKL-00053は既存magic・bindingを使用。既存12必殺は共通演出を流用し、全14体のFace／Art／Attackを独立参照する。通常1.5秒・高速0.75秒・OFF／タップスキップを維持。

## 公開記録

- 保存版：v0.0.66。対応コード：48385b639068bf5cfb6c289f8144af8c5a5b14de。
- 必須CI：https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49078382881 。verify／package_site／deploy全成功、既存engine73／UI25／responsive32・oracle／inventoryを維持。
- 公開HTML：40,638,214 bytes、SHA256 `4ae084edec955098d0493e20ead632710a2d93b8499b8e4cc1dceb3274b70eb3`。手元の検証済み生成物と完全一致、上記56WebPも公開配信SHA256一致。公開Chromium起動・066表示・全56画像decode・例外0。
- 現行仕様・累積改訂履歴、キャラ／種族／スキル／効果／画像／演出／制作進捗／戦闘共通規格、BL-00099・00100、TASK-00162・00188の反映とAPI読戻し確認完了。既存書式・入力規則・過去履歴を保持。
- 未確認：iPhone実機Safari／ホーム画面、実プレイのバランス／テンポ、Google実画面。追加の大規模検証・独立監査・サブエージェントは使用していない。
