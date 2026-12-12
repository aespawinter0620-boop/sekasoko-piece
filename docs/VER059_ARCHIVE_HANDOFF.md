# VER.059 実装・公開連携

- Issue #64／#65／#66、BL77/83/85/86、TASK130/132/133。コード `a1574c546ac61aac3a6d564a9fc3b7275f478b69`、保存版 `v0.0.59`。
- 新22体・4特性・6必殺／初期59候補／INS。既存37体・王4形態／056性能／成長／率／保存・所有ID・進行を維持。
- 出撃プレート中央下部・独立前面・入力透過、既存寸法／王／四隅／接地維持。注目①は陣営開始時の距離3・最寄りID固定、RNGで選出除外なし・射程外で他対象復帰なし、解除後再選定なし。②スタック／ATKは維持。0件保存・旧保存補完・初手／次階層・支援／予測へ接続。
- 正式Art/Piece/Face/Attack各22・全88点、原本95,250,343 bytes保持、透過等比WebP 5,444,270 bytes。原本名・採用SHA／容量／寸法・派生パス／SHAの対応：[素材manifest](VER059_ASSET_MANIFEST.json)。
- 共通公開パス：`assets/characters/<No>/<No>_<key>_<role>.webp`（role=art/piece/face/attack）。22体すべて4ロール参照済み。00048は`assets/characters/00048/00048_delinquent_{art,piece,face,attack}.webp`、採用済みバイク／標識Attackの向きを維持。00055新Art／Faceと旧原本を保持、TASK122照合は完了解消・重複実施なし。
- 6新必殺の実装キー：ironCleave（斬鉄剣）／psychokinesis／blessing／roaringRiff／distortion／improvisation。正式Attackと既存FX、SEなし。共通ゲージ5・1行動、追加支援／二刀なし、発動時ATK固定。対象別0〜300%は実行時のみ抽選・0は0、予測／AIは平均150%参考・確定撃破扱いなし。
- 必要差分と既存engine73／既存CI同規模。最終結果：必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/48932165723（検証コミット8e95073f5e2e1e1dc4af8b325b9ab45bac8d19d4）はverify／package_site／deploy全成功。engine73／UI25／responsive32と既存oracle／inventoryを同規模で通過。公開HTML32,084,553 bytesが手元と一致、追加4WebPはHTTP200・SHA256一致。公開Chromiumで059／HOME名・59候補、新規2体選択→配置→戦闘・不良学生4ロール表示・注目snapshot保存再開・例外0を確認。正本・関連マスターはAPI読戻しで反映確認、実機Safari／ホーム画面・Google実画面・バランス未確認。
- 未確認：iPhone Safari／ホーム画面・Google実画面・実機操作性／バランス。
- 正本同期・v0.0.59保存完了後、同一GOで060／Issue #67へ。新規の大規模検証・監査・サブエージェントなし。
