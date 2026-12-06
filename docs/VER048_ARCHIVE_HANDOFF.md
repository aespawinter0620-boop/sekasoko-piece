# VER.048 archive連携・実装記録

- Issue：[#53](https://github.com/aespawinter0620-boop/sekasoko-piece/issues/53)／作業元 `v0.0.47`（3419eb9）。
- 対応コード：`fdff0d19c71b33e2233554301fc5d65764faf9b6`。保存タグ `v0.0.48`（注釈付き保存）。
- 公開：https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.48
- 正式原本52PNGを非公開で無変更保持。全バイナリSHA256とDriveメタデータ一致、画像管理の採用版・記載済み採用SHAに照合。既存LANCZOS／WebP quality86 method6で透過・等比派生。原本リンク・IDは公開しない。
- 新規52WebP合計4,365,150 bytes。既存の王・命・他登録画像・SHOWCASE・黄金盤・アイコンは変更なし。

## 画像公開パス

各行の `<role>` は `piece`／`art`／`face`／`attack`。52個の完全パス・元ファイル名／採用版・SHA256・寸法・容量は [ver048-manifest.json](../assets/characters/ver048-manifest.json)。公開URLはゲームURLのルートへ各パスを続ける。

|No.|名称／キー|公開用パス（4ロール）|
|---|---|---|
|00016|knight|`assets/characters/00016/00016_knight_<role>.webp`|
|00017|archer|`assets/characters/00017/00017_archer_<role>.webp`|
|00018|mage|`assets/characters/00018/00018_mage_<role>.webp`|
|00019|slime|`assets/characters/00019/00019_slime_<role>.webp`|
|00020|goblin|`assets/characters/00020/00020_goblin_<role>.webp`|
|00021|orc|`assets/characters/00021/00021_orc_<role>.webp`|
|00022|golem|`assets/characters/00022/00022_golem_<role>.webp`|
|00023|hamster|`assets/characters/00023/00023_hamster_<role>.webp`|
|00024|dragon|`assets/characters/00024/00024_dragon_<role>.webp`|
|00025|heavyKnight|`assets/characters/00025/00025_heavyKnight_<role>.webp`|
|00028|hathor|`assets/characters/00028/00028_hathor_<role>.webp`|
|00029|baal|`assets/characters/00029/00029_baal_<role>.webp`|
|00030|nandi|`assets/characters/00030/00030_nandi_<role>.webp`|

## 実装

- 既存10種の正式4ロールを盤面／駒台／SHOWCASE／詳細／Face／必殺Attack共通参照へ統合。正式No.・種族別No.同期、重騎士HUM-0009・Attack v01。採用版の違いはmanifest参照。
- BL49の既存7種性能、耐久5体HP40/30/27/25/22、ハムスターATK1を共通成長式へ反映。hpRulesVersion48の一度だけ残HP比率floor移行、生存1／HP0維持・一時追加HP別保持。王46移行とは独立。所有ID／Lv／★／EXP／配置／ゲージ・生成済み敵／進行／報酬維持。
- 牛娘属BOV-0001／2／3 hathor／baal／nandiはS/A/B・通常属性・NAMED・共通支援。通常解禁50/30/20F、既存抽選／同種制限／融合／覚醒／DEBUG、所有31・図鑑34・初期4体維持。
- 竜炎dragonFlame、火球fireball、狙撃snipe、仲良しcompanionship、母神の加護maternalBlessing、大地粉砕earthShatter、桜花旋風cherryBlossomを既存Hit／反応／ゲージ／AIへ統合。強撃・豪腕流用。攻撃必殺は通常の挑発・守護・回避・軽減・反応・停止、支援／二刀追加なし。
- 迎撃interceptは奇襲の移動後直接通常Hitの合法反撃だけ100%、憤怒rageは反撃1発動完了後に成長後ATK固定+1、加護は発動時点の盤上味方反撃持ちだけ反撃率100%・敵完了3ターン。解除・再開・予測は共通処理。
- 新7必殺は正式Art→Attackと既存magic／projectile／impact／allyBuff／slash共通FXを流用。通常1.5秒／高速0.75秒／OFF、タップスキップを維持。新画像・新演出変種・SEなし。
- 戦闘盤上のみ青／赤銅台座を非表示。現在所属の青HP帯＋丸／赤HP帯＋菱形、王黄金マス枠＋KING、HP／5ゲージ／★／状態／四隅／選択・論理入力／足元・等比・全身・盤比を維持。採用見本の貼付なし。

## 検証

- 変更範囲：52原本SHA／RGBA／等比派生、全52ロール共通参照デコード、縦390×844／横844×390の盤面・陣営／王・HP／5ゲージ・実選択と状態保持・同じPieceの所属切替、Chromium例外0。
- 短い8項目：31/34カウントとBOV共通系、竜炎中心／空振り無消費、4単体必殺の倍率／Hit、周囲8範囲、迎撃直接Hit／憤怒／予測非破壊、加護スナップショット／期限、HP比率・追加HP／0・候補／再移行防止、原子的旧セーブ保存再開。
- 既存必須CIの規模を維持。Engine73、oracle固定500盤／14,480攻撃、inventory80は既存必須項目のみ。UI25・responsive32の表示期待と既存決定的フィクスチャを現行仕様へ更新（予測同様に不確定反撃なし、捕獲は確定）。追加CIケース・追加大規模検証・独立監査・サブエージェントなし。
- 必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/47702429307（検証コミット2db665c720dc3f57cd42d7aca8c6c23beb86fc90）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle14,480攻撃／inventory80を通過。公開HTML18,737,571 bytes・正式52WebPのHTTP/SHA256が手元と一致。公開Chromiumで起動・31所有種類／34図鑑・初期4体・縦横／保存再開、例外0。

## 正本と未確認

- 現行実装仕様書・累積履歴、キャラクター／種族／スキル／効果／画像／制作進捗／戦闘規格、盤面スキン、BL7/20/49/57/60・関連TASKを実績同期済み。既存の正式採用・過去履歴・他案件の残件を保持。
- iPhone Safari／ホーム画面起動、縮小時の実機視認性・操作感、Google Docs/Sheets実画面は未確認。Chromium・API読戻しと区別。
- 商用権利・生成参照受領ログ・原画細部差／微細欠け、牛娘Attackの足元と効果下端差、旧試作／比較転送残件は未確認・別管理。元Attack効果を保持し独断修正なし。
- 魔法型3体・回復・毒・種族ボーナス・その他未採用案は未実装。
