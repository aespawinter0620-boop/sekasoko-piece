# VER.064 archive連携

Issue #71／TASK-00153／BL-00093。063完成版bc8ceaa／v0.0.63を継承。コード24bf7fbee862b8b2031fddb98ccf77128da33c3b、保存版v0.0.64。

学園組9体を正式実装。全員HUM、00061〜63はB・NAMED、00064〜66はC・通常、00067〜69はD・通常。73非王種類＋王4形態。性能・特性・必殺はCURRENT_SPECの確定表を参照。帝王PAS28／BUF15・軍師PAS29／BUF16・瞬発PAS30、新必殺SKL46／47／48とBUF17／18を実装。既存C/D割当・063の戦闘／素材・既存セーブを維持。

正式PNG36原本は非公開で保持し、以下はゲーム用WebP派生。00066 Attack v02、00067 Attack v03、00067〜69 Face v02、他派生v01を採用登録SHA256と照合。縦横比・透明度を維持、独立4役・既存fit基盤を使用。公開パスはリポジトリルートからの相対、ゲーム公開URLへ追加して取得できる。

|No.|実装キー|役割|公開パス|
|---|---|---|---|
|00061|teito|piece|`assets/characters/00061/00061_teito_piece.webp`|
|00061|teito|art|`assets/characters/00061/00061_teito_art.webp`|
|00061|teito|face|`assets/characters/00061/00061_teito_face.webp`|
|00061|teito|attack|`assets/characters/00061/00061_teito_attack.webp`|
|00062|rihito|piece|`assets/characters/00062/00062_rihito_piece.webp`|
|00062|rihito|art|`assets/characters/00062/00062_rihito_art.webp`|
|00062|rihito|face|`assets/characters/00062/00062_rihito_face.webp`|
|00062|rihito|attack|`assets/characters/00062/00062_rihito_attack.webp`|
|00063|sho|piece|`assets/characters/00063/00063_sho_piece.webp`|
|00063|sho|art|`assets/characters/00063/00063_sho_art.webp`|
|00063|sho|face|`assets/characters/00063/00063_sho_face.webp`|
|00063|sho|attack|`assets/characters/00063/00063_sho_attack.webp`|
|00064|shogiClubMember|piece|`assets/characters/00064/00064_shogiClubMember_piece.webp`|
|00064|shogiClubMember|art|`assets/characters/00064/00064_shogiClubMember_art.webp`|
|00064|shogiClubMember|face|`assets/characters/00064/00064_shogiClubMember_face.webp`|
|00064|shogiClubMember|attack|`assets/characters/00064/00064_shogiClubMember_attack.webp`|
|00065|libraryCommittee|piece|`assets/characters/00065/00065_libraryCommittee_piece.webp`|
|00065|libraryCommittee|art|`assets/characters/00065/00065_libraryCommittee_art.webp`|
|00065|libraryCommittee|face|`assets/characters/00065/00065_libraryCommittee_face.webp`|
|00065|libraryCommittee|attack|`assets/characters/00065/00065_libraryCommittee_attack.webp`|
|00066|ordinaryStudent|piece|`assets/characters/00066/00066_ordinaryStudent_piece.webp`|
|00066|ordinaryStudent|art|`assets/characters/00066/00066_ordinaryStudent_art.webp`|
|00066|ordinaryStudent|face|`assets/characters/00066/00066_ordinaryStudent_face.webp`|
|00066|ordinaryStudent|attack|`assets/characters/00066/00066_ordinaryStudent_attack.webp`|
|00067|judoClubMember|piece|`assets/characters/00067/00067_judoClubMember_piece.webp`|
|00067|judoClubMember|art|`assets/characters/00067/00067_judoClubMember_art.webp`|
|00067|judoClubMember|face|`assets/characters/00067/00067_judoClubMember_face.webp`|
|00067|judoClubMember|attack|`assets/characters/00067/00067_judoClubMember_attack.webp`|
|00068|soccerClubMember|piece|`assets/characters/00068/00068_soccerClubMember_piece.webp`|
|00068|soccerClubMember|art|`assets/characters/00068/00068_soccerClubMember_art.webp`|
|00068|soccerClubMember|face|`assets/characters/00068/00068_soccerClubMember_face.webp`|
|00068|soccerClubMember|attack|`assets/characters/00068/00068_soccerClubMember_attack.webp`|
|00069|baseballClubMember|piece|`assets/characters/00069/00069_baseballClubMember_piece.webp`|
|00069|baseballClubMember|art|`assets/characters/00069/00069_baseballClubMember_art.webp`|
|00069|baseballClubMember|face|`assets/characters/00069/00069_baseballClubMember_face.webp`|
|00069|baseballClubMember|attack|`assets/characters/00069/00069_baseballClubMember_attack.webp`|

寸法・容量・SHA256と採用版は[素材マニフェスト](VER064_ASSET_MANIFEST.json)。非公開Driveリンク・ID・アカウント情報は公開文書に含めない。

差分確認：帝王の非行動／自発移動／強制移動・保存時計、軍師の支援1参加／二刀・乱舞Hit非依存・全Hit解決後加算、瞬発50%閾値、3新必殺、盤上掌握の別個体2体・足止め条件・無消費取消・同時交換・無敵／状態ダメージ・敵軍1完了期限・予測／保存再開を確認。既存engine73/73通過。Chromium縦390×844／横844×390で正式36画像decode、2体選択→回転保持→交換確定→保存再開、例外0。必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49003887673（検証24bf7fbee862b8b2031fddb98ccf77128da33c3b）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。公開HTML36,031,619 bytesが検証済み生成物と完全一致、正式36WebPも公開配信SHA256一致。公開Chromiumで064／HOME名・5体の初期候補・全36画像decodeと例外0を確認。実機iPhone Safari／ホーム画面・バランス／テンポは未確認。

未確認：実機iPhone Safari／ホーム画面、実プレイのバランス／テンポ。新規大規模検証・独立監査・サブエージェントは実施していない。
