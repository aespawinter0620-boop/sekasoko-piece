# VER.031 archive登録用 実装完了報告

確認日：2026年12月2日。正式採用素材・スキル演出マスター・共通規格と公開済み実装を照合。ゲーム本体の追加変更なし。

- 公開版：`v0.0.31-assets.1`
- 素材反映コード：`fb819aa17f6c0d12f3eda87183d5d7adae47dc23`
- ゲーム：https://aespawinter0620-boop.github.io/sekasoko-piece/?v=0.0.31-assets.1
- 必須CI：戦闘73・操作25・表示32と既存計算／個体管理が合格。https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/46810350313

## No.00001 名切 命 画像管理への登録内容

| 用途 | ゲーム実装状態 | 公開用パス | 公開サイズ | 形式 |
| --- | --- | --- | --- | --- |
| Face | VER.031実装済み・公開済み | `assets/characters/00001/00001_mikoto_face.webp` | 512×512・60,484バイト | 透過WebP（RGBA） |
| Attack | VER.031実装済み・公開済み | `assets/characters/00001/00001_mikoto_attack.webp` | 725×850・97,370バイト | 透過WebP（RGBA） |

公開ファイル：

- Face：https://aespawinter0620-boop.github.io/sekasoko-piece/assets/characters/00001/00001_mikoto_face.webp
- Attack：https://aespawinter0620-boop.github.io/sekasoko-piece/assets/characters/00001/00001_mikoto_attack.webp

正式採用原本は `00001名切命_face.png`（512×512）と `00001名切命_attack.png`（1159×1358）。原本は非公開のまま保持。既存Piece／Artは変更なし。Art→Attackは可視範囲を共通の表示高・足元へ揃え、縦横比を維持し、武器と技名が重ならない領域へ配置する。斬撃はゲーム側で合成する。

## スキル演出マスターへの登録内容

| スキルID（実装） | 技名 | ゲーム実装状態 | 演出タイプ・発光色 | 実装内容・素材 |
| --- | --- | --- | --- | --- |
| `absoluteDomain` | 絶対領域展開 | VER.031実装済み・公開済み | 自己強化・青白 | 正式Faceの固有カットイン、鏡の結界展開 |
| `absoluteRelease` | 絶対領域解放 | VER.031実装済み・公開済み | 斬撃・青白 | 正式Art→正式Attack、三連斬撃を1演出へ集約 |
| `ironWall` | 鉄壁 | VER.031実装済み・公開済み | 自己強化・銀青 | 顔は既存アイコン代替、盾の発光・防御結界 |
| `indomitableStrike` | 不屈の一撃 | VER.031実装済み・公開済み | 打撃・赤 | Art／Attackは既存アイコン代替、闘気・重い衝撃・短い振動 |
| `merge` | 合体 | VER.031実装済み・公開済み | 合体・指定なし（実装は淡緑） | 顔は既存アイコン代替、対象スライムへの飛び込み・融合 |
| `royalAspiration` | 王への憧れ | VER.031実装済み・公開済み | 合体・黄金 | Art／Attackは既存アイコン代替、王への飛び込み・融合強化 |

## 共通規格・確認範囲

- 固有：通常1.0秒／高速0.5秒。必殺：通常1.5秒／高速0.75秒。OFF・端末保存・タップスキップに対応。
- 7タイプ：斬撃／打撃／射撃／魔法／自己強化／味方強化／合体。効果音は参照欄のみで音源・再生なし。
- 多段のカットイン・攻撃FXは1発動につき各1回。戦闘判定・性能・IDは維持。
- 正式Face・Art→Attackの縦横表示と公開ファイル一致を確認済み。6技の設定・共通制御をソースと照合。6技すべてのiPhone実機演出検証は未実施。
- 今回は照合と本報告の作成のみ。マスターはarchive登録用の参照として読み取り、直接編集していない。Driveの非公開リンクは本報告・公開リポジトリへ記載しない。
