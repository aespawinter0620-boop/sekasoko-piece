# 共通素材参照

キャラクターのPiece（盤面）、Art（全身立ち絵）、Face（顔）、Attack（技発動立ち絵）は `CHARACTER_MEDIA` の独立した参照で管理する。既存の採用Piece／Artは変更しない。

- 原本：透過PNG。ゲーム用：軽量WebP。顔の原本は512×512、背景透過、頭から肩、目の高さは上端から約40%を目安とする。非人型は特徴の視認性を優先する。背景・枠・ランク装飾はゲーム側で合成する。
- 命の原本名：`00001名切命_piece.png`／`00001名切命_art.png`／`00001名切命_face.png`／`00001名切命_attack.png`。
- 制作と原本保存はatelier、画像・スキルマスター管理はarchive、boardは素材参照・演出・表示制御を担当する。
- 名切 命はVER.031追加連携の正式Face／Attackを登録済み。他の未登録キャラでは、Face→Art→Piece→絵文字、Attack→Art→Piece→絵文字の順で代替する。Face代替のArtは表示上で顔付近を拡大する。画像原本を改変・生成しない。
- 正式Face／Attackは素材完成後にマスターの参照先を更新する。欠損・読込失敗は次候補へ移り、演出や戦闘を停止させない。

技演出は `SKILL_VISUALS` にタイプ・色・素材役割・効果音参照を持つ。共通7タイプはslash／impact／projectile／magic／selfBuff／allyBuff／merge。音源は未制作で再生しない。確定ダメージや技性能を素材・演出側で変更しない。

VER.039：No.00002～00008は正式4素材を登録済み。寸法・原本とWebPのSHA-256は `ver039-manifest.json`、全公開パスと技キーは [archive連携](../../docs/VER039_ARCHIVE_HANDOFF.md)。変換時は `--characters 00002 00003 00004 00005 00006 00007 00008 --kinds piece art face attack` を指定し、既存命素材を再生成しない。原本キャッシュはGit管理外 `artifacts/originals/ver039/`。

VER.043：No.00009～00015の正式28WebPを追加。独立4ロール／heroBounds・原本比率を維持。原本キャッシュ artifacts/originals/ver043/、公開パスと採用Attack版は docs/VER043_ARCHIVE_HANDOFF.md、原本／派生ハッシュは ver043-manifest.json。変換時は --characters 00009 00010 00011 00012 00013 00014 00015 --kinds piece art face attack を明示し既存素材を再生成しない。

## VER.053 上位魔法型正式素材

00031 lichLord／00032 iceWitch／00033 magicGolemの独立Piece・Art・Face・Attack各4点。採用登録＝Drive＝取得原本SHA256全一致・原本無変更保持。魔女Attack右向きv02、他v01。既存透過等比WebP／可視範囲・足元整列を維持。公開パス・寸法／ハッシュはver053-manifest.jsonとdocs/VER053_ARCHIVE_HANDOFF.md。非公開原本リンク／IDなし。

## VER.055 正式4体16素材

00034 luna／00035 meilin／00036 lucrezia／00037 melusine、各Piece／Art／Face／Attackを最新登録PNGから独立参照。採用登録＝Drive＝取得SHA256一致、RGBA原本無変更保持、従来透過等比WebP。旧Face／JPEG採用原本・試作・既存全素材を上書きしない。公開パスと寸法／ハッシュはver055-manifest.json、技別FXは性能と分離。詳細docs/VER055_ARCHIVE_HANDOFF.md。非公開Driveリンク／IDは公開しない。
