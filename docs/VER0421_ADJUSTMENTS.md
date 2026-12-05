# VER.042.1 実装記録

対応コード：`c59762ca72b4ea268b77dc2b4c211877eaaef8f8`／Issue #46／保存版：v0.0.42.1。

降臨王MOV1/RNG3・特性なし、豪腕200%、堅牢（fortress）、status内枠撤廃、ターン／支援表記、必殺の実イベント順Hit表示を実装。性能・解除・保存は [CURRENT_SPEC.md](CURRENT_SPEC.md) を参照。

既存テスト規模を維持。ローカルengine73/73、UI25/25、responsive32/32、oracle500盤面、inventory80局。差分の戦闘・保存・予測とChromium縦横／演出通常・高速・OFF・スキップ・回転を確認。実機SafariとGoogle実画面は未確認。CI／公開実績は完了後追記。

必須CI全ジョブ合格（https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/47513389963）：build/check・engine73/73・UI25/25・responsive32/32・oracle500盤面/15324予測・inventory80局。Pages公開HTTP200・検証済みHTML一致、Chromium縦横起動/再読込・VER.042.1/アプリ名・MOV1/RNG3/特性なしを確認、例外0。保存版v0.0.42.1。

専用Driveの現行正本・累積履歴・BL44〜48・関連マスターをAPIで読み戻し確認。既存3表・履歴を保持。
