# VER.059作業版 引継ぎ（未公開）

対応コード：`65af15e09516ba5207049efd06cc33278e9ab3fa`。保存先ブランチ `work/ver059`、本番 `main`／タグ `v0.0.58` は058完成版を維持する。正式 `v0.0.59` は未発行。

22体・4特性・6必殺は共通処理へ実装済み。059初期選択は59候補、既存セーブへ配布・再選択なし。既存73 engineケースの期待値と既存UI表件数だけ更新、新規CIケースなし。必要な簡単な新技・音楽等の時計／保存・0%確認は通過。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/48837466140 はverify成功（engine73／UI25／responsive32・既存oracle／inventory）、作業ブランチのためpackage_site／deployは予定どおりskip。公開を行っていない。Chromiumで59候補→新キャラ2体選択→配置→戦闘・保存再開・例外0を確認。

正式登録済59素材は取得・原本無変更保持・WebP変換済み。対応： [素材manifest](VER059_ASSET_MANIFEST.json)。予定パスは `assets/characters/<No>/<No>_<key>_<role>.webp`。現在このブランチのみの作業素材で、Pagesの公開パスではない。88素材の正式採用・保存・archive登録後だけ本番公開する。

着手時の未登録29点（正式保存済みでもarchive未登録は未完とする）。

|No.|キャラクター|正式登録待ち|
|---|---|---|
|00041|見習い剣士|Attack|
|00042|見習い魔術師|Attack|
|00043|子狐|Attack|
|00044|流離う結人|Piece／Face／Attack|
|00045|神影 伊織|Piece／Face／Attack|
|00046|弓道少女|Piece／Face／Attack|
|00047|陸上少女|Piece／Face／Attack|
|00048|不良学生|Art／Piece／Face／Attack|
|00055|オウル|Attack|
|00056|高位魔術師|Attack|
|00057|桜庭 琴音|Face／Attack|
|00058|月代 詩音|Piece／Face／Attack|
|00059|朝比奈 奏|Piece／Face／Attack|

00040〜42の旧Art候補との照合残件TASK122は維持し、現在の正式登録版を取得。新たな画像制作・試作の自動採用なし。既存Piece／Art／台座／盤面／アイコンは無変更。素材が揃ったら最新画像管理の差分だけ取得・変換・参照追加し、再実装せず公開へ進む。

再開時：最新Issue／素材登録差分→88素材ゲート→必要差分・既存CI→mainへ統合／Pages公開確認→正本・関連マスターへ実装キー／本番パス／状態同期→注釈タグv0.0.59。現時点ではProduction／Backlogへ作業版と素材待ちを記録し、Driveの現行実装正本は058を維持する。

未確認：正式素材未完29点、iPhone Safari／ホーム画面、Google実画面、操作性・バランス。
