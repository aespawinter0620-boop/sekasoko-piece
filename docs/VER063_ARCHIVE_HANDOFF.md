# VER.063 archive連携

Issue #70。062完成版6ae98bfを継承、コードba0269804b8cfb4d65eaab4dbc662d281de97f54、保存版v0.0.63。

黒咲 美歌00060／mika、始祖の吸血姫 アルシェテルナ00070／archeterna、ルシア00071／lucia、ミルア00072／mirua、ヴァレリア00073／valeriaを正式実装。64非王種類＋王4形態。性能はCURRENT_SPECの確定表を参照。学園組は対象外。

魔性PAS27、裂傷PAS31、吸血PAS32、始祖PAS33／BUF19、乱舞PAS34、失血PAS35、女王PAS36、出血DEB05を実装。5必殺SKL45・49〜52とBUF20、母神の加護SKL29／BUF10の反撃ダメージ2倍改定を実装。攻撃・状態ダメージ・反応・保存・予測の既存基盤を利用し、乱舞の反撃抽選は4Hit全体1回。既存62のコンボ倍率を全4Hitへ共用する。

正式PNG原本20点は非公開で保持。以下はゲーム用WebP派生のみ。00070 Pieceは正式採用v02、縦横比と透明度を維持、既存4役・台座・fit基盤を使用する。公開パスはリポジトリルートからの相対、ゲーム公開URLへ同じパスを追加して取得できる。

|No.|実装キー|役割|公開パス|
|---|---|---|---|
|00060|mika|piece|`assets/characters/00060/00060_mika_piece.webp`|
|00060|mika|art|`assets/characters/00060/00060_mika_art.webp`|
|00060|mika|face|`assets/characters/00060/00060_mika_face.webp`|
|00060|mika|attack|`assets/characters/00060/00060_mika_attack.webp`|
|00071|lucia|art|`assets/characters/00071/00071_lucia_art.webp`|
|00071|lucia|piece|`assets/characters/00071/00071_lucia_piece.webp`|
|00071|lucia|face|`assets/characters/00071/00071_lucia_face.webp`|
|00071|lucia|attack|`assets/characters/00071/00071_lucia_attack.webp`|
|00073|valeria|art|`assets/characters/00073/00073_valeria_art.webp`|
|00073|valeria|piece|`assets/characters/00073/00073_valeria_piece.webp`|
|00073|valeria|face|`assets/characters/00073/00073_valeria_face.webp`|
|00073|valeria|attack|`assets/characters/00073/00073_valeria_attack.webp`|
|00072|mirua|art|`assets/characters/00072/00072_mirua_art.webp`|
|00072|mirua|piece|`assets/characters/00072/00072_mirua_piece.webp`|
|00072|mirua|face|`assets/characters/00072/00072_mirua_face.webp`|
|00072|mirua|attack|`assets/characters/00072/00072_mirua_attack.webp`|
|00070|archeterna|art|`assets/characters/00070/00070_archeterna_art.webp`|
|00070|archeterna|piece|`assets/characters/00070/00070_archeterna_piece.webp`|
|00070|archeterna|face|`assets/characters/00070/00070_archeterna_face.webp`|
|00070|archeterna|attack|`assets/characters/00070/00070_archeterna_attack.webp`|

寸法・容量・SHA256は[素材マニフェスト](VER063_ASSET_MANIFEST.json)。非公開Driveリンク・ID・アカウント情報は公開文書に含めない。

差分確認：出血7回・期限更新、各Hit出血／吸血・撃破Hit、始祖の現在HP非回復／保存復元、乱舞4Hit反撃抽選成功／失敗各1回、5必殺、女王0ダメージと被弾ゲージ、母神の加護50%抽選／200%ダメージ、全5体の初期候補と20画像の実decodeを確認。既存engine73/73通過。Chromiumの縦390×844／横844×390で起動・画像表示、例外0。必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/48999427492（検証44888b6eed2df0459eaceb0ecf14beff577bbcc2）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。初回CI48998248005はテスト失敗なしで10分制限に達したため、検証内容を変えずverify上限だけ15分へ延長。公開HTML34,005,386 bytesが検証済み生成物と完全一致、正式20WebPも公開配信SHA256一致。公開Chromiumで063／HOME名・5体の初期候補・全20画像decodeと例外0を確認。実機iPhone Safari／ホーム画面・バランス／テンポは未確認。

未確認：実機iPhone Safari／ホーム画面での表示・操作、実プレイのバランス／テンポ。新規大規模検証・独立監査・サブエージェントは実施していない。
