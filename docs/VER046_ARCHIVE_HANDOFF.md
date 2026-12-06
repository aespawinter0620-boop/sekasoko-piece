# VER.046 archive連携

Issue #51（第6節を含む）。作業元v0.0.45／5ca10c8。保存版v0.0.46。コード`9396e53a4efab81bef08c8b80a4704fa821ca015`。

月城 凪（nagi・00026・HUM-0010）／緋村 柚（yuzu・00027・HUM-0011）はA・HUM・NAMED・通常属性として正式実装。通常抽選A30F、DEBUG、同種制限、捕獲／勝利後取得、育成・覚醒・合成・図鑑を共用。命は透波追加だけ、初期4体維持・所有種類28／図鑑31。

透波・指揮・暗殺、一世掃射massVolley／SKL-00027（projectile・淡青）と雲散霧消mistDissolution／SKL-00028（slash・淡紫）を実装。正式Art→Attack、通常1500ms／高速750ms／OFF／スキップ共用。王は10/1/0/1→HP50%未満自動降臨、MOV4/RNG4・基礎ATK1＋完了時計成長、全体必殺100%・敵のみ・通常捕獲／反応。固定初期軍団の戦闘中Lv／覚醒ベース解禁、素材保護・編成固定・王Lvのみ。詳細はCURRENT_SPEC.md。

## 正式8素材の公開用パス

公開基点：https://aespawinter0620-boop.github.io/sekasoko-piece/

|No. / キー|ロール|公開用相対パス|寸法|バイト|
|---|---|---|---|---:|
|00026 / nagi|piece|`assets/characters/00026/00026_nagi_piece.webp`|384×384|37,936|
|00026 / nagi|art|`assets/characters/00026/00026_nagi_art.webp`|512×768|91,398|
|00026 / nagi|face|`assets/characters/00026/00026_nagi_face.webp`|512×512|77,088|
|00026 / nagi|attack|`assets/characters/00026/00026_nagi_attack.webp`|567×850|119,094|
|00027 / yuzu|piece|`assets/characters/00027/00027_yuzu_piece.webp`|384×384|27,736|
|00027 / yuzu|art|`assets/characters/00027/00027_yuzu_art.webp`|512×768|61,128|
|00027 / yuzu|face|`assets/characters/00027/00027_yuzu_face.webp`|512×512|64,056|
|00027 / yuzu|attack|`assets/characters/00027/00027_yuzu_attack.webp`|567×850|94,810|

登録原本8点のSHA256／寸法／RGBA照合、原本無変更保持。既存の変換手順でWebP化し、Pieceはalpha>12の全身、Art／Attackは独立heroBoundsで等比・足元合わせ。既存命・王・他画像、ゲームアイコン、黄金盤・展示素材は変更なし。原本と派生のハッシュは assets/characters/ver046-manifest.json。原本はローカルartifacts/originals/ver046/へ保持（Git管理対象外）、採用済み原本の永続保管は制作管理側を維持。

凪Attackは斬撃姿勢の正式採用原画で、射撃FXとの姿勢差を承知済みのまま使用。凪Pieceの微弱透過縁と柚原画の上端接触は採用時の注意点として保持し、原本描き直しなし。商用権利確認・微細な原画縁欠陥は未確認。第三者素材追加・新規画像生成なし。非公開原本URL／IDは公開しない。

## 検証と制約

変更箇所の共通処理10グループ：透波2/3人・Lv★・HP残量比/復元、指揮5/10時計・王・再開、暗殺各Hit/王/回避/守護捕獲、雲散霧消/明鏡0/見切連鎖、一世掃射50%・合法敵/挑発・無変更予測、王50%境界/致死/成長/旧HP移行/ボス/追加HP/通常捕獲・決着、固定軍団育成/覚醒/素材保護/動的HP/無行動を確認。

Chromiumで既存詳細→固定軍団強化/覚醒、HP実増分・ターン/ゲージ維持、王覚醒不可、保存再開・保存失敗巻戻、正式画像・全体必殺プレビュー・縦横を確認、例外0。画像の原本・派生寸法/ハッシュを照合。既存CI以外の大規模シミュレーション・独立監査・サブエージェントなし。

iPhone Safari／ホーム画面WebアプリとGoogleネイティブ文書の実画面は未確認。Google側は対象セル/段落をAPIで読み戻し確認済み。現行正本・累積履歴・キャラクター/画像/技/演出/戦闘規格・未実装管理/制作指示を実績同期。正本の既存3表、改訂履歴の旧全文、書式/入力規則と別案件を維持。

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/47655751657 はverify／package_site／deploy全成功。既存engine73／UI25／responsive32、既存oracle／inventory検証を通過。公開HTML 11,379,322 bytesは手元ビルドと完全一致、正式8WebPはHTTP／SHA256／画像デコード・寸法一致。公開ChromiumでVER／アプリ名・初期所有4体／固定軍団3体・所有28／図鑑31・王HP10・縦横／保存再開を確認、例外0。検証コミット5a4914a6cf0544d532a851527f2eb33be2273d15（ゲームコード9396e53、追加は旧ATK期待値の修正のみ）。

公開：https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.46&build=9396e53
