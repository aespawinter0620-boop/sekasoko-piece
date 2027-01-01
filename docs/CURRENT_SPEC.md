# セカソコ！ 現行仕様

- 対応バージョン：VER.102（v0.0.102）
- 対応コードコミット：`92699c72be8ab03d75467de7e9445c2c8beea5cc`
- ステータスバーA/B独立診断コード：`bef2f2fe3dec66b242e2c0e69c99f3810f3d205c`（HUD-SB-0911.1／Issue #108。独立診断は変更なし）
- HUD診断ページコード：`9a11fafe33be42a28120ae1a20a55ead3d7cd88f`（独立した診断ページ。本編は090.3の対策を継承し091へ更新）
- 更新日：2027年1月1日（JST）
- 作品名：『お気に入りの彼女と、世界の底へ。』
- 公開リポジトリ：https://github.com/aespawinter0620-boop/sekasoko-piece
- ゲーム：https://aespawinter0620-boop.github.io/sekasoko-piece/

この文書は対応コードコミットで動作する現行仕様全文。実装参照元は `src/engine.js`、`src/ui.js`、`src/hud-correction.js`、`src/hud-correction.css`、`src/showcase.js`、`src/home-ui.js`、`src/home-motion.js`、`src/home-guide-motion.js`、`src/sister-extra-motion.js`、`src/ambient-ui.js`、`src/ui-icons.js`、`src/portable-loader.js`、`src/royal-ui.js`、`src/wd-ui.js`、`src/expedition-ui.js`、`src/library-ui.js`、`src/library-visuals.js`、`src/summon-ui.js`、`src/summon-media.js`、`src/summon-ten.js`、`src/sister-motion.js`、`src/shop-ui.js`、`src/shop-visuals.js`、`src/shop-media.js`、`src/commerce-motion.js`、`src/commerce-parts.js`、`src/summon-common.js`、`src/summon-compose.js`、`src/summon-connect.js`、`src/summon-animation.js`、`src/shop-sale.js`、`src/items-ui.js`、`src/development-ui.js`、`src/items-ui.js`、`src/shell.html`、`scripts/build.py`。059の22体88点に加え、063の黒咲 美歌・吸血族4体の正式Art／Piece／Face／Attack全20点、064の学園組9体全36点は採用・保存・archive登録済み。

## 新規開始・移行後の性能と遊び方（VER.102）

新規開始と移行済みの記録にはこの章の名簿・技・成長式・表示を適用する。VER.096の名簿へ未移行の探索だけ、各章の旧名・旧配分・水域・旧技・旧成長式を使う。その他の進行、所有、購入、演出など共通の仕組みは第1章以降のとおり。版ごとの公開記録と検証例は当時の値を示す。

### 初期軍団と獲得

通常スタートでは王とFのNAMED 4種（セオ、カヤ、ソル＆ルナ、コロ）を全員編成し、計5体で出撃できる。ソル＆ルナは1駒。自由選択は2体を選んで王と出撃する。選択済みの編成には追加せず、再配布もしない。初期4種は入手経路を問わず各陣営の編成・盤上で同種1体まで。複数の所有・育成・覚醒素材への使用は可能。No.00220 白咲 花音はS。非王372種のうち通常属性291、NAMED 81。図鑑はこれに自軍王の2形態を加えた374枠。所有は王を1種と数え373種。旧敵王は読込互換だけに用いる。

00341〜00377は神族・人間・妖怪族・魔獣・宝盗族・不死族・偶像族の通常属性24体とNAMED13体。取得・編成・成長・覚醒は既存の属性・ランク規則を適用する。00374〜00376は剣・盾・杖の独立した駒。00352 時雨丸の《守り傘》はPAS-00136、既存の《相合傘》はPAS-00087。

### 攻撃とロール

非王372種の内訳はアタッカー104、タンク70、シューター77、マジシャン66、ヒーラー55。通常属性にはロールパッシブと同ランク・同ロールの汎用必殺を各1個、NAMEDにはロールパッシブと専用パッシブ最大1個、汎用または専用必殺を1個割り当てる。必殺はゲージ5を消費して1行動。移動と必殺は併用できない。汎用必殺は7ランク×5職。技ごとの差は下記の実装キーで区別する。

アタッカー→マジシャン→タンク→シューター→アタッカーの矢印方向と、各4職からヒーラーへは150％。逆方向は50％。同職とその他は100％。通常・移動後・支援・反撃・再反撃・必殺すべてで、各Hitの攻撃者と肩代わり後の実被弾者を使い一度だけ補正。異なる軽減は残る割合を掛け合わせる。連携倍率は150％から50ポイント刻み、《シャンパンコール》は200％から50ポイント刻み。敵味方とも通常攻撃・移動後の通常攻撃に加え、敵単体を攻撃する必殺の全Hit・固有追撃・割り込みが終わった後に一度だけ支援を開始する。発動時に指定した敵が盤上で生存し、敵対したまま戦闘継続中の場合に限る。《仲良し》は2Hit後、《黄泉の門》は全追撃後。範囲・全体・複数対象の技は、中心の敵1体にしか当たらなくても支援対象外。技の仕様で判定する。主対象なし、離脱、撃破、味方化、決着時は誰にも振り替えない。回避・0ダメージも通常と同じ判定。

発動者は支援列に参加せず、必殺本体の倍率・Hit数・追加効果を維持する。支援は通常と同じ個体順、射程、禁止条件、対象変更、守護、相性、治癒、蓄積解除、停止判定を用いる。支援駒の多段は1参加で、目元帯はその初Hitだけに表示。反撃・再反撃・支援・遅延効果・味方対象・回復や補助だけの技から支援を開始しない。通常攻撃起点の効果や必殺固有の撃破効果を支援へ持ち越さない。VER.096の名簿へ未移行の探索は従来の個別支援を維持する。

《強襲》は隣接敵に対しATK＋50％。《守護》は既存の肩代わり順で上下左右の味方を守る。タンク同士でも1Hitに一度だけ。《援護》の射程＋1は支援時限定。《魔力蓄積》は自軍ターンごとにATK＋30％で上限なし。範囲と追撃は全対象・全段で発動時の値を使い、攻撃終了後に一度解除。支援・反応攻撃・回避・0ダメージも解除し、全員共通の反撃は付けない。

No.00070 始祖の吸血姫 アルシェテルナ（archeterna）はマジシャン。相性・紋章・詳細・絞り込みも同職に統一する。共通《魔力蓄積》は実行した支援や《始祖》の反撃で消費し、《始祖たる所以》は発動時の実効ATKを追撃にも使い、攻撃終了時に一度だけ解除する。回避で得た固有ATKと撃破時の吸収分は残す。吸血と飛行は専用《始祖》に含む。S・NAMED、HP96／ATK4／MOV6／RNG3、成長・覚醒、専用技の効果・IDと画像は維持する。

No.00129 金魚すくいの娘 小夏（こなつ）はHUM-0049／goldfishGirlのままNAMED。Fシューター、HP46・ATK7・MOV3・RNG1、《援護》《狙撃》と画像4種を維持する。専用《金魚の舞》は回避可能な各Hitで既存の回避率に30％を加算する。魅了は付かない。同じ陣営では初期編成も盤上も同種1体まで。敵生成・再出撃にも適用し、複数所持と覚醒素材としての利用を認める。

《治癒》は各Hitで実際に被弾した味方（《守護》でかばったタンクを含む）が生存したとき、上下左右のヒーラー全員が各自のATK100％を次Hitの前に回復する。支援も対象。こはるの《おあずけ》は本人の通常攻撃から連携終了まで各回復を半減し、各ヒーラーの回復量ごとに端数を切り捨てる。ルルカは本人を除く味方の残HP割合が最低の1体を選び、同率は既存の戦闘ID順で決める。水域の生成・参照・表示は終了。

### 成長と王

非王の最大HP・ATKはそれぞれ Lv.1・★1の値 ×（1＋0.05×（Lv−1））× ★倍率を最後に一度だけ切り捨てる。★1～10の倍率は順に100、105、110、115、120、130、140、150、160、180％。ランクは基礎値に反映済み。自軍王の降臨・必殺・成長・覚醒不可・降臨後加算は従来どおり。00501の専用「王」は相性等倍でロール効果なし。通常駒が敵KINGになったときは元のロールを使う。

### 保存と移行

旧キー sekasoko-piece.save.v1 を読込元として残し、新しい記録は sekasoko-piece.save.v096 にまとめる。所有と探索の両方に roleVersion096 が96と記録されればVER.096の名簿へ移行済み。中断・再開・階移動・帰還キャンセル時は旧探索を維持する。未決済の召喚・買物・合成・獲得を先に確定し、編成前または帰還・敗北・100階踏破の結果と報酬を確定して結果を確認した後に一度だけ移行する。元データは更新せず、読込・書込失敗時は初期化も強制帰還もしない。

探索の rules100 が100なら、敵の初期人数は階層別、アルシェテルナはマジシャン。更新前に開始した探索では、保存・再開・ファイル復元・階移動を挟んでも終了まで以前の人数とロールを使う。VER.099の進行中データではアタッカー《強襲》のまま。未決済の処理と探索結果の確認を済ませ、次の新規探索から両変更を適用する。編成前の記録はそのまま新規探索に進める。初期化・強制帰還・報酬の再付与は行わない。

初期4種の旧編成重複は移行後の最大HPとATKの合計が高い個体、同点なら旧編成で先にある個体を残し、ほかは控えにする。残HPと一時補正は比較に含めない。00214・00218・00219・00228・00237は新しい所持・編成・図鑑・抽選・出現・販売から外し、旧IDを保存。補填なし。残る25人はNAMED。ほかの所有、ロック、育成、WD、結晶、解放階、取引・受領記録を引き継ぐ。

小夏の旧セーブでは、すでに配置・戦闘中の同種複数体を敵味方とも維持する。読込・保存時に選別・移動・再抽選を行わない。旧配置の確定時に限り、すでに配置された小夏の重複を許容する。新規の重複出撃は不可。出撃前に重複していれば編成画面で知らせ、本人が控えに戻す個体を決める。探索中の固定軍団に次の階へ出られる小夏が複数いれば、自動進行を止め、本人が1体選ぶ。選ばなかった個体も所持し続ける。個体ID、育成・覚醒、お気に入り、ロック、探索進行を維持し、ほかの重複チェックは変えない。

### 盤面

盤上は左下の紋章を基点に右へHPバー、中央に「40 / 45」のように現在HPと最大HP、下に必殺5区画を置く。陣営色は味方が青、敵が赤。両軍とも丸・ひし形を付けない。満タンでも両値を表示し、被弾、回復、最大HP変化に合わせて数値とバーを更新する。小型画面でも4桁同士を省略しない。上のステータス欄にはHPの見出しを残す。生存中は最小2pxの色線を残し、右端を伸縮する。自軍00500女神像と00501ヴァルキリーは同じ位置に正式王冠v01を1つ表示する。通常駒の敵KINGは元のロール紋章を維持する。王冠の共用は表示だけで、能力・相性・降臨条件は変わらない。KING、★、状態、しおり、ランク、駒全体のタップ領域は維持する。

両軍の駒台には各駒の紋章を表示する。戦闘・駒台・SHOWCASE・図鑑・育成などの選択や個体情報でも役割を表示し、小型一覧は紋章を優先する。個体の詳細では名前の下でロール名と能力の短文、HP・ATK・MOV・RNG、必殺・特性の要点を確認でき、長文は詳細を開いて読める。

軍団編成の手駒一覧では、台座下の1行目に既存の小さなロール紋章と名前をこの順で中央揃えにする。王には王冠を名前の左に1個だけ置く。2行目はランク・Lv・★または王の専用表記と、該当するNEW・お気に入り・ロック。長い名前や情報の多い行は、紋章の寸法を維持したまま各行の幅に合わせる。縦3列・横6列、絵・台座・タップ領域・独立した詳細ボタンを維持する。HOMEの探索から開く出撃前の軍団編成は左上に「‹ HOME」、盤面へ戻る場合は「‹ 盤面」を表示する。

通常攻撃・移動後の通常攻撃・敵を直接指定する攻撃必殺の選択中は、候補のマスに初撃の相性を「有利 ×1.5」「不利 ×0.5」と表示する。等倍は通常省略し、かばう駒がいるときは「守護・」を付けて実際の受け手との倍率を示す。支援は別判定。中心を選ぶ範囲必殺には一律の倍率を表示しない。

マジシャンの範囲必殺は指定できる中心候補だけを金の細枠で囲み、選択中の中心を太枠、巻き込むマスを紫で示す。確定前に中心を選び直せる。技ごとの射程・形、空きマス、盤端、確定・取消、支援対象外の条件は従来どおり。

00155 渡し舟の船頭娘《防御態勢》では両手で櫂を構えるAttack v02を使用する。Art・Piece・Faceは従来どおり。

### Fランクの採用値（84種）

| No. | 名前 | 属性 | ロール | HP | ATK | MOV | RNG | 必殺 | パッシブ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00008 | 近衛兵 | 通常属性 | タンク | 130 | 5 | 1 | 1 | tankF | stoneWall |
| 00015 | ウルフ | 通常属性 | アタッカー | 64 | 11 | 4 | 1 | attackerF | assault |
| 00016 | 駆け出しの騎士 セオ | NAMED | アタッカー | 80 | 10 | 4 | 1 | attackerF | assault・inspiration |
| 00017 | 風読みの弓兵 カヤ | NAMED | シューター | 40 | 6 | 1 | 3 | windArrow | supportRange |
| 00019 | スライム | 通常属性 | アタッカー | 102 | 8 | 1 | 1 | attackerF | assault |
| 00023 | 仲良し旅ハム ソル＆ルナ | NAMED | アタッカー | 50 | 5 | 5 | 1 | companionship | assault・dualWield |
| 00038 | コボルト | 通常属性 | アタッカー | 76 | 10 | 3 | 1 | attackerF | assault |
| 00039 | マンドラゴラ | 通常属性 | ヒーラー | 38 | 7 | 1 | 1 | healerF | treatment |
| 00040 | メタルスパイダー | 通常属性 | タンク | 120 | 3 | 2 | 1 | tankF | stoneWall |
| 00041 | 見習い剣士 | 通常属性 | アタッカー | 90 | 10 | 2 | 1 | attackerF | assault |
| 00042 | 見習い魔術師 | 通常属性 | マジシャン | 40 | 8 | 2 | 2 | magicianF | mana |
| 00043 | 子狐 | 通常属性 | アタッカー | 68 | 10 | 4 | 1 | attackerF | assault |
| 00077 | 三毛猫 | 通常属性 | アタッカー | 52 | 10 | 5 | 1 | attackerF | assault |
| 00078 | 柴犬 | 通常属性 | アタッカー | 84 | 9 | 3 | 1 | attackerF | assault |
| 00080 | コウモリ | 通常属性 | シューター | 30 | 5 | 4 | 2 | shooterF | supportRange |
| 00081 | 農夫 | 通常属性 | アタッカー | 86 | 11 | 2 | 1 | attackerF | assault |
| 00082 | 村娘 | 通常属性 | ヒーラー | 45 | 5 | 2 | 1 | healerF | treatment |
| 00084 | 迷い火 | 通常属性 | マジシャン | 30 | 7 | 3 | 3 | magicianF | mana |
| 00088 | ヒヨコ | 通常属性 | ヒーラー | 32 | 6 | 3 | 1 | healerF | treatment |
| 00089 | リス | 通常属性 | シューター | 40 | 6 | 3 | 2 | shooterF | supportRange |
| 00090 | ハリネズミ | 通常属性 | タンク | 110 | 7 | 1 | 1 | tankF | stoneWall |
| 00091 | モグラ | 通常属性 | アタッカー | 68 | 13 | 2 | 1 | attackerF | assault |
| 00092 | アヒル | 通常属性 | シューター | 56 | 5 | 2 | 2 | shooterF | supportRange |
| 00093 | 子ブタ | 通常属性 | アタッカー | 94 | 8 | 2 | 1 | attackerF | assault |
| 00098 | パン屋の娘 | 通常属性 | ヒーラー | 60 | 5 | 1 | 1 | healerF | treatment |
| 00099 | 木こり | 通常属性 | アタッカー | 82 | 14 | 1 | 1 | attackerF | assault |
| 00100 | 釣り人 | 通常属性 | シューター | 32 | 5 | 1 | 4 | shooterF | supportRange |
| 00101 | 洗濯娘 | 通常属性 | ヒーラー | 52 | 4 | 3 | 1 | healerF | treatment |
| 00102 | 郵便配達員 | 通常属性 | ヒーラー | 44 | 4 | 4 | 1 | healerF | treatment |
| 00103 | 酔っ払い | 通常属性 | タンク | 100 | 6 | 2 | 1 | tankF | stoneWall |
| 00108 | ロウソク小僧 | 通常属性 | マジシャン | 44 | 7 | 1 | 3 | magicianF | mana |
| 00109 | ツボガエル | 通常属性 | タンク | 140 | 3 | 1 | 1 | tankF | stoneWall |
| 00110 | わたあめ雲 | 通常属性 | マジシャン | 32 | 8 | 3 | 2 | magicianF | mana |
| 00111 | 歩くサボテン | 通常属性 | シューター | 56 | 5 | 1 | 3 | shooterF | supportRange |
| 00112 | おばけホウキ | 通常属性 | アタッカー | 60 | 8 | 3 | 2 | attackerF | assault |
| 00113 | 居眠り岩ころ コロ | NAMED | タンク | 100 | 4 | 1 | 1 | tankF | stoneWall・ironWall |
| 00118 | スズメ | 通常属性 | アタッカー | 38 | 8 | 6 | 1 | attackerF | assault |
| 00119 | タヌキ | 通常属性 | タンク | 90 | 5 | 3 | 1 | tankF | stoneWall |
| 00120 | ムササビ | 通常属性 | アタッカー | 56 | 9 | 5 | 1 | attackerF | assault |
| 00121 | ホタル | 通常属性 | シューター | 30 | 6 | 2 | 3 | shooterF | supportRange |
| 00122 | ダンゴムシ | 通常属性 | タンク | 135 | 4 | 1 | 1 | tankF | stoneWall |
| 00123 | キリギリス | 通常属性 | アタッカー | 46 | 13 | 3 | 1 | attackerF | assault |
| 00128 | たこ焼き屋 | 通常属性 | シューター | 56 | 8 | 2 | 1 | shooterF | supportRange |
| 00129 | 金魚すくいの娘 小夏 | NAMED | シューター | 46 | 7 | 3 | 1 | shooterF | supportRange・goldfishDance |
| 00130 | ラムネ売り | 通常属性 | ヒーラー | 40 | 5 | 2 | 2 | healerF | treatment |
| 00131 | お面屋 | 通常属性 | マジシャン | 46 | 8 | 1 | 2 | magicianF | mana |
| 00132 | 綿あめ屋 | 通常属性 | マジシャン | 52 | 7 | 2 | 2 | magicianF | mana |
| 00133 | ひょっとこ | 通常属性 | タンク | 100 | 4 | 3 | 1 | tankF | stoneWall |
| 00138 | 提灯小僧 | 通常属性 | マジシャン | 44 | 8 | 3 | 1 | magicianF | mana |
| 00139 | 化け草履 | 通常属性 | アタッカー | 88 | 7 | 3 | 1 | attackerF | assault |
| 00140 | からかさ | 通常属性 | タンク | 105 | 4 | 1 | 2 | tankF | stoneWall |
| 00141 | りんご飴 | 通常属性 | アタッカー | 44 | 12 | 2 | 2 | attackerF | assault |
| 00142 | 風車の精 | 通常属性 | ヒーラー | 34 | 5 | 3 | 2 | healerF | treatment |
| 00143 | 折り鶴 | 通常属性 | ヒーラー | 30 | 5 | 4 | 1 | healerF | treatment |
| 00151 | 春告げの花売り | 通常属性 | マジシャン | 38 | 7 | 3 | 2 | magicianF | mana |
| 00152 | 仕立屋の針子 | 通常属性 | シューター | 32 | 7 | 1 | 3 | shooterF | supportRange |
| 00153 | 木靴の配達娘 | 通常属性 | アタッカー | 60 | 7 | 6 | 1 | attackerF | assault |
| 00154 | 焼き菓子屋の娘 | 通常属性 | ヒーラー | 50 | 6 | 1 | 1 | healerF | treatment |
| 00155 | 渡し舟の船頭娘 | 通常属性 | タンク | 90 | 4 | 2 | 2 | tankF | stoneWall |
| 00156 | 酒場の看板娘 | 通常属性 | シューター | 48 | 5 | 3 | 2 | shooterF | supportRange |
| 00161 | 小盾の従騎士 | 通常属性 | タンク | 110 | 5 | 2 | 1 | tankF | stoneWall |
| 00162 | 星図描きの見習い | 通常属性 | マジシャン | 34 | 8 | 1 | 3 | magicianF | mana |
| 00163 | ランタン斥候 | 通常属性 | アタッカー | 80 | 7 | 4 | 1 | attackerF | assault |
| 00164 | 駆け出しの剣舞士 | 通常属性 | アタッカー | 58 | 12 | 3 | 1 | attackerF | assault |
| 00165 | 宝箱の鑑定士 | 通常属性 | マジシャン | 50 | 9 | 2 | 1 | magicianF | mana |
| 00166 | 見習いラッパ手 | 通常属性 | シューター | 52 | 4 | 3 | 2 | shooterF | supportRange |
| 00171 | 月跳びの兎娘 | 通常属性 | アタッカー | 44 | 12 | 4 | 1 | attackerF | assault |
| 00172 | 綿雲の羊娘 | 通常属性 | ヒーラー | 68 | 4 | 1 | 1 | healerF | treatment |
| 00173 | 木の実のリス娘 | 通常属性 | シューター | 34 | 4 | 3 | 3 | shooterF | supportRange |
| 00174 | 真珠の人魚 | 通常属性 | シューター | 46 | 6 | 1 | 3 | shooterF | supportRange |
| 00175 | 風鈴の狐娘 | 通常属性 | ヒーラー | 33 | 6 | 2 | 2 | healerF | treatment |
| 00176 | 帽子屋の猫娘 | 通常属性 | アタッカー | 70 | 11 | 3 | 1 | attackerF | assault |
| 00241 | 遅刻少女 | 通常属性 | アタッカー | 74 | 8 | 4 | 1 | attackerF | assault |
| 00242 | 居眠り少女 | 通常属性 | マジシャン | 38 | 10 | 1 | 1 | magicianF | mana |
| 00243 | 帰宅部員 | 通常属性 | ヒーラー | 56 | 4 | 2 | 1 | healerF | treatment |
| 00244 | おしゃべり少女 | 通常属性 | シューター | 44 | 5 | 2 | 3 | shooterF | supportRange |
| 00251 | 卓球部員 | 通常属性 | シューター | 38 | 7 | 2 | 2 | shooterF | supportRange |
| 00252 | 運動部マネージャー | 通常属性 | ヒーラー | 40 | 5 | 3 | 1 | healerF | treatment |
| 00261 | 園芸部員 | 通常属性 | ヒーラー | 50 | 5 | 1 | 2 | healerF | treatment |
| 00262 | 美術部員 | 通常属性 | マジシャン | 32 | 9 | 2 | 2 | magicianF | mana |
| 00274 | 殻かぶりの幼竜 | 通常属性 | アタッカー | 96 | 12 | 1 | 1 | attackerF | assault |
| 00284 | 綿雲の仔龍 | 通常属性 | ヒーラー | 48 | 4 | 2 | 2 | healerF | treatment |
| 00369 | 若葉の魔物 | 通常属性 | ヒーラー | 38 | 5 | 3 | 1 | healerF | treatment |
| 00370 | 跳ね足の魔物 | 通常属性 | アタッカー | 54 | 9 | 5 | 1 | attackerF | assault |

### Eランクの採用値（63種）

| No. | 名前 | 属性 | ロール | HP | ATK | MOV | RNG | 必殺 | パッシブ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00007 | ガーゴイル | 通常属性 | タンク | 150 | 4 | 1 | 1 | tankE | stoneWall |
| 00014 | 山賊 | 通常属性 | アタッカー | 78 | 11 | 3 | 1 | attackerE | assault |
| 00020 | ゴブリン | 通常属性 | アタッカー | 84 | 10 | 3 | 1 | attackerE | assault |
| 00049 | スケルトン | 通常属性 | タンク | 120 | 7 | 1 | 1 | tankE | stoneWall |
| 00050 | リザードマン | 通常属性 | アタッカー | 80 | 10 | 2 | 2 | attackerE | assault |
| 00051 | キラービー | 通常属性 | アタッカー | 42 | 13 | 4 | 1 | attackerE | assault |
| 00052 | ミミック | 通常属性 | タンク | 144 | 5 | 1 | 1 | tankE | stoneWall |
| 00053 | シーフ | 通常属性 | アタッカー | 66 | 9 | 5 | 1 | attackerE | assault |
| 00054 | 修道女 | 通常属性 | ヒーラー | 40 | 8 | 1 | 1 | healerE | treatment |
| 00055 | オウル | 通常属性 | シューター | 50 | 6 | 3 | 2 | shooterE | supportRange |
| 00079 | 白兎 | 通常属性 | アタッカー | 52 | 8 | 6 | 1 | attackerE | assault |
| 00083 | 行商人 | 通常属性 | ヒーラー | 56 | 5 | 3 | 1 | healerE | treatment |
| 00085 | ゴースト | 通常属性 | マジシャン | 38 | 11 | 3 | 1 | magicianE | mana |
| 00086 | 毒キノコ | 通常属性 | マジシャン | 54 | 10 | 1 | 2 | magicianE | mana |
| 00094 | 母鶏 | 通常属性 | タンク | 128 | 4 | 2 | 1 | tankE | stoneWall |
| 00095 | イノシシ | 通常属性 | アタッカー | 96 | 9 | 3 | 1 | attackerE | assault |
| 00096 | アルパカ | 通常属性 | シューター | 62 | 6 | 1 | 3 | shooterE | supportRange |
| 00097 | カンガルー | 通常属性 | アタッカー | 72 | 12 | 3 | 1 | attackerE | assault |
| 00104 | 鍛冶屋 | 通常属性 | アタッカー | 100 | 14 | 1 | 1 | attackerE | assault |
| 00105 | 宿屋の女将 | 通常属性 | ヒーラー | 76 | 5 | 1 | 1 | healerE | treatment |
| 00106 | 吟遊詩人 | 通常属性 | ヒーラー | 38 | 5 | 2 | 3 | healerE | treatment |
| 00107 | 踊り子 | 通常属性 | シューター | 56 | 5 | 3 | 2 | shooterE | supportRange |
| 00114 | 宝石ヤドカリ | 通常属性 | タンク | 154 | 3 | 1 | 1 | tankE | stoneWall |
| 00115 | バルーンフィッシュ | 通常属性 | タンク | 104 | 4 | 2 | 2 | tankE | stoneWall |
| 00116 | カラクリ甲虫 | 通常属性 | アタッカー | 110 | 9 | 2 | 1 | attackerE | assault |
| 00117 | 魔導書 | 通常属性 | マジシャン | 34 | 9 | 2 | 3 | magicianE | mana |
| 00124 | ニホンジカ | 通常属性 | アタッカー | 84 | 8 | 4 | 1 | attackerE | assault |
| 00125 | カワセミ | 通常属性 | シューター | 32 | 7 | 4 | 2 | shooterE | supportRange |
| 00126 | カブトムシ | 通常属性 | アタッカー | 102 | 10 | 2 | 1 | attackerE | assault |
| 00127 | オオクワガタ | 通常属性 | アタッカー | 84 | 13 | 2 | 1 | attackerE | assault |
| 00134 | 花火師 | 通常属性 | マジシャン | 32 | 10 | 1 | 3 | magicianE | mana |
| 00135 | 神輿の担ぎ手 | 通常属性 | タンク | 124 | 6 | 2 | 1 | tankE | stoneWall |
| 00136 | 和太鼓奏者 | 通常属性 | マジシャン | 58 | 8 | 2 | 2 | magicianE | mana |
| 00137 | 神楽巫女 | 通常属性 | ヒーラー | 42 | 7 | 2 | 1 | healerE | treatment |
| 00144 | だるま | 通常属性 | タンク | 165 | 2 | 1 | 1 | tankE | stoneWall |
| 00145 | 招き猫 | 通常属性 | ヒーラー | 62 | 6 | 1 | 2 | healerE | treatment |
| 00146 | 獅子舞 | 通常属性 | アタッカー | 94 | 11 | 2 | 1 | attackerE | assault |
| 00147 | 金魚竜 | 通常属性 | マジシャン | 46 | 9 | 2 | 2 | magicianE | mana |
| 00157 | 時計塔の鐘つき娘 | 通常属性 | シューター | 72 | 5 | 2 | 2 | shooterE | supportRange |
| 00158 | 硝子工房の娘 | 通常属性 | シューター | 40 | 9 | 2 | 2 | shooterE | supportRange |
| 00159 | 旗振りの楽団娘 | 通常属性 | ヒーラー | 42 | 6 | 3 | 1 | healerE | treatment |
| 00160 | 大鍋の料理番 | 通常属性 | タンク | 138 | 6 | 1 | 1 | tankE | stoneWall |
| 00167 | 流星の弓使い | 通常属性 | シューター | 36 | 6 | 2 | 3 | shooterE | supportRange |
| 00168 | 大槌のちび勇者 | 通常属性 | アタッカー | 68 | 16 | 2 | 1 | attackerE | assault |
| 00169 | 風船の探検家 | 通常属性 | ヒーラー | 36 | 4 | 4 | 2 | healerE | treatment |
| 00170 | 白羽の結界師 | 通常属性 | ヒーラー | 54 | 6 | 2 | 1 | healerE | treatment |
| 00177 | 花冠の森エルフ | 通常属性 | マジシャン | 42 | 8 | 2 | 3 | magicianE | mana |
| 00178 | 砂海の狼娘 | 通常属性 | アタッカー | 70 | 11 | 4 | 1 | attackerE | assault |
| 00179 | 星屑の小悪魔 | 通常属性 | マジシャン | 34 | 9 | 3 | 2 | magicianE | mana |
| 00180 | 琥珀角の竜娘 | 通常属性 | タンク | 112 | 8 | 2 | 1 | tankE | stoneWall |
| 00245 | 雨傘の少女 | 通常属性 | タンク | 100 | 5 | 2 | 2 | tankE | stoneWall |
| 00246 | 赤点常連 | 通常属性 | アタッカー | 54 | 13 | 3 | 1 | attackerE | assault |
| 00247 | 放課後ギャル | 通常属性 | マジシャン | 48 | 8 | 3 | 2 | magicianE | mana |
| 00253 | 新体操部員 | 通常属性 | アタッカー | 50 | 11 | 5 | 1 | attackerE | assault |
| 00254 | バレー部員 | 通常属性 | タンク | 108 | 5 | 3 | 1 | tankE | stoneWall |
| 00263 | 写真部員 | 通常属性 | シューター | 34 | 8 | 1 | 3 | shooterE | supportRange |
| 00264 | 放送委員 | 通常属性 | シューター | 36 | 5 | 1 | 4 | shooterE | supportRange |
| 00275 | 銅鱗の小竜 | 通常属性 | タンク | 136 | 4 | 2 | 1 | tankE | stoneWall |
| 00285 | 小鈴龍 | 通常属性 | シューター | 46 | 5 | 3 | 3 | shooterE | supportRange |
| 00294 | 硝子羽の透竜 | 通常属性 | シューター | 40 | 6 | 4 | 2 | shooterE | supportRange |
| 00366 | 綿毛の盾獣 | 通常属性 | タンク | 120 | 4 | 3 | 1 | tankE | stoneWall |
| 00367 | 泡吹きの魔物 | 通常属性 | シューター | 38 | 6 | 2 | 3 | shooterE | supportRange |
| 00368 | 子雷雲 ゴロロ | NAMED | マジシャン | 54 | 8 | 2 | 2 | singleBolt | mana・staticCharge |

### Dランクの採用値（55種）

| No. | 名前 | 属性 | ロール | HP | ATK | MOV | RNG | 必殺 | パッシブ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00006 | 大盾兵 | 通常属性 | タンク | 180 | 4 | 1 | 1 | tankD | stoneWall |
| 00013 | ワイバーン | 通常属性 | アタッカー | 96 | 10 | 4 | 1 | attackerD | assault |
| 00021 | オーク | 通常属性 | アタッカー | 116 | 16 | 1 | 1 | attackerD | assault |
| 00046 | 弓道少女 | 通常属性 | シューター | 48 | 6 | 1 | 4 | shooterD | supportRange |
| 00048 | 不良学生 | 通常属性 | アタッカー | 102 | 13 | 2 | 1 | attackerD | assault |
| 00067 | 柔道部員 | 通常属性 | タンク | 136 | 9 | 2 | 1 | tankD | stoneWall |
| 00068 | サッカー部員 | 通常属性 | アタッカー | 78 | 10 | 4 | 2 | attackerD | assault |
| 00069 | 野球部員 | 通常属性 | シューター | 76 | 8 | 2 | 2 | shooterD | supportRange |
| 00087 | オーガ | 通常属性 | アタッカー | 124 | 11 | 2 | 1 | attackerD | assault |
| 00181 | 宮廷侍女 | 通常属性 | ヒーラー | 52 | 6 | 3 | 1 | healerD | treatment |
| 00182 | 薔薇の香水師 | 通常属性 | マジシャン | 48 | 8 | 2 | 3 | magicianD | mana |
| 00183 | ワイン醸造家 | 通常属性 | ヒーラー | 64 | 6 | 1 | 2 | healerD | treatment |
| 00184 | 港町の女船長 | 通常属性 | タンク | 128 | 7 | 2 | 2 | tankD | stoneWall |
| 00185 | 白手袋の女執事 | 通常属性 | アタッカー | 86 | 12 | 3 | 1 | attackerD | assault |
| 00186 | 酒場の歌姫 | 通常属性 | ヒーラー | 44 | 7 | 2 | 2 | healerD | treatment |
| 00191 | 茶屋の女将 | 通常属性 | ヒーラー | 82 | 5 | 1 | 1 | healerD | treatment |
| 00192 | 朱傘の旅芸人 | 通常属性 | ヒーラー | 56 | 5 | 3 | 2 | healerD | treatment |
| 00193 | 琵琶の奏者 | 通常属性 | マジシャン | 36 | 11 | 1 | 3 | magicianD | mana |
| 00194 | 黒髪の女剣客 | 通常属性 | アタッカー | 68 | 16 | 3 | 1 | attackerD | assault |
| 00195 | 翡翠の薬師 | 通常属性 | ヒーラー | 34 | 9 | 2 | 1 | healerD | treatment |
| 00196 | 異国の舞姫 | 通常属性 | アタッカー | 58 | 10 | 5 | 2 | attackerD | assault |
| 00201 | 白蛇の美女 | 通常属性 | マジシャン | 62 | 10 | 2 | 2 | magicianD | mana |
| 00202 | 黒豹の女戦士 | 通常属性 | アタッカー | 66 | 14 | 4 | 1 | attackerD | assault |
| 00203 | 蝶羽の妖精 | 通常属性 | ヒーラー | 38 | 5 | 4 | 2 | healerD | treatment |
| 00204 | 珊瑚の人魚 | 通常属性 | シューター | 60 | 6 | 2 | 3 | shooterD | supportRange |
| 00205 | 褐色のダークエルフ | 通常属性 | シューター | 32 | 9 | 1 | 4 | shooterD | supportRange |
| 00206 | 白狼の狩人 | 通常属性 | シューター | 62 | 6 | 3 | 2 | shooterD | supportRange |
| 00211 | 花咲 ひまり | NAMED | シューター | 56 | 5 | 2 | 3 | cheers | supportRange・helper |
| 00212 | 真白 こはる | NAMED | アタッカー | 80 | 12 | 3 | 1 | attackerD | assault・withhold |
| 00213 | 成瀬 りの | NAMED | マジシャン | 52 | 8 | 2 | 2 | tower096 | mana・premiumClient |
| 00221 | 夏目 ルカ | NAMED | アタッカー | 92 | 10 | 3 | 1 | tower096 | assault・businessCard |
| 00222 | 橘 アンナ | NAMED | タンク | 138 | 5 | 2 | 1 | houseNomination | stoneWall・brushOff |
| 00223 | 速水 レナ | NAMED | シューター | 72 | 7 | 4 | 1 | shooterD | supportRange・helper |
| 00224 | 藤崎 エマ | NAMED | シューター | 48 | 8 | 2 | 2 | shooterD | supportRange・regularClient |
| 00231 | 月見 しずく | NAMED | シューター | 50 | 6 | 2 | 3 | fragranceSpread | supportRange・businessCard |
| 00232 | 黒瀬 まり | NAMED | シューター | 46 | 7 | 2 | 2 | thrownKiss | supportRange・popular |
| 00233 | 如月 いと | NAMED | シューター | 60 | 6 | 3 | 2 | shooterD | supportRange・helper |
| 00234 | 雨宮 ほのか | NAMED | シューター | 58 | 7 | 2 | 2 | bill | supportRange・premiumClient |
| 00248 | 窓際の優等生 | 通常属性 | シューター | 44 | 10 | 1 | 3 | shooterD | supportRange |
| 00249 | スケバン | 通常属性 | アタッカー | 88 | 14 | 2 | 1 | attackerD | assault |
| 00255 | リレー選手 | 通常属性 | アタッカー | 56 | 9 | 6 | 1 | attackerD | assault |
| 00256 | テニス部員 | 通常属性 | シューター | 44 | 8 | 3 | 2 | shooterD | supportRange |
| 00265 | 美化委員 | 通常属性 | タンク | 116 | 5 | 3 | 1 | tankD | stoneWall |
| 00266 | 演劇部員 | 通常属性 | マジシャン | 42 | 11 | 3 | 1 | magicianD | mana |
| 00276 | 帆翼竜 | 通常属性 | ヒーラー | 68 | 5 | 2 | 2 | healerD | treatment |
| 00286 | 滝登りの蒼龍 | 通常属性 | アタッカー | 82 | 11 | 4 | 1 | attackerD | assault |
| 00295 | 磁鉄竜 | 通常属性 | タンク | 150 | 5 | 1 | 2 | tankD | stoneWall |
| 00296 | 水晶尾竜 | 通常属性 | アタッカー | 94 | 11 | 2 | 2 | attackerD | assault |
| 00308 | 蝋印の門番 | 通常属性 | タンク | 160 | 7 | 1 | 1 | tankD | stoneWall |
| 00318 | 仮面の仲買人 | 通常属性 | ヒーラー | 48 | 6 | 2 | 3 | healerD | treatment |
| 00328 | 香売りの夢魔 | 通常属性 | アタッカー | 58 | 13 | 3 | 2 | attackerD | assault |
| 00354 | 灯火の付喪神 | 通常属性 | マジシャン | 40 | 10 | 2 | 3 | magicianD | mana |
| 00355 | 護衛の小妖怪 | 通常属性 | タンク | 124 | 5 | 3 | 1 | tankD | stoneWall |
| 00364 | 星鉱の魔物 | 通常属性 | マジシャン | 56 | 10 | 1 | 2 | magicianD | mana |
| 00365 | 丸角の突進獣 | 通常属性 | アタッカー | 88 | 13 | 3 | 1 | attackerD | assault |

### Cランクの採用値（58種）

| No. | 名前 | 属性 | ロール | HP | ATK | MOV | RNG | 必殺 | パッシブ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00005 | ストーンタートル | 通常属性 | タンク | 196 | 4 | 1 | 1 | tankC | stoneWall |
| 00012 | くノ一 | 通常属性 | アタッカー | 60 | 15 | 5 | 1 | attackerC | assault |
| 00018 | 魔法使い | 通常属性 | マジシャン | 48 | 11 | 2 | 3 | magicianC | mana |
| 00047 | 陸上少女 | 通常属性 | アタッカー | 72 | 10 | 6 | 1 | attackerC | assault |
| 00064 | 将棋部員 | 通常属性 | シューター | 44 | 7 | 1 | 4 | shooterC | supportRange |
| 00065 | 図書委員 | 通常属性 | ヒーラー | 48 | 6 | 2 | 3 | healerC | treatment |
| 00066 | 普通の男子学生 | 通常属性 | アタッカー | 94 | 13 | 3 | 1 | attackerC | assault |
| 00187 | 白銀の女騎士 | 通常属性 | タンク | 146 | 10 | 2 | 1 | tankC | stoneWall |
| 00188 | 紅薔薇の貴婦人 | 通常属性 | マジシャン | 58 | 11 | 2 | 2 | magicianC | mana |
| 00189 | 王宮魔術師 | 通常属性 | マジシャン | 36 | 14 | 1 | 3 | magicianC | mana |
| 00190 | 仮面の女怪盗 | 通常属性 | アタッカー | 74 | 12 | 5 | 1 | attackerC | assault |
| 00197 | 雪椿の巫女 | 通常属性 | ヒーラー | 44 | 9 | 2 | 1 | healerC | treatment |
| 00198 | 百花の花魁 | 通常属性 | マジシャン | 66 | 9 | 2 | 2 | magicianC | mana |
| 00199 | 金扇の軍師 | 通常属性 | シューター | 74 | 7 | 2 | 3 | shooterC | supportRange |
| 00200 | 紅蓮の女武将 | 通常属性 | アタッカー | 122 | 14 | 2 | 1 | attackerC | assault |
| 00207 | 月光の女吸血鬼 | 通常属性 | アタッカー | 82 | 16 | 3 | 1 | attackerC | assault |
| 00208 | 堕天使の歌姫 | 通常属性 | マジシャン | 46 | 9 | 3 | 3 | magicianC | mana |
| 00209 | 九尾の妖狐 | 通常属性 | マジシャン | 44 | 11 | 4 | 2 | magicianC | mana |
| 00210 | 蒼天の竜騎姫 | 通常属性 | アタッカー | 115 | 11 | 4 | 1 | attackerC | assault |
| 00215 | 桃瀬 みく | NAMED | シューター | 64 | 8 | 3 | 2 | shooterC | supportRange・businessCard |
| 00216 | 白石 まどか | NAMED | シューター | 50 | 6 | 2 | 3 | champagneCall | supportRange・helper |
| 00217 | 星川 ゆい | NAMED | シューター | 70 | 8 | 2 | 2 | shooterC | supportRange・premiumClient |
| 00225 | 紅林 ベニ | NAMED | アタッカー | 94 | 11 | 3 | 1 | tower096 | assault・popular |
| 00226 | 日向 ナツ | NAMED | アタッカー | 78 | 10 | 4 | 2 | attackerC | assault・tomboy |
| 00227 | 風間 ジュリ | NAMED | タンク | 134 | 6 | 2 | 1 | tankC | stoneWall・terrainAdvantage |
| 00235 | 一ノ瀬 蘭 | NAMED | シューター | 62 | 8 | 2 | 3 | extension | supportRange・regularClient |
| 00236 | 夜桜 澪 | NAMED | マジシャン | 52 | 8 | 3 | 2 | madBloom | mana・businessCard |
| 00250 | 学級委員長 | 通常属性 | ヒーラー | 80 | 6 | 2 | 1 | healerC | treatment |
| 00257 | チア部員 | 通常属性 | ヒーラー | 50 | 6 | 4 | 1 | healerC | treatment |
| 00258 | 剣道部員 | 通常属性 | アタッカー | 96 | 15 | 2 | 1 | attackerC | assault |
| 00267 | 風紀委員 | 通常属性 | タンク | 130 | 7 | 3 | 1 | tankC | stoneWall |
| 00268 | クイズ研究部員 | 通常属性 | マジシャン | 56 | 9 | 2 | 3 | magicianC | mana |
| 00277 | 呼び笛竜 | 通常属性 | アタッカー | 92 | 12 | 3 | 2 | attackerC | assault |
| 00278 | 鉤爪の崖竜 | 通常属性 | アタッカー | 90 | 17 | 2 | 1 | attackerC | assault |
| 00287 | 石臼龍 | 通常属性 | タンク | 178 | 8 | 1 | 1 | tankC | stoneWall |
| 00288 | 渦潮龍 | 通常属性 | マジシャン | 78 | 10 | 2 | 1 | magicianC | mana |
| 00297 | 星読みの竜人 | 通常属性 | マジシャン | 42 | 12 | 1 | 3 | magicianC | mana |
| 00298 | 抜け殻竜 | 通常属性 | タンク | 142 | 5 | 3 | 2 | tankC | stoneWall |
| 00309 | 欠け角の喧嘩屋 | 通常属性 | アタッカー | 132 | 12 | 2 | 1 | attackerC | assault |
| 00310 | 檻背負いの獄吏 | 通常属性 | タンク | 166 | 6 | 1 | 2 | tankC | stoneWall |
| 00311 | 黒羽の徴税官 | 通常属性 | マジシャン | 50 | 10 | 3 | 2 | magicianC | mana |
| 00319 | 銀貨喰らい | 通常属性 | アタッカー | 86 | 13 | 3 | 2 | attackerC | assault |
| 00320 | 砂時計の代書人 | 通常属性 | マジシャン | 60 | 12 | 1 | 2 | magicianC | mana |
| 00323 | 燭台のリリス | 通常属性 | マジシャン | 40 | 10 | 3 | 3 | magicianC | mana |
| 00329 | 月窓の歌姫 | 通常属性 | シューター | 46 | 11 | 1 | 3 | shooterC | supportRange |
| 00330 | 夢宿の給仕 | 通常属性 | ヒーラー | 70 | 6 | 2 | 2 | healerC | treatment |
| 00331 | 緋色の踊り子 | 通常属性 | アタッカー | 78 | 14 | 4 | 1 | attackerC | assault |
| 00344 | 先駆けの天使 | 通常属性 | アタッカー | 76 | 12 | 5 | 1 | attackerC | assault |
| 00348 | 大盾の聖女 | 通常属性 | タンク | 166 | 6 | 2 | 1 | tankC | stoneWall |
| 00352 | からかさの時雨丸 | NAMED | シューター | 70 | 7 | 2 | 3 | umbrellaRain | supportRange・guardingUmbrella |
| 00353 | 大腕の妖怪 | 通常属性 | アタッカー | 112 | 15 | 2 | 1 | attackerC | assault |
| 00360 | 癒やしの器の妖女 | 通常属性 | ヒーラー | 56 | 7 | 3 | 1 | healerC | treatment |
| 00362 | 鈴殻獣 リンカラ | NAMED | タンク | 140 | 5 | 1 | 1 | mendShell | stoneWall・pearlShell |
| 00363 | 木の実砲 ポポル | NAMED | シューター | 48 | 8 | 2 | 3 | specialNut | supportRange・sharingNut |
| 00373 | 宝盗族・人 ニコラ | NAMED | アタッカー | 78 | 12 | 4 | 1 | splitLoot | assault・accomplice |
| 00374 | スケルトン娘・剣 | 通常属性 | アタッカー | 84 | 14 | 3 | 1 | attackerC | assault |
| 00375 | スケルトン娘・盾 | 通常属性 | タンク | 154 | 7 | 2 | 1 | tankC | stoneWall |
| 00376 | スケルトン娘・杖 | 通常属性 | マジシャン | 42 | 12 | 2 | 3 | magicianC | mana |

### Bランクの採用値（49種）

| No. | 名前 | 属性 | ロール | HP | ATK | MOV | RNG | 必殺 | パッシブ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00004 | アイアンゴーレム | 通常属性 | タンク | 224 | 4 | 1 | 1 | tankB | stoneWall |
| 00011 | デュラハン | 通常属性 | アタッカー | 84 | 17 | 4 | 1 | attackerB | assault |
| 00022 | ゴーレム | 通常属性 | タンク | 196 | 7 | 1 | 1 | tankB | stoneWall |
| 00025 | 重騎士 | 通常属性 | タンク | 174 | 9 | 2 | 1 | tankB | stoneWall |
| 00030 | ナンディ | NAMED | シューター | 90 | 7 | 2 | 3 | cherryBlossom | supportRange・cowKin |
| 00033 | マジックゴーレム | 通常属性 | マジシャン | 82 | 10 | 1 | 2 | magicianB | mana |
| 00045 | 神影 伊織 | NAMED | シューター | 44 | 10 | 2 | 3 | shooterB | supportRange・intercept |
| 00056 | 高位魔術師 | 通常属性 | マジシャン | 36 | 14 | 1 | 4 | magicianB | mana |
| 00061 | 皇城 帝人 | NAMED | アタッカー | 108 | 13 | 3 | 1 | imperialOrder | assault・emperor |
| 00062 | 久世 理人 | NAMED | シューター | 52 | 6 | 2 | 3 | shooterB | supportRange・strategist |
| 00063 | 早瀬 翔 | NAMED | アタッカー | 62 | 9 | 5 | 2 | lightningFlash | assault・dualWield |
| 00076 | 侍女の盾姫 リネット | NAMED | タンク | 158 | 6 | 3 | 1 | counterStart | stoneWall・ironWall |
| 00150 | 過去の継承者 エステル | NAMED | ヒーラー | 58 | 7 | 3 | 3 | rewindTime | treatment・recollection |
| 00229 | 城ヶ崎 サラ | NAMED | タンク | 152 | 6 | 2 | 1 | houseNomination | stoneWall・brushOff |
| 00238 | 神楽 紫苑 | NAMED | シューター | 62 | 7 | 2 | 3 | fragranceSpread | supportRange・enchantment |
| 00239 | 九条 雪乃 | NAMED | マジシャン | 52 | 9 | 2 | 2 | bill | mana・bottleKeep |
| 00259 | バスケ部エース | 通常属性 | シューター | 68 | 8 | 3 | 3 | shooterB | supportRange |
| 00260 | 助っ人キーパー | 通常属性 | タンク | 162 | 5 | 4 | 1 | tankB | stoneWall |
| 00269 | 吹奏楽部員 | 通常属性 | シューター | 76 | 7 | 2 | 3 | shooterB | supportRange |
| 00270 | 生徒会役員 | 通常属性 | タンク | 138 | 7 | 3 | 2 | tankB | stoneWall |
| 00273 | 鎮魂の巫女 小夜 | NAMED | ヒーラー | 54 | 7 | 2 | 3 | soulGuidance | treatment・funeralBell |
| 00279 | 竜人の門番 | 通常属性 | タンク | 186 | 6 | 2 | 1 | tankB | stoneWall |
| 00280 | 雷角の飛竜 | 通常属性 | マジシャン | 54 | 12 | 3 | 2 | magicianB | mana |
| 00289 | 鬼面龍 | 通常属性 | アタッカー | 120 | 14 | 3 | 1 | attackerB | assault |
| 00290 | 金環龍 | 通常属性 | タンク | 160 | 7 | 2 | 2 | tankB | stoneWall |
| 00299 | 穿孔竜 | 通常属性 | シューター | 66 | 12 | 1 | 3 | shooterB | supportRange |
| 00300 | 双頭の鏡竜 | 通常属性 | アタッカー | 132 | 13 | 2 | 1 | attackerB | assault |
| 00301 | 月蝕竜 | 通常属性 | アタッカー | 92 | 14 | 3 | 2 | attackerB | assault |
| 00307 | ミリィ | NAMED | シューター | 50 | 7 | 3 | 2 | jackpot | supportRange・windfall |
| 00312 | 熔鉄の破城魔 | 通常属性 | タンク | 178 | 11 | 1 | 1 | tankB | stoneWall |
| 00313 | 亡国の旗手 | 通常属性 | シューター | 86 | 9 | 2 | 2 | shooterB | supportRange |
| 00314 | 赤銅の決闘鬼 | 通常属性 | アタッカー | 96 | 19 | 2 | 1 | attackerB | assault |
| 00321 | 薔薇印の契約魔 | 通常属性 | シューター | 52 | 11 | 2 | 3 | shooterB | supportRange |
| 00324 | 宵闇のリリス | 通常属性 | シューター | 60 | 9 | 4 | 2 | shooterB | supportRange |
| 00325 | 水鏡のリリス | 通常属性 | アタッカー | 90 | 13 | 4 | 2 | attackerB | assault |
| 00332 | 黒薔薇の侍女 | 通常属性 | ヒーラー | 82 | 8 | 2 | 2 | healerB | treatment |
| 00333 | 真珠の占い師 | 通常属性 | シューター | 46 | 8 | 1 | 4 | shooterB | supportRange |
| 00334 | 茨の座長 | 通常属性 | タンク | 144 | 9 | 1 | 2 | tankB | stoneWall |
| 00340 | 遊泳の旅人 ルルカ | NAMED | ヒーラー | 54 | 6 | 4 | 2 | mermaidHeal | treatment・bubbleVeil |
| 00342 | 弓の天使 | 通常属性 | シューター | 54 | 8 | 3 | 3 | shooterB | supportRange |
| 00343 | 守翼の天使 オルフェナ | NAMED | タンク | 156 | 6 | 3 | 1 | whiteWingOath | stoneWall・wingShield |
| 00346 | 祈祷の聖女 | 通常属性 | マジシャン | 46 | 12 | 2 | 3 | magicianB | mana |
| 00347 | 旅装の聖女 | 通常属性 | ヒーラー | 82 | 7 | 2 | 2 | healerB | treatment |
| 00351 | 甲羅の大妖怪 | 通常属性 | タンク | 200 | 5 | 1 | 1 | tankB | stoneWall |
| 00358 | 双鎌の疾葉 | NAMED | アタッカー | 74 | 12 | 5 | 1 | returningScythe | assault・scytheWound |
| 00359 | 鬼火の妖女 | 通常属性 | マジシャン | 52 | 13 | 2 | 2 | magicianB | mana |
| 00361 | 花蕾の魔物 | 通常属性 | ヒーラー | 58 | 8 | 3 | 2 | healerB | treatment |
| 00372 | 宝盗族・地 オルセ | NAMED | マジシャン | 54 | 10 | 3 | 2 | drainMana | mana・manaAppraisal |
| 00377 | 学園のセンター 星乃まひる | NAMED | ヒーラー | 60 | 8 | 3 | 2 | encore099 | treatment・stagePosition |

### Aランクの採用値（38種）

| No. | 名前 | 属性 | ロール | HP | ATK | MOV | RNG | 必殺 | パッシブ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00003 | ゴールデンベヒーモス | 通常属性 | タンク | 208 | 12 | 1 | 1 | tankA | stoneWall |
| 00010 | フェンリル | 通常属性 | アタッカー | 108 | 17 | 4 | 1 | attackerA | assault |
| 00026 | 月城 凪 | NAMED | シューター | 48 | 7 | 2 | 4 | massVolley | supportRange・meikyoShisui |
| 00027 | 緋村 柚 | NAMED | アタッカー | 72 | 9 | 5 | 1 | mistDissolution | assault・dualWield |
| 00029 | バアル | NAMED | アタッカー | 142 | 15 | 2 | 1 | earthShatter | assault・rage |
| 00031 | リッチロード | 通常属性 | マジシャン | 36 | 12 | 1 | 5 | magicianA | mana |
| 00032 | 氷雪の魔女 | 通常属性 | マジシャン | 48 | 13 | 2 | 4 | magicianA | mana |
| 00035 | ミーリン | NAMED | アタッカー | 84 | 13 | 4 | 1 | nectarBlossom | assault・venom |
| 00036 | ルクレシア | NAMED | マジシャン | 56 | 10 | 2 | 3 | poisonedChalice | mana・venom |
| 00044 | 流離う結人 | NAMED | アタッカー | 108 | 16 | 3 | 1 | ironCleave | assault・intercept |
| 00057 | 桜庭 琴音 | NAMED | マジシャン | 62 | 10 | 2 | 3 | roaringRiff | mana・allure |
| 00058 | 月代 詩音 | NAMED | タンク | 164 | 8 | 2 | 2 | distortion | stoneWall・counter |
| 00059 | 朝比奈 奏 | NAMED | マジシャン | 88 | 8 | 0 | 1 | improvisation | mana・beat |
| 00060 | 黒咲 美歌 | NAMED | シューター | 66 | 8 | 3 | 3 | charmSong | supportRange・enchantment |
| 00071 | ルシア | NAMED | アタッカー | 86 | 12 | 4 | 1 | bloodBlossom | assault・laceration |
| 00072 | ミルア | NAMED | マジシャン | 54 | 11 | 3 | 2 | crimsonMist | mana・laceration |
| 00075 | 鏡の盾姫 ミレイア | NAMED | タンク | 156 | 7 | 2 | 2 | tankA | stoneWall・heavyArmor |
| 00149 | 古の猫神 バステト | NAMED | アタッカー | 88 | 13 | 5 | 1 | sandsOfStasis | assault・timeSteal |
| 00230 | 紅月 椿 | NAMED | タンク | 166 | 11 | 2 | 1 | tower096 | stoneWall・ironWall |
| 00272 | 死癒のナース メルディ | NAMED | ヒーラー | 68 | 8 | 3 | 2 | terminalPrescription | treatment・resuscitation |
| 00281 | 霜冠の白竜 | 通常属性 | タンク | 178 | 7 | 3 | 2 | tankA | stoneWall |
| 00282 | 隕鉄竜 | 通常属性 | タンク | 220 | 6 | 2 | 1 | tankA | stoneWall |
| 00291 | 桜霞の竜姫 | 通常属性 | マジシャン | 58 | 13 | 3 | 3 | magicianA | mana |
| 00292 | 日輪龍 | 通常属性 | マジシャン | 72 | 15 | 1 | 2 | magicianA | mana |
| 00302 | 深海の灯竜 | 通常属性 | シューター | 94 | 10 | 2 | 2 | shooterA | supportRange |
| 00306 | ロゼ | NAMED | シューター | 56 | 6 | 3 | 3 | fateScale | supportRange・loadedHand |
| 00315 | 鏡獄の看守長 | 通常属性 | タンク | 188 | 9 | 2 | 2 | tankA | stoneWall |
| 00316 | 灰翼の執行官 | 通常属性 | アタッカー | 114 | 18 | 3 | 1 | attackerA | assault |
| 00322 | 等価の大公 | 通常属性 | マジシャン | 82 | 11 | 2 | 3 | magicianA | mana |
| 00326 | 凍月のリリス | 通常属性 | シューター | 62 | 11 | 3 | 3 | shooterA | supportRange |
| 00335 | 夢路の怪盗 | 通常属性 | アタッカー | 78 | 14 | 5 | 2 | attackerA | assault |
| 00336 | 琥珀の調香師 | 通常属性 | ヒーラー | 78 | 10 | 3 | 2 | healerA | treatment |
| 00339 | 深海の探求者 ネレイス | NAMED | シューター | 72 | 8 | 2 | 3 | deepPressure | supportRange・deepPrison |
| 00341 | 救援の天使 | 通常属性 | ヒーラー | 64 | 10 | 4 | 1 | healerA | treatment |
| 00345 | 灯火の聖女 リュネル | NAMED | ヒーラー | 76 | 8 | 3 | 2 | lamplightPrayer | treatment・eternalLight |
| 00350 | 槍の女神 | 通常属性 | アタッカー | 96 | 14 | 4 | 1 | attackerA | assault |
| 00357 | 扇の妖女 | 通常属性 | シューター | 52 | 8 | 2 | 4 | shooterA | supportRange |
| 00371 | 宝盗族・天 リゼット | NAMED | シューター | 54 | 7 | 3 | 3 | callingCard | supportRange・appraisal |

### Sランクの採用値（25種）

| No. | 名前 | 属性 | ロール | HP | ATK | MOV | RNG | 必殺 | パッシブ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00001 | 名切 命 | NAMED | アタッカー | 88 | 8 | 5 | 1 | absoluteRelease | assault・mirror096 |
| 00002 | アダマンタイトゴーレム | 通常属性 | タンク | 232 | 8 | 1 | 1 | tankS | stoneWall |
| 00009 | 麒麟 | 通常属性 | ヒーラー | 80 | 10 | 5 | 1 | healerS | treatment |
| 00024 | ドラゴン | 通常属性 | マジシャン | 88 | 12 | 2 | 2 | magicianS | mana |
| 00028 | ハトホル | NAMED | タンク | 160 | 6 | 2 | 4 | maternalBlessing | stoneWall・interception096 |
| 00034 | 七瀬 月 | NAMED | タンク | 140 | 6 | 3 | 2 | soloStage | stoneWall・spotlight |
| 00037 | メリュジーヌ | NAMED | タンク | 184 | 6 | 2 | 2 | venomSerpent | stoneWall・venomScale |
| 00070 | 始祖の吸血姫 アルシェテルナ | NAMED | マジシャン | 96 | 4 | 6 | 3 | ancestralRite | mana・progenitor |
| 00073 | ヴァレリア | NAMED | タンク | 152 | 7 | 2 | 2 | bloodMirror | stoneWall・bloodQueen |
| 00074 | 神聖の盾姫 セレスティア | NAMED | タンク | 168 | 6 | 2 | 1 | absoluteGuard | stoneWall・sacredShield |
| 00148 | 未来の死神 クロノア | NAMED | マジシャン | 56 | 10 | 3 | 2 | doomsdaySelection | mana・foresight |
| 00220 | 白咲 花音 | NAMED | ヒーラー | 60 | 7 | 3 | 3 | champagneCall | treatment・helper |
| 00240 | 一条 麗華 | NAMED | シューター | 68 | 6 | 3 | 3 | bill | supportRange・star096 |
| 00271 | 黄泉の術姫 ネフィリア | NAMED | マジシャン | 64 | 10 | 2 | 2 | gatesOfYomi | mana・deadQueen |
| 00283 | 紅蓮の古竜 | 通常属性 | マジシャン | 64 | 16 | 1 | 2 | magicianS | mana |
| 00293 | 天鼓の雷龍 | 通常属性 | シューター | 80 | 10 | 2 | 3 | shooterS | supportRange |
| 00303 | 星喰竜 | 通常属性 | シューター | 54 | 8 | 1 | 4 | shooterS | supportRange |
| 00304 | あの頃の達也 | NAMED | アタッカー | 104 | 10 | 4 | 1 | youngTatsuya | assault・hostessKiller |
| 00305 | ルチアナ | NAMED | シューター | 60 | 8 | 2 | 3 | highLow | supportRange・doubleDice |
| 00317 | 玉座なき魔王 | 通常属性 | アタッカー | 132 | 18 | 2 | 1 | attackerS | assault |
| 00327 | 永夜のリリス | 通常属性 | マジシャン | 52 | 14 | 4 | 2 | magicianS | mana |
| 00337 | 悪夢の花嫁 | 通常属性 | アタッカー | 92 | 16 | 5 | 1 | attackerS | assault |
| 00338 | 碧海の巫女 ミナリア | NAMED | ヒーラー | 72 | 6 | 2 | 2 | lifeTide | treatment・seaBlessing |
| 00349 | 天弓の女神 アストレナ | NAMED | シューター | 62 | 8 | 2 | 3 | starfallBow | supportRange・pairedStars |
| 00356 | 雪女 白妙 | NAMED | マジシャン | 54 | 11 | 2 | 2 | midnightBlizzard | mana・snowWatch |

### 必殺の効果と実装キー

- absoluteGuard 《絶対守護》 敵軍3ターン終了まで、距離不問で味方の攻撃ダメージを肩代わり。王も対象。自身への攻撃は対象外。 必殺ゲージ5を消費。再充填で再使用可。
- absoluteRelease 《絶対領域解放》 明鏡を全消費（0可）。距離1～2の敵全員にATK（200＋30×消費数）%を各1Hit。再蓄積なし。
- ancestralRite 《始祖たる所以》 ゲージ5・1行動。距離不問の盤上敵または味方1体（自身・自軍KING・駒台・控え不可、敵KING可）。発動時実効ATK100%で初撃、毎Hitと割込後に続行可能なら独立70%で同じ元対象へ追撃、上限なし。回避・0でも継続抽選。各命中Hitは敵味方に出血＋2。二刀は重ねない。敵を指定し、全段後にその敵が生き残れば支援判定。この必殺そのものの直接撃破だけ、実受け手の最大HPの15%（個体ごと切捨て）を自身の最大HPと現在HPへ同量加算し、固定加算込みATKの50%（個体ごと切捨て）を吸収。最低保証・端数持越しなし（この戦闘限り）。直接倒した非王は捕獲・奪還・獲得候補不可、永久所有は今探索中だけ出撃不可・次探索で復帰。敵の直接撃破は専用吸血も発動、味方撃破は吸収のみ。後から出血死では吸収／専用吸血／復帰禁止なし。反撃等の別攻撃は能力吸収・必殺の復帰禁止のみ対象外、敵直接撃破の専用吸血は維持。ランダム連撃で撃破・吸収は保証されない。
- attackerA 《覇王撃》 隣接する敵1体にATK375%。
- attackerB 《震天撃》 隣接する敵1体にATK350%。
- attackerC 《破砕撃》 隣接する敵1体にATK325%。
- attackerD 《剛撃》 隣接する敵1体にATK300%。
- attackerE 《重撃》 隣接する敵1体にATK275%。
- attackerF 《強撃》 隣接する敵1体にATK250%。
- attackerS 《天地開闢》 隣接する敵1体にATK400%。
- bill 《お会計》 ATK200%。盤上の敵全員の魅了を全消費し、1スタックにつき威力＋50%。最大ATK700%。《売れっ子》を含む消費前のATKで威力を計算してから魅了を消費。
- bloodBlossom 《血華乱舞》 射程1の合法敵単体へATK100%×3Hit。実HP減少Hitごと、生存実受け手へ技固有出血＋2。裂傷・吸血の追加なし。ゲージ5・1行動。 発動の全出血付与後に1回、生存盤上の敵味方出血合計Sのceil(S/20)だけ本人を回復（最大HPまで）。出血消費なし、反射・反撃で追加回復しない。
- bloodMirror 《血漿の鏡》 距離無制限の盤上生存敵全員（王を含む）へ出血＋2・残り7回更新。敵軍3完了ターン、自身が攻撃でHP減少し生存したHitでfloor(実HP減少×実攻撃者の出血÷10)を反射。反射は防御・反応不可、通常反撃より先。ゲージ5・1行動。 発動の全出血付与後に1回、生存盤上の敵味方出血合計Sのceil(S/20)だけ本人を回復（最大HPまで）。出血消費なし、反射・反撃で追加回復しない。
- champagneCall 《シャンパンコール》 発動ターンを除く次の自軍3ターン、味方全員の支援倍率に一律＋50ポイント（200%・250%・300%…）。重複不可、再発動で期間更新。起点の通常攻撃は等倍、伝言ゲームは直後の支援1体にさらに＋50ポイント。
- charmSong 《魔性の歌姫》 距離3以内の生存敵盤上全員へ魅了＋2。非攻撃、上限10・期限更新。ゲージ5・1行動。
- cheers 《乾杯》 必殺ゲージを2にする。
- cherryBlossom 《桜花旋風》 距離3の合法敵単体へ200%×2Hit。 ゲージ5・1行動、再充填可。二刀は重ねず、2Hit後に対象が生き残れば支援判定。通常の挑発・守護・回避・軽減・反応を共用。
- companionship 《仲良し》 隣接する敵1体にATK150%×2Hit。二刀は重ねない。
- counterStart 《反撃開始》 敵の3行動分、肩代わりを含む被弾時に距離3以内の攻撃者へ30%でATK300%反撃。
- crimsonMist 《紅霧》 距離4以内の中心十字5マスの合法敵へ発動時ATK150%各1Hit。実HP減少した生存実受け手へ技固有出血＋3。裂傷・吸血の追加なし。ゲージ5・1行動。 発動の全出血付与後に1回、生存盤上の敵味方出血合計Sのceil(S/20)だけ本人を回復（最大HPまで）。出血消費なし、反射・反撃で追加回復しない。
- deepPressure 《ディーププレッシャー》 射程3、敵1体と上下左右の敵へ各ATK200%。次の敵軍ターン終了まで支援を封じる。
- distortion 《ディストーション》 自身から距離4以内の合法敵全員へ発動時ATK100%×1Hit。実HP減少した生存実受け手を2被付与陣営完了ターン足止め。既存の長い期限は短縮しない。
- doomsdaySelection 《終末の選別》 射程3。未来視により敵ゲージ0～5の順にATK300／360／420／480／540／600%。HPを減らした相手のゲージを被弾加算後に0にする。
- earthShatter 《大地粉砕》 自身周囲8マスの合法敵へ200%各1Hit。斜め・王を含む、味方対象外。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。
- extension 《ご延長》 ATK200%で攻撃。次の自軍ターン開始時、対象が距離3以内に残っていれば再度ATK200%で自動攻撃。
- fateScale 《運命の天秤》 距離3以内の敵1体を指定。次の自軍1行動終了まで、味方全員がその敵に行う通常・支援攻撃のみ確定クリティカル。倍率は200%、ロゼは250%。直接ダメージなし。クリティカルの重複なし。 DEB-00013。発動行動を除き、次の自軍1行動の支援を含む解決終了まで。移動や待機でも期限終了。守護時も元対象で判定。再付与は期限更新のみ。指定した敵1体への味方の通常・支援限定。ロゼ250%、他200%。必殺・反撃・他の敵は対象外。自然発生と重複なし。
- fragranceSpread 《移り香》 対象が持つ毒・出血・魅了を、その敵の上下左右に隣接する敵全員に各最大3スタックずつ複製する。元の敵のスタックは維持。
- gatesOfYomi 《黄泉の門》 射程4の敵1体にATK200%。自軍の捕獲手駒1体につきATK50%で1回追撃。上限なし。
- healerA 《天使の祝福》 射程2、自分以外の味方1体を自身のATK550%分回復。
- healerB 《聖なる祈り》 射程2、自分以外の味方1体を自身のATK500%分回復。
- healerC 《ヒーリングライト》 射程2、自分以外の味方1体を自身のATK450%分回復。
- healerD 《メガヒール》 射程2、自分以外の味方1体を自身のATK400%分回復。
- healerE 《ハイヒール》 射程2、自分以外の味方1体を自身のATK350%分回復。
- healerF 《ヒール》 射程2、自分以外の味方1体を自身のATK300%分回復。
- healerS 《女神の奇跡》 射程2、自分以外の味方1体を自身のATK600%分回復。
- highLow 《ハイロー》 射程3。大当たりはATK600%、外れは100%。ダブルダイスで独立2回抽選し、どちらか成功なら大当たり。最初の自軍3ターンは実効75%、以後43.75%。会心は重複しない。
- houseNomination 《場内指名》 魅了＋3。敵軍3ターンの間、対象を挑発して自身を狙わせる。
- imperialOrder 《帝王の号令》 自身以外の盤上の味方全員に戦闘中ATK＋10%。最大3重。
- improvisation 《インプロヴィゼーション》 距離無制限の合法敵全員へ各1Hit。対象ごと独立に整数0〜300%を均等抽選（1%刻み）。0%は0ダメージ、正倍率は通常の最低1。発動時ATK固定、安定ID順。発動まで各対象の倍率は未確定。
- ironCleave 《斬鉄剣》 距離1の敵単体へ発動時ATK250%×1Hit。命中後に生存敵非王の実受け手へ独立10%即死。命中0ダメージ可、回避・王・通常撃破済み除外。
- jackpot 《ジャックポット》 距離3以内の敵1体。チップを全消費し、消費直前の確率で最大3回抽選。成功ごとにATK200%→300%→500%で攻撃。初回失敗はATK100%で終了。2回目以降の失敗は追加攻撃なしで終了。 0枚でも使用可。発動確定時に消費前の率を固定して全消費。最大3回同率で抽選し、回避とは別判定。対象撃破で終了。必殺ではチップを獲得しない。初回失敗のみ100%、後続失敗は追加攻撃なし。3成功で合計1000%。
- lifeTide 《生命の潮》 自身を含む味方全員の毒・出血・魅了を全解除し、自身のATK100%分回復。
- lightningFlash 《電光石火》 距離3以内の合法敵単体へ発動時実効ATK150%×2Hit。二刀は重ねず、2Hit後に対象が生き残れば支援判定。既存挑発／注目・守護・回避・軽減・反応・停止条件を共用。ゲージ5・1行動。
- madBloom 《狂い咲き》 ATK150%。対象の毒・出血・魅了の合計1スタックにつき威力＋50%。最大ATK500%。
- magicianA 《スーパーノヴァ》 射程3・正方形9マスの敵に各ATK150%。味方は対象外。
- magicianB 《ノヴァ》 射程3・正方形9マスの敵に各ATK140%。味方は対象外。
- magicianC 《エクスプロージョン》 射程3・十字5マスの敵に各ATK130%。味方は対象外。
- magicianD 《ギガバースト》 射程3・十字5マスの敵に各ATK120%。味方は対象外。
- magicianE 《メガバースト》 射程3・横一列3マスの敵に各ATK110%。味方は対象外。
- magicianF 《バースト》 射程3・横一列3マスの敵に各ATK100%。味方は対象外。
- magicianS 《メテオ》 射程3・ひし形13マスの敵に各ATK160%。味方は対象外。
- massVolley 《一世掃射》 距離無制限、合法な敵盤上全体へ実効ATK50%各1Hit。挑発・守護・回避・軽減・反応有効、味方/駒台・支援・二刀なし。ゲージ5。
- maternalBlessing 《母神の加護》 敵軍3ターン、味方全員の反撃ダメージ2倍。通常の反撃を持たない味方にも反撃率50%を付与。
- mermaidHeal 《マーメイドヒール》 自身以外の味方（王含む）で残HP割合が最低の1体を自動選択し、ATK600%分回復。
- mistDissolution 《雲散霧消》 射程5の敵1体にATK250%。次の敵軍1ターン、回避可能な攻撃をすべて回避。
- nectarBlossom 《百花毒蜜》 射程1合法敵単体へ発動時実効ATK300%×1Hit＋実HP減少生存実受け手に毒3。ゲージ5／1行動、必殺に猛毒・二刀は追加しない。対象が生き残れば支援判定。
- poisonedChalice 《毒杯聖女》 距離無制限の被毒状態の合法敵盤上全員へ発動時実効ATK150%各1Hit＋実HP減少生存実受け手に毒2。ゲージ5／1行動、再充填可・支援二刀なし。
- rewindTime 《時の巻き戻し》 距離を問わず自身を含む盤上の味方1体が、直前の敵軍ターン中に失ったHPを全て回復。毒・出血・魅了・足止めを解除する。撃破済みの味方は対象外。
- roaringRiff 《轟音リフ》 距離3以内の指定中心（空きマス可）から十字5マスの合法敵へ発動時ATK200%×1Hitずつ。味方巻込なし。
- sandsOfStasis 《砂の停滞》 射程3の非KINGの敵1体にATK50%。敵軍2ターン、行動・支援・反撃・見切を封じる。
- shooterA 《天穿》 射程5・敵1体にATK325%。
- shooterB 《流星一閃》 射程5・敵1体にATK300%。
- shooterC 《疾風一閃》 射程5・敵1体にATK275%。
- shooterD 《急所狙撃》 射程5・敵1体にATK250%。
- shooterE 《精密狙撃》 射程5・敵1体にATK225%。
- shooterF 《狙撃》 射程5・敵1体にATK200%。
- shooterS 《星墜とし》 射程5・敵1体にATK350%。
- soloStage 《独擅場》 距離無制限の魅了状態の合法敵盤上全員へ発動時実効ATK200%固定各1Hit。魅了消費なし、全Hit後に生存同陣営かつ戦闘継続なら実撃破敵数だけ注目＋1。ゲージ5／1行動・支援二刀なし。
- soulGuidance 《霊魂の導き》 選んだ1体を自軍の駒台へ取り戻す。敵が再出撃済みの駒、生贄・合体などで消滅した駒は対象外。
- tankA 《難攻不落》 敵の3行動分、自身の被ダメージを55%軽減。
- tankB 《金剛》 敵の3行動分、自身の被ダメージを50%軽減。
- tankC 《不動》 敵の3行動分、自身の被ダメージを45%軽減。
- tankD 《堅牢》 敵の3行動分、自身の被ダメージを40%軽減。
- tankE 《鋼の構え》 敵の3行動分、自身の被ダメージを35%軽減。
- tankF 《防御態勢》 敵の3行動分、自身の被ダメージを30%軽減。
- tankS 《神域の盾》 敵の3行動分、自身の被ダメージを60%軽減。
- terminalPrescription 《終末の処方》 ATK300%で攻撃。この攻撃で対象を撃破・捕獲した場合、その駒を撃破されたマスに最大HPで即座に自軍として再出撃させる。《蘇生処置》も適用。
- thrownKiss 《投げキッス》 ATK150%。HPダメージを与えた場合、魅了＋3。
- tower096 《シャンパンタワー》 上下左右から1方向を指定。手前から1・3・5マスの敵にATK200%・100%・50%。
- venomSerpent 《毒蛇王》 自身からマンハッタン距離3の全合法敵盤上へ発動時実効ATK100%各1Hit＋実HP減少生存実受け手に毒2。ゲージ5／1行動・支援二刀なし。
- windArrow 《風読みの一矢》 射程5、敵1体にATK200%。距離4以上なら250%。
- youngTatsuya 《あの頃の達也》 隣接敵1体へATK150%×2。自身の最大HPの5%を消費（残HP最低1）。戦闘中ATK＋20%、重複可。
- whiteWingOath 《白翼の誓い》 射程2の自分以外の味方1体に《まもり札》。次に受ける攻撃1Hitを無効化。 （SKL-00139）
- lamplightPrayer 《灯火の祈り》 上下左右の味方全員を、それぞれ自身のATK300%分回復。 （SKL-00140）
- starfallBow 《星降る弓》 射程5。指定マスとその上下左右の敵に各ATK160%。 （SKL-00141）
- umbrellaRain 《傘しぐれ》 射程4の敵1体にATK200%。命中で《煙幕》を付与し、対象側3ターン支援を封じる。 （SKL-00142）
- midnightBlizzard 《白夜吹雪》 射程3。指定マスとその上下左右の敵に各ATK150%。命中した敵を次の敵軍ターン終了まで足止め。 （SKL-00143）
- returningScythe 《返し鎌》 隣接する敵1体にATK300%。発動時に対象に《鎌傷》が残っていれば400%。 （SKL-00144）
- mendShell 《殻の繕い》 自身のHPを最大HPの35%分回復。 （SKL-00145）
- specialNut 《とっておきの一粒》 射程4の敵1体にATK225%。発動時に対象のHPが半分以下なら325%。 （SKL-00146）
- singleBolt 《ひと粒落雷》 射程3の敵1体にATK200%。 （SKL-00147）
- callingCard 《予告状》 射程5の敵1体にATK250%。この必殺に続く味方の支援ダメージ＋20%。 （SKL-00148）
- drainMana 《魔力抜き》 射程3の敵1体にATK190%。命中後、被弾によるゲージ加算を済ませてから最大2を奪い、同じ数を自身へ加算。 （SKL-00149）
- splitLoot 《山分け》 隣接する敵1体にATK275%。この一撃で捕獲したら、上下左右の味方の必殺ゲージ＋1。 （SKL-00150）
- encore099 《アンコール》 射程2の自分以外の味方1体を自身のATK350%分回復し、対象の必殺ゲージ＋1。 （SKL-00151）

### パッシブの効果と実装キー

- allure 《幻惑》 常時回避率30%。回避ごと実攻撃者へ魅了＋1（上限10）。通常攻撃で1回、10%／stackの自傷抽選、二刀2Hit・支援なし。被付与陣営の付与ターンを除く10完了、再付与で更新。
- assault 《強襲》 隣接する敵への攻撃時、ATK＋50%。
- beat 《拍動》 盤上生存中、自軍完了ターンごと本人の必殺ゲージ＋1、最大5。本人の行動回数によらない。
- bloodQueen 《血の女王》 通常・支援・反撃で実ダメージを与えると出血＋2。被ダメージ20%軽減、10%で無効化。
- bottleKeep 《ボトルキープ》 獲得した余剰ゲージを最大3まで保管。必殺発動後に自身のゲージへ還元。
- brushOff 《あしらい上手》 攻撃者の魅了1スタックにつき被ダメージを10%軽減。最大50%。
- bubbleVeil 《泡のヴェール》 自身の回避率40%。
- businessCard 《名刺交換》 対象に魅了＋2。敵1体につき戦闘中1回。
- counter 《反撃》 ダメージを受けて生存したとき、射程内の攻撃者に50%でATK100%の反撃。
- cowKin 《牛娘》 他の同陣営生存盤上BOV1体ごとに成長・覚醒後の通常最大HPを1.2倍（乗算・最終切捨て）。自身・駒台・控え・敵・消滅を除外、ATK不変。補正変化時だけ基礎残HP比率を維持、階層終了解除。
- deadQueen 《死者の女王》 敵味方問わず捕獲ごとにゲージ＋1。自軍駒台の捕獲手駒1体につきATK＋20%、最大＋100%。
- deepPrison 《深海の檻》 通常・支援でダメージを与えた敵の支援を次の敵軍ターン終了まで封じる。
- doubleDice 《ダブルダイス》 開幕ゲージ＋2。通常・支援の会心（2倍）とハイローは独立2回抽選。自軍3ターン目まで各50%、以後各25%。
- dualWield 《二刀》 通常攻撃と支援攻撃は2Hit。必殺には追加なし。
- emperor 《帝王》 自身が移動しなかった自軍ターン終了時にATK＋1、最大＋5。
- enchantment 《魔性》 通常（移動後の通常攻撃含む）・支援の実HP減少Hitごと、生存する敵実受け手へ魅了＋1（上限10・再付与で期限10完了ターン更新）。
- foresight 《未来視》 敵軍ターンごとの最初の1Hitは回避率＋70%。元対象のゲージ1につき与ダメージ＋20%、最大＋100%。
- funeralBell 《弔いの鈴》 味方が敵に捕獲されると自身のゲージ＋2。捕獲された駒は敵軍1ターン再出撃不可。
- heavyArmor 《重装甲》 距離2以上からの被ダメージを50%軽減。他の軽減と乗算。
- helper 《ヘルプ》 支援に参加した《ヘルプ》所持者1人につき、通常攻撃を行った味方の必殺ゲージ＋1。3人なら＋3。多段でも同一参加者は1回。
- hostessKiller 《キャバ嬢キラー》 通常・支援・反撃は2Hit。存続25人へのダメージ2倍。本人が対象を倒すたび最大HPの5%回復。
- inspiration 《鼓舞》 上下左右に隣接する味方のATKを基礎値の50%強化。複数の鼓舞の効果は加算し、最後に端数切り捨て。
- intercept 《迎撃》 移動してきた敵からそのまま通常攻撃を受け、HPが減ったとき、反撃できる状態なら必ず反撃する。支援・反撃・移動せずに行った攻撃には通常の反撃率を適用する。
- interception096 《迎撃》 被ダメージ時、射程4以内なら50%でATK100%反撃。移動直後の直接通常攻撃には100%。
- ironWall 《鉄壁》 被ダメージを20%軽減。他の軽減と乗算。
- laceration 《裂傷》 通常・支援でダメージを与えるたび出血＋1。
- loadedHand 《イカサマの手》 相手のゲージが偶数なら通常・支援が確定会心。自身の会心倍率250%。
- mana 《魔力蓄積》 自軍ターンごとにATK＋30%（上限なし）。支援を含む攻撃後、回避・無効でも全解除。
- meikyoShisui 《明鏡》 実HP減少を与えたHitごとに＋1、最大10・各回避10%。回避成功で現在スタックの半分（切上げ）を消費。絶対領域解放の直接Hitでは蓄積しない。
- mirror096 《明鏡止水》 通常・支援・反撃は2Hit。実ダメージごと明鏡＋1（最大10）。1つで回避＋10%。回避で半数消費（切上げ）、射程内なら残り1つを消費し見切反撃。必殺では蓄積しない。
- popular 《売れっ子》 魅了状態の敵1体につき自身のATK＋20%。最大100%。
- premiumClient 《太客》 自身の支援ダメージ＋100%。
- progenitor 《始祖》 飛行。味方ターンに距離3以内の敵へ出血＋1、敵ターンに自身を狙わせる。HP減少率で最大70%回避。回避でATK・ゲージ・敵全体の出血各＋1。被弾生存で80%反撃し命中で出血＋1。敵撃破で相手の出血数%分、自身の最大HP基準で回復。
- rage 《憤怒》 被ダメージ時に50%で反撃。反撃ごとにATK＋1、上限なし。
- recollection 《追憶》 自身以外の味方が必殺技を発動するたび、自身の必殺ゲージ＋1。
- regularClient 《本指名》 最後に通常攻撃した敵への支援は距離無制限。
- resuscitation 《蘇生処置》 再出撃した手駒の必殺ゲージ＋2。《終末の処方》による再出撃も対象。
- sacredShield 《聖盾》 被ダメージを20%軽減。かばった場合は合計40%軽減。
- seaBlessing 《海の祝福》 上下左右の味方の被ダメージを30%軽減。
- spotlight 《スポットライト》 敵ターン開始時に距離3以内の敵を引き付ける。30%回避で魅了＋1。攻撃を受けるたび回避時もATK＋10%（独擅場と計＋100%まで）。
- star096 《売れっ子》 通常・支援の実ダメージごと魅了＋1。魅了中の敵1体につきATK＋20%、最大＋100%。
- stoneWall 《守護》 上下左右の味方をかばう。タンク同士も対象。1Hitに1回、連鎖なし。
- strategist 《軍師》 自身を含む味方の支援1参加ごとに自身のATK＋1、最大＋5。
- supportRange 《援護》 支援攻撃に参加する時だけRNG＋1。
- terrainAdvantage 《地の利》 盤面の外周にいる場合：被ダメージを20%軽減。四隅にいる場合は40%軽減。
- timeSteal 《時盗》 通常攻撃でHPダメージを与えた時、対象の必殺ゲージを1奪い、自身に加算する。1攻撃につき1回。
- tomboy 《おてんば》 自力移動ごとに戦闘中ATK＋1、最大＋5。
- treatment 《治癒》 上下左右の味方が被弾して生存するたび、次の一撃の前に自身のATK100%分回復。
- venom 《猛毒》 通常・支援でダメージを与えるたび毒＋1。
- venomScale 《毒鱗》 通常・支援・反撃でダメージを与えると毒＋1。被ダメージ時は攻撃者に毒＋1、50%で反撃。
- windfall 《一攫千金》 通常・支援の会心不発でチップ＋1（最大3枚）。会心率25%に1枚ごと＋20ポイント。
- withhold 《おあずけ》 本人の通常攻撃から連携終了まで、実際の被弾者への治癒を半減。
- wingShield 《翼の盾》 《守護》でかばったとき、自身の被ダメージを20%軽減。 （PAS-00133）
- eternalLight 《消えぬ灯》 被弾後のHPが半分以下の味方には、自身の《治癒》の回復量＋50%。 （PAS-00134）
- pairedStars 《並び星》 隣接する味方の攻撃に支援する際、自身の支援ダメージ＋30%。 （PAS-00135）
- guardingUmbrella 《守り傘》 隣接する味方が、距離3以上の敵から受ける攻撃ダメージを20%軽減。 （PAS-00136）
- snowWatch 《雪待ち》 自ら待機すると、魔力蓄積が追加で1回分たまる。 （PAS-00137）
- scytheWound 《鎌傷》 通常攻撃でHPを削った敵は、次に受ける回復1回が半減。重複しない。 （PAS-00138）
- pearlShell 《真珠殻》 自身のHPが満タンのとき、受ける攻撃ダメージを50%軽減。各Hit直前に判定。 （PAS-00139）
- sharingNut 《おすそわけ》 支援に参加すると、攻撃を始めた味方を自身のATK50%分回復。1連携につき1回。 （PAS-00140）
- staticCharge 《静電気》 攻撃でHPを削られて生き残ると、魔力蓄積＋1回分。多段も1攻撃につき1回。 （PAS-00141）
- appraisal 《値踏み》 HP満タンの敵に対する自身の攻撃ダメージ＋25%。各Hit直前に判定。 （PAS-00142）
- manaAppraisal 《魔力鑑定》 必殺ゲージ4以上の敵に対する自身の攻撃ダメージ＋25%。 （PAS-00143）
- accomplice 《共犯》 別の味方が隣接する敵に通常攻撃を当てると、自身の必殺ゲージ＋1。1攻撃につき1回。 （PAS-00144）
- stagePosition 《立ち位置》 味方が2体以上隣接している間、自身が与える回復量＋25%。 （PAS-00145）
- goldfishDance 《金魚の舞》 自身の回避率＋30%。 （PAS-00146）

## 1. ゲームの単位と進行

1回の探索は1Fか解放済みチェックポイントから始まり100Fでクリア。探索開始時だけ編成・配置・戦闘開始を行い、初期軍団IDを固定する。各階層は一時捕獲・再出撃→敵王撃破→候補確定→獲得抽選→成功個体の獲得先選択→短い結果／Rank通知→自動次階層。味方王HP0で敗北。

1F～99Fは抽選・獲得先・結果通知後に自動で次の戦闘へ進み、強制SHOWCASE・配置・戦闘開始・次階層操作は不要。結果表示は通常2400ms／高速1200ms／OFF・低減動作650ms、Rank通知の確定も待つ。帰還・任意管理中は停止し、探索へ戻る／閉じると再開。100Fは探索結果へ、101Fなし。帰還・敗北・100F・新規探索で今回のストック／控え制限を終了し永久所有・成長・結晶・WD・無料入れ替え権・通算端数・記録・図鑑を保持。全回復・復帰は新規探索だけ。全初期化は別の確認操作。

### 開始地点とチェックポイント

新規探索は1Fを常時選択可能。10・20・30・40・50・60・70・80・90Fの各勝利で、それぞれ次の11・21・31・41・51・61・71・81・91Fを永久解放する。5Fでの解放とボス階直行は廃止し、100Fは最終クリアで101Fを作らない。開始地点選択は新規探索の編成画面だけに表示し、有効な解放済み地点から自由に選ぶ。最深の開始地点は91F。帰還・敗北・クリアでも解放は保持する。

旧セーブの新規探索候補は最高到達ではなくrecords.maxClearedFloorから再構成し、古いunlockedStartsの5F・ボス階等は有効候補に持ち込まない。開始階はstartFloor、候補はunlockedStartsへ保持する。新規探索前の無効な旧選択値は1Fへ補正して有効候補を選べるようにする。進行中の配置・戦闘・抽選・結果待ちは旧開始階も含めその場所・HP・ゲージ・軍団で再開し、階送り・全回復・復活・再抽選をしない。旧版で勝利済みの結果は維持し、WDを遡及支給しない。

チェックポイントへ到達・勝利しても回復しない。新規探索だけ全所有個体を全回復・復活させ、階層間のHP・戦闘不能・合体消滅個体の復帰は既存処理を維持する。開始地点より前の階層は突破数・EXP・結晶・WD・連続数・権利用累計に加算しない。例えば21F開始で21Fを勝利した時点では突破1階層、勝利結晶は21×100にプレイヤーRank補正を適用し、WDの連続数は1・通常10 WDとなる。

### WD踏破報酬・連続数・無料入れ替え権（VER.078）

WD（ワルドニウム）は経験の結晶と独立した永続残高。階層勝利の確定時に通常階10 WD、10の倍数階はボス分として計50 WDを一度だけ付与し、ボスへ通常10を重ねない。初回限定なし。獲得抽選の成否・放棄・獲得先に依存しない。

同じ探索で導入後に実際に突破した階数を連続数として数え、5・15・25…回目は＋10、10回目は＋50、20・30・40…回目は＋100。該当する1条件だけを加算する。途中再開では継続し、新規探索では0から数える。開始前に飛ばした階や導入前の突破分は数えない。新規探索の開始階が11Fや91Fでも10階実突破なら連続10階になる。

導入後の全探索通算の実突破10階ごとにショップ無料入れ替え権を1回蓄積する。WD残高・権利・次の権利までの通算端数は帰還・敗北・100Fクリア・新規探索をまたいで保持し、自動使用しない。無料権使用・ショップ本体は後述のVER.081で実装。WDは店舗・召喚で明示選択して消費する。図鑑の初永久入手WDは後述の手動一括受取として別集計し、探索内のWD・連続数・無料権へ混ぜない。

economy={version:78,wd,clearedFloors,freeRefreshes}を永続所有と探索双方の同一保存へ整合させる。wdRun078={version:78,cleared,earned,awardedFloors,last}は探索内の導入後連続数・WD総獲得量・確定済み階層・直近内訳を保持し、新規探索でだけ初期化する。旧セーブの両データは0で一度補完し、旧版で勝利済みの抽選／結果待ちには付与しない。既得の所有・戦績・成長・図鑑・HP・ゲージ・設定・保存キー／schema 1を維持する。

勝利・WD・連続数・通算・権利・開始地点解放は既存のEngine決着とStorage.saveへ一括反映する。表示・再読込・回転・帰還で再加算せず、確定済み階層の受領記録で重複を防ぐ。保存失敗は既存の変更前スナップショットへ戦闘・所有・報酬・解放をまとめて巻き戻し、片方だけ付与しない。

金額の確認例（図鑑分なし）：1F開始の5F勝利は今回20／探索累計60、10Fは今回100／累計200・無料権1回・11F解放、20Fは今回150／累計450・無料権計2回。11F開始→20F、91F開始→100Fは連続10階で各200 WD。通算0から7階突破で帰還し、別探索3階突破なら連続3・通算10・無料権1回。5Fで開始地点を追加しない。

### 採用WD結果表示と進行

A5「明るい青」正式原画から透過・等比WebPを派生し、採用v01のWin／Streak／Return部品と既存黄金装飾を再利用する。公開用はassets/economy/wd-a5-v01.webp（384×384）、透過原画と部品原本は無変更保持。ゲーム用の参照はassets/economy/ver078-manifest.json。比較画像・確認画面PNG・サンプル値・仮額ラベル・非公開リンクや管理情報は組み込まない。

縦390×844、横844×390の基準を安全領域内へ等比で配置し、描画と実ボタンへ同じ倍率／オフセットを使う。ボタンの実タップ高は44px以上を確保する。勝利は今回の内訳、探索累計、所持残高の前後、無料権と次までの階数を分け、帰還は反映済み集計だけ。Rank通知・結晶・実獲得情報を維持し、100F結果に次階ボタンを出さない。

1〜99Fの結果は既存の通常2400ms／高速1200ms／OFF・低減650msで自動進行し、追加タップを必須にしない。任意の次階ボタンも同じ進行処理を使い、タイマーと競合しても一度だけ進む。帰還確認・手駒管理中は停止し、探索へ戻ると再開する。獲得抽選・獲得先・Rank通知と、技／抽選演出設定・独立した戦闘速度は維持する。既存の戦闘性能・素材・HOME・独立図鑑・召喚・ショップを変更しない。

### 途中帰還と探索結果

帰還は階層勝利後の結果または任意管理から確認して確定する。確認・管理中は自動進行を止め、取消は管理へ戻る。戦闘中の既存メニュー／新規探索導線は維持し、直接帰還する新ルールは追加しない。ペナルティなし、確定所有・EXP・結晶・WD・無料入れ替え権・通算端数を保持する。

帰還・敗北・100F踏破の結果画面は、終了理由、到達世界深度（到達した階層をFで表示）、突破階層数、新規獲得手駒数と個体一覧、経験の結晶の総獲得量、敵撃破数、合計Lv上昇数を表示する。獲得個体はS→A→B→C→D→E→F順、同ランクは種類名・ID順。名前・ランク・終了時Lv・個体IDを示し、元の所有手駒の実返還数も確認できる。結果には探索で獲得したWD・反映後残高・無料入れ替え権と次の権利までの階数も表示する。獲得0体は新規獲得なしとし、架空の手駒を表示しない。複数の実獲得は採用された一覧枠内をスクロールしてすべて確認できる。結果は確定済み成果の集計であり、帰還・敗北・クリアで報酬を追加付与しない。

探索の `journey` は開始階層・最高クリア階層を記録し、階層をまたいで到達深度・実際の突破数・新規所有ID・結晶総獲得量・敵撃破数・Lv上昇数を保持する。同一所有IDの再捕獲は新規獲得を増やさず、結晶を育成に使用しても総獲得量は減らない。敵撃破は現在の敵を味方が実際に撃破した回数（王を含む）。Lv上昇は味方陣営または所有個体の戦闘中の上昇と、階層勝利後の結晶育成による上昇の合計。出撃前の育成は探索成果へ加算しない。

探索終了時に `expeditionResult` として成果・獲得個体を固定し、帰還は `returned` フェーズとして自動保存する。帰還・敗北・100F踏破の結果と報酬一覧は維持し、「HOMEへ戻る」で新規探索を作らずHOMEへ直行する。確認時にexpeditionResult.acknowledgedを既存の原子的保存へ記録し、保存失敗時は結果確認前へ戻す。確認前の再読込は結果、確認後の再起動はHOMEを復元。成果や報酬・返還の再処理とHP回復を行わない。HOMEの探索を選んだ時だけ既存の新規探索・編成・開始地点選択へ進み、全所有個体の完全回復・復活を行う。通常階層突破の自動進行・任意管理・探索中断再開は維持する。

過去最高到達深度・最高突破階層は `records.maxDepth`・`records.maxClearedFloor` として永続所有側にも保存し、新規探索の編成と結果画面へ表示する。階層進入・勝利で更新し、全セーブ初期化時だけ消す。

VER.014以前の保存は既存所有・成長・残高・探索を保持し、現在の階層から到達／突破記録、勝利済み階層から結晶総獲得量、現在階層の確定獲得IDから新規獲得一覧を補完する。過去版に記録がない以前の階層の獲得個体・撃破数・Lv上昇数は復元できず、未記録分を推測して加算しない。

## 2. 論理盤面と初期配置

論理盤面は横7列×縦5行、計35マス。内部座標は左上を `(0,0)` とし、右方向が `x=0..6`、下方向が `y=0..4`。1マスに1体まで配置する。論理座標を1始まりで説明するときは内部座標に1を加える。画面上の位置は表示方向に応じた変換で対応させる。

次の表は従来の「自動配置」の基準。味方は配置フェーズで自陣15マスへ変更でき、敵は表の固定配置を維持する。表示方向にかかわらず、座標・距離・判定は同じ論理盤面を使う。

| 陣営 | 駒 | 内部座標 |
| --- | --- | --- |
| 味方 | 王 | `(0,2)` |
| 味方 | 編成した手駒の1～11体目 | 後述の味方配置順の先頭から使用 |
| 敵 | 王 | `(6,2)` |
| 敵 | 敵手駒の1～11体目 | 味方配置順を `x → 6-x` で左右反転 |

味方手駒の自動配置順：`(2,0)`、`(2,1)`、`(2,2)`、`(2,3)`、`(2,4)`、`(1,1)`、`(1,3)`、`(0,0)`、`(0,1)`、`(0,3)`、`(0,4)`。

敵手駒は各座標の `x` を `6-x` に置き換え、同じ番号の枠へ配置する。王と手駒の位置は重複しない。中央列 `x=3` は戦闘開始時に空けておき、初期配置では使わない。

新規データは通常スタートなら王固定＋セオ・カヤ・ソル＆ルナ・コロの各1体を所有し、王と4種全員を初期編成とする。テスト用・2体を自由選択なら王固定＋選んだ2体だけを所有・編成する。初出撃前から編成を調整できる。既存セーブには冒頭の移行規則を適用する。敵の初期総数はKING 1体を含み、1Fは2体、2～4Fは3体、5～7Fは4体、8～9Fは5体、10～19Fは6体、20～29Fは7体、30～39Fは8体、40～49Fは9体、50～59Fは10体、60～69Fは11体、70～100Fは12体。旧探索は従来人数を終了まで維持する。次階層の盤上は残存固定個体のみ、欠員は空け、探索ストックは駒台で開始する。

### 初期配置の操作と保存

新規探索開始時だけ独立編成からplacementへ進み、王込み自陣15マス（x0..2/y0..4）へ配置する。中央列・敵陣の初期配置不可、3～12体・コストなし。配置確定でexpeditionParty.fixedIdsを固定し途中の控え／ストックとの入替・補充は不可。次階層は保存初期陣形deploymentLayoutの合法座標へ残存固定軍団を置き、直接player／turn1で始まる。敵配置順は維持。

駒をタップして選び、自陣の空きマスをタップして移動、味方の駒をタップして交換する。選択中の駒を再タップすると解除。縦は下部の「戦闘開始」「自動配置」、横は右下の既存ボタンを配置中だけ切り替えて使う。自動配置は上記の従来配置へ戻す。配置・交換・確定で戦闘行動数やターンを進めず、配置中の敵AIは動かさない。

個体の所有IDと座標を `deploymentLayout` に保存する。次の配置では継続出撃個体の有効な座標を先に確保し、新規メンバーを残りの自陣空きマスへ補完する。戦闘中に駒が移動しても、この初期陣形は書き換えない。新規探索でも直前の陣形を引き継ぎ、全データ初期化時だけ消す。

`Engine.preparePlacement` が探索前／階層間から配置盤面を作り、`placementSquares`・`placeUnit` が自陣判定と移動・交換を扱う。`autoPlacement` は従来配置、`confirmPlacement` は未配置個体と座標を補完してプレイヤーターンを開始する。配置フェーズと座標は操作直後に保存し、再開時も配置を続けられる。戦闘途中の保存は元のターンから再開し、配置へ戻さない。

### 軍団設定

`src/engine.js` の共通設定 `ARMY_RULES` をエンジンと画面で参照する。`globalThis.Sekasoko.ARMY_RULES` で公開し、設定本体、配列、各配置座標を変更不可にする。

- `maxHandPieces`：初期編成の非王数の上限11体。味方は探索開始時Rankの固定枠、敵は各階の総数から王を除く1～11枠を使う。戦闘中の総出撃数・駒台保有数に新たな上限はないが、同一陣営の同種NAMEDは盤上1体まで。

### 新規データの初期手駒と自由選択（VER.086.1）

保存がない初回と確認付き全初期化後だけ、通常スタートを主ボタン、テスト用・2体を自由選択を併設して一方だけ確定する。通常はFのセオ・カヤ・ソル＆ルナ・コロを各1体、王と合わせて計5体を初期編成とし、出撃前に編成を調整できる。テスト側の候補はinitialCandidatesが実装済み非王MASTERから動的に作る全372種・全ランク／種族・未遭遇可、通常同種2可・同種NAMED1体まで。全員Lv1・EXP0・★1・別所有ID。テスト側は選んだ2体だけを所有・編成し配置へ進む。ARMY_RULES.initialChoiceCount=2は自由選択だけに適用する。

通常は4体と初期編成を表示し、自由選択は既存Face／Art・能力／特性／必殺表示・選択2枠と解除／選び直しを利用する。入口へ戻る・性能閲覧・取消では付与や保存をしない。確定前のHOME・設定・バックアップ復元導線を維持する。確定済みなら再開・新規探索・階層移動で再表示せず、個体を消費後も再配布しない。初永久入手は通常4種×20WD=80WD、テストは実取得種類数だけ図鑑で受取対象とし残高へ即加算しない。

initialChoice={version:861,complete:false}を新規の所有／探索双方へ保存し、completeInitialChoiceでmode normal／test・types4／2・個体／編成／completeを同じ保存に確定する。旧version58の確定2体は保持し再配布・再選択しない。未確定の58も新入口を利用可能。save失敗では既存commitExplorationChangeでID／所有／完了状態を巻き戻す。保存キー・schema1と旧移行マーカー、マーカーなしの既存扱いを維持する。

新規のgrants.mikoto017は完了済みと整合させ、058／861マーカー付きデータへ未選択の命を後から補完しない。旧マーカーなしデータには従来の命補完を維持する。読めない／不正な保存や空文字記録は保存なしと誤認せずreadFailedで保護し、読込失敗を表示して元データを上書きしない。再読込または既存メニューの確認付き全初期化を案内する。初心者UI全体・初期化確認方式・別テストセーブは追加しない。

キャラクター能力は別の共通マスター `MASTER` で管理する。物理的な最大枠は `ARMY_RULES`、プレイヤーRankによる枠解放は `PlayerProgress`、この探索の上限は `formationLimit` に分離する。

## 3. 共通キャラクターマスター（旧探索の互換値と共通仕様。移行後は冒頭の名簿を適用）

HP・基礎ATK・移動・射程を種類別の共通データ `MASTER` で管理する。敵味方で基礎値は共通。階層、撃破数、所有期間で基礎値は変わらない。個体の最大HPとATKは共通Growth.statsでLv増分（HP8%／ATK10%）と覚醒増分を加算・最終floorして求め、攻撃時はさらに隣接する鼓舞持ち（騎士・麒麟）の効果を反映する。移動・射程は成長で変えない。以下は既存10種類の採用基礎値。正式キャラクター第1号は表の後に記す。

| 種類キー | キャラクター | HP | ATK | 移動 | 射程 |
| --- | --- | ---: | ---: | ---: | ---: |
| `king` | 女神像（旧敵王は互換） | 100 | 3 | 0 | 1 |
| `knight` | 騎士 | 92 | 4 | 2 | 1 |
| `archer` | 弓兵 | 64 | 3 | 1 | 3 |
| `mage` | 魔法使い | 76 | 5 | 1 | 3 |
| `slime` | スライム | 50 | 2 | 1 | 1 |
| `goblin` | ゴブリン | 66 | 3 | 2 | 1 |
| `orc` | オーク | 90 | 4 | 1 | 1 |
| `golem` | ゴーレム | 90 | 5 | 1 | 1 |
| `hamster` | ハムスター | 60 | 3 | 3 | 1 |
| `dragon` | ドラゴン | 140 | 8 | 2 | 2 |

`heavyKnight`＝重騎士、00025／HUM-0009、Bランク、人間（HUM）。基礎HP102・ATK5・移動1・射程1、正式4ロール透過WebP。固定配布なし（初期2体の選択候補）、通常Bランク抽選・既存成長／覚醒／捕獲／獲得抽選へ統合。

正式キャラクター：`mikoto`＝名切 命、No.00001／HUM-0001、人間（HUM）、正式Sランク。基礎HP90・基礎ATK7・移動5・射程1。王ではない通常の手駒。Lv・EXP・捕獲・HP引き継ぎは共通仕様。新規データの初期2体選択候補およびSランク通常敵に含む。未選択なら控えへ固定付与しない。敵にも同じ正式画像・能力・技を適用する。特性は明鏡・見切・二刀、必殺は範囲攻撃の絶対領域解放。

NAMEDは共通MASTERの明示的なnamed booleanで管理し、名切 命（mikoto）・月城 凪（nagi）・緋村 柚（yuzu）・ハトホル（hathor）・バアル（baal）・ナンディ（nandi）・七瀬 月（luna）・毒属3体・流離う結人（yuito）・神影 伊織（iori）・桜庭 琴音（kotone）・月代 詩音（shion）・朝比奈 奏（kanade）・黒咲 美歌（mika）・吸血族4体（archeterna／lucia／mirua／valeria）・皇城 帝人（teito）・久世 理人（rihito）・早瀬 翔（sho）・盾姫族3体（celestia／mireia／lynette）・時空族3人（chronoa／bastet／estelle）・キャバクラabyss30人（No.00211〜00240）・屍霊族3人（nephilia／meldy／wraithSayo）がtrue、あの頃の達也（youngTatsuya）・賭博族3人（luciana／rose／milly）もtrue、他はfalse。名前・ランクから推定せず、固有技UNIQUE SKILLとは別の属性。永久所有数に上限はなく、同種NAMEDを複数所有して覚醒素材に使用できる。敵味方それぞれ同種NAMEDは初期編成1体まで。編成・キャラクター詳細にNAMEDを表示する。

有効342展示形態（非王340種類＋自軍王2形態、所有可能341種類）。旧敵王2形態のID・素材・解放記録は保存互換として保持し、通常一覧と各集計には含めない。058までの正式素材を保持し、059追加22体88点・063追加5体20点・064追加9体36点・066追加14体56点・067追加30体120点・068追加33体132点・069追加60人240点・071追加30人120点・072追加33人132点・073追加30体120点・075追加4人16点を透過WebPへ変換して接続。画像参照失敗時だけ既存の簡易アイコンへフォールバックする。戦闘開始時の出自、戦闘内ID、現在所属、盤上／駒台、所有IDは分離し、捕獲で出自・所有を変更しない。王は形態を変えてもkingの同一個体である。

非王個体は盤上・片方の駒台・合体による一時消滅欄・終焉技による消滅欄のどこか1か所にだけ存在する。戦闘内ID・出自・所有IDは移動／再出撃／再捕獲でも複製しない。通常捕獲の回数・駒台数に上限を追加しない。正式所有は次戦闘からプレイヤー出自となる。

### キャラクター特性・必殺の確定割当（性能VER.056／特性・技VER.048以降）

全308所有種類は共通の支援を持つが、降臨形態の王は例外として個別パッシブなしを持ち、支援へ参加しない。下表の特性数には共通支援を含めず、ランクによる厳密な保有上限は設けない。王の4形態は同一king個体として次節の条件で切り替える。基礎性能・特性・必殺は以下の現行値、NAMEDは名切 命・月城 凪・緋村 柚・牛娘属3体・七瀬 月・毒属3体・流離う結人・神影 伊織・軽音部3体・黒咲 美歌・吸血族4体・学園組B3体・盾姫族3体・時空族3人・キャバクラabyss30人・屍霊族3人。新規初期所有は王＋選択2体、既存の所有は維持する。

|実装キー|名称|ランク|HP|ATK|MOV|RNG|個別特性|必殺|
|---|---|---|---|---|---|---|---|---|
|`king`|女神像（旧敵王は互換）|KING|100|3|0|1|なし|天啓（降臨は自動、旧敵王は悪魔の囁き）|
|`knight`|騎士|F|92|4|2|1|鼓舞|強撃|
|`archer`|弓兵|F|64|3|1|3|なし|狙撃|
|`mage`|魔法使い|C|76|5|1|3|なし|火球|
|`slime`|スライム|F|50|2|1|1|合体|王への憧れ|
|`goblin`|ゴブリン|E|66|3|2|1|なし|強撃|
|`orc`|オーク|D|90|4|1|1|反撃|豪腕|
|`golem`|ゴーレム|B|90|5|1|1|守護・鉄壁|仁王立ち|
|`hamster`|ハムスター|F|60|3|3|1|二刀|仲良し|
|`dragon`|ドラゴン|S|140|8|2|2|飛行・鉄壁|竜炎|
|`heavyKnight`|重騎士|B|102|5|1|1|重装甲・鉄壁|不屈の一撃|
|`mikoto`|名切 命|S|90|7|5|1|明鏡・見切・二刀・透波|絶対領域解放|
|`adamantiteGolem`|アダマンタイトゴーレム|S|188|8|1|2|挑発・鉄壁・守護・反撃|絶対守護|
|`goldenBehemoth`|ゴールデンベヒーモス|A|102|8|1|1|鉄壁・挑発・反撃|豪腕|
|`ironGolem`|アイアンゴーレム|B|100|5|1|1|鉄壁・守護|不屈の一撃|
|`stoneTurtle`|ストーンタートル|C|100|4|1|1|挑発・鉄壁|堅牢|
|`shieldSoldier`|大盾兵|D|96|3|1|1|守護|位置交換|
|`gargoyle`|ガーゴイル|E|82|3|1|1|鉄壁|足止め|
|`royalGuard`|近衛兵|F|76|3|1|1|鉄壁|護衛|
|`kirin`|麒麟|S|162|9|5|1|飛行・鼓舞|雷撃|
|`fenrir`|フェンリル|A|96|7|4|1|反撃|豪腕|
|`dullahan`|デュラハン|B|68|6|4|1|鉄壁|不屈の一撃|
|`kunoichi`|くノ一|C|80|5|3|1|二刀|手裏剣|
|`wyvern`|ワイバーン|D|94|4|3|1|飛行|強撃|
|`bandit`|山賊|E|68|4|3|1|なし|足止め|
|`wolf`|ウルフ|F|64|3|2|1|なし|強撃|
|`nagi`|月城 凪|A|78|5|2|4|明鏡・見切・透波・指揮|一世掃射|
|`yuzu`|緋村 柚|A|76|6|4|1|明鏡・見切・透波・暗殺・二刀|雲散霧消|
|`hathor`|ハトホル|S|118|7|2|4|反撃・迎撃・牛娘|母神の加護|
|`baal`|バアル|A|100|8|2|1|反撃・迎撃・憤怒・牛娘|大地粉砕|
|`nandi`|ナンディ|B|110|5|2|3|反撃・迎撃・牛娘|桜花旋風|
|`lichLord`|リッチロード|A|58|8|1|5|瞑想|高位死霊魔法|
|`iceWitch`|氷雪の魔女|A|92|7|3|4|瞑想|絶対零度|
|`magicGolem`|マジックゴーレム|B|76|5|1|2|鉄壁|魔導砲|
|`luna`|七瀬 月|S|150|5|4|3|注目・幻惑|独擅場|
|`meilin`|ミーリン|A|76|6|4|1|猛毒・二刀|百花毒蜜|
|`lucrezia`|ルクレシア|A|84|5|2|4|猛毒・瞑想|毒杯聖女|
|`melusine`|メリュジーヌ|S|120|7|3|2|猛毒・反撃|毒蛇王|
|`kobold`|コボルト|F|58|3|2|1|反撃|強撃|
|`mandragora`|マンドラゴラ|F|52|2|1|2|なし|足止め|
|`metalSpider`|メタルスパイダー|F|74|2|2|1|鉄壁|堅牢|
|`apprenticeSwordsman`|見習い剣士|F|70|3|1|1|なし|強撃|
|`apprenticeMage`|見習い魔術師|F|44|3|1|2|なし|火球|
|`foxCub`|子狐|F|50|2|3|1|なし|足止め|
|`yuito`|流離う結人|A|100|8|3|1|反撃・迎撃|斬鉄剣|
|`iori`|神影 伊織|B|62|4|2|3|反撃・迎撃・憤怒・奇跡|サイコキネシス|
|`kyudoGirl`|弓道少女|D|54|4|1|4|なし|狙撃|
|`trackGirl`|陸上少女|C|76|4|4|1|なし|強撃|
|`delinquent`|不良学生|D|86|5|2|1|なし|豪腕|
|`skeleton`|スケルトン|E|78|3|1|1|守護|強撃|
|`lizardman`|リザードマン|E|76|4|2|2|なし|強撃|
|`killerBee`|キラービー|E|44|2|2|1|飛行・猛毒|強撃|
|`mimic`|ミミック|E|84|3|1|1|挑発|足止め|
|`thief`|シーフ|E|56|4|3|1|なし|強撃|
|`nun`|修道女|E|60|2|1|2|鼓舞|祝福|
|`owl`|オウル|E|58|3|3|2|飛行|足止め|
|`highMage`|高位魔術師|B|68|6|1|4|瞑想|魔導砲|
|`kotone`|桜庭 琴音|A|82|5|2|3|注目・幻惑・音楽・軽音|轟音リフ|
|`shion`|月代 詩音|A|100|5|2|2|注目・反撃・憤怒・音楽・軽音|ディストーション|
|`kanade`|朝比奈 奏|A|112|10|0|1|指揮・拍動・音楽・軽音|インプロヴィゼーション|
|`mika`|黒咲 美歌|A|110|4|3|3|幻惑・音楽・魔性|魔性の歌姫|
|`teito`|皇城 帝人|B|94|6|3|1|指揮・鼓舞・反撃・帝王|帝王の号令|
|`rihito`|久世 理人|B|68|4|2|3|指揮・鼓舞・軍師|盤上掌握|
|`sho`|早瀬 翔|B|76|5|5|2|二刀・瞬発|電光石火|
|`shogiClubMember`|将棋部員|C|76|3|2|3|鼓舞|足止め|
|`libraryCommittee`|図書委員|C|76|3|2|3|瞑想|祝福|
|`ordinaryStudent`|普通の男子学生|C|84|4|3|1|反撃|不屈の一撃|
|`judoClubMember`|柔道部員|D|94|3|2|1|挑発・反撃・憤怒|豪腕|
|`soccerClubMember`|サッカー部員|D|70|3|4|2|なし|強撃|
|`baseballClubMember`|野球部員|D|76|3|2|2|反撃|狙撃|
|`celestia`|神聖の盾姫 セレスティア|S|168|5|2|1|守護・鉄壁・鼓舞・奇跡|絶対守護|
|`mireia`|鏡の盾姫 ミレイア|A|124|5|2|2|反撃・迎撃・重装甲|堅牢|
|`lynette`|侍女の盾姫 リネット|B|140|3|3|1|守護・鼓舞・幻惑・鉄壁|反撃開始|
|`calicoCat`|三毛猫|F|54|3|4|1|なし|足止め|
|`shibaDog`|柴犬|F|72|3|3|1|なし|強撃|
|`whiteRabbit`|白兎|E|58|3|4|1|なし|位置交換|
|`bat`|コウモリ|F|44|3|3|2|なし|狙撃|
|`farmer`|農夫|F|76|4|2|1|なし|豪腕|
|`villageGirl`|村娘|F|56|2|2|2|なし|祝福|
|`merchant`|行商人|E|66|3|2|2|なし|位置交換|
|`willOWisp`|迷い火|F|42|2|2|3|なし|火球|
|`ghost`|ゴースト|E|58|3|3|1|なし|足止め|
|`poisonMushroom`|毒キノコ|E|68|3|1|2|なし|毒胞子|
|`ogre`|オーガ|D|108|5|2|1|なし|豪腕|
|`chick`|ヒヨコ|F|46|2|3|1|なし|挑発|
|`squirrel`|リス|F|48|3|3|2|なし|狙撃|
|`hedgehog`|ハリネズミ|F|66|2|1|1|なし|堅牢|
|`mole`|モグラ|F|60|3|2|1|なし|位置交換|
|`duck`|アヒル|F|62|2|2|2|なし|足止め|
|`piglet`|子ブタ|F|70|3|2|1|なし|強撃|
|`hen`|母鶏|E|88|3|2|1|守護|仁王立ち|
|`boar`|イノシシ|E|82|4|3|1|なし|豪腕|
|`alpaca`|アルパカ|E|60|3|2|3|なし|狙撃|
|`kangaroo`|カンガルー|E|78|4|3|1|なし|強撃|
|`bakersDaughter`|パン屋の娘|F|52|2|2|2|なし|祝福|
|`woodcutter`|木こり|F|78|4|1|1|なし|豪腕|
|`fisher`|釣り人|F|58|3|1|3|なし|足止め|
|`laundryGirl`|洗濯娘|F|54|2|3|1|なし|位置交換|
|`postman`|郵便配達員|F|52|2|4|1|なし|位置交換|
|`drunkard`|酔っ払い|F|64|3|2|1|幻惑|挑発|
|`blacksmith`|鍛冶屋|E|86|4|1|1|なし|豪腕|
|`innkeeper`|宿屋の女将|E|82|3|2|1|なし|祝福|
|`bard`|吟遊詩人|E|60|2|2|3|なし|祝福|
|`dancer`|踊り子|E|56|3|3|2|なし|足止め|
|`candleBoy`|ロウソク小僧|F|52|2|1|3|なし|火球|
|`jarFrog`|ツボガエル|F|78|2|1|1|なし|堅牢|
|`cottonCloud`|わたあめ雲|F|40|2|2|2|なし|雷撃|
|`walkingCactus`|歩くサボテン|F|62|2|1|3|なし|狙撃|
|`ghostBroom`|おばけホウキ|F|48|2|3|1|なし|足止め|
|`pebble`|岩ころ|F|100|1|1|1|鉄壁・守護|堅牢|
|`gemHermitCrab`|宝石ヤドカリ|E|90|3|1|1|なし|護衛|
|`balloonFish`|バルーンフィッシュ|E|68|2|2|2|なし|挑発|
|`clockworkBeetle`|カラクリ甲虫|E|80|4|2|1|なし|強撃|
|`spellbook`|魔導書|E|48|3|2|3|なし|火球|
|`sparrow`|スズメ|F|42|2|4|1|群れ|位置交換|
|`tanuki`|タヌキ|F|68|3|2|1|擬死|挑発|
|`flyingSquirrel`|ムササビ|F|48|3|4|1|健脚|飛び蹴り|
|`firefly`|ホタル|F|36|2|2|3|援護|祝福|
|`pillBug`|ダンゴムシ|F|74|2|1|1|甲殻|堅牢|
|`katydid`|キリギリス|F|46|3|3|1|先制|足止め|
|`sikaDeer`|ニホンジカ|E|84|4|3|1|背水|捨て身|
|`kingfisher`|カワセミ|E|52|3|3|2|略奪|追い討ち|
|`rhinocerosBeetle`|カブトムシ|E|88|4|2|1|踏ん張り|豪腕|
|`stagBeetle`|オオクワガタ|E|76|4|2|1|下剋上|挟撃|
|`takoyakiVendor`|たこ焼き屋|F|72|3|2|1|援護|跳弾|
|`goldfishGirl`|金魚すくいの娘|F|48|2|3|1|軽業|引き寄せ|
|`ramuneVendor`|ラムネ売り|F|56|2|2|2|早熟|差し入れ|
|`maskVendor`|お面屋|F|58|3|2|2|幻惑|封印|
|`cottonCandyVendor`|綿あめ屋|F|60|2|2|2|健脚|煙幕|
|`hyottoko`|ひょっとこ|F|62|2|3|1|軽業|挑発|
|`fireworksMaker`|花火師|E|54|3|1|3|なし|大輪|
|`mikoshiBearer`|神輿の担ぎ手|E|92|4|2|1|結束|薙ぎ払い|
|`taikoDrummer`|和太鼓奏者|E|78|3|2|2|鼓舞|雷撃|
|`kaguraMaiden`|神楽巫女|E|58|3|2|3|なし|浄化|
|`lanternBoy`|提灯小僧|F|50|2|2|3|孤高|火球|
|`ghostSandals`|化け草履|F|54|2|4|1|軽業|挟撃|
|`karakasa`|からかさ|F|68|2|2|1|鉄壁|護衛|
|`candyApple`|りんご飴|F|44|3|2|2|根性|捨て身|
|`pinwheelSpirit`|風車の精|F|42|2|3|2|早熟|追い風|
|`origamiCrane`|折り鶴|F|38|2|4|1|飛行|救出|
|`daruma`|だるま|E|54|1|1|1|根性|不屈の一撃|
|`manekiNeko`|招き猫|E|66|3|2|2|なし|救出|
|`lionDancer`|獅子舞|E|86|4|2|1|結束|威嚇|
|`goldfishDragon`|金魚竜|E|60|2|2|2|下剋上|竜炎|
|`chronoa`|未来の死神 クロノア|S|108|6|3|2|未来視・終刻・飛行・奇跡|終末の選別|
|`bastet`|古の猫神 バステト|A|92|5|4|1|残像・時盗|砂の停滞|
|`estelle`|過去の継承者 エステル|B|78|4|3|3|追憶・瞑想・援護|時の巻き戻し|
|`springFlowerSeller`|春告げの花売り|F|44|2|3|2|人見知り|花吹雪|
|`seamstress`|仕立屋の針子|F|40|3|2|2|一途|糸通し|
|`clogCourier`|木靴の配達娘|F|36|1|6|1|おてんば|飛び蹴り|
|`pastryGirl`|焼き菓子屋の娘|F|54|2|2|1|倹約|おすそわけ|
|`ferryGirl`|渡し舟の船頭娘|F|66|3|2|1|道案内|位置交換|
|`tavernGirl`|酒場の看板娘|F|56|2|3|2|お調子者|投げキッス|
|`bellGirl`|時計塔の鐘つき娘|E|74|3|2|2|道案内|せーのっ！|
|`glassGirl`|硝子工房の娘|E|52|4|2|2|負けず嫌い|目くらまし|
|`flagGirl`|旗振りの楽団娘|E|62|3|3|2|鼓舞|全力応援|
|`cauldronCook`|大鍋の料理番|E|90|4|1|1|お守り|薙ぎ払い|
|`shieldPage`|小盾の従騎士|F|72|3|2|1|健気|まもり札|
|`starChartApprentice`|星図描きの見習い|F|38|2|2|3|人見知り|全力応援|
|`lanternScout`|ランタン斥候|F|46|2|4|1|道案内|目くらまし|
|`noviceSwordDancer`|駆け出しの剣舞士|F|50|3|3|1|負けず嫌い|すり抜け斬り|
|`treasureAppraiser`|宝箱の鑑定士|F|48|2|2|2|倹約|封印|
|`trumpetApprentice`|見習いラッパ手|F|52|2|3|2|お守り|せーのっ！|
|`meteorArcher`|流星の弓使い|E|52|3|2|3|お調子者|糸通し|
|`tinyHammerHero`|大槌のちび勇者|E|84|4|2|1|負けず嫌い|豪腕|
|`balloonExplorer`|風船の探検家|E|54|3|4|2|飛行|救出|
|`whiteWingWarder`|白羽の結界師|E|60|3|2|2|倹約|まもり札|
|`moonRabbitGirl`|月跳びの兎娘|F|40|2|4|1|おてんば|すり抜け斬り|
|`cloudSheepGirl`|綿雲の羊娘|F|68|2|2|1|道案内|おすそわけ|
|`nutSquirrelGirl`|木の実のリス娘|F|42|2|3|3|お調子者|跳弾|
|`pearlMermaid`|真珠の人魚|F|46|2|2|2|人見知り|投げキッス|
|`windChimeFoxGirl`|風鈴の狐娘|F|44|3|2|2|一途|まもり札|
|`hatterCatGirl`|帽子屋の猫娘|F|50|2|3|1|健気|目くらまし|
|`flowerCrownElf`|花冠の森エルフ|E|56|3|2|3|一途|花吹雪|
|`sandSeaWolfGirl`|砂海の狼娘|E|76|4|3|1|健気|せーのっ！|
|`stardustDevil`|星屑の小悪魔|E|58|3|3|2|倹約|投げキッス|
|`amberHornDragonGirl`|琥珀角の竜娘|E|88|4|2|1|お守り|すり抜け斬り|
|`courtMaid`|宮廷侍女|D|72|3|3|1|気品・道案内|救出|
|`rosePerfumer`|薔薇の香水師|D|62|3|2|3|気まぐれ|移り香|
|`winemaker`|ワイン醸造家|D|76|3|2|2|喝采|乾杯|
|`femaleCaptain`|港町の女船長|D|92|4|2|1|地の利・踏ん張り|引き寄せ|
|`whiteGloveButler`|白手袋の女執事|D|88|4|3|1|待ち伏せ|幕引き|
|`tavernDiva`|酒場の歌姫|D|68|3|2|2|喝采|全力応援|
|`silverKnight`|白銀の女騎士|C|110|5|2|1|孤高・鉄壁|一騎討ち|
|`redRoseLady`|紅薔薇の貴婦人|C|78|4|2|2|気品・余裕|狂い咲き|
|`palaceMage`|王宮魔術師|C|74|5|1|3|気品・移り気|残響|
|`maskedPhantomThief`|仮面の女怪盗|C|76|4|4|1|華麗・軽業|すり替え|
|`teahouseOwner`|茶屋の女将|D|82|3|2|2|社交家|乾杯|
|`scarletParasolArtist`|朱傘の旅芸人|D|70|3|3|2|華麗|花霞|
|`biwaPlayer`|琵琶の奏者|D|64|4|1|3|余裕|残響|
|`blackHairedSwordswoman`|黒髪の女剣客|D|86|5|2|1|待ち伏せ|一騎討ち|
|`jadeApothecary`|翡翠の薬師|D|72|3|2|2|猛毒|移り香|
|`foreignDancer`|異国の舞姫|D|70|3|4|2|移り気|花道|
|`snowCamelliaMaiden`|雪椿の巫女|C|82|4|2|3|気品・華麗|花霞|
|`hundredFlowerCourtesan`|百花の花魁|C|88|4|2|2|幻惑・気まぐれ|移り香|
|`goldenFanStrategist`|金扇の軍師|C|80|3|2|3|社交家・喝采|包囲令|
|`crimsonWarlord`|紅蓮の女武将|C|104|5|3|1|仇討ち・背水|一騎討ち|
|`whiteSnakeBeauty`|白蛇の美女|D|76|4|2|2|猛毒|狂い咲き|
|`blackPantherWarrior`|黒豹の女戦士|D|84|4|4|1|仇討ち|花道|
|`butterflyFairy`|蝶羽の妖精|D|60|3|4|2|飛行・華麗|花霞|
|`coralMermaid`|珊瑚の人魚|D|74|3|2|3|幻惑|引き寄せ|
|`darkElfBeauty`|褐色のダークエルフ|D|62|4|1|4|移り気|幕引き|
|`whiteWolfHunter`|白狼の狩人|D|76|3|3|2|待ち伏せ・援護|包囲令|
|`moonlightVampire`|月光の女吸血鬼|C|92|4|3|1|裂傷・余裕|狂い咲き|
|`fallenAngelDiva`|堕天使の歌姫|C|86|4|2|3|飛行・仇討ち|残響|
|`nineTailedFox`|九尾の妖狐|C|80|4|3|2|幻惑・気まぐれ|すり替え|
|`azureDragonPrincess`|蒼天の竜騎姫|C|100|5|3|1|飛行・待ち伏せ|花道|
|`abyssHimari`|花咲 ひまり|D|74|3|2|3|ヘルプ|乾杯|
|`abyssKoharu`|真白 こはる|D|76|4|3|1|本指名|ご延長|
|`abyssRino`|成瀬 りの|D|68|3|2|3|太客|シャンパンタワー|
|`abyssYumi`|七海 ゆみ|D|80|3|3|1|ボトルキープ|同伴出勤|
|`abyssMiku`|桃瀬 みく|C|78|4|3|2|名刺交換・移り気|席替え|
|`abyssMadoka`|白石 まどか|C|76|3|2|3|ヘルプ・援護|シャンパンコール|
|`abyssYui`|星川 ゆい|C|86|4|2|2|太客・余裕|ご延長|
|`abyssHina`|小鳥遊 ひな|B|82|4|3|2|本指名・太客・気品|包囲令|
|`abyssTsumugi`|天音 つむぎ|B|90|4|2|2|ボトルキープ・喝采・鼓舞|同伴出勤|
|`abyssKanon`|白咲 花音|A|88|4|3|3|本指名・ヘルプ・ボトルキープ・早熟|シャンパンコール|
|`abyssRuka`|夏目 ルカ|D|84|4|3|1|名刺交換|シャンパンタワー|
|`abyssAnna`|橘 アンナ|D|92|3|2|1|あしらい上手|場内指名|
|`abyssRena`|速水 レナ|D|70|3|4|1|ヘルプ|同伴出勤|
|`abyssEma`|藤崎 エマ|D|66|4|2|2|本指名|席替え|
|`abyssBeni`|紅林 ベニ|C|88|5|3|1|売れっ子・負けず嫌い|シャンパンタワー|
|`abyssNatsu`|日向 ナツ|C|80|4|3|2|名刺交換・おてんば|同伴出勤|
|`abyssJuri`|風間 ジュリ|C|94|4|2|1|ボトルキープ・地の利|ご延長|
|`abyssKaren`|不知火 カレン|B|76|5|4|1|本指名・一途|ご延長|
|`abyssSara`|城ヶ崎 サラ|B|108|4|2|1|あしらい上手・守護・名刺交換|場内指名|
|`abyssTsubaki`|紅月 椿|A|112|6|2|1|名刺交換・売れっ子・反撃・鉄壁|シャンパンタワー|
|`abyssShizuku`|月見 しずく|D|68|3|2|3|名刺交換|移り香|
|`abyssMari`|黒瀬 まり|D|74|4|2|2|売れっ子|投げキッス|
|`abyssIto`|如月 いと|D|78|3|3|2|ヘルプ|席替え|
|`abyssHonoka`|雨宮 ほのか|D|72|4|2|2|太客|お会計|
|`abyssRan`|一ノ瀬 蘭|C|78|4|2|3|本指名・名刺交換|場内指名|
|`abyssMio`|夜桜 澪|C|82|4|3|2|売れっ子・気まぐれ|狂い咲き|
|`abyssSae`|氷室 冴|C|86|4|2|2|あしらい上手・軽業|シャンパンコール|
|`abyssKaguraShion`|神楽 紫苑|B|80|4|2|3|名刺交換・魔性・援護|移り香|
|`abyssYukino`|九条 雪乃|B|88|5|2|2|ボトルキープ・余裕・太客|お会計|
|`abyssReika`|一条 麗華|S|96|4|3|3|売れっ子・魔性・あしらい上手・ボトルキープ|お会計|
|`lateGirl`|遅刻少女|F|46|3|3|1|遅刻常習犯|飛び蹴り|
|`sleepyGirl`|居眠り少女|F|58|2|2|1|瞑想|バトンパス|
|`homeClubMember`|帰宅部員|F|50|2|3|1|帰宅部|救出|
|`chatterGirl`|おしゃべり少女|F|42|2|2|3|伝言ゲーム|せーのっ！|
|`umbrellaGirl`|雨傘の少女|E|72|3|2|1|相合傘|まもり札|
|`failingStudent`|赤点常連|E|62|3|2|1|カンニング・追試|席替え|
|`afterSchoolGal`|放課後ギャル|E|60|3|3|2|放課後|集合写真|
|`windowHonorStudent`|窓際の優等生|D|66|4|1|3|予習|抜き打ちテスト|
|`sukeban`|スケバン|D|84|4|2|1|負けず嫌い|連帯責任|
|`classPresident`|学級委員長|C|86|4|2|2|早熟・鼓舞|持ち物検査|
|`tableTennisPlayer`|卓球部員|F|48|3|2|2|追試|跳弾|
|`sportsManager`|運動部マネージャー|F|50|2|3|2|相合傘|差し入れ|
|`rhythmicGymnast`|新体操部員|E|60|3|3|1|軽業|フォークダンス|
|`volleyballPlayer`|バレー部員|E|86|3|2|1|ブロック|豪腕|
|`relayRunner`|リレー選手|D|70|3|4|1|朝練・早熟|バトンパス|
|`tennisPlayer`|テニス部員|D|72|4|3|2|朝練|狙撃|
|`cheerClubMember`|チア部員|C|78|3|3|2|鼓舞・伝言ゲーム|全力応援|
|`kendoClubMember`|剣道部員|C|96|5|2|1|先制・反撃|一騎討ち|
|`basketballAce`|バスケ部エース|B|80|5|3|3|朝練・放課後|スリーポイント|
|`substituteKeeper`|助っ人キーパー|B|108|3|2|1|守護・ブロック・帰宅部|大掃除|
|`gardeningClubMember`|園芸部員|F|60|2|2|1|放課後|足止め|
|`artClubMember`|美術部員|F|44|3|2|2|人見知り|目くらまし|
|`photoClubMember`|写真部員|E|54|3|2|3|予習|集合写真|
|`broadcastCommittee`|放送委員|E|62|2|2|3|伝言ゲーム|校内放送|
|`cleaningCommittee`|美化委員|D|88|4|2|1|踏ん張り|大掃除|
|`dramaClubMember`|演劇部員|D|72|3|3|2|カンニング|廊下に立ってなさい！|
|`disciplineCommittee`|風紀委員|C|90|4|2|1|挑発・鉄壁|持ち物検査|
|`quizClubMember`|クイズ研究部員|C|76|4|2|3|早熟・追試|抜き打ちテスト|
|`windBandMember`|吹奏楽部員|B|82|4|2|3|音楽・援護・伝言ゲーム|校内放送|
|`studentCouncilMember`|生徒会役員|B|94|5|2|2|鼓舞・相合傘・反撃|連帯責任|
|`nephilia`|黄泉の術姫 ネフィリア|S|84|5|2|3|魂喰い・死者の女王・飛行・瞑想|黄泉の門|
|`meldy`|死癒のナース メルディ|A|88|6|3|2|死の診断・蘇生処置|終末の処方|
|`wraithSayo`|鎮魂の巫女 小夜|B|76|4|2|3|弔いの鈴・未練・早熟|霊魂の導き|
|`shellHatchling`|殻かぶりの幼竜|F|46|4|1|1|変貌|急降下|
|`copperScaleDrake`|銅鱗の小竜|E|78|3|2|1|重ね鱗|鉄尾|
|`sailWingDragon`|帆翼竜|D|70|3|2|2|滑空・飛行|翼の祝福|
|`whistleDragon`|呼び笛竜|C|82|4|3|1|飛び火・早熟|共鳴|
|`cliffClawDragon`|鉤爪の崖竜|C|88|5|2|1|狩猟本能・反撃|吸い込み|
|`dragonGatekeeper`|竜人の門番|B|112|4|2|1|巣守り・踏ん張り・早熟|帰巣|
|`thunderHornWyvern`|雷角の飛竜|B|82|5|3|2|蓄熱・飛行|雷鎖|
|`frostCrownDragon`|霜冠の白竜|A|116|6|2|2|脱皮・飛行・鉄壁|咆哮|
|`meteoricIronDragon`|隕鉄竜|A|110|7|2|1|威圧・鉄壁・踏ん張り|流星群|
|`crimsonAncientDragon`|紅蓮の古竜|S|146|9|2|2|逆鱗・飛行・反撃|灼熱の息吹|
|`cloudWhelp`|綿雲の仔龍|F|48|2|3|2|脱皮|翼の祝福|
|`bellDragon`|小鈴龍|E|60|3|2|3|逆鱗|共鳴|
|`waterfallAzureDragon`|滝登りの蒼龍|D|74|4|3|1|滑空|急降下|
|`millstoneDragon`|石臼龍|C|108|5|1|1|威圧・甲殻|鉄尾|
|`whirlpoolDragon`|渦潮龍|C|90|4|2|1|飛び火|吸い込み|
|`oniMaskDragon`|鬼面龍|B|84|6|3|1|狩猟本能|咆哮|
|`goldenRingDragon`|金環龍|B|106|4|2|2|重ね鱗・反撃|帰巣|
|`sakuraDragonPrincess`|桜霞の竜姫|A|80|7|2|3|変貌・早熟・飛行|流星群|
|`sunWheelDragon`|日輪龍|A|92|7|2|3|蓄熱・瞑想|灼熱の息吹|
|`heavenDrumThunderDragon`|天鼓の雷龍|S|124|7|2|3|巣守り・鼓舞・援護|雷鎖|
|`glassWingDragon`|硝子羽の透竜|E|54|3|3|2|狩猟本能・飛行|翼の祝福|
|`magnetiteDragon`|磁鉄竜|D|88|3|2|1|威圧・踏ん張り|吸い込み|
|`crystalTailDragon`|水晶尾竜|D|78|4|3|1|飛び火|鉄尾|
|`starReadingDragonkin`|星読みの竜人|C|76|4|2|3|巣守り・瞑想|共鳴|
|`moltedDragon`|抜け殻竜|C|98|4|2|1|脱皮・根性|帰巣|
|`boringDragon`|穿孔竜|B|94|6|1|3|重ね鱗・踏ん張り|灼熱の息吹|
|`twinMirrorDragon`|双頭の鏡竜|B|80|4|2|1|変貌・二刀|雷鎖|
|`eclipseDragon`|月蝕竜|B|78|5|3|2|逆鱗・飛行|急降下|
|`deepSeaLanternDragon`|深海の灯竜|A|96|6|2|2|滑空・残像|咆哮|
|`starDevourerDragon`|星喰竜|S|96|8|1|4|蓄熱・追憶・根性|流星群|
|`youngTatsuya`|あの頃の達也|S|92|6|4|1|二刀・キャバ嬢キラー|あの頃の達也|
|`luciana`|ルチアナ|S|96|6|3|3|ラッキースタート・ダブルダイス・早熟・奇跡|ハイロー|
|`rose`|ロゼ|A|88|5|3|2|イカサマの手・必勝の賭け|運命の天秤|
|`milly`|ミリィ|B|76|4|3|2|ラストチャンス・一攫千金・援護|ジャックポット|
|`archeterna`|始祖の吸血姫 アルシェテルナ|S|65|1|6|3|吸血（専用PAS-00132）・始祖・飛行|始祖たる所以|
|`lucia`|ルシア|A|80|5|4|1|裂傷・飛行・二刀|血華乱舞|
|`mirua`|ミルア|A|70|4|3|2|裂傷・飛行・反撃|紅霧|
|`valeria`|ヴァレリア|S|100|4|2|2|失血・女王・挑発・反撃・鉄壁|血漿の鏡|

耐久型7種と旧奇襲型7種（個別割当は廃止）は通常ランク抽選・同ランク内均等・捕獲／勝利後獲得抽選・図鑑・成長・覚醒・ランクアップ合成・編成・手駒管理の共通対象。ランク率・敵数・敵Lv・覚醒率・成長式・獲得率・報酬・進行中の敵軍は維持し、確定出現・新規付与なし。No.00009～00015は順にkirin/BST-0003、fenrir/BST-0004、dullahan/UND-0001、kunoichi/HUM-0004、wyvern/DRG-0001、bandit/HUM-0005、wolf/BST-0005、全員通常属性・非NAMED。UND不死族・DRG竜族は管理分類のみで、種族補正・シナジーなし。既存ドラゴンの分類・性能は変えない。

No.00002～00008の正式28WebP・命4素材・女神像3素材を維持し、旧奇襲型7種（個別割当は廃止）の正式4素材28WebPを追加。Attackはフェンリルv05・デュラハンv02・くノ一v02・ワイバーンv03、他3種v01。全28原本を登録ハッシュ照合して無変更保持、既存変換で透過・縦横比を維持したWebP派生のみ作成。公開パス・ハッシュ・描画基準は [VER043_ARCHIVE_HANDOFF.md](VER043_ARCHIVE_HANDOFF.md) と assets/characters/ver043-manifest.json。原本リンク・IDは公開しない。



### 学園組9体・帝王／軍師／瞬発（VER.064／Issue #71）

No.00061〜00069／HUM-0026〜0034の学園組9体を正式追加。全員人間HUM、B3体（皇城 帝人・久世 理人・早瀬 翔）はNAMED、C/D6体は通常属性。Lv1／★1の性能・割当は上表。既存64非王＋9体＝73非王種類、王4形態はking同一個体として別管理。初期選択・通常敵・獲得／捕獲・編成・NAMED重複禁止・成長／覚醒・図鑑／SHOWCASE／詳細・保存へ共通マスターから接続。既存ランク解禁・出現率・敵数・育成式・獲得率は維持し、既存所有への強制付与は行わない。063の出血・吸血・乱舞・母神の加護・支援コンボ・正式作品名・既存素材と保存は維持する。

帝王emperor／PAS-00028・BUF-00015は自軍各完了フェーズ終了時、盤上生存所持者がそのフェーズに自発移動していなければ成長後ATK固定＋1。本人が行動しないフェーズも対象。確定した通常移動と本人が発動した自身を含む位置交換だけを自発移動とし、他者による交換・押出・仮移動・取消は数えない。移動フェーズ番号emperorMovedTurnと完了時計emperorClockを保存、同じ完了時計では再加算しない。戦闘中累積・無上限、成長後・割合補正前へ固定加算する。

軍師strategist／PAS-00029・BUF-00016は同陣営の支援参加駒1体の実発動解決後、同陣営盤上生存軍師全員の成長後ATK固定＋1。自身の支援も対象。最初の支援Hit実行で参加確定し、回避・0でも対象、未実行・射程外・スキップは不発。二刀・乱舞のHit数によらず1参加1加算。現在の支援と割込反応が解決してフレームを閉じてから加算し、その支援の途中Hitの基礎値・倍率は変更しない。次の攻撃から有効、063の参加番号・倍率は維持。主攻撃・反撃・見切・必殺・毒／出血・反射・魅了自傷からは発動しない。

帝王・軍師の固定ATK加算と帝王の号令は戦闘中保存再開で保持し、描画・予測・再読込では再加算しない。受け手の捕獲・所属変更・合体等の消滅・階層突破・戦闘終了で解除し、Lv／EXP等の永久成長へ加算しない。

瞬発quickness／PAS-00030は常時回避率50%、既存回避補正と加算し最大100%。被攻撃Hitごと既存回避抽選へ統合し、回避扱いとする。既存の回避特性の発動・消費規則を維持、女王・奇跡のダメージ無効とは別。毒・出血・反射・魅了自傷等の回避不可効果は対象外。

- 帝王の号令imperialOrder／SKL-00046・BUF-00017：非攻撃。発動時の自身以外の盤上生存味方全員（王含む）へATK＋10%。祝福等と同じ割合項へ加算し、最後にfloor、戦闘中累積・無上限。後出撃へ遡及せず、術者だけの離脱では解除しない。受け手の捕獲・所属変更・消滅・階層突破・終戦で解除。既存の全体プレビュー→発動確認を使用。
- 盤上掌握boardControl／SKL-00047・BUF-00018：非攻撃、距離無制限の生存盤上味方2体を選択（別個体、王・術者可）。2体の位置を経路無視で同時交換し、交換した両方へ次の敵軍1完了ターン中のダメージ無効を付与。術者が足止め中なら術者自身を対象にできず、他者2体の交換は可能。他者に交換される足止め駒は対象可。光る2体を選択、再タップで解除・3体目選択で2体目を変更、盤内ボタン「発動」で確定する。選択中はHP・位置・ゲージ・手番を変更せず、回転でも選択を保持。確定時の位置・ゲージ・期限を既存の行動保存へまとめ、再開で再実行しない。
- 盤上掌握の無敵はboardControlWard（受け手side・敵軍expiresSide・完了期限expiresAt）で管理。発動した自軍ターン中は未発効、次の敵軍ターン開始から、全反応・状態ダメージ処理を含む敵軍完了まで有効。通常／支援／反撃／見切／必殺／毒／出血／反射／自傷等の実HP減少を0とする。回避・軽減・肩代わり不可の反射にも優先。回避ではなく0ダメージHitとして注目・被弾ゲージを維持し、回避消費は発生させない。実HP減少が必要な付与・吸血・反撃・反射等は発動しない。非攻撃の状態付与と状態期限の進行・解除は妨げず、状態無効・浄化は追加しない。重複せず再付与は期限更新。受け手の捕獲・所属変更・消滅・階層突破・終戦で解除、術者だけの離脱では解除しない。
- 電光石火lightningFlash／SKL-00048：距離3以内の合法敵単体へ発動時実効ATK150%固定×2Hit、各Hit切捨て・正の攻撃最低1。支援・二刀追加なし。既存挑発／注目・守護・回避・軽減・反撃・停止条件を共用。

3新必殺はゲージ5・合法確定時1行動・再充填可、取消・不成立は無消費。C/D6体の特性・必殺は既存ID・既存効果を再利用する。敵AIは合法な味方2体組合せと危険・交換位置を評価して盤上掌握を使用し、号令は受け手の強化、電光石火は既存の攻撃予測を共用。予測は戦闘コピーへ同じ処理を適用し、実状態・実乱数・実保存を変更しない。固定ATK・号令割合・無敵の待機／有効状態は既存ステータスへ表示する。

9体×Art／Piece／Face／Attackの正式36PNGを登録リンク・原本ハッシュと照合して無変更保持、既存等比縮小WebP派生だけを公開。00066 Attack v02、00067 Attack v03、00067〜69 Face v02、他派生v01を正式採用登録と照合する。Piece／Art／Face／Attackを独立参照し、既存Piece可視矩形・Art／Attack可視矩形・台座・棚・装飾・レスポンシブを維持。公開36パス・容量・寸法・SHA256・採用版はdocs/VER064_ASSET_MANIFEST.json、一覧はdocs/VER064_ARCHIVE_HANDOFF.md。新3技は正式Attackと既存共通7FX・演出設定／スキップを流用、SEなし。HOME名は「セカソコ！VER.070」、保存版v0.0.70。

### アルシェテルナの現行再調整（VER.087.1／Issue #99）

087完成8f91500／v0.0.87を継承し、BL-00161／TASK-00415、archive TASK-00414の正式採用5点に従ってNo.00070だけを更新。廃案BL-00158／Issue #93は実装しない。敵味方・敵KING・捕獲後とも本人基準で共通。HP65／ATK1／MOV6／RNG3を維持。特性は専用吸血・始祖・飛行と共通支援、旧裂傷・反撃・血気乱舞の独立割当は解除。画像・育成式・ID・KING倍率・084.1のKING候補／敵総数／HUD補正を維持。現行効果全文は吸血族の段落に記載。

現行のNo.00070は敵出血合計Sによる回復・旧50%抽選・攻撃時の旧乱舞を使わない。各Hit直前のHP減少割合による固有回避（上限70%）、回避ごとのATK固定＋1／全敵出血＋1／ゲージ＋1、非回避時の80%反撃と、必殺の独立70%継続／直接撃破吸収を使う。回避時のHP回復はなく、累計出血Bは他キャラと共通の戦闘記録として保持する。

bleedTotal076に、両軍で実際に新規付与された出血stack数を全付与元・全被付与者共通で加算する。＋2は2、本人不在中も記録し、期限更新だけ・継続ダメージ・再読込では加算しない。解除・消失・撃破・捕獲・必殺使用でも減らさず、次の戦闘準備時に0へ戻す。旧保存に項目がない場合だけ、両軍の生存盤上に現存する出血合計で一度初期化し、以後は0も保存値として保持する。

旧保存のHP／ATK加算・成立済み生贄・所有／Lv／EXP／覚醒／進行・保存キーを保持。付与・フェーズ抽選・強化・回復・Bを確定した同じ戦闘状態として保存し、再開で再抽選・再付与・再加算しない。予測・AIは同じコピー解決と固定乱数を使い、本戦の状態・乱数・保存を進めない。ステータスと技説明でSとB、確率／倍率と既得加算を区別し、必殺は既存Art／Attackと共通魔法cannon・通常／高速／OFF・スキップへ接続する。WD・図鑑・販売機能は今回追加しない。

### あの頃の達也・賭博族とクリティカル（VER.075／Issue #82）

VER.074完成版e4a88edを継承。TASK347のGO、TASK320／321・300／323の正式採用・登録成果と処理補足に従い4人を一括実装。悪魔・水棲族は対象外。以下は確定済みの現行性能。


Lv.1・★1、全員NAMED、共通《支援》あり。同一キャラの編成・出撃制限は既存NAMED規則に従い、別人の同時編成は可。既存の時空族を維持し、新種族GAMを追加。

|No.|種族別No.|名称|ランク|HP / ATK / MOV / RNG|必殺|特性（支援以外）|
|---|---|---|---|---|---|---|
|00304|TIM-0004|あの頃の達也|S|92 / 6 / 4 / 1|SKL-00122 あの頃の達也|二刀・キャバ嬢キラー|
|00305|GAM-0001|ルチアナ|S|96 / 6 / 3 / 3|SKL-00123 ハイロー|ラッキースタート・ダブルダイス・早熟・奇跡|
|00306|GAM-0002|ロゼ|A|88 / 5 / 3 / 2|SKL-00124 運命の天秤|イカサマの手・必勝の賭け|
|00307|GAM-0003|ミリィ|B|76 / 4 / 3 / 2|SKL-00125 ジャックポット|ラストチャンス・一攫千金・援護|

- 達也は金龍刺繍・赤帯の正式版（TASK-00320・00321）。Art v02、Piece・Face・Attack v01。賭博族は3人とも4種すべてv01（TASK-00300・00323）。正式No.・素材区分・PNGのRGBA・原本SHA-256を照合し、原本を無変更保持。新16点だけ等比透過WebP（quality82／method4）へ変換、試作・比較は使用しない。
- 敵味方共通。既存のランク・対象条件に従い、初期選択・敵出現・捕獲・再出撃・獲得・育成・編成・図鑑・SHOWCASE・ステータスと必殺演出に接続。非王303→307種類。

### 00304 あの頃の達也

- PAS-00008《二刀》で通常・支援各2Hit。必殺は技固有の2Hit。二刀の追加なし。
- PAS-00109《キャバ嬢キラー》はキャバ嬢への与ダメージ2倍。所属名簿で判定（CLUB LILY 00211〜00220、ROUGE 00221〜00230、NOIR 00231〜00240、現行計30人）。所持技や種族だけで判定しない。本人が通常・支援・必殺でキャバ嬢を1人撃破するごとに自身のHPを5%回復。同一撃破で重複回復なし。
- SKL-00122《あの頃の達也》は上下左右に隣接する敵1体。発動時実効ATK100%×2Hitと割込反応の解決 → 自身のHP5%消費 → 該当撃破の回復 → 自身のATK＋20%。HP消費・回復とも最大HPの5%を切り捨て。消費は最低HP1、回復は最大HPまで。両Hitを回避されても消費と強化は発生。反撃で撃破された本人を復活させない。
- ATK強化は今回の2Hitには乗らず次の攻撃から適用。戦闘中、使用ごとに20ポイント加算、累積上限なし。既存の割合補正・端数処理と戦闘限定強化の解除規則を共用。基礎ATK6・他補正なしで使用0/1/2/3/5/10回後のATKは6/7/8/9/12/18。

### 賭博族共通

通常攻撃（移動後の通常攻撃を含む）・支援攻撃のクリティカルは基本25%、上限100%、発生時ダメージ200%（ロゼのみ250%）。支援コンボ倍率とは乗算。賭博族以外には《運命の天秤》の対象となる攻撃に限って適用。確定と自然発生を重ねない。必殺は以下の技別抽選と倍率を用い、通常クリティカル倍率を追加しない。確定クリティカルでも既存の回避・守護・軽減・無効を維持。

### 00305 ルチアナ

- PAS-00110《ラッキースタート》は戦闘開始から自軍第3ターン終了まで＋25ポイント。捕獲・再出撃で期間をリセットしない。
- PAS-00111《ダブルダイス》は通常・支援・SKL-00123《ハイロー》でそれぞれ独立2回抽選し、片方以上成功なら成立。開幕50%×2回の実効成功率75%、以後25%×2回で43.75%。
- 《ハイロー》は距離3以内の敵1体へ1回攻撃。成功ならATK600%、外れならATK100%。両方成功しても1回。

### 00306 ロゼ

- PAS-00112《イカサマの手》は各攻撃直前、肩代わり前の元対象の通常必殺ゲージを被弾加算前に参照。0・2・4なら100%、1・3・5なら基本25%。保管ゲージを含めない。PAS-00113《必勝の賭け》で本人のクリティカル倍率は250%。
- SKL-00124《運命の天秤》／DEB-00013 は距離3以内の敵1体を指定。直接ダメージなし。発動行動を除き、次の自軍1行動の支援を含む解決終了まで、味方全員が指定敵へ行う通常・支援だけを確定クリティカル化。守護時も元対象で判定。別の敵・必殺・反撃には広げない。次の自軍行動が移動や待機でも終了。再付与は期限更新のみ。解除は同種の対象指定効果の既存規則を共用。
- 例：指定したキャバ嬢を達也が通常・支援で攻撃すると、キラー2倍×クリティカル2倍＝4倍。支援コンボは別に乗算。

### 00307 ミリィ

- PAS-00114《ラストチャンス》は通常・支援の各Hitでクリティカル抽選に失敗したらチップ＋1、上限3枚。回避時は獲得なし。成功時は維持。捕獲・所属変更・戦闘終了でリセット。
- PAS-00115《一攫千金》はチップ1枚につき＋20ポイント。0/1/2/3枚で25/45/65/85%。
- SKL-00125《ジャックポット》は距離3以内の敵1体。0枚でも発動可。発動確定時に消費直前の成功率を固定して全消費し、同率で最大3回抽選。成功ごとにATK200%→300%→500%を順次攻撃。初回失敗はATK100%の1撃で終了。2回目以降の失敗は追加攻撃なしで終了。3連続成功は合計ATK1000%。抽選と各攻撃の回避は別判定。対象撃破で後続終了。必殺でチップは増やさない。


4必殺は既存ゲージ5・1行動・攻撃時の実効ATK固定、取消／不成立は無消費。Hitの合法性・実受け手・割込反応・離脱・王決着・捕獲・EXP・丸めを共用。キャバ嬢キラーは正式No.00211〜00240とLILY／ROUGE／NOIR所属を持つ共通MASTER名簿から判定し、反撃や他者の撃破では回復しない。天秤の発動時はcompletedTurns＋2を自軍期限に保存し、発動行動の完了を除く次の自軍1行動の支援・状態解決まで有効。既存の対象指定効果と同じく術者／対象の離脱・捕獲・所属変更・戦闘終了で解除する。

達也の累積ATKとチップ、天秤の出典・元対象・期限は戦闘保存・再開で維持し、捕獲・所属変更・終戦時に解除。開幕補正は戦闘の陣営完了時計で判定し、捕獲・再出撃で延長しない。予測／AIは同じ戦闘コピーと固定乱数を用い、本戦の乱数・状態・保存を消費しない。不確定クリティカル・ハイロー・ジャックポットはランダム予測として示し、確定撃破を誤表示しない。ステータスに率・倍率・開幕残り・チップ・ATK累積、天秤の対象と残りを表示し、ログと攻撃イベントにクリティカルを記録する。

4独立ロールと可視矩形・接地、既存7演出分類・通常／高速／OFF・スキップを共用。公開16パスはdocs/VER075_ARCHIVE_HANDOFF.md、版・寸法・容量・原本／派生SHA-256はdocs/VER075_ASSET_MANIFEST.json。既存画像・台座・黄金装飾・HOMEの構図／再測定・アイコン図柄・URLを維持。通常・NAMED・ランク解禁／重み・既存所有／育成／保存キーに変更なし。

単一HTMLの容量制限に対応し、075は搬送符号だけ125文字へ変更。HTMLで置換されるNUL・CRとscript開始の<を使わず、元HTML・全画像を標準gzip復元する。実際のHTMLパーサ経由で起動・16画像decode、ビルドで全復元内容・ブートストラップ一致を確認。旧タグのHTMLと既存画像は不変。生成アーカイブは.gitattributesで-diff／-textとし、改行変換や意味のない圧縮データの空白差分を避け、npm run checkで内容を検証する。

### ドラゴン30体・汎用必殺／特性・共用SVG（VER.073／Issue #80）

TASK322の正式GOと、TASK301〜315の採用・保存・archive登録、TASK261〜263の4場面×縦横8見本・共用SVG/CSSを前提に一括実装。No.00274〜00303／DRG-0006〜0035は全員通常属性・非NAMED、Lv1／★1・共通支援。F2/E3/D4/C6/B7/A5/S3、既存DRG5体と合わせ35体。上表の基礎値・割当を使用し、旧HP／ATK補正や種族補正は追加しない。初期選択・敵抽選・Rank報酬・獲得・所有／編成・成長／覚醒／合成・図鑑／SHOWCASEへ共通MASTERから接続する。達也00304・賭博師等の後続登録は今回含めない。

正式120PNG原本を無変更保持。新120点だけ等比透過WebP（quality82／method4）へ最適化し、既存素材は変更しない。00289／290 Artと00288／290／292／293 Attackはv02、他114点v01。独立Piece／Art／Face／Attack、可視矩形・接地・通常／高速／OFF・スキップと共通7演出を維持。公開パス・寸法・容量・SHA256・採用版はdocs/VER073_ASSET_MANIFEST.json、一覧はdocs/VER073_ARCHIVE_HANDOFF.md。

以下の10必殺・10特性と処理補足20件を正式採用どおり共通合法性・実行・反応・予測・AIへ統合する。必殺は既存ゲージ5・1行動、不成立／取消は無消費。攻撃の実受け手・回避・軽減・王決着・反応制限は共通解決を使用する。

|ID／実装キー|名称|確定効果・処理補足|
|---|---|---|
|SKL-00112／scorchingBreath|灼熱の息吹|上下左右の1方向、盤端まで。直線上を予告し、次の自軍ターン開始時にそのマスにいる敵全員へ各ATK350%。 敵がいる方向を選択。予告マスと威力は発動時に固定し双方に表示。術者の移動・捕獲・時間停止・決着で中止。発射時に敵がいなくても消費分は戻らない。発射自体は行動を消費しない。|
|SKL-00113／dive|急降下|距離3以内の空きマス。駒を飛び越えて着地し、着地点の周囲8マスの敵全員へ各ATK150%。 着地点の周囲に攻撃可能な敵が必要。足止め中は使えない。自力移動として扱い、待ち伏せは攻撃解決後。|
|SKL-00114／ironTail|鉄尾|上下左右に隣接する敵1体。ATK250%。敵の真後ろが盤外または他の駒で塞がっていればATK450%。 術者から敵へ進んだ先の1マスを発動時に確認。敵味方どちらの駒も壁になる。移動・押し出しは発生しない。|
|SKL-00115／lightningChain|雷鎖|距離3以内の敵1体を起点。起点にATK250%。そこから上下左右につながる他の敵全員へ各ATK100%。 敵の連なりを発動時に固定。斜め・味方・空きマスでは途切れる。分岐しても元対象ごとに1回。起点を倒しても連鎖する。|
|SKL-00116／meteorSwarm|流星群|自身から距離3以内の敵。範囲内の敵から毎回1体を無作為に選び、ATK90%の攻撃を5回。 同じ敵の再選可。各回の生存・所属・対象可否を再確認し、候補なしで終了。1体なら最大計450%。プレビューや取消で乱数を進めない。|
|SKL-00117／inhalation|吸い込み|自身から上下左右の直線上、距離3以内。各方向で最も手前の敵を、自分の隣まで一斉に引き寄せる。最大4体。 各方向で最初の駒だけを見る。味方、王、踏ん張り持ち、既に隣接中の駒の奥には届かない。1体以上が移動可能なときだけ発動。ダメージなし。|
|SKL-00118／roar|咆哮|距離2以内の敵全員。次の自軍3ターンの間、対象の反撃・見切・待ち伏せを封じる。 対象を発動時に固定。通常攻撃・支援・回避そのものは止めない。重複は期限更新。捕獲・所属変更・戦闘終了で解除。|
|SKL-00119／wingBlessing|翼の祝福|自分を含む盤上の味方全員。次の自軍3ターンの間、味方が《飛行》を得る。 付与時の盤上のみ。既存の飛行は維持。着地・足止め・MOVは現行通り。再付与は期限更新。捕獲・所属変更・戦闘終了で解除。|
|SKL-00120／resonance|共鳴|自身以外の味方1体と、その味方と同種族の味方全員。選んだ種族の味方全員の必殺ゲージを＋2。術者は含まない。 盤上のみ。選択した本人も含めて各1回。MAX5まで。増加できる味方が必要。余剰分は保管しない。|
|SKL-00121／homing|帰巣|自軍の王に上下左右で隣接する空きマス。距離を問わず指定マスへ移動し、敵軍2ターンの間、王へのダメージを肩代わり。 移動元は選択不可。足止め中は使用不可。王と隣接中だけ《護衛》と同じ処理。王の移動に追従しない。再隣接で残り時間内は再開。|
|PAS-00099／reverseScale|逆鱗|味方の王が敵の攻撃でHPを失った時。自身の次の通常攻撃ダメージ＋100%。重複不可。 肩代わりで王のHPが減らなければ発動しない。通常攻撃1回の全Hitが対象。支援・反撃・必殺では消費しない。捕獲・所属変更・戦闘終了で解除。|
|PAS-00100／layeredScales|重ね鱗|同じ1行動中、2Hit目以降の被弾。自分が受ける攻撃ダメージを50%軽減。 実際の受け手ごとに命中数を数える。支援・連撃を合算。回避は数えず、命中して0ダメージは数える。既存軽減と加算、最大100%。|
|PAS-00101／heatStorage|蓄熱|自分で待機した時。次の攻撃系必殺のダメージ＋50%。重複不可。 通常攻撃や補助必殺では消えない。攻撃系必殺1回の全対象・全Hitに適用。予告技は発動時に確定して消費。捕獲・所属変更・戦闘終了で解除。|
|PAS-00102／gliding|滑空|縦または横の一直線を自力移動する時。移動可能な距離が＋2。 通常移動と移動後に通常攻撃する場合の移動部分が対象。直線の経路上に駒があれば通常の通行規則に従う。曲がる経路・必殺・強制移動には加算しない。|
|PAS-00103／intimidation|威圧|自分の上下左右に隣接している敵。隣接中の敵は支援攻撃に参加できない。 敵の通常攻撃や反撃は変えない。支援参加直前に再判定し、離れれば解除。複数の所持者が隣接しても効果は同じ。|
|PAS-00104／splashFire|飛び火|上下左右に隣接した敵への通常攻撃で、その敵のHPを減らした時。対象の真後ろの敵1体にもATK75%の追加攻撃。 通常攻撃1回につき1回。元対象への初回実ダメージで成立。背後の位置は攻撃開始時に固定。支援・飛び火を追加誘発しない。|
|PAS-00105／huntingInstinct|狩猟本能|攻撃対象の周囲8マスに対象側の味方がいない時。その敵への通常攻撃・支援攻撃ダメージ＋50%。 元対象と同じ陣営の王も仲間に数える。肩代わり判定前に確認。距離を問わず、孤立した相手を狙う。|
|PAS-00106／shedding|脱皮|自軍ターン開始時。自身の毒・出血・魅了を各1スタックずつ減らす。 盤上の生存者だけ。残り期間は延長しない。HP回復・既に発生したダメージの取消なし。|
|PAS-00107／metamorphosis|変貌|戦闘中、自身が初めて必殺を発動した後。戦闘中、ATK＋30%・MOV＋1。1戦闘1回。 最初の必殺そのものには加算しない。捕獲・所属変更で補正を解除しても、同じ戦闘で発動権は復活しない。|
|PAS-00108／nestGuard|巣守り|味方の王に自分が上下左右で隣接中。自分と王の被ダメージを25%軽減。同名効果は重複しない。 実際の受け手で各Hitを判定。王の肩代わり時にも二重適用しない。他の軽減と加算、最大100%。|

灼熱の息吹は同一戦闘・術者IDと所属、発動元・予告マス・発動時威力・発射時計を保存。描画／予測／読込では発射せず次の自軍開始で1回だけ解決、移動・捕獲・所属変更・時間停止・終戦で取消。発射は再行動・再ゲージ消費なし。王撃破・反応による術者離脱で後続処理を止める。重ね鱗の命中数は1行動の実受け手ごとで、支援・反応を含み自動予告発射は別枠へリセット。帰巣は既存護衛を共用し、咆哮は反撃・見切・待ち伏せだけを封じ、通常／支援／回避は維持する。

咆哮・翼の祝福は発動時対象を次の自軍3完了まで、帰巣は敵軍2完了まで保存。逆鱗・蓄熱・変貌等の有効／消費と予告は既存保存へ追加し、既存所有ID・Lv・EXP・★・HP・ゲージ・進行・設定・保存キーと旧移行を維持。変貌の一度きり履歴は捕獲後も同一戦闘内で再解放しない。捕獲手駒の状態詳細は盤上駒が不在でも例外なく表示し、既存手駒の選択・再出撃を維持する。

4対象場面（戦闘中の特性／状態、育成素材選択、捕獲通知、既知未画像キャラの代替）へ採用共用SVGをsrc/ui-icons.jsとして実装。完成見本PNGは参照だけ、独立画像追加0点。24角原図を共用し、盤上左2／上1・図柄12／バッジ16／間隔1、詳細11・ログ13・ダメージ16、反撃開始紋章最大180。バッジはHPへ重ねず折返し／クリップ、捕獲Face40・通知幅縦178／横245・長名省略と全文title、育成名＋個体ID・行高48以上、保護と永久獲得を別表示。既知の画像欠損は駒影58%、未遭遇は姿と名前を隠す。旧絵文字の表示経路は共用アイコンへ置換し、★等の文字記号は維持。盤面・台座・黄金装飾・HUD・HOME／仮ガイドの採用済み構成と操作領域を変更しない。

通常版はVER.085から軽量起動HTML・全依存ファイルのmanifest・オフライン用sw.jsと内容ハッシュ別runtimeに分離する。全正式画像のバイト列・画質・ゲーム内容を保持し、初回一括保存後は外部通信なしで起動する。PC保存版だけ同じソース・素材を内包した単一HTMLへ生成し、既存gzip／125文字搬送形式と標準DecompressionStreamを共用する。PC版はGit管理外でGitHub Releasesへ版別保存し、Git管理ファイルの100MiB制限と既存CIケース数／判定／外部通信検査は維持する。実機Safari／ホーム画面は未確認。

### 学園女子30人・屍霊族3人（VER.072／Issue #79）

VER.071公開・正本同期完成版7d30085を継承し、TASK270〜284・286〜291の登録成果とTASK295の一括GOに基づいて33人・132素材・新13必殺／16特性を実装。00241〜00270／HUM-0128〜0157は人間・通常属性・非NAMED、制服・日常／運動部／文化部・委員会各10人、F8/E7/D6/C5/B4。00271〜00273は天・地・人の順に黄泉の術姫 ネフィリアnephilia／WRA-0001・S、死癒のナース メルディmeldy／WRA-0002・A、鎮魂の巫女 小夜wraithSayo／WRA-0003・B。全員Lv1／★1・共通支援。屍霊族WRAはNAMEDで既存UNDと区別し、追加種族補正なし。

上表の基礎値をそのまま使用し旧HP／ATK補正を再適用しない。初期選択・通常敵・ランク報酬・獲得抽選・編成／再出撃・育成／覚醒／合成・図鑑／SHOWCASEは既存の動的マスターへ接続。既存所有、ID、HP、進行、編成、図鑑、設定と従来版移行を維持し、新規無料配布・再抽選を行わない。

正式132PNG原本を無変更で保持し、既存の透過等比WebP、独立Piece／Art／Face／Attack、可視矩形と共通演出分類で実装。00241〜00272はv01（メルディArt／Attackは既採用旧作原本）、00273小夜は全4点v02。公開パスとSHA256は [archive連携](VER072_ARCHIVE_HANDOFF.md)・[キャラクター素材](VER072_ASSET_MANIFEST.json)。既存素材・台座・アイコン・盤面・表示サイズ／接地を維持。

採用済みの効果と今回一括採用の処理を併記。必殺はゲージ5・1行動。通常の合法対象・挑発・肩代わり・回避・反応・期限・決着を維持。距離と横列は既存の論理盤で一貫させ、回転でルールを変えない。BUF-00032は校内放送、DEB-00002足止め・PAS-00003奇襲は廃止済みIDとして保持し、個別付与はしない。戦闘内の予約、期限、消費は実個体IDで管理し再開時に二重適用しない。

#### 学園女子の汎用20種
|ID|名称|対象・条件|効果と発動条件|処理|
|---|---|---|---|---|
|SKL-00099|抜き打ちテスト|距離3以内の敵1体|ATK200%。対象の必殺ゲージが0の場合、ATK450%に上昇する。 ゲージ5・1行動|発動時に指定した元対象の通常ゲージを、肩代わり・被弾加算の前に判定。0なら450%、それ以外は200%。保管分を含めない。|
|SKL-00100|持ち物検査|自身から距離2以内の敵全員|必殺ゲージを2減少させる。下限0。攻撃ダメージなし。 ゲージ5・1行動|王を含む範囲内の敵の通常ゲージだけを下限0まで減らす。《ボトルキープ》の保管分は維持。減らせる敵がいない場合は使用不可。|
|SKL-00101|スリーポイント|自身からちょうど距離3の敵1体|ATK150%の攻撃を3回行う。合計ATK450%。 ゲージ5・1行動|距離3ちょうどで対象を確定。1発ずつ回避・軽減・被弾ゲージを処理。途中離脱・決着で停止。既存の連撃と同じ反応単位で処理し、支援は呼ばない。|
|SKL-00102|集合写真|距離3以内の指定マスを中心とした3×3マスの敵全員|ATK100%。範囲内の味方1体につき威力＋50%。自身も含む。最大ATK400%。 ゲージ5・1行動|盤外を除き3×3の範囲を確定。範囲内の盤上味方数を最初に固定。王や使用者も範囲内なら各1体として数える。敵の処理順で倍率を変えない。|
|SKL-00103|連帯責任|距離3以内の敵1体と、盤上の同じ種族の他の敵全員|指定した敵1体にATK250%。さらに、対象と同じ種族の他の敵全員に、距離を問わずATK100%。 ゲージ5・1行動|指定した敵の種族を肩代わり前に確定。元対象→他の同種族の順で、元対象に二重攻撃しない。王も種族が一致し攻撃可能なら含む。既存の対象制限・決着優先。|
|SKL-00104|大掃除|上下左右に隣接する敵全員|ATK150%。HPダメージを与えた敵を自身から離れる方向へ最大2マス押し出す。王は押し出し対象外。 ゲージ5・1行動|《豪腕》と同様、元対象にHPダメージが通り生存した場合のみ。王・踏ん張りは移動なし。足止めは外部移動を妨げない。駒や盤端の手前で停止。衝突ダメージなし。|
|SKL-00105|フォークダンス|自身の上下左右4マス。自身が盤面の外周にいる場合、または王が対象範囲内にいる場合は使用不可。|敵味方を問わず時計回りに90度移動させる。空きマスも含めて同時に移動する。自身の位置は変化しない。 ゲージ5・1行動|上→右→下→左→上の同時置換。外周・王を含む場合は使用不可。押し引きと区別し《踏ん張り》・足止めで止めず、自力移動の特性は起動しない。4枠すべて空なら不成立。|
|SKL-00106|バトンパス|上下左右に隣接する味方1体。既にMAXの味方には使用不可。|対象の必殺ゲージをMAXにする。 ゲージ5・1行動|王を含む隣接味方の通常ゲージを5にする。既に5なら選択不可。保管ゲージは直接書き換えず、成立した必殺の《追憶》は通常の順で別途1回処理。|
|SKL-00107|校内放送|盤上の味方全員|次の自軍3ターンの間、支援攻撃時のRNG＋1。重複不可。 ゲージ5・1行動|発動時の盤上味方に付与。発動ターンを除く次の自軍3ターン、再付与は期間更新。後からの出撃には遡及せず、捕獲・所属変更で解除。《援護》と加算後、《目くらまし》は最終射程1。|
|SKL-00108|廊下に立ってなさい！|距離3以内の敵1体。王は対象外。|対象と同じ横列の左右どちらかの端にある空きマスへ強制移動させ、敵軍1ターンの間、足止めを付与する。移動先は使用者が選択。攻撃ダメージなし。 ゲージ5・1行動|対象と同じ横列の左右端の空きのみ。両端に空きなしなら不可。押し引きと区別して経路無視で移し、成立後に足止め。敵軍の次の1ターン終了まで。自力移動特性は起動しない。 《踏ん張り》では防げず、既に長い足止めがあれば期限を短縮しない。|
|PAS-00083|朝練|戦闘開始から自軍3ターンの間|MOV＋1・通常攻撃ダメージ＋50%。 自動|階層ごとに現在陣営の1〜3手番のみ。途中出撃・所属変更で時計を戻さない。通常攻撃だけに既存の与ダメージ補正順で適用。|
|PAS-00084|予習|自身が待機した時|次の通常攻撃のRNG＋2。重複不可。 自動|本人待機で1回分を保持。移動後の通常攻撃を含む次の通常攻撃の実行時に消費し、回避でも消費。選択取消・支援では消費せず、捕獲・所属変更・階層移行で解除。|
|PAS-00085|カンニング|通常攻撃時|上下左右に隣接する味方の中で最も高いATKを借りられる。自身のATKの200%が上限。自身より低い場合は変化なし。 自動|通常攻撃の開始時に上下左右の味方（王含む）の実効ATKを参照。他の借用を除いて比較し、本人の実効ATK以上、同200%以下に制限。補正の二重適用なし。|
|PAS-00086|追試|通常攻撃を回避された場合|同じ敵にATK100%で再攻撃する。1行動につき1回。 自動|移動後の通常攻撃を含む本人の通常攻撃で回避が起きた場合、元の連撃終了後、支援前に同じ敵へ1回。再抽選・支援の再起動・攻撃側ゲージの追加なし。被弾と反応は一連扱い。対象離脱時は中止。|
|PAS-00087|相合傘|上下左右に隣接する味方がちょうど1体の場合|自身とその味方の被ダメージを20%軽減。同名効果は重複不可。 自動|上下左右の味方が王を含め1体だけなら2人が対象。相互所持・別の付与元があっても同名20%は1回。既存の攻撃軽減と合算し、状態ダメージ対象外。|
|PAS-00088|ブロック|敵の支援攻撃を受ける時|敵の支援攻撃による被ダメージを50%軽減する。 自動|支援攻撃で実際に受けた各Hitが対象。肩代わり時は実受け手の特性を参照。他の軽減と既存順で合算。主攻撃・状態ダメージは対象外。|
|PAS-00089|伝言ゲーム|自身が支援攻撃に参加した場合|直後に支援する味方1体の支援倍率に50ポイント加算する。 自動|同じ行動で次に支援を実行する1体の倍率に50ポイント加算。《シャンパンコール》などで基礎倍率を決めた後に加算。連続所持者は次へ渡し、未使用分の持ち越しなし。|
|PAS-00090|遅刻常習犯|駒台から出撃した次の自軍ターンに限る|MOV＋2。 自動|出撃後の次の自軍手番だけMOV＋2。移動後の通常攻撃は全駒共通。捕獲・所属変更で予約解除、再出撃時は新しい予約。手番を使わず終えても期限切れ。|
|PAS-00091|帰宅部|移動後に味方の王との距離が縮まる場合|MOV＋2。 自動|現在位置と移動先から味方王までのマンハッタン距離を比較。短くなる行き先だけMOV＋2で判定。経路・足止め・占有は共通。王不在なら追加なし。|
|PAS-00092|放課後|自軍6ターン目以降|通常攻撃・支援攻撃ダメージ＋50%。 自動|現在陣営の各階層6手番目から。再出撃・所属変更で時計を戻さない。通常・支援のみ既存の与ダメージ補正順で適用。反撃・必殺は対象外。|

#### 屍霊族の専用9種
|ID|名称|対象・条件|効果と発動条件|処理|
|---|---|---|---|---|
|PAS-00093|魂喰い|敵味方を問わず、盤上の駒が捕獲されるたび|自身の必殺ゲージ＋1。 捕獲1体ごとに発動。|実際の捕獲を1体ずつ確定後、盤上生存中の本人へ1ずつ。自分の離脱・単なる奪還・消滅では増えない。通常上限5、独自の保管なし。|
|PAS-00094|死者の女王|自軍の駒台にいる捕獲手駒|1体につき自身のATK＋20%。累積上限なし。再出撃で駒台を離れるとその分の強化を解除。 待機ストックは数えない。|自軍駒台の「捕」のみを数え、既存のATK割合補正に加算。捕獲・奪還・再出撃・所属変更時に再計算。保存再開で二重加算しない。|
|SKL-00109|黄泉の門|距離4以内の敵1体|ATK200%で攻撃後、自軍の駒台の捕獲手駒1体につきATK50%で1回追撃。回数上限なし。捕獲手駒は消費しない。 ゲージ5・1行動。|発動直前の捕獲手駒数と実効ATKを全Hitに固定。各Hitで回避・軽減・被弾ゲージを処理。途中捕獲で追撃回数は増えない。対象離脱・術者離脱・決着で停止し、反応は既存の連撃に準拠。|
|PAS-00095|死の診断|残りHPが最大HPの50%以下の敵|自身の通常攻撃・支援攻撃のダメージ＋50%。 必殺技は対象外。|通常・支援の開始時に元対象の残HPが最大HPの半分以下かを判定。肩代わり先で再判定せず一連の全Hitに固定。既存の与ダメージ補正順で処理。|
|PAS-00096|蘇生処置|自身が盤上にいる間に自軍の捕獲手駒が再出撃した時|再出撃した手駒の必殺ゲージ＋2。《終末の処方》による再出撃も対象。 同一個体につき1戦闘1回。再出撃を阻止された時は発動せず、回数も消費しない。|実際に再出撃した捕獲駒の戦闘内IDごとに成立時1回。捕獲・所属変更・再開をまたいで消費履歴を維持。上限5。待機ストック・出撃阻止時は対象外。 同じ個体への加算は、旧セーブなどでメルディが同じ陣営に複数いても合計＋2まで。|
|SKL-00110|終末の処方|距離3以内の敵1体|ATK300%で攻撃。この攻撃で対象を撃破・捕獲した場合、その駒を撃破されたマスに最大HPで即座に自軍として再出撃させる。《蘇生処置》も適用。 ゲージ5・1行動。追加行動消費なし。王・再出撃制限対象は蘇生不可。《未練》優先時は捕獲まで成立。|指定対象の撃破・捕獲・経験値処理は通常通り1回。同一個体を元マスへ。未練・占有・同種NAMED制限などで不可なら駒台に残し、蘇生処置も消費しない。再出撃とゲージをまとめて保存。|
|PAS-00097|弔いの鈴|自軍の味方が敵に捕獲されるたび|自身の必殺ゲージ＋2。 捕獲1体ごとに発動。|実際の捕獲成立後も盤上にいる小夜に、捕獲直前に同陣営だった味方1体につき＋2。上限5。奪還・生贄・合体は捕獲に数えない。|
|PAS-00098|未練|自身が盤上にいる間、敵に捕獲された自軍出自の手駒|捕獲直後の敵軍1ターンに限り、対象の再出撃を禁止。 《終末の処方》より優先。撃破・捕獲は成立。即再出撃を阻止し、対象は捕獲側の駒台に残る。|捕獲直後の即再出撃から、捕獲後に新しく始まる敵軍1ターンの終了まで対象個体の出撃を阻止。小夜の離脱・所属変更・奪還・戦闘終了で解除。再開時も期限維持。 王の降臨判定では《未練》による一時制限だけを除いて判定し、本来再出撃できる駒は残存手駒に数える。|
|SKL-00111|霊魂の導き|距離無制限。敵駒台にいる自軍出自の手駒1体|選んだ1体を自軍の駒台へ取り戻す。敵が再出撃済みの駒、生贄・合体などで消滅した駒は対象外。 ゲージ5・1行動。回数制限なし。再出撃は別途1行動。|敵駒台の自軍出自1体を同じIDのまま自軍駒台へ移す。再捕獲・撃破に数えず、経験値や捕獲時の特性を再発動しない。履歴・ゲージ維持。対象なし・取消時は無消費。|
- 《未練》は《終末の処方》の即時再出撃より優先。撃破・捕獲・経験値は一度成立し、対象は捕獲側の駒台に残る。この時点で《蘇生処置》は発動せず回数も消費しない。《霊魂の導き》は駒台に回収するだけで再出撃は別の1行動。各処理で同じ個体を複製しない。

新技はsurpriseTest／belongingsCheck／threePointer／groupPhoto／collectiveResponsibility／springCleaning／folkDance／batonPass／schoolBroadcast／hallwayDiscipline／gatesOfYomi／terminalPrescription／soulGuidance。対象候補・移動先・範囲はUI／AI／予測／実行で同一関数を使用。校内放送はBUF-00032、足止めDEB-00002PAS-00003を再利用する。フォークダンスは同時強制置換で外周・王・全空きを除外。廊下は論理横列のx=0／6の空きだけを選び、経路・踏ん張り・既存足止めによる移動阻止はなく、長い足止め期限を短縮しない。

通常開始時にカンニングの非借用ATK・元対象の死の診断条件を固定。予習は次の通常一連へ射程＋2を維持して、終了時に消費。回避による追試は元の連撃後・支援前に一度だけ同じ通常元対象へ100%、攻撃者ゲージの追加なし・再試験連鎖なし。支援開始時に元対象の死の診断条件を固定し、伝言ゲームは実行した支援個体の次1人だけへ基礎コンボ決定後＋50pt、多段・未参加で二重消費せず行動間に持ち越さない。相合傘20%は実受け手を対象に同名非重複、ブロック50%は実支援Hitだけ、既存割合軽減へ加算する。

朝練は各階層・現在陣営の1〜3手番、放課後は6手番目から。遅刻常習犯は駒台からの実出撃時にlate072へ次自軍の開始／終了完了時計を予約し、その手番だけMOV＋2。待機で消費する手番でも期限を進め、捕獲・所属変更で解除。帰宅部は実際の行き先が味方王へのマンハッタン距離を縮める時だけ＋2のBFS経路を許可する。通常の占有・足止め・飛行／道案内を維持。

実際の捕獲後だけ魂喰い・弔いの鈴と未練を安定個体順に処理する。未練はlingering072に付与元・対象の実ID／所属と捕獲後に新しく始まる捕獲側1手番の完了期限を保持。自軍出自の対象を駒台で阻止し、付与元離脱・所属変更・奪還・期限・戦闘終了で無効化。王の降臨判定だけはこの一時制限を除いて従来の恒常的な再出撃可否を判定する。

死者の女王と黄泉の門は自軍駒台の捕獲分だけを数え、待機ストックを除外する。黄泉の門は発動時の数・実効ATKを固定して200%初撃＋50%追撃n回を既存連撃処理へ渡し、途中捕獲で増加しない。終末の処方は指定個体の通常撃破・捕獲・EXP後、未練・占有・NAMED等の同じ再出撃判定が通れば同IDを元マスへ満HPで出す。不可なら駒台に残す。蘇生処置は実出撃前から生存盤上にいる味方所持者を確認し、resuscitated072へ個体ごとの戦闘内1回を記録。複数所持者でも計＋2、阻止時と待機ストックでは記録も消費しない。霊魂の導きは敵駒台の自軍出自を同IDのまま回収するだけで、撃破・捕獲・EXP・捕獲パッシブ・蘇生処置を再実行せず、履歴とゲージを維持する。

### 正式HOME・選択ガイド（VER.072・VER.074・VER.079・VER.091）

作品名は『お気に入りの彼女と、世界の底へ。』、略称「セカソコ！」。探索前は正式採用A案のHOMEを入口とする。初期ガイドは《旅路の記録官》セオドール。セオドール・コレット・リュカ・ノエラ・ヴィオラ・ミエルと既存アルシェテルナの7名から初めから1名を選択できる。新6名はHOME専用・未採番で通常所持／図鑑／初期手駒／抽選から独立し、ヴィオラは手駒No.00185と別人。端末キーsekasoko-piece.ui.home-guide.v1の有効な確定選択を新規／更新とも優先し、未設定／不正値／読取不能はセオドール。プレビューは青枠、設定中は確定済み。決定のみ交代・保存、取消は元の人へ。背景の端末設定と独立し、ガイド変更で探索や報酬を起動しない。

探索は初回未選択なら通常F4体またはテスト自由2体の選択を経て編成へ、選択済みなら既存編成へ進む。通常開始は王＋セオ・カヤ・ソル＆ルナ・コロの5体。探索→編成→出撃／初期配置へ集約。開始地点・王固定・上限・NAMED制限を維持。HOMEのSHOWCASEは独立棚アイコン・文字のどちらも1タップで鑑賞・個体管理へ。HOME由来の展示・設定を閉じるとHOMEへ戻る。強化・覚醒・ランクアップ合成は独立HOMEボタンから開く。

中断配置・戦闘・結果・獲得・確定済み合成／購入／召喚・読込エラーは既存記録から復帰し、未確認の確定結果を再抽選・再消費しない。探索開始後は一時HOME・新たな店舗購入・召喚を終了まで利用不可、階層突破や中断で解禁しない。設定・ログ・探索再開は維持。既存の中断中購入分は次の新規探索で解禁。帰還・敗北・100F踏破の結果確認後はHOMEで直ちに育成可能。HOMEを開く・育成するだけでは新規探索／全回復／復活／探索支給を発生させず、探索ボタンで新規開始した時だけ既存処理を行う。終了後HOMEの合成を中断しても保存済みの未確認結果を復元し、確認後HOMEへ戻れる。

背景は初期A月夜の古城、C暖炉の私室、D星空の回廊、E奈落を望むテラス。設定でガイドとは独立して切替し、端末キーsekasoko-piece.ui.home-background.v1へ保存。未設定・不正値はA。正式1536×1024原画の等比WebPをcoverで敷き、基準位置はA57%27%／C62%48%／D60%48%／E50%50%。

背景・陰影・ガイド・前景陰影・銘板・操作部を分離し、採用SVGとCSS・HTMLを使用。完成見本や原本ZIPは公開せず、ゲーム用派生WebPと採用モーションのclassic再生部だけを組込む。SHOWCASEの金環68角・文字16と判定は縦390×844で左241／上704／128×92、横844×390で左457／上265／136×92。探索・SHOWCASEと既存アルシェテルナの人物基準（縦中心142,上94,高874／横316,9,721）は維持する。新6名は下記091の採用位置を使用。育成3入口と既存図鑑／ショップ／召喚は円径46基準の6入口配置へ統一し、表示と判定を同じ等比変換へ通す。

VER.074では表示中のhomeViewport実寸から縦390×844／横844×390の採用基準を選び、幅と高さの小さい縮尺で場面全体を等比・中央配置する。初回／HOMEへの復帰は即時測定と既存の180ms後再測定へ接続。回転・visualViewport変化・ページ復帰・再表示は既存の画面更新経路、表示領域だけの寸法変化は1つのResizeObserverと重複しないrequestAnimationFrameで反映する。非表示／ゼロ寸法では採用中の配置を上書きせず、同じ寸法の再適用と毎フレーム測定を避ける。表示とタップ判定は同じDOM変換を使い、戦闘・抽選・保存を進めない。

背景側shadeと前景veilは、場面の縮尺と位置からHOME全面のローカル座標・寸法へ換算して敷く。画面端・セーフエリアと等比配置の余白まで連続し、縮小場面の端に暗い矩形を作らない。背景→陰影→ガイド→前景陰影→銘板・操作部の既存順序と入力非干渉を維持。既存アルシェテルナの縦の人物サイズ・顔と月・探索枠、横の上半身構図と頭頂／顔／扇、採用モーションと静止Artの描画基準は維持。新6名の位置と6入口・ガイド選択は091採用仕様を使う。横画面廃止・人物だけの位置調整・全身を収める一律縮小や素材差替えは行わない。

既存アルシェテルナは採用第7試作「紅のドレープ」の再生部分と9層だけを使用し、呼吸・瞬き・髪を払う腕と肩／袖／布の連動・視線と微笑み・扇／ウインクを維持する。素材はlossless WebP、rig=arc-fan-1／sweepVersion2／drapeVersion1／contact1／performance all。採用読み込みと同じcycle4／depth1／sway0.55／tilt2.4／blinks2／gaze0／hair1／delay0.4を使用。820×940描画面の600×900原画・上余白20に合わせ、基準Hの描画高さH×940/900、上端Y−H×20/900、中心Xを維持する。

HOME外・ダイアログ表示・ページ非表示時は再生を止め、多重requestAnimationFrameを作らない。再生不能・読込中は正式Artで操作可能にし、低減動作設定は静止表示。編集画面、別試作の切替、赤い瞳の発光、非公開サイト埋込・保管先・認証情報を公開物へ含めない。ゲーム用16ファイルは [HOME素材マニフェスト](VER072_HOME_ASSET_MANIFEST.json)。build.pyが必要な画像と再生データを通常版の全件保存へ含め、PC版へ埋め込む。全件保存後は外部通信を要求しない。TITLE・全画面絵文字刷新・恒久ガイド解放は対象外。

### キャバクラabyss30人・7必殺／7特性（VER.071／Issue #78）

VER.070公開・同期完成版1c884ebを継承し、TASK246／247／260の正式登録完了後、BL113／114／116を一括反映。No.00211〜00240、HUM-0098〜0127、全員人間・NAMED、Lv1／★1。CLUB LILY／ROUGE／NOIR各10人は分類のみ。D12／C9／B6／A2／S1。初期選択・通常敵・ランク報酬・捕獲／獲得抽選・編成／再出撃・育成／覚醒／合成・図鑑／SHOWCASEは既存の動的共通基盤へ接続し、同種NAMED制限・既存所有／進行を維持する。店舗機能や無料配布を追加しない。

正式120PNG原本は無変更で保持し、既存透過等比WebP・独立Piece／Art／Face／Attack・可視矩形・共通演出分類で実装。00231 Attack v03、00236／00238 Attack v02、他117点v01。既存素材・台座・アイコン・黄金盤・表示サイズ／接地は維持。公開パスとSHA256は [archive連携](VER071_ARCHIVE_HANDOFF.md) と [素材マニフェスト](VER071_ASSET_MANIFEST.json) に記載。

必殺はゲージ5・1行動。取消・不成立は無消費。既存の合法対象、肩代わり、回避、反応、ゲージ、軽減、端数処理を踏襲。敵味方と予測・AIで判定を共用。個体別の履歴・予約・保管数・期限を保存復元し、二重適用なし。

|ID|名称|対象・条件|効果と確定処理|
|---|---|---|---|
|SKL-00092|場内指名|距離3以内の敵1体|魅了＋3。敵軍3ターンの間、対象を挑発して自身を狙わせる。|
|SKL-00093|同伴出勤|距離3以内の空きマスと、移動前に上下左右に隣接する味方1体（王を除く）|自身が選んだ空きマスに移動し、選んだ味方を自身の移動元へ移動させる。 経路を無視。術者が足止め中は使用不可。強制移動される側は足止め中も対象可。強制移動では待ち伏せ等の移動反応なし。|
|SKL-00094|席替え|自身から距離3以内の敵2体（王を除く）|指定した敵2体の位置を交換する。 経路を無視。強制移動される側は足止め中も対象可。強制移動では待ち伏せ等の移動反応なし。|
|SKL-00095|シャンパンタワー|上下左右の指定方向に扇状の3列|1列目の1マスにATK300%、2列目の3マスにATK200%、3列目の5マスにATK100%。|
|SKL-00096|ご延長|距離3以内の敵1体|ATK200%で攻撃。次の自軍ターン開始時、対象が距離3以内に残っていれば再度ATK200%で自動攻撃。 初撃を回避されても予約。術者・対象の撃破または捕獲で失効。追撃は行動・ゲージを追加消費しない。|
|SKL-00097|シャンパンコール|味方全員の支援攻撃|発動ターンを除く次の自軍3ターン、味方全員の支援倍率に一律＋50ポイント（200%・250%・300%…）。重複不可・再発動で期間更新。|
|SKL-00098|お会計|距離3以内の敵1体|ATK200%。盤上の敵全員の魅了を全消費し、1スタックにつき威力＋50%。最大ATK700%。《売れっ子》を含む消費前のATKで威力を計算してから魅了を消費。 魅了0でも使用可。発動成立後は回避されても全消費。|
|PAS-00076|名刺交換|通常攻撃・支援攻撃でHPダメージを与えた時|対象に魅了＋2。敵1体につき戦闘中1回。|
|PAS-00077|本指名|自身が最後に通常攻撃した敵への支援時|距離無制限で支援攻撃に参加できる。 煙幕・時間停止による支援禁止と目くらましの射程制限は有効。|
|PAS-00078|ヘルプ|支援攻撃に参加した時|支援に参加した《ヘルプ》所持者1人につき、通常攻撃を行った味方の必殺ゲージ＋1。3人なら＋3。多段でも同一参加者は1回。|
|PAS-00079|太客|必殺ゲージがMAXの味方の通常攻撃に支援参加する場合|自身の支援ダメージ＋100%。 通常攻撃開始時に判定。その攻撃でMAXに到達した場合は対象外。|
|PAS-00080|あしらい上手|自身が攻撃を受ける時|攻撃者の魅了1スタックにつき被ダメージを10%軽減。最大50%。|
|PAS-00081|ボトルキープ|自身の必殺ゲージがMAXの時|獲得した余剰ゲージを最大3まで保管。必殺発動後に自身のゲージへ還元。 ゲージ5と保管3は別枠。発動直後に還元。捕獲・所属変更・階層突破で保管分のみリセット。セーブ・再開では維持。|
|PAS-00082|売れっ子|盤上の魅了状態の敵の数に応じて|魅了状態の敵1体につき自身のATK＋20%。最大100%。|

- 《ヘルプ》は最新決定で複数人分加算。旧「重複不可」は撤回。3人で＋3。通常ゲージ上限5とボトルキープを適用。
- 《ご延長》は同じ敵個体へ次の自軍開始時に一度だけ判定。範囲外・離脱・敵対解消時は失効。《本指名》は通常攻撃の元対象。《名刺交換》は所持者ごとに実受け手の個体単位で管理。
- 《シャンパンコール》BUF-00031は発動ターンを除く次の自軍3ターン。再付与で期間更新、支援順は維持。《場内指名》は既存魅了・挑発を使用。強制移動と術者の自力移動を区別。既存の範囲処理・盤外除外を踏襲。

新必殺はhouseNomination／accompaniedArrival／seatChange／champagneTower／extension／champagneCall／bill、新特性はbusinessCard／regularClient／helper／premiumClient／brushOff／bottleKeep／popular。発動可否・扇の範囲・2体選択・移動先はUI／AI／予測／実行で同じ関数を使う。扇は論理方向に深さ1〜3、各列の横幅1／3／5で盤外を除き、安定ID順に共通防護・回避・反応を解決する。同伴出勤の術者だけ自力移動として既存おてんば・残像・待ち伏せ判定へ進め、同行者と席替えの強制移動では自力移動反応を起こさない。

ご延長はextensions071に術者・対象の戦闘個体ID／所属と次回自軍開始の完了時計を保存。初撃前に予約し、初撃回避でも残るが撃破／捕獲／所属変更／離脱で失効する。次の自軍フェーズ・ターン番号を更新してから、同じ対象の生存・敵対・距離3・共通合法性を再判定し一度だけ200%攻撃。予約を先に取り除き、再開で再実行しない。行動・ゲージを追加消費せず、支援は呼ばない。

名刺交換は所持者のbusinessCards071へ実受け手IDを保存し、通常・支援の正の実HP減少ごとに最初の1回だけ魅了＋2。多段・肩代わり・お守りを共通処理し、捕獲／所属変更／再出撃でも同じ戦闘の履歴を戻さない。反撃・必殺は対象外。本指名はnormalTarget069の元対象を参照する。ヘルプは実際に支援Hitを開始した参加者1人につき通常主攻撃者へ＋1、多段1回・上限5とボトルキープ適用。太客は主通常開始時のゲージ5を一括固定し、主通常やヘルプによる途中到達では有効化しない。

あしらい上手は実攻撃者の魅了×10%（最大50%）を実受け手の既存割合軽減へ加算し、その後の端数・固定軽減・無効を維持する。毒・出血等の状態ダメージは対象外。売れっ子は生存盤上の魅了された敵の人数×20%（最大100%）を既存ATK割合へ加算。お会計はこの実効ATKを魅了消費前に固定し、全生存盤上敵の魅了を消費した後で共通の攻撃処理へ渡す。回避でも消費し、味方・駒台を消費しない。

ボトルキープはbottleGauge071にゲージ5を超えた獲得分を最大3まで別保存。成立した必殺のゲージ消費直後に全保管分を還元して保管を0へ戻し、発動中の追憶等の新しい余剰獲得も再保管できる。取消・不成立では消費／還元なし。捕獲・所属変更・階層突破・終了時は保管だけ解除し、通常ゲージの従来規則を維持。セーブ／再開は予約・履歴・保管・期限をそのまま維持し、既存保存への再付与やHP移行を追加しない。

まもり札／全力応援は表示のみ修正。消費までの内部期限値Number.MAX_SAFE_INTEGERと既存消費・戦闘・保存処理を維持し、盤上バッジはアイコンのみ、説明は「次の対象1Hitを0ダメージ」「次の通常攻撃ダメージ＋100%」と付与元を示す。「隣接中」や16桁の残り数を表示しない。実際の期限がある効果と出血等のスタック表示は維持。絵文字刷新BL115は今回含めない。盤上バッジに限り、他個体へ付けたBUF効果の付与元行を除外する。実対象・本人対象1件・鏡・正当なスタック・残りターン・デバフと詳細の付与関係は保持し、空の容器を隠す。効果・消費・戦闘計算を変更しない。

### 吸血族2人の調整（VER.070／Issue #77）

VER.069公開・正本同期完成版main cb8fa1bを継承。血漿の鏡の発動時出血だけを距離無制限の全生存盤上敵へ変更し、実処理・AI評価は同じlegalSkillTargetsを共用する。非攻撃・各1回＋2・残り7回、ゲージ5／1行動、本人の敵軍3ターン反射と計算、挑発範囲、全付与後1回ceil(生存盤上敵味方出血合計/20)回復・最大HP上限・出血非消費を維持。効果説明とコピー上の予測も全体範囲へ揃える。

VER.087.1の始祖・専用吸血・必殺は下記の現行段落に準拠。旧progenitorHPBonus／progenitorAttackBonus・累計出血B・既存進行は読込時に再適用せず従来の解除まで保持。新たなATK固定＋1は回避成功時、能力吸収は必殺の直接撃破時だけ。通常・支援・反撃に旧追撃や50%攻撃時抽選を残さず、出血合計による旧回復・必殺倍率を使わない。その他の人物・素材・保存キーと既存性能は維持。

### 新規60人と吸血族調整（VER.069／Issue #76）

068公開・同期済みmain c40c71bを継承。TASK212/213/226/227/228/241/242/243の登録成立とTASK244の一括GOを確認し、60人・240正式素材・関連必殺19／パッシブ19／効果7と既存吸血族4人の調整を同一版へ一括反映。No.00151〜00180はF18/E12、00181〜00210はD18/C12。全員通常属性・非NAMED、HUM40／DMI15／DEM2／DRG2／VAM1。新DMI亜人族に種族補正なし。個別基礎値・割当は上表。新規60人に回復を追加しない。既存の解禁階層・ランク別抽選・初期選択・獲得抽選・所有／編成／再出撃・育成／覚醒／合成・図鑑／SHOWCASE／詳細・戦闘へ接続し、指定4人以外の既存性能・素材と保存進行を維持する。

吸血族4人のHPは上表の65/80/70/100、共通吸血PAS-00032の割当解除と共通定義・履歴を保持し種族効果は作らない。No.00070だけ専用PAS-00132を持つ。血気乱舞の共有定義は保持するが本人には割り当てず、通常系の追撃なし。始祖たる所以は敵味方1体へのATK100%・独立70%継続と直接撃破時だけの戦闘限定吸収。血華乱舞／紅霧／血漿の鏡は既存の全付与後1回ceil(S/20)回復を維持。旧保存のvampireRulesVersion69によるHP比率移行は一度だけ、保存Lv/★/倍率・旧既得加算・合体の一時HP・全コンテナと探索HP／候補を従来どおり扱う。再読込で再換算・回復・復活・再抽選せず、出血／反射期限・ゲージ・Lv/EXP/覚醒・所有・報酬・進行を維持。

normalTarget069へ同陣営の前回通常元対象、lastAction069へ直前完了陣営の主行動個体を記録。tomboyAttack069／vengeanceAttack069は成長後・割合前の固定加算、仇討ちはvengeanceVictims069で対象IDごとの重複を防ぐ。お守り消費は既存battleOnce068、華麗／待ち伏せはgraceClock069／ambusherClock069で敵ターン1回。捕獲・所属変更・離脱・終了時は既存解除を共用し、戦闘中1回の消費を再出撃で戻さない。まもり札・全力応援・目くらまし・包囲令・花霞はtacticalEffectsの期間／消費を保存。旧保存で成立済みの永久生贄のsacrificedOwned069と個体sacrificed069は探索内で保存し、新規探索だけ制限解除。予測・AIも同じ合法性／実行をコピーへ適用し、本戦状態・乱数・保存を変更しない。

攻撃必殺は発動時実効ATKを固定し、攻撃条件の倍率を既存順で適用する。全力応援・一途／移り気・余裕は該当攻撃開始時に決定し全Hitへ維持、お調子者は実行支援2人目以降、包囲令は術者側の元対象への支援だけ。せーのっ！だけ通常支援を呼び、援護＋特別射程の後に目くらましの最終RNG1を適用。乾杯は確定時ゲージ0の味方を2へしてから追憶を加算。状態複製は毒→出血→魅了。待ち伏せは自力移動を伴う主処理・支援・反応後、状態ダメージ／ターン終了より前に安定ID順で1Hit。ゲージ・守護・回避・軽減・反応・捕獲・決着を共用する。

正式No.と4区分で全240PNG v01を保存名・容量・SHA256と照合し、原本を無変更保持。既存の透過等比WebP派生だけを公開し、独立4ロール・可視矩形・既存7演出／速度／OFF／スキップ、台座・黄金盤・縦横UI・アイコンを維持する。[240素材公開パス](VER069_ARCHIVE_HANDOFF.md)・[寸法／SHA256](VER069_ASSET_MANIFEST.json)を公開し、非公開原本リンクは載せない。

以下の採用効果・処理補足を実装済み。

- 距離はマンハッタン。隣接は上下左右、周囲8マスは斜め含む。盤上生存者を対象に、王の扱いは個別指定と既存規則に従う。自力移動・自発交換は足止め等の制限を適用。
- 必殺は★1からゲージ5・1行動、再充填可。取消・不成立は無消費。攻撃必殺は発動時実効ATK固定、各対象1Hit。通常の支援・二刀・乱舞は追加しない。支援を呼ぶ例外は《せーのっ！》だけ。範囲攻撃は対象を確定して安定ID順・各Hit前に再判定。既存の注目・挑発・守護・回避・無効・反応・中断・決着規則を適用。支援と主行動は区別する。
- 固定加算は成長後・割合補正前。与ダメージ条件、支援倍率、割合軽減、固定減算、端数は既存順。ゲージ上限5。指定の陣営の完了ターンで期限管理し、最終反応後に失効。同名効果は重複させず期間を更新。戦闘中1回の消費履歴は再出撃・再開で復活させない。効果・所属・行動履歴・戦闘終了時の解除を既存規則に合わせる。
- 関連効果はBUF-00026 まもり札、BUF-00027 全力応援、BUF-00028 おてんば、BUF-00029 花霞、BUF-00030 仇討ち、DEB-00010 目くらまし、DEB-00011 包囲令。毒・出血・魅了は既存IDを使用。既存の浄化・時の巻き戻しの解除範囲は広げない。

#### 必殺技

|ID|名称|対象・条件|採用効果|処理補足|
|---|---|---|---|---|
|SKL-00073|投げキッス|距離3以内の敵1体|ATK150%。HPダメージを与えた場合、魅了＋3。|回避・無効・撃破を除き、肩代わり後にHPが減った生存実受け手へ既存の魅了を付与。|
|SKL-00074|花吹雪|自身から斜め4方向の1・2マス目にいる敵全員（最大8マス）|自身から斜め4方向の1・2マス目にいる敵全員に、ATK200%のダメージ。手前に駒がいても奥まで届く。|各方向1・2マス目。盤外除外、射線遮断なし。合法敵が必要。共通技説明に5×5最大範囲図と凡例を併記。|
|SKL-00075|すり抜け斬り|隣接する敵1体|ATK300%。敵の反対側の空きマスへ移動する。|発動には自力移動可かつ元対象の真裏1マスが盤内で空きのこと。攻撃・反応後、使用者が生存・同陣営で決着前、着地可能なら実行。回避・肩代わり・対象撃破で着地先を変えない。|
|SKL-00076|糸通し|上下左右の直線4マス以内の敵1体|ATK200%。途中にいる味方1体につき威力＋100%。|両端を除き王を含む生存味方を発動時に計数。途中の敵は数えず、通常と同じく駒の射線遮断なし。|
|SKL-00077|せーのっ！|距離3以内の敵1体|ATK150%。この攻撃に限り味方全員の支援射程＋1で支援攻撃が発生する。|この必殺だけ通常支援を起動。援護と加算、目くらましは最終RNG1。煙幕・時間停止・残像・注目・挑発・支援順は現行。主攻撃実行後、回避時も元対象が生存し条件が続けば支援可。撃破・決着時は停止。再連鎖なし。|
|SKL-00078|おすそわけ|上下左右に隣接する味方全員|必殺ゲージ＋1。|上限5。王可。増加可能な対象が必要。追憶などの加算は別処理。|
|SKL-00079|まもり札|距離3以内の味方1体|次に受ける攻撃ダメージを1HITだけ無効化する。重複不可。|本人・王可。肩代わり後の受け手ごとに、回避・他の無効・軽減後に正の攻撃ダメージが残る最初の1Hitだけ消費し0にする。命中扱い。状態ダメージは対象外。|
|SKL-00080|目くらまし|距離3以内の敵1体|敵軍3ターンの間、通常攻撃・支援攻撃のRNGを1にする。|気品・援護・せーのっ！等の適用後、通常と支援の最終RNGを1に固定。反撃・必殺の射程は維持。|
|SKL-00081|全力応援|距離を問わず自身以外の味方1体|次に行う通常攻撃のダメージ＋100%。重複不可。|王可。移動後の通常攻撃を含む次の通常攻撃1回の全Hit。回避でも実行で消費。魅了自傷への置換、支援、反撃、取消で消費しない。|
|SKL-00082|一騎討ち|隣接する敵1体|ATK200%。自分と対象の周囲8マスに両者以外の駒が存在しない場合、ATK500%。|攻撃直前、元対象と自身の周囲8マスの和集合で第三者を判定。敵味方・王を問わず数える。|
|SKL-00083|花道|上下左右の直線3マス以内を移動|移動経路の左右に隣接する敵全員にATK150%。移動先を含み、出発地点を除く。|自力移動可能で合法な空きマスへの直線移動。道案内・飛行の通過可否を適用。進行方向に垂直な両隣が対象で合法敵1体以上必要。着地後、同じ敵には1Hitだけ。|
|SKL-00084|残響|自身からちょうど距離3にいる敵全員|各対象にATK250%。|マンハッタン距離3。範囲攻撃の共通処理。|
|SKL-00085|移り香|距離3以内の敵1体|対象が持つ毒・出血・魅了を、その敵の上下左右に隣接する敵全員に各最大3スタックずつ複製する。元の敵のスタックは維持。|複製元とコピー可能な隣接敵が必要。発動時の値を固定し毒→出血→魅了。術者を付与元として既存の新規付与・上限・期間更新を適用。元の敵は変更しない。|
|SKL-00086|狂い咲き|距離3以内の敵1体|ATK150%。対象の毒・出血・魅了の合計1スタックにつき威力＋50%。最大ATK500%。|攻撃直前の元対象を参照。7スタック以上で500%。|
|SKL-00087|すり替え|距離3以内の敵1体。王は対象外。|対象と自身の位置を交換する。|経路無視。使用者の自発交換制限を適用。相手は外部移動、押出・引寄せではないため踏ん張り対象外。両者とも自力移動の特性を起動しない。|
|SKL-00088|包囲令|距離4以内の敵1体を指定|次の自軍3ターンの間、対象に対する味方全員の支援攻撃ダメージ＋50%。重複不可。|術者側から指定した元対象への支援に限る。お守り対象。発動ターンは数えず、再付与で期限更新。|
|SKL-00089|乾杯|自身以外の盤上の味方のうち、必殺ゲージが0の味方全員|必殺ゲージを2にする。|発動確定時のゲージ0の味方を記録、王可。対象なし不可。2にしてから追憶等の別加算を1回処理。|
|SKL-00090|花霞|自身と周囲8マスにいる味方全員|敵軍3ターンの間、回避率＋30%。重複不可。|発動時点で決定、王可。既存回避と加算、上限100%。|
|SKL-00091|幕引き|距離3以内の敵1体|ATK200%。対象が直前の敵軍ターンに行動した駒ならATK400%。|直前の相手手番に主行動した個体IDで判定。移動・通常・必殺・個体待機・再出撃を含む。支援・反応・自動処理・個体のないパスは除外。所属変更時に引き継がない。|

#### パッシブ

|ID|名称|対象・条件|採用効果|処理補足|
|---|---|---|---|---|
|PAS-00057|一途|前回の通常攻撃と同じ敵を通常攻撃する場合|与ダメージ＋100%。累積なし。|初回は対象外。移動後の通常攻撃を含む通常攻撃の実行時、肩代わり前の対象個体IDで比較。回避も記録。多段は1回、魅了自傷・中止等は記録しない。|
|PAS-00058|人見知り|自身の周囲8マスに敵がいない場合|回避率＋40%。|各Hitの回避判定時に生存敵を数え、王含む。既存回避に加算し上限100%。|
|PAS-00059|おてんば|自身が自力移動するたび|戦闘中ATK＋1。累積上限なし。|奇襲や自力移動を伴う技を含め、位置が変わった移動1回につき1。マス数で増やさない。外部移動・交換・配置・再出撃は除く。|
|PAS-00060|お調子者|自身が2体目以降の支援攻撃に参加する場合|与ダメージ＋50%。|実行した支援の2人目から各人の全Hitに適用。既存コンボ倍率とは別。残像で二重計数しない。|
|PAS-00061|倹約|自身が必殺技を発動した後|必殺ゲージ＋1。|ゲージを消費した本人に1発動1回。追憶とは独立。取消・不成立は加算なし。|
|PAS-00062|お守り|戦闘中1回|自身に付与される最初のデバフを無効化する。|最初に成立するデバフの付与1件を全スタックまとめて防ぐ。目くらまし・包囲令含む。攻撃ダメージは防がない。再出撃で消費を戻さない。|
|PAS-00063|道案内|味方が移動する際|自身のいるマスを通過できる。|同陣営の自力移動の経路だけ許可。着地不可。強制移動・敵には適用しない。|
|PAS-00064|負けず嫌い|自身よりATKが高い敵を攻撃する場合|与ダメージ＋50%。|各攻撃直前の実効ATK同士を比較。元対象基準。通常・支援・反撃・攻撃必殺等の攻撃ダメージが対象。|
|PAS-00065|健気|自身と味方の王だけが盤上に残っている場合|自身のATK＋100%・MOV＋1。|盤上生存の同陣営が本人と王の2体のみ。駒台・控えは除外し、盤面変化で再評価。|
|PAS-00066|移り気|前回の通常攻撃と異なる敵を通常攻撃する場合|与ダメージ＋50%。初回は対象外。|一途と同じ攻撃履歴を使い、前回の対象が存在し別個体の場合だけ。|
|PAS-00067|気品|自身のHPが満タンの間|通常攻撃のRNG＋1。|現在HP＝現在最大HP。支援・反撃・必殺射程は維持。|
|PAS-00068|社交家|周囲8マスにいる味方の種族1種類につき|自身のATK＋20%。最大＋60%。|本人以外の生存味方の種族コードを重複排除。王は既存の種族を持つ場合のみ数え、種族を新設しない。|
|PAS-00069|華麗|回避に成功するたび|自身の必殺ゲージ＋1。敵軍1ターンにつき1回まで。|敵手番中の最初の回避成功で加算。ダメージ無効化や軽減だけでは加算しない。|
|PAS-00070|喝采|自身の通常攻撃に味方が支援攻撃で参加するたび|自身の必殺ゲージ＋1。1行動につき最大＋2。|実行した支援個体ごとに1回。多段は1参加。主攻撃が必殺のせーのっ！は対象外。|
|PAS-00071|余裕|自身の必殺ゲージがMAXの間|通常攻撃・支援攻撃の与ダメージ＋50%。|本人の攻撃を開始する直前、当該攻撃のゲージ獲得前に判定。多段全Hitで維持。|
|PAS-00072|地の利|盤面の外周にいる場合|被ダメージを20%軽減。四隅にいる場合は40%軽減。|各Hitの実受け手の位置で判定。角は計40%。割合軽減を適用後、甲殻等の固定軽減。|
|PAS-00073|待ち伏せ|敵が自力移動を伴う行動を終えた際、自身の上下左右に隣接している場合|ATK100%で自動攻撃。敵軍1ターンにつき1回。|移動・自力移動技の本処理と支援・反応後、ターン終了処理前。移動した生存敵に隣接する各所持者が安定ID順に1Hit。時間停止中は不可。反応扱いで支援や再移動なし、既存の被弾・防御・反撃・反応ゲージを共用。決着・敵対解消時停止。|
|PAS-00074|気まぐれ|通常攻撃でHPダメージを与えた場合|毒・出血・魅了のいずれかを等確率で抽選して＋2。1攻撃につき1回。|奇襲含む。実HPが減少した生存実受け手に初回1度だけ抽選。多段時の再抽選なし。お守りで防がれても再抽選しない。|
|PAS-00075|仇討ち|自身以外の盤上の味方が敵に撃破されるたび|戦闘中の自身のATK＋1。累積上限なし。|既存の撃破帰属で判定。本人が盤上生存中、対象個体ごとに1回。生贄・合体・撤退など撃破以外では加算しない。|

### 夏祭りと里山・時空族33体（VER.068／Issue #75）

公開・正本同期済み067完成版e96f225から、TASK-00190・00191・00204・00206・00210の全登録とTASK-00211の「条件成立／board着手可」を照合して全33体を一括実装。No.00118〜00147はF18・E12の通常属性、00148クロノア／TIM-0001・S、00149バステト／TIM-0002・A、00150エステル／TIM-0003・BはNAMED。TIM時空族は種族補正なし。基礎値と割当は上表。068追加時は全210非王、現行は通常340種・所有341種類・有効図鑑342形態、既存の出現・初期選択・獲得・編成／同種NAMED制限・育成／覚醒／合成・図鑑／SHOWCASE／詳細・戦闘へ接続する。既存117体へ新特性を付与せず、既存の所有・成長・進行・過去の獲得記録を維持する。

救出は味方選択→術者に上下左右で隣接する空きマスの選択で確定する。方向指定の薙ぎ払いと中心指定の大輪は既存の中心／方向プレビュー→再タップまたは発動確定を共用。選択中・取消・回転ではHP・位置・ゲージ・手番を変更しない。通常ステータスのMOVは健脚・追い風を反映する。技の演出は既存7種類と正式4ロールを使い、表示枠・黄金の王盤・台座・アイコン図柄と演出速度／スキップを維持する。

実装状態はtacticalEffects／完了時計と個体別battleOnce068、foresightClock068、afterimage068、feign068、plunderAttack068、earlyBirdApplied068、hpLoss068／lastLoss068へ保存する。根性・先制・擬死の戦闘中1回は捕獲・再出撃で復活させず、新しい戦闘で初期化。早熟は開始時の生存盤上個体だけに各階層1回、旧保存再開・同階層の再構築で再加算しない。外部移動は残像を新設しない。HP損失は実減少量だけを発生時の所属と完了フェーズで集計し、捕獲・所属変更・離脱・階層移行では対象履歴を解除する。予測はコピーへ同じ処理を適用し、本戦の状態・乱数・保存を変更しない。敵AIも同じ合法対象・救出先・期間効果を参照する。

正式132PNGを正式No.・役割・保存名・容量／SHA256と照合し、原本を無変更保持。00135のAttackと00149のArt／Attackは正式v02、他129点v01。既存の等比縮小・透過WebP派生のみ公開し、Piece／Art／Face／Attackと可視矩形を独立登録。[132素材公開パス](VER068_ARCHIVE_HANDOFF.md)・[寸法／SHA256](VER068_ASSET_MANIFEST.json)を公開し、非公開素材・正本のリンクは載せない。

以下の共通規格・汎用15必殺・15パッシブ・時空族の固有3必殺と5パッシブを実装済み。既存の無関係な挙動は維持する。

- 対象は原則として盤上生存個体。距離はマンハッタン、隣接は上下左右、周囲8マスは斜め込み。王の可否は既存共通則と個別の指定を適用。既存の王の降臨・決着、NAMEDの編成・再出撃条件は維持。
- 新必殺は★1から各ゲージ5・1行動、再充填で再使用可。取消・不成立は消費なし。攻撃必殺は発動時実効ATKを固定し対象ごと1Hit、支援・二刀を自動追加しない。現行の注目・挑発、肩代わり・分配、回避・軽減、命中ゲージ、割込・捕獲・勝敗を共用。
- 範囲攻撃は合法敵が1体以上必要。発動時に選んだ範囲の適格個体を安定ID順に処理し、各Hit前に生存・敵対・範囲と合法性を再確認。跳弾は個別規定。使用者の撃破・陣営変更・決着で残りを止める。非攻撃の補助・妨害は攻撃Hitを発生させない。
- 割合ATK強化は成長・固定加算の後、現行の割合補正と合算。条件付き与ダメージ倍率と被ダメージ軽減は分ける。割合軽減は加算で最大100%。端数・最低1は現行。甲殻の固定減算で0なら通常は最低1を再適用しない。ただしNo.00122ダンゴムシは甲殻適用直前が正なら各Hit最低1。
- ターン数は指定陣営の完了ターンで数え、最後の支援・反応を含めて処理。次の自軍ターン指定は発動ターンを含めない。同名の期間効果は原則更新。既存の解除・所属変更規則と各技の固有条件を尊重。戦闘中1回の消費は同じ戦闘の再開・再出撃で復活させない。
- 予測・AI・実行を共通化し、予測・表示・取消で乱数や本番状態を進めない。新しい期間・戦闘内フラグ・残像の移動元・ターン別HP損失を保存復元し、旧セーブの欠損値のみ補完。

#### 汎用必殺15種

|ID|名称|対象|採用効果|処理補足|
|---|---|---|---|---|
|SKL-00055|挟撃|隣接する敵1体|ATK200%。対象を挟んで自分の反対側に味方がいればATK400%。|隣接は上下左右。攻撃確定時、狙った敵の真向かいの隣マスに生存味方（王可）がいれば400%。肩代わり後に位置を取り直さない。|
|SKL-00056|薙ぎ払い|上下左右から選んだ方向の前方横3マス|正面1マスとその左右各1マスにいる敵へ各ATK150%。|選択した向きに対し直交する左右へ1マスずつ。範囲は雷撃と同じ合法性・安定順。盤外除外。|
|SKL-00057|飛び蹴り|上下左右の直線で2マス先の敵1体|間の空きマスへ移動してATK250%で攻撃。|中間マスが空きで自力移動可能、着地後も対象が合法な時のみ。足止め中は不可。命中しなくても移動確定。追加の通常攻撃なし。|
|SKL-00058|跳弾|距離3以内の敵1体から最大3体|1体目にATK200%。そこから距離2以内の別の敵へ150%、さらに距離2以内の別の敵へ100%。|初撃のみ指定。直前に狙った敵のマスから最寄りの未選択の合法敵へ自動。同距離は安定ID順。身代わり先を起点にしない。撃破・回避でも候補があれば継続。候補なし・共通中断で終了。|
|SKL-00059|追い討ち|距離2以内の敵1体|ATK150%。対象の残りHPが50%以下ならATK350%。|発動直前の元対象HP×2≦現在の最大HPで350%。肩代わり発生後は再判定しない。|
|SKL-00060|大輪|距離3以内の指定マスを囲む8マス|指定した中心を除く周囲8マスの敵へ各ATK200%。|中心は盤内の空きマスも可。中心に誰がいても除外。周囲の合法敵が1体以上必要。|
|SKL-00061|捨て身|隣接する敵1体|ATK500%。発動後、自分の最大HPの20%を消費。消費によるHP低下は最低1まで。|攻撃と反応を終えて本人が生存・同陣営なら、命中にかかわらず最大HP×20%の切り捨てを直接消費。軽減・転送・被弾加算・根性なし。復活不可。|
|SKL-00062|引き寄せ|上下左右の直線3マス以内の敵1体|ATK100%。自身の隣まで引き寄せる。王は移動対象外。|豪腕同様に元対象の実HP減少・生存・敵対が条件。手前へ空きマスだけ進め、最初の駒の直前で止める。隣接済み・王・踏ん張りは移動だけ不発。衝突ダメージなし。|
|SKL-00063|威嚇|距離3以内の敵1体|敵軍3ターンの間、ATKを50%低下させる。|強化込み実効ATKに0.5倍を1回、端数切り捨て。同効果の再付与は期間更新。|
|SKL-00064|封印|距離3以内の敵1体|敵軍3ターンの間、必殺技を使用禁止にする。|ゲージと蓄積は維持。使用だけを禁止し、発動済み効果や自動効果は維持。|
|SKL-00065|煙幕|自身の周囲8マスの敵全員|敵軍3ターンの間、支援攻撃に参加できなくする。|支援参加のみ禁止。主攻撃・反撃・見切を止めない。残像からの参加も不可。|
|SKL-00066|救出|距離3以内の味方1体|自身に隣接する空きマスへ移動させる。|自身以外の味方（王可）→術者の上下左右の空きマスを選択。経路無視。足止め中の味方も外部移動可。空きなしは不可。強制移動で踏ん張り・残像を発動させない。|
|SKL-00067|差し入れ|距離無制限・自身以外の味方1体|必殺ゲージを2増加させる。|王可。ゲージ上限5。満タンは選択不可、4なら5まで。|
|SKL-00068|浄化|距離3以内の味方1体|毒・出血・魅了・足止めを全解除する。|自身と王も選択可。列挙4種のいずれかがある対象のみ。解除元の蓄積・残り期間も消す。他の異常は残す。|
|SKL-00069|追い風|盤上の味方全員|次の自軍3ターンの間、MOV＋1。|発動時点の生存盤上味方に付与。自身・王を含む。石像の移動不可は維持。後出撃に遡及しない。同効果は期間更新。|

#### 汎用パッシブ15種

|ID|名称|条件|採用効果|処理補足|
|---|---|---|---|---|
|PAS-00037|下剋上|自身より高ランクの敵|与える攻撃ダメージ＋50%。王は対象外。|F＜E＜D＜C＜B＜A＜S。元対象が上位の非王なら、通常・支援・反応・攻撃必殺の攻撃ダメージを1.5倍。継続ダメージ・自傷・反射は対象外。|
|PAS-00038|背水|自身のHPが30%以下|ATK＋100%。|攻撃の直前、現在HPと現在最大HPを整数比で比較。HP回復で条件から外れれば解除。|
|PAS-00039|孤高|周囲8マスに味方がいない|ATK＋50%。|自身を除く生存盤上味方で判定。味方王も数える。隣接状況の変化を反映。|
|PAS-00040|群れ|周囲8マスの同種族の味方|該当する味方1体につき自身のATK＋20%。|自身を除く同種族の生存盤上味方だけを数え、20%×人数を加算。移動や離脱を反映。|
|PAS-00041|先制|戦闘中、自身の最初の通常攻撃|その通常攻撃のダメージ＋100%。|移動後の通常攻撃を含む。最初の通常攻撃を実行した時に1回消費。回避・0でも消費し、同じ通常攻撃の全Hitが対象。支援・必殺・取消や魅了の自傷への置換は対象外。|
|PAS-00042|略奪|自身が敵を撃破するたび|自身のATKを戦闘中＋2。累積上限なし。|既存の撃破帰属で本人が倒した敵1体ごとに成長後の固定値＋2、次の攻撃から割合補正前に反映。無帰属・味方・自傷を加算せず、同一撃破を二重計上しない。所属変更・離脱・終戦で解除。|
|PAS-00043|根性|戦闘中1回、致死ダメージを受けた時|HP1で耐える。|軽減・無効後、実際に致死となった1回だけ。毒・出血・自傷・反射も含む。即死・消滅などダメージ以外は対象外。後続Hitで再度致死なら撃破。無敵は付けない。|
|PAS-00044|軽業|距離1からの攻撃を受ける時|回避率＋40%。|各Hitで実攻撃者の本体と実受け手の距離を判定。既存回避率に加算、上限100%。|
|PAS-00045|踏ん張り|敵が自身を押し出す・引き寄せる時|敵による押し出し・引き寄せを無効化する。|豪腕と引き寄せの移動を防止。攻撃ダメージは残す。味方の救出・交換には影響なし。|
|PAS-00046|甲殻|攻撃を受けるたび|1Hitごとの攻撃ダメージを固定値2軽減。No.00122ダンゴムシのみ軽減直前が正なら最低1、石臼龍は最低0。|実受け手の割合軽減・端数処理後に固定2を減算。ダンゴムシは敵味方・KING共通、《堅牢》併用も最低1。元の0・完全軽減・無効・回避は0、毒／出血とHP・ゲージは従来通り。予測・AI・実戦は同じ受撃処理。|
|PAS-00047|擬死|戦闘中1回、残りHPが20%以下になった時|次の敵軍ターン中、直接攻撃の対象から外れる。|HP減少後に生存・20%以下で初回予約。根性適用後も判定。次の敵軍1ターンだけ直接の攻撃対象から除外。範囲巻き込み、継続ダメージ、既存の肩代わりは無効化しない。擬死者の挑発で他の直接対象を封鎖しない。|
|PAS-00048|健脚|HP満タン時|MOV＋2。|実行前の現在HP＝現在最大HPで加算。移動候補と実行で同じ判定。追い風と加算。|
|PAS-00049|援護|支援攻撃への参加時|支援攻撃に参加する時だけRNG＋1。|支援候補の選出・再判定時のみ。通常・反撃・必殺射程は維持。注目・挑発等は既存順。|
|PAS-00050|早熟|戦闘開始時|自身の必殺ゲージ＋2。|各階層の戦闘開始処理で同一個体1回。持越しに加算し上限5。再出撃・捕獲・再開では再加算しない。|
|PAS-00051|結束|上下左右の隣接味方|隣接する味方1体につき自身の被ダメージを10%軽減。|自身を除く上下左右の生存味方（王含む）を各Hitで数える。既存の割合軽減と加算し上限100%。|

関連効果は威嚇 DEB-00006、封印 DEB-00007、煙幕 DEB-00008、追い風 BUF-00022、略奪 BUF-00023、擬死 BUF-00024。浄化・時の巻き戻しは毒、出血、魅了、足止めの4種だけを解除。

#### 時空族のパッシブ5種と必殺3種

|区分|名称|採用効果|処理補足|
|---|---|---|---|
|天|未来視|敵軍ターンごとに、自身が受ける最初の1HITの回避率＋70%。|敵軍ターン開始時に枠を1回分用意。その本人が受ける最初の攻撃Hitで、回避成功・失敗を問わず消費。既存回避と加算し上限100%。奇跡とは別判定。毒・出血などは対象外。|
|天|終刻|攻撃対象の必殺ゲージ1につき与ダメージ＋20%。最大＋100%。《終末の選別》にも適用。|各攻撃の直前、肩代わり前に狙った敵のゲージを参照し、今回の被弾加算は含めない。通常・支援・攻撃必殺等の攻撃ダメージに乗算。|
|地|残像|自力移動後、次の自軍ターン終了まで移動元からも支援攻撃が可能。移動元と現在位置からの重複支援なし。|移動後に通常攻撃する場合の自力移動も含む。現位置か移動元のいずれかで元対象に射程が届けば本人が1回参加。支援順・ゲージも1回分。残像は駒を置かず、他の駒の通行や配置を妨げない。反撃距離と本人の被弾位置は本体基準。外部移動で新設しない。次の自力移動で移動元を更新。|
|地|時盗|通常攻撃でHPダメージを与えた時、対象の必殺ゲージを1奪い、自身に加算する。1攻撃につき1回。|移動後の通常攻撃を含む。通常の命中ゲージ加算後、実際にHPが減った最初の実受け手から1を引く。0未満にしない。本人が上限5でも相手は減る。通常攻撃の加算とは別。支援・反応・必殺では奪わない。|
|人|追憶|自身以外の味方が必殺技を発動するたび、自身の必殺ゲージ＋1。|受け手が盤上生存中、味方（王も可）の必殺実行確定ごとに1回、上限5。対象数やHit数で増やさない。自己発動・取消・不成立は対象外。|
|天|終末の選別|距離3以内の敵1体にATK300%のダメージ。HPダメージを与えた場合、被弾によるゲージ加算後に対象の必殺ゲージを0にする。終刻を適用。対象ゲージ0〜5の順に300／360／420／480／540／600%。|元対象への1Hit。終刻の倍率判定後、肩代わりを含めHPが実際に減少した実受け手のゲージだけを被弾加算直後に0にする。回避・実ダメージ0は消去なし。後続の反撃などは通常どおり加算。|
|地|砂の停滞|距離3以内の敵1体の時間を停止する。敵軍2ターンの間、移動・通常攻撃・必殺・支援・反撃・見切を封じる。王は対象外。|非攻撃。列挙された能動行動・支援・反応を止める。守護・被弾ゲージ・毒・出血・期限等の自動処理は継続。待機は可。本人の移動を禁止し、外部からの移動は既存の足止めに準じる。再付与は期間更新。|
|人|時の巻き戻し|距離を問わず自身を含む盤上の味方1体が、直前の敵軍ターン中に失ったHPを全て回復。毒・出血・魅了・足止めを解除する。撃破済みの味方は対象外。|王も対象。直前の敵軍ターンに本人が実際に失ったHPを累計。通常・必殺・支援・反応・毒・出血・自傷・肩代わり等、発生時点で計上し、過剰分や回避・無効・最大HP変動は含めない。現在最大HPまで回復。解除は列挙4種のみ。位置・ゲージ・撃破・捕獲を巻き戻さない。回復・解除ともに効果がない時は対象不可。所属変更や階層移行で損失履歴を引き継がない。|

### 新規F/E30体（VER.067／Issue #74）

No.00088〜00117を正式追加。F18・E12、全員通常属性（非NAMED）。種族はBST魔獣13体・HUM人間10体・DEM魔族5体・GOLゴーレム2体。Lv1／★1の基礎値・種族別No.は正式マスターを使用し、性能と必殺は上表。既存87非王＋30体＝117非王へ追加（現行は通常340種・所有341種類・有効図鑑342形態）。初期選択・通常敵・捕獲／勝利後獲得抽選・編成／同種NAMED制限・成長／覚醒／合成・図鑑／SHOWCASE／詳細・戦闘／保存へ既存の共通データから反映する。出現率・ランク解禁・報酬・敵数・育成式と、既存生成済み軍団・所有個体・進行は維持し、新規の固定付与は行わない。

全員に共通支援を適用し、個別特性は母鶏henの守護PAS-00005、酔っ払いdrunkardの幻惑PAS-00022、岩ころpebbleの鉄壁PAS-00006と守護PAS-00005だけ。ほか27体に個別特性を追加しない。母鶏の仁王立ちと守護は既存の距離1→2拡張を使い、ヒヨコとの専用補正なし。既存117体共通の成長・抽選・獲得・編成処理を用い、066までのキャラ性能・乱舞／吸血／反撃開始／毒胞子・黄金の王盤と操作性を維持する。

ヒヨコchick・酔っ払いdrunkard・バルーンフィッシュballoonFishに割り当てた挑発taunt／SKL-00006・DEB-00001は、既存の期間効果と対象／支援転送処理へ接続する。発動時のマンハッタン距離2以内の全生存敵（王可）へ、敵軍3完了ターンの挑発を付与する。直接通常攻撃・攻撃必殺は選定挑発者のみ、射程外では他敵を狙えない。支援参加は元対象との射程で判定し、別の味方に向く支援Hitは挑発者へ転送する。絶対守護優先、全量肩代わりの順位と各Hitの生存／所属判定は既存通り。移動・待機・非攻撃技・反撃／見切は制限しない。付与後の距離変更では解除せず、ゲージ5・1行動、再充填で再使用可能。旧1戦闘1回の説明・deprecated指定はこの現行割当へ適用しない。

同一敵の期間挑発は最後の付与で上書きし、再付与で期限を更新する。既存の常時パッシブ挑発候補と重なる場合は、同じ現在HP最大→個体ID順で選定する。注目の優先と既存パッシブ挑発の周囲8マス／離脱解除は維持。期間効果はtacticalEffectsの既存時計・保存・解除を共用し、3回目の敵軍完了の全反応後に失効、付与元または対象の撃破／捕獲／消滅／所属変更・階層／終戦で解除する。067で確定発動した期間挑発にだけrulesVersion:67を記録し、旧版で廃止された保存効果を復活させない。状態表示は期間バッジを重複させず、AI・予測は既存の合法判定と同じ実処理を使用する。

30体×Art／Piece／Face／Attackの正式120PNG（登録v01）を正式ID・役割・保存名・メタデータと照合し、取得サイズ／SHA256を確認して原本を無変更保持。既存の等比縮小・透過WebP設定によるゲーム用派生だけを公開する。4ロール・Piece可視矩形・Art／Attack可視矩形を独立登録し、既存画像・台座・棚・アイコン図柄とレイアウトを維持。技演出は既存12種の割当を使用し、通常1.5秒・高速0.75秒・OFF／タップスキップを維持する。[120素材の公開パス](VER067_ARCHIVE_HANDOFF.md)・[寸法とSHA256](VER067_ASSET_MANIFEST.json)を公開し、非公開の原本・正本リンクは載せない。

### 盾姫族3体・低ランク11体（VER.066／Issue #73）

No.00074〜00087を正式追加。新種族SHD（盾姫族、補正なし）のセレスティア・ミレイア・リネットだけNAMED、残る11体は通常属性・共通支援以外のパッシブなし。Lv1・★1基礎値と必殺割当は上表、リネットはHP140／ATK3／MOV3／通常RNG1。当時の全87非王へ拡張（現行は通常340種・所有341種類・有効図鑑342形態）し、初期選択・通常敵・獲得・編成／同種NAMED制限・育成／覚醒・図鑑／SHOWCASE／詳細・戦闘／保存を共通マスターで接続。既存73体・王4形態・乱舞／吸血／始祖たる所以・解禁階層／抽選ウェイト・育成式・獲得抽選・生成済み軍団と既存セーブを維持する。No.00088〜00117はVER.067で正式実装済み。

セレスティアは既存の絶対守護、ミレイアは既存の堅牢を使用。ミレイアの重装甲50%と堅牢50%は実攻撃者との距離2以上で加算100%、0ダメージとなり実HP減少による反撃は発動しない。低ランク11体の技は毒胞子以外すべて既存技を流用する。

反撃開始counterStart／SKL-00054・BUF-00021は自分への期間バフ。敵軍3完了ターン有効、ゲージ5・1行動・再充填可。各攻撃Hitで既存の全量肩代わり（絶対守護＞挑発の支援転送＞護衛＞守護）を先に判定し、成立しない場合だけ同陣営の他の味方（王含む）へのダメージ50%を1体が肩代わりする。半量の条件は効果中のリネットから実攻撃者へマンハッタン距離3以内。元対象本人を候補から除外、同順位は現在HP最大→安定ID順。リネットが上下左右に隣接する味方は既存の守護で全量となり、全量と半量は重ならない。リネット自身への直接攻撃は分割しない。

分配は軽減前の生ダメージについて、リネット側floor(生ダメージ÷2)、元の味方側は残りとする。分配後に各実受け手へそれぞれ既存の回避・軽減・命中ゲージ・状態付与等を適用し、リネットの幻惑・鉄壁も有効。0の取り分は最低1にせず、再転送・余剰ダメージ転送なし。元対象→半量受け手の安定順で共通Hit処理を使い、決着・攻撃者離脱等の既存中断条件を維持する。支援参加と初撃吸血は分配で二重発動させない。

効果中のリネットは直接・全量・半量のいずれでも、実HPが減り生存したHitごとに距離3以内の生存敵対実攻撃者へ独立30%で実効ATK300%反撃する。通常RNG1と反撃RNG3は別管理。乱舞に対しても毎Hit抽選し、通常の反撃パッシブが乱舞1発動につき最初の合法機会1回である規則は維持する。反撃パッシブを常設せず、既存の非再帰反応スタック・回避／軽減／守護・反撃連鎖・生存／所属／決着条件を共用する。行動消費・追加支援なし、反撃発動時のゲージ加算は既存規格。

反撃開始は同一効果を重ねず再発動で期限更新。敵軍3回目の完了ターンの全Hit・反応後に失効し、撃破・捕獲・消滅・所属変更・階層突破・終戦で解除する。tacticalEffectsのsourceId／sourceSide／expiresSide／expiresAtと完了時計をそのまま保存・復元し、再読込で再付与しない。敵AIは既存の危険度評価で使用し、予測は実処理をコピーへ適用して実戦状態／乱数を消費しない。

毒胞子poisonSpores／SKL-00053は自分中心の斜めを含む周囲8マスの全合法敵へ、発動時の実効ATK100%固定・各1Hit。通常RNG2のマンハッタン菱形とは別。実HPが減り生存した敵実受け手だけに毒＋1（DEB-00003）を付与し、回避・0・撃破には付与しない。毒の無上限蓄積・処理時点・解除を維持する。範囲プレビュー→確認発動、合法敵なしは不可、安定ID順と各Hit直前の再判定、反応／中断／決着・AI／予測／保存を既存範囲必殺と共用する。ゲージ5・1行動・再充填可、支援・二刀の追加なし。

14体×Piece／Art／Face／Attackの正式56PNGは登録リンクとSHA256を照合し無変更保持、透過等比縮小WebP派生だけを公開する。00081〜00083のPieceは採用v02、他は登録v01。4ロールと可視矩形を独立登録し、既存台座・黄金の王盤・図鑑棚・アイコン図柄と表示枠を維持。反撃開始は既存selfBuff／shield、毒胞子はmagic／binding、他12技も既存の共通演出を使用する。[正式56素材公開パス](VER066_ARCHIVE_HANDOFF.md)と[寸法・SHA256](VER066_ASSET_MANIFEST.json)を公開し、非公開原本リンクは載せない。

### 確率連撃の解決・予測・保存（VER.065／Issue #72）

乱舞の継続は既存の明示的な反応スタック内で解決する。各HitへfirstHitを渡し（吸血の共通定義は保持するが現行4人へ割当なし）、乱舞の全Hitは同じ支援参加番号／倍率と反撃抽選済み状態を共有する。継続抽選はそのHit由来の反応が完了してから、現在盤面で次Hitが合法な場合だけ実施。長さ制限やシミュレーション用上限を実戦へ持ち込まない。継続抽選の結果はflurryContinuationイベントとして実行結果へ記録し、既存攻撃・ダメージ・回復・捕獲の表示順序を維持する。

予測・AIは同じ戦闘処理をコピーへ適用し、実戦乱数・実状態・保存を変更しない。乱舞の予測では固定の継続失敗値を使い初撃だけの参考経路とし、継続抽選に到達した結果はrandomDamageとして不確定扱い、追加Hitによる確定撃破を仮定しない。初撃後に既存終了条件を満たした場合は抽選自体を行わない。始祖たる所以は実処理と共通の合法な敵味方対象・発動時実効ATK・直接撃破時吸収を評価し、味方への損失を加味する。予測は継続失敗値で初撃の参考経路とし、確率技として追加Hitや吸収を保証しない。1行動の全Hit・反応・回復・捕獲等を解決して演出前に原子的保存、再開は確定済み結果を引き継ぎ、追撃抽選・回復・報酬を再実行しない。保存形式・既存所有Lv／EXP・基礎性能・素材・盤面と操作は維持、HOME名は「セカソコ！VER.070」、保存版v0.0.70。

### 黒咲 美歌・吸血族と出血（VER.063／Issue #70）

黒咲 美歌00060／IDL-0002、始祖の吸血姫 アルシェテルナ00070／VAM-0001、ルシア00071／VAM-0002、ミルア00072／VAM-0003、ヴァレリア00073／VAM-0004を正式追加。全員NAMED、Lv1／★1の上表基礎値。吸血族VAMの種族補正はない。初期選択・図鑑／SHOWCASE・通常敵・獲得・所有／成長・編成・戦闘へ共通MASTERから接続し、ランク解禁・抽選ウェイトは維持。学園組00061〜00069はVER.064で正式実装済み。既存個体のLv・EXP・覚醒・所有・保存キー・画像・ロゴ・アイコン・URLは維持する。

魔性enchantment／PAS-00027は通常（移動後を含む）・支援の実HP減少Hitごと、生存する敵実受け手へ魅了＋1。反撃・見切・必殺は対象外。魅了上限10、10完了ターン・再付与期限更新、付与元・解除は共通。魔性の歌姫charmSong／SKL-00045は自身距離3以内の敵盤上全員へ魅了＋2、非攻撃・ダメージなし。

出血bleed／DEB-00005は上限なし、被付与陣営の行動・全反応後のターン終了時に1stack固定1ダメージ、7回目の処理後消失。再付与で残り7回へ更新。毒とは独立し、同陣営の毒処理の後に出血を安定ID順で処理、王決着で停止。攻撃・回避・軽減・肩代わり・反応・被弾ゲージ・注目を発生させない。最後の付与元ID・所属、関与／撃破EXP・捕獲・王HP0・保存を既存状態ダメージと共用。受け手の捕獲・所属変更・離脱・終戦で解除。

裂傷laceration／PAS-00031は通常（移動後を含む）・支援・反撃の実HP減少Hitごと、生存敵実受け手へ出血＋1。失血bloodLoss／PAS-00035は代わりに＋2、裂傷と重複しない。共通吸血vampirism／PAS-00032は定義を変えず、00070〜00073と00207には割り当てない。共通版は各発動の初撃が実HPを減らした場合だけ、裂傷／失血付与後の実受け手の出血数ぶん自己回復（満HP上限）。初撃回避・0では後続不発、支援・反撃は独立発動。撃破初撃は新規出血を加えず撃破前の数、後続の撃破Hitでは発動しない。見切・必殺へ裂傷／失血／共通吸血を自動追加しない。No.00070は別定義の専用吸血progenitorVampirism／PAS-00132だけを持つ。本人の直接攻撃（通常・支援・反撃・必殺初撃／追撃）で敵を倒したHitごと、解除前の実受け手の既存出血数N（付与者不問、致死Hitの新規分除外）と本人の撃破直前最大HPからfloor(最大HP×N/100)を回復し満HPで止める。N=0は0、味方・他者の撃破・状態ダメージ死は対象外。

始祖progenitor／PAS-00033・BUF-00019：敵フェーズ開始時、距離3以内の敵の攻撃先を本人へ固定。既存注目のフェーズ固定だけを共用し、始祖による固定を注目より優先、移動後もそのフェーズ中は既存の固定規則を維持する。注目スタック・ATK10%は付けない。自フェーズ開始時、盤上生存本人からマンハッタン距離3以内の盤上生存敵全員（KING含む）へ出血＋1。初回の実戦開始・配置確定にも同じ規則を一度だけ適用し、保存読込・再描画・予測から実戦の効果を再実行しない。各被攻撃Hit直前のHP減少割合を固有回避率とし、満HP0%、上限70%。既存の確定回避・無効等は共通判定を維持する。成功ごとに戦闘中ATK固定＋1、距離不問の盤上生存敵全体に出血＋1、必殺ゲージ＋1（上限5）。回避時の反撃なし、回避ではHPを回復せず、次Hitもその時点のHPで再計算。回避せず実HP減少を受け双方生存・敵対・射程内等の既存条件を満たした実攻撃者へ80%でATK100%反撃1Hit、命中時出血＋1。通常50%の重複抽選なし。共通反撃を参照する母神の加護の対象にも含める。旧progenitorHPBonus／progenitorAttackBonusは読み込みで再加算・初期化せず、従来の捕獲／所属変更／消滅／階層突破／戦闘終了まで保持。

血気乱舞flurry／PAS-00034は共有定義・履歴を保持するが、VER.084.2のNo.00070には割り当てない。共有定義は通常（移動後を含む）・支援・反撃の各Hitと全割込後、現在の敵出血S%（最大80%）で同じ元対象にATK100%の追撃、独立抽選・上限なし。回避・0でも継続、見切・必殺は対象外、支援番号／倍率・ゲージと乱舞1発動の最初の成立機会1回だけの被反撃抽選を保持。No.00070の追撃は下記必殺そのものだけで、通常系から開始しない。

女王queen／PAS-00036は被攻撃Hitごと独立10%ダメージ無効。奇跡同系統・回避とは別。0ダメージHitの被弾ゲージ・注目は共通、毒・出血・反射には発動しない。

- 始祖たる所以ancestralRite／SKL-00049：ゲージ5・1行動、距離無制限の盤上生存敵または味方1体。自身・自軍KING・盤外／駒台／控えは選択不可、敵KING可、出血0でも使用可。発動時実効ATK100%で初撃、各Hitと全割込後に元対象・術者の生存／所属・合法性・決着を再検証し、続行可能なら毎回独立70%で同じ元対象に同威力の追撃、上限なし。回避・0でも続行抽選、追加支援・二刀なし。命中した各Hitに敵味方を問わず出血＋2（回避時なし）。初撃／追撃そのもので直接倒した実受け手だけ、解除前の最大HPの15%を本人の最大HPと現在HPへ同量加算し、成長・個体固定加算込みのbattleStats ATKの50%を加算する。各値を倒した実受け手1体ごとにfloorし、最低保証・端数持越しなし。外部一時ATK倍率は重複転写しない。能力は独立battleBonus（最大HP／残存追加HP／ATK）へ戦闘中累積し、既存の追加HP先消費・捕獲／所属変更／終戦時解除・次階層への本来の残HP引継ぎを共用。敵の直接撃破時は吸収前の本人最大HPと相手既存出血による専用吸血も別に一度だけ処理し、味方では吸収のみ。直接倒した非王はannihilatedUnitsへ移し捕獲・奪還・再出撃・獲得候補から除外。永久所有駒は探索中だけ出撃不可、所有・育成・IDを消さず次の新規探索で復帰。自分・自軍KINGが守護等で受け手になる場合も既存のダメージ／王決着を尊重するが吸収せず、術者死亡時も回復で復活しない。敵KING撃破は通常の即時決着。後から出血死した場合や反撃など別攻撃の撃破には吸収・復帰禁止を適用せず、状態ダメージ死には専用吸血も発動しない。defeatCauses0842とdeath／statusDamageで致死原因を区別し、状態死の通常捕獲・帰属／EXPを維持。味方への直接攻撃で同陣営の反撃・撃破報酬を作らない。選択は敵味方を色と文言で区別し、直接撃破時の離脱と味方を失う危険・確率連撃を専用確認画面で示す。取消／不成立は無消費、再充填で再使用可。
- 血華乱舞bloodBlossom／SKL-00050：射程1合法敵単体へATK100%×3Hit、実HP減少した生存実受け手へ各Hit技固有出血＋2。二刀・乱舞・吸血・裂傷の追加なし。全出血付与処理後に1回、生存盤上敵味方の出血合計Sに対しceil(S/20)だけ本人のHPを現在最大まで回復（S=0/1/20/21/100で0/1/1/2/5）。出血を消費せず、使用者死亡時は復活なし、反射・反撃で追加回復しない。
- 紅霧crimsonMist／SKL-00051：中心距離4以内、十字5マスの合法敵へ発動時実効ATK150%固定各1Hit、実HP減少した生存実受け手へ技固有出血＋3。注目・挑発・守護・回避・軽減・反応・途中停止を共用。全出血付与処理後に1回、生存盤上敵味方の出血合計Sに対しceil(S/20)だけ本人のHPを現在最大まで回復（S=0/1/20/21/100で0/1/1/2/5）。出血を消費せず、使用者死亡時は復活なし、反射・反撃で追加回復しない。
- 血漿の鏡bloodMirror／SKL-00052・BUF-00020：非攻撃発動、発動時点の生存盤上敵全員（敵王を含む）へ距離無制限で各1回出血＋2・残り7回更新。味方・駒台・撃破済みは対象外で継続中の自動付与なし。自身へ敵軍3完了ターンの反射。生存実受け手として攻撃HP減少した各Hit、floor(軽減後実HP減少×実攻撃者出血stack÷10)を実攻撃者へ反射、上限・距離制限なし。回避・軽減・肩代わり不可、通常反撃の前に解決し、反射から反射・反撃・見切・裂傷／失血・吸血等を誘発しない。ヴァレリアの撃破Hitは反射なし、反射で攻撃者撃破なら通常反撃なし。再付与期限更新・解除は既存期間バフ規格。全出血付与処理後に1回、生存盤上敵味方の出血合計Sに対しceil(S/20)だけ本人のHPを現在最大まで回復（S=0/1/20/21/100で0/1/1/2/5）。出血を消費せず、使用者死亡時は復活なし、反射・反撃で追加回復しない。血漿の鏡は発動時だけで、反射時は回復しない。

5必殺ともゲージ5・合法確定時1行動・再充填可。取消・不成立無消費。敵AIは攻撃必殺に共通予測、非攻撃技に魅了・回復・反射の共通方式による評価を使用する。出血数と残り回数、始祖の現在敵出血S／累計BとATK固定加算（旧HP加算は残存分のみ）、血漿の鏡の残存期間を既存状態UIへ表示し、回復／出血／反射は実イベントから表示する。

正式20PNG原本は非公開で無変更保持し、既存変換スクリプトの等比縮小・透過WebP派生だけを公開。各4役は独立参照、Piece可視矩形・Art／Attackの可視矩形を登録して既存fit処理を利用する。00070のPieceは正式採用v02。公開パス・寸法・容量・SHA256はdocs/VER063_ASSET_MANIFEST.json、一覧はdocs/VER063_ARCHIVE_HANDOFF.md。素材図柄や既存台座・装飾・サイズ規格を変更しない。必殺FXは既存7種類の共通基盤で各5技へ割当、SEなし。

正式作品名は『お気に入りの彼女と、世界の底へ。』、略称セカソコ！。ページタイトルとゲーム内の作品名文字を更新し、旧「手駒編」の作品名表記を外す。既存画像・保存キー・保存データ・リポジトリ／公開URL・旧版成果物は変更しない。HOME名はセカソコ！VER.068、保存タグv0.0.68。


### 新22体と共通特性・必殺（VER.059／Issue #64）

058公開・正本同期完成版v0.0.58（eaf32b4）を継承。No.00038〜00059の採用済み基礎値をそのまま使用し、056のHP×2／ATK÷4を再適用しない。既存37通常種類・王4形態・ランク解禁／重み・成長／経験／覚醒／合成・獲得率／戦闘倍率は維持。通常340種類の内訳はS22／A34／B42／C48／D52／E60／F82（088追加3人、087悪魔30体と086.1の騎士・弓兵F化を反映）。初期選択・通常敵・DEBUG・捕獲／獲得・図鑑／SHOWCASE・育成／覚醒／合成は共通マスターから動的追加、既存データへの無料配布・再選択なし。

INS昆虫族を表示・検索へ追加。No.00044は流離う結人（さすらう ゆいと）、00045は神影 伊織（みかげ いおり）。00047はC。軽音部は桜庭 琴音（さくらば ことね／ギター）、月代 詩音（つきしろ しおん／4弦ベース）、朝比奈 奏（あさひな かなで／フルドラム）。詩音の反撃、奏のMOV0／音楽／軽音を維持し旧案を戻さない。正式No.・種族別No.・既存素材のファイル名を保持する。

- 00038／BST-0007：kobold、コボルト、F、通常属性。
- 00039／DEM-0005：mandragora、マンドラゴラ、F、通常属性。
- 00040／INS-0001：metalSpider、メタルスパイダー、F、通常属性。
- 00041／HUM-0013：apprenticeSwordsman、見習い剣士、F、通常属性。
- 00042／HUM-0014：apprenticeMage、見習い魔術師、F、通常属性。
- 00043／BST-0009：foxCub、子狐、F、通常属性。
- 00044／HUM-0015：yuito、流離う結人、A、NAMED。
- 00045／HUM-0016：iori、神影 伊織、B、NAMED。
- 00046／HUM-0017：kyudoGirl、弓道少女、D、通常属性。
- 00047／HUM-0018：trackGirl、陸上少女、C、通常属性。
- 00048／HUM-0019：delinquent、不良学生、D、通常属性。
- 00049／UND-0003：skeleton、スケルトン、E、通常属性。
- 00050／DEM-0006：lizardman、リザードマン、E、通常属性。
- 00051／INS-0002：killerBee、キラービー、E、通常属性。
- 00052／DEM-0007：mimic、ミミック、E、通常属性。
- 00053／HUM-0020：thief、シーフ、E、通常属性。
- 00054／HUM-0021：nun、修道女、E、通常属性。
- 00055／BST-0011：owl、オウル、E、通常属性。
- 00056／HUM-0022：highMage、高位魔術師、B、通常属性。
- 00057／HUM-0023：kotone、桜庭 琴音、A、NAMED。
- 00058／HUM-0024：shion、月代 詩音、A、NAMED。
- 00059／HUM-0025：kanade、朝比奈 奏、A、NAMED。

- PAS-00023《奇跡》／miracle：実受け手の被攻撃Hitごと5%でダメージを0にする。回避ではなく毒・自傷は対象外。0ダメージHitのゲージ・注目は通常どおり。
- PAS-00024《音楽》／music／BUF-00013：自軍4完了ターンごと、他の盤上生存同陣営の音楽持ちへ成長後ATK固定＋1。累積無上限、付与者離脱で消えない。受け手の捕獲・所属変更・消滅・戦闘終了で解除。
- PAS-00025《軽音》／lightMusic／BUF-00014：他の盤上生存同陣営の軽音持ち1体ごと、自身の成長後通常最大HP＋5%（加算・最終切捨て）。人数変化時は基礎残HP比率維持・生存最低1。戦闘終了で解除。
- PAS-00026《拍動》／beat：盤上生存中、自軍完了ターンごと本人の必殺ゲージ＋1、最大5。本人の行動回数によらない。

音楽は成長後・割合強化前の固定musicAttackBonusへ累積、指揮と別。3人で各＋2、付与者離脱後も受け手へ残す。musicClocks／beatClocksはcompletedTurnsと同じ原子的保存へ、同じ完了ターンで重複付与しない。新戦闘開始時は両時計を0へ戻し、前階層の時計で発動を遅らせない。軽音lightMusicAlliesは他の生存盤上同陣営だけを数え、通常最大HP×(100＋5×人数)/100を最終floor、既存牛娘／透波と共通の基礎HP比率更新で重複換算しない。一時HP加算を分離して生存最低1・死亡0、捕獲／所属変更／消滅／戦闘終了解除。拍動は本人の行動ではなく自軍完了ごと＋1（上限5）。奇跡は肩代わり後の実受け手へ回避処理後に独立5%を抽選、回避ではないため見切・幻惑なし。毒・自傷は対象外、0Hitのゲージ／注目あり、実HP減少が必要な反撃・猛毒なし。

- SKL-00039《斬鉄剣》／ironCleave：距離1の敵単体へ発動時ATK250%×1Hit。命中後に生存敵非王の実受け手へ独立10%即死。命中0ダメージ可、回避・王・通常撃破済み除外。 共通ゲージ5・1行動、支援／二刀追加なし。既存slash／triple演出、正式Attackを使用。
- SKL-00040《サイコキネシス》／psychokinesis：距離3の敵単体へ発動時ATK300%×1Hit。元対象に実HP減少があり生存敵対なら盤端／他駒手前まで押出。距離差の大きい軸、同距離は論理横軸。衝突ダメージなし。 共通ゲージ5・1行動、支援／二刀追加なし。既存magic／binding演出、正式Attackを使用。
- SKL-00041《祝福》／blessing：自身以外の生存盤上味方1体、距離無制限。戦闘中ATK＋20%加算、重複可能（BUF-00007）。回復なし、撃破・捕獲・戦闘終了で解除。 共通ゲージ5・1行動、支援／二刀追加なし。既存allyBuff／blessing演出、正式Attackを使用。
- SKL-00042《轟音リフ》／roaringRiff：距離3以内の指定中心（空きマス可）から十字5マスの合法敵へ発動時ATK200%×1Hitずつ。味方巻込なし。 共通ゲージ5・1行動、支援／二刀追加なし。既存magic／lightning演出、正式Attackを使用。
- SKL-00043《ディストーション》／distortion：自身から距離4以内の合法敵全員へ発動時ATK100%×1Hit。実HP減少した生存実受け手を2被付与陣営完了ターン足止め。既存の長い期限は短縮しない。 共通ゲージ5・1行動、支援／二刀追加なし。既存magic／frost演出、正式Attackを使用。
- SKL-00044《インプロヴィゼーション》／improvisation：距離無制限の合法敵全員へ各1Hit。対象ごと独立に整数0〜300%を均等抽選（1%刻み）。0%は0ダメージ、正倍率は通常の最低1。発動時ATK固定、安定ID順。発動まで各対象の倍率は未確定。 共通ゲージ5・1行動、支援／二刀追加なし。既存magic／finale演出、正式Attackを使用。

新攻撃必殺は発動時実効ATK固定、安定ID順／各Hit前の合法再確認・王決着や行為者離脱で停止。斬鉄剣の即死は暗殺と同じ通常捕獲／EXP、肩代わり先・0ダメージ命中可。祝福は既存divineBlessingStacks／BUF-00007、回復なし。ディストーションは既存frost／DEB-00002の2被付与陣営完了ターン・長い期限維持。インプロヴィゼーションは各合法対象に実行時だけ0〜300整数を均等抽選、0は最低1の例外。プレビュー／AIは実状態・実乱数を消費せず平均150%の参考評価、ランダム技を確定撃破扱いしない。既存の反応／防護・注意誘導・捕獲／EXP／停止順序を流用する。

正式素材は対象No.と登録リンクで特定し現行88PNG（95,250,343 bytes）の原本を無変更保持。既存LANCZOS等比・透過WebP quality86 method6で88点／5,444,270 bytes。使用役割だけを独立参照し、Piece／Art／Attackの描画外接基準を登録。公開予定パス・原本名／SHA／容量／寸法の対応はVER059_ASSET_MANIFEST.json、00048不良学生の正式4点を含め全88点が参照済み。採用済みバイク・標識Attack構図を維持し、通常拳打・豪腕・性能は変えない。00040〜42旧Art照合はTASK122完了で保留解消・再照合なし。00055オウルの正式差替Art／Faceは同一Drive IDの新版を取得し、Attackと共に採用SHA一致・旧原本保持で反映。奏のフルドラム・既存台座／盤面／アイコンは変更しない。

### 毒属3体・七瀬 月・状態効果（VER.055）

No.00034 七瀬 月（ななせ るな）luna／IDL-0001・S・偶像族、00035 ミーリンmeilin／PSN-0001・A、00036 ルクレシアlucrezia／PSN-0002・A、00037 メリュジーヌmelusine／PSN-0003・S・毒属。全員NAMED・通常属性、共通支援と上表の個別特性だけを持つ。固定配布なし（初期2体の選択候補）、A51F／S61F・既存ランクウェイトとRank補正・同種NAMED制限／DEBUG例外・捕獲／再出撃・図鑑／SHOWCASE・育成／覚醒／合成・保存を共用する。既存キャラの基礎性能・成長式・敵Lv／人数・獲得率は変更しない。

猛毒venom／PAS-00020は通常攻撃・支援・反撃／見切等の実HP減少Hitごと、守護等の転送後に生存する敵実受け手へ毒＋1。二刀は各Hit、回避／0／撃破には付与せず、必殺Hitへ猛毒を重ねない。毒poison／DEB-00003は無上限・自然減少なし・王有効。被毒陣営の行動と全Hit／支援／反応の後、相手ターン移行直前に生存盤上を安定ID順で処理し、現在最大HP×毒スタック÷100を最終floor、毒あり最低1ダメージ。自軍行動中の敵反撃で付与された毒も同じ自軍ターン終了から処理する。毒自体は攻撃ではなく、回避・軽減・防護・反撃／見切・被毒ゲージ加算・猛毒付与なし。非王は通常捕獲、王撃破で即決着・残り停止。

毒は最後の付与元IDを保存し、付与元死亡では解除しない。撃破EXPは最後の敵対個体へ、HP0でも所属が敵対で盤上／駒台に残る個体は対象。被毒対象と同陣営へ所属変更済み、合体等消滅済みなら本人への撃破EXPなし。通常の関与EXP・重複防止・捕獲／プレイヤーEXPを維持。毒は受け手の捕獲・所属変更・階層突破・戦闘終了で解除し、再出撃時0。

- 百花毒蜜nectarBlossom／SKL-00035：射程1合法敵単体へ発動時実効ATK300%×1Hit、実HP減少した生存実受け手に技固有毒3。二刀追加なし。
- 毒杯聖女poisonedChalice／SKL-00036：距離無制限の被毒状態の合法敵盤上全員へ発動時実効ATK150%固定各1Hit、実HP減少した生存実受け手に技固有毒2。
- 毒蛇王venomSerpent／SKL-00037：自身からマンハッタン距離3の合法敵盤上全員へ発動時実効ATK100%固定各1Hit、実HP減少した生存実受け手に技固有毒2。

注目attention／PAS-00021の①は、相手陣営のフェーズ開始時の攻撃先固定。盤上生存の各駒は、敵対注目持ちを開始時マンハッタン距離3以内の最寄り→安定ID順で選ぶ。選出時はRNG・技条件を使わない。七瀬 月・桜庭 琴音・月代 詩音を含む敵味方全所持者共通。固定中は通常／攻撃必殺／移動後の通常攻撃／支援の対象を固定先だけに制限し、固定先が射程・技範囲・対象状態外なら他の敵へ戻さない。範囲・全体技も同様。移動・待機・非攻撃技は許可、接近・攻撃は強制しない。途中で距離3外へ出ても固定維持、途中参入／再出撃した駒を追加固定しない。支援は元の通常対象への参加条件を保持し、固定先に合法に届くHitだけを許可する。自動反撃・見切は固定外、守護・護衛等の実受け手転送は従来どおり。

有効な固定は挑発より優先。固定先の撃破・盤外離脱・所属変更、固定された駒の所属変更で当該固定を解除、途中再選定はせず挑発／通常へ戻る。フェーズ終了・階層切替・戦闘終了で固定表を更新／解除する。②の注目スタックはフェーズ終了で消さない。

attentionPhase（version1／side／turn／locks）へ攻撃者ID・所属と固定先ID・所属を保存、0件も開始処理済みとして記録する。beginAttentionPhaseを実フェーズ開始・配置確定・次階層開始へ接続。旧保存で情報がない場合だけrestoreRunが現在盤面から一度補完し、既存の起動時原子的保存へ記録する。描画・通常予測・自力移動／移動後通常攻撃の予測で再選定しない。次の陣営を予測するときはコピー上で開始処理、実状態・実乱数・保存を変えない。既存状態欄に固定先・射程外時の制限を表示する。

実際に攻撃Hitを受けた注目持ちは回避・0ダメージを含め各Hitで注目＋1、二刀2Hitなら＋2。守護転送後の実受け手で判定し、毒／魅了自傷は除外。注目BUF-00012はATK＋10%／stack、鼓舞・天啓等の割合と加算・上限なし、成長後固定加算を含む基礎ATKへ最後に割合を掛けてfloor。受け手の捕獲・所属変更・階層突破・戦闘終了で解除。

幻惑allure／PAS-00022は常時回避率30%、成功ごとに実攻撃者へ魅了＋1。魅了charm／DEB-00004は上限10、10%／stackで通常攻撃実行時に1回抽選（移動後の通常攻撃も共用）。成功すると攻撃者自身へ実効ATK100%ダメージ、二刀は2Hit。回避・軽減・守護／護衛・反撃／見切不可、支援なし、攻撃者の通常攻撃ゲージ＋1だけ。必殺／支援／反応そのものには自傷抽選なし、王有効。魅了自傷は毒・注目を付与しない。

魅了は付与された被付与陣営のターン自体を除く次10完了で全解除、再付与ごと残存10へ更新。付与元死亡後も残り、受け手の捕獲・所属変更・階層突破・戦闘終了で解除。自傷撃破は敵対陣営の撃破・通常捕獲、王即決着。最後の魅了付与元IDへ撃破EXP、同陣営変更／消滅では本人分なし、関与EXP・プレイヤーEXPは既存共通規格。

独擅場soloStage／SKL-00038（擅の表記）は距離無制限の魅了状態の合法敵盤上全員へ発動時実効ATK200%固定各1Hit、魅了消費なし。安定ID順／各Hit前に条件を再検証。全Hitと反応後、生存・同陣営・戦闘継続の場合だけ、直接Hitが実際に撃破した敵実受け手1体につき自身注目＋1。現在スタックとの乗算なし、反応由来の撃破はこの技の直接撃破に加算しない。

4必殺ともゲージ5／1行動・再充填可・取消／不成立無消費、発動時ATK固定、使用者死亡／所属変更／決着で停止、支援／二刀追加なし。注目の優先追加以外の挑発・防護・回避・軽減・反応・被弾ゲージ／EXP／捕獲・丸めを共用。全体は既存プレビュー→再押し確定、単体は対象選択。予測／AI／合法表示は同じ処理のコピーを用い実状態・実乱数を変更しない。不確実な回避／反撃／魅了は既存の非発生想定、確定回避／魅了100%は適用。AIは毒・自傷による自軍被害を加点せず既存比較へ反映、先読み追加なし。

毒・注目・魅了は各個体のside／stacks／付与元ID、魅了のstartsAfter／expiresAtと既存completedTurnsで管理。毒と魅了併存可。毒は紫☠＋stack、注目は黄色★＋stack、魅了はピンク♡＋stack。既存戦闘ステータスに次回毒ダメージ、ATK上昇率、自傷確率／残存完了ターンを表示。statusDamageイベントでHP数値・捕獲／決着の表示を共用し、攻撃の突進・被弾ゲージ等は発生させない。原子的保存はアニメ前に確定、再読込・回転・スキップでターン／毒／報酬を二重処理しない。旧保存の状態未保持は未付与として扱い、所有ID・Lv／EXP・覚醒・探索／図鑑を維持。

正式16PNGは画像管理の採用登録＝Drive＝取得SHA256全一致・RGBA原本無変更保持。既存Pillow LANCZOS／透過等比WebP quality86 method6、4ロール独立・可視範囲／全身／足元整列、旧キャラ素材／054装飾不変。公開パス・ハッシュ・寸法は assets/characters/ver055-manifest.json と [VER055_ARCHIVE_HANDOFF.md](VER055_ARCHIVE_HANDOFF.md)。4技は既存共通FXと正式Art→Attack、通常1500ms／高速750ms／OFF／スキップ、イベント順を維持。新規画像・SEなし、原本リンク／IDは公開しない。

### 上位魔法型3体・瞑想・必殺（VER.053）

No.00031リッチロードlichLord／UND-0002、00032氷雪の魔女iceWitch／HUM-0012、00033マジックゴーレムmagicGolem／GOL-0004は通常属性・非NAMED。通常の成長・覚醒・合成・捕獲／再出撃・勝利後獲得・図鑑／SHOWCASE・敵抽選・DEBUGへ統合。A2体は51F、Bは41Fから既存ランク内均等抽選。既存ウェイト・Rank補正・NAMED制限・生成済み敵・初期所有4体は維持。共通支援と上表の個別特性のみ、魔力・集魔・魔力集中・死の宣告は採用しない。

瞑想meditation／PAS-00019は本人の合法な待機確定1回だけ必殺ゲージ＋1、最大5。移動・他者／個体なし待機・仮選択・取消・描画・再読込では増加しない。満タンでも待機可。待機は王・瞑想以外を含む全駒で合法。選択中の味方盤上駒の駒台側4ボタンに待機を一本化し、旧王／瞑想のマス内待機ボタンを撤廃。盤上必殺は維持。敵AIも同条件の本人待機による充填を候補へ含める。

- 高位死霊魔法necromancy／SKL-00032：マンハッタン距離5以内の合法敵単体、発動時実効ATK350%×1Hit。既存単体選択を使用。
- 絶対零度absoluteZero／SKL-00033：自身中心マンハッタン距離3以内の全合法敵盤上へ発動時実効ATK200%各1Hit。防護転送後、実HPが減った生存敵実受け手へ既存DEB-00002足止めを被付与陣営の次2回の完了ターンまで付与。回避・0ダメージ・撃破には付与せず、既存の長い有効期限を短縮しない。既存足止め技の3ターン・自力移動／自発交換禁止・攻撃／強制移動可・解除条件は維持。範囲プレビュー→盤内発動で確定。
- 魔導砲magicCannon／SKL-00034：上下左右1方向、隣接マスから直線4マス・盤外除外。途中の敵味方を遮蔽物とせず範囲内の全合法敵だけへ発動時実効ATK200%各1Hit。合法敵を含む隣接方向マス→直線プレビュー→同候補再タップ／盤内発動で確定。敵なし方向は不可。方向選択中の敵タップは通常攻撃せず、取消・不成立でゲージ／行動消費なし。論理座標の方向を回転後も保持。

3技はゲージ5・1行動・再充填可、支援／二刀追加なし。発動時実効ATK固定、複数は安定ID順・各Hit前に生存／敵対／射程／合法を再検証。使用者死亡／所属変更・王撃破決着で後続停止。切捨て・最低ダメージ・挑発・守護／護衛・回避・軽減・反撃／見切・被弾ゲージ・捕獲／EXP・停止を共用し、実戦コピー予測／UI／AIは実状態と実乱数を変更しない。completedTurns／tacticalEffects・原子的保存を流用、アニメ前に確定し再開／回転で再発動しない。

正式12PNGはArt／Piece／Face／Attack各3、採用登録SHA256＝Drive SHA256＝取得原本を全照合。原本無変更保持、既存Pillow LANCZOS／透過WebP quality86 method6。魔女Attackは右向きv02、他v01。独立4ロール・heroBounds／pieceBoundsで等比・全身・足元を整列、既存素材不変。公開パス・寸法・ハッシュは assets/characters/ver053-manifest.json と [VER053_ARCHIVE_HANDOFF.md](VER053_ARCHIVE_HANDOFF.md)。非公開原本リンク／IDは公開しない。

演出は性能と分離したSKILL_VISUALS、既存magic FX＋Art→Attack。死霊#bd80ff、氷#9beaff、魔導砲#63cfff。通常1.5秒／高速0.75秒／OFF・タップスキップ、1技1演出と実attackイベント順のダメージ／反応／捕獲表示を流用。新規画像・大型演出なし。

### 凪・柚の正式素材

00026／00027の正式採用Piece／Art／Face／Attack各4PNGの登録SHA256・寸法・RGBAを照合し原本保持。既存変換で透過・等比WebPへ派生しCHARACTER_MEDIAの独立4ロール・heroBounds／pieceBoundsへ登録。新規生成・命／王／既存素材変更なし。8公開パス・寸法・ハッシュは assets/characters/ver046-manifest.json と [VER046_ARCHIVE_HANDOFF.md](VER046_ARCHIVE_HANDOFF.md)。一世掃射は既存projectile FX・淡青、雲散霧消はslash FX・淡紫、正式Art→Attack、通常1500／高速750ms／OFF・タップスキップを共用。凪Attackの斬撃姿勢と射撃FXの差、凪Pieceの微弱透過縁、柚原画の上端接触は採用時の注意点として保持。商用権利と原画の微細な縁欠陥は未確認、非公開原本URL／IDは公開しない。

### 自軍神族王2形態・旧敵王互換とランダム敵KING

ROYAL_FORMSの00500女神像／DIV-0001と00501戦女神ヴァルキリー／DIV-0002を自軍王として継続。00502邪神像／DIV-0003と00503邪神ルシファー／DIV-0004は旧戦闘の互換用だけに保持し、新規敵軍と通常図鑑には出さない。既存神族4定義は基礎HP100・ATK3、石像MOV0／RNG1、降臨MOV4／RNG1・個別パッシブなし。自軍の降臨条件・降臨成長ATK＋1・HP／ゲージ／ID継承と、既存生成済み旧敵王のその階の挙動は維持する。

所有king個体の王固定・必要EXP係数F相当1・王専用Lv式・覚醒なしを維持する。VER.077の新敵KINGはtype=kingで王役、kingType077で元キャラを分離し、characterKey／characterInfo・Growth・技・特性・素材・UI・AI／予測が元キャラを参照する。王撃破決着・即死防止・王を除く技・捕獲／駒台送り／永久入手不可・王撃破EXPは王役で判定する。新KINGの必要EXPは元キャラの係数、覚醒加算はなし。

次の未決定階層の敵KINGは実装済み非王の対象全種類から均等抽選（ランク先行抽選なし）。通常階は1〜3FがF、4〜6FがF・E、7〜9FがF〜D、11〜19FがF〜C、21〜29FがF〜B、31F以降がF〜A。10の倍数階は100Fも含め常にSを優先する。既存階層Lvで成長後、HP／ATKを通常150%／150%、ボス200%／150%に各一度floor適用する。旧ボスHP300%や神族の降臨・降臨成長は重ねない。元のMOV・RNG・必殺・パッシブ・種族・素材を維持し、スライムKINGの必殺だけheavyStrike《強撃》へ差替え。合体の吸収元に王を指定せず、王を消滅させない。普通のスライムは《王への憧れ》と既存自動合体を維持する。

敵KINGの選定結果をenemyKingFloors077[階層]に、既出SをsBossHistory077に探索内保存する。同一探索の次ボスは既出Sを候補から外す。階層確定時に一度保存し、再開・回転・AI予測・再描画で再抽選／二重履歴登録しない。新規探索・チェックポイント新規開始は両記録を初期化する。通常兵のS登場は履歴に数えない。生成済み旧王の現在階は置換せず、次の新規階層から切替える。

ボス階だけ一般兵の先頭1枠を、現在の通常解禁ランク・実装・同種NAMED制限を満たすボス同種族の種類から均等抽選する。候補がなければ通常抽選へ戻り、残りも従来抽選。王を含め同じNAMEDの同陣営重複を防ぐ。10Fの竜族はF竜族を優先、F不在の吸血族は通常抽選。ボス随伴はその階の総数から王を除いた一般兵枠の内数で、一般兵1体の場合も先頭枠に収める。一般兵のLv・覚醒・ランク解禁・重み／Rank補正・既存DEBUGの範囲、報酬・CP・100Fクリアは維持する。KING候補は一般兵のランク解禁やDEBUG拡張と独立する。

### 個体のLv・EXPと仮ランク

全個体はLv・EXPを持ち、既存所有と初期所有はLv.1・EXP0。Lv上限なし。通常駒はG=min(★−1,4)、R=max(★−5,0)、王はG=R=0。HP=floor((基礎HP+透波HP加算)×(100+8×(Lv−1)+10×G+20×R)/100)、ATK=floor((基礎ATK+透波ATK加算)×(100+10×(Lv−1)+5×G+10×R)/100)。新敵KINGのHP／ATK倍率は成長後floor値に一度適用し、牛娘・軽音など既存の戦闘中補正は既存順で別処理。旧敵王の保存済みHP3倍は旧戦闘だけ維持する。基礎値の四捨五入と成長時floorを区別する。必要EXP＝現在Lv×100×ランク係数、余剰・複数Lv上昇・継承EXPは維持。最大HPの実増分だけ現在HPも増え、HP0は自動復活しない。王も同じ育成を使う。

ランク係数はF＝1、E＝2、D＝3、C＝4、B＝5、A＝7、S＝10。表示KINGでも自軍・旧神族王の内部係数は1、新敵KINGは元キャラの係数を使う。GrowthがLv・EXP・★・基礎HP／ATKを共通計算し、自軍・旧神族王は既存の王専用成長と降臨固定ATK、新敵KINGは元キャラ成長・覚醒加算なしと専用倍率を使う。通常駒の056共通式・獲得率・必要EXPは維持する。

戦闘EXPは敵味方共通。被撃破個体の撃破時Lv×50を基本とし、撃破者100%、同陣営の他ダメージ関与者へ各50%を1個体1回付与。実受け手へ関与を記録し、支援を含む。合体・終焉消滅中の個体を受取人にしない。終焉技の同陣営撃破では撃破EXP・プレイヤー撃破EXP・敵撃破数を増やさず、敵対個体の撃破だけ従来の重複防止規則で付与する。

同一戦闘・同一個体の初回撃破だけEXPを与え、敵王も対象。`defeatedForEXP` と対象別の攻撃者ID一覧 `damageContributors` を保持し、再捕獲・再出撃で消さない。撃破時に即時成長させ、通常攻撃・後続支援・AI予測は更新後の性能を使う。戦闘中のLv上昇は短いログで表示する。

捕獲・再捕獲・再出撃でLv・EXPを保持し、正式獲得する個体も成長を引き継ぐ。元から所有する個体の成長は、敵所属になっていても保存し、敗北や新規探索で失わない。

### 経験の結晶

各階層勝利で深度×100×(1+(Rank−1)/100) EXPを永続残高 `crystals` へ1回加算する。階層クリアのプレイヤーEXPを先に処理し、更新後Rankで計算する。整数の同値式は深度×(Rank+99)で、浮動小数点の端数を生じさせない。Rank.1は補正なし、以後1ランクにつき+1%、上限なし。1結晶＝1EXP。探索前・階層間の編成から育成画面を開き、王を含む所有個体へ任意の正整数またはMAXを投入できる。味方操作中は永久所有の生存初期固定軍団・生存自軍所属の出撃済み／待機探索ストックだけ育成可。王はLv強化のみ。最大HPの実増分だけ現在HPへ加え、透波等の動的補正を前後比較し二重加算・全回復・復活なし。バフ・ゲージ・位置・選択・ターンを維持し、王の降臨閾値は更新確定後に判定する。敵保有・消滅・出撃不可・一時捕獲・敵行動／配置／演出／抽選中は不可。選択中の実個体IDをそのまま育成対象にし、Lv・ランク・現在／必要EXP、結晶残高、投入量、投入後残高、MAX全量投入、成長前後Lv・HP・ATK・EXPと確定／戻るを表示する。部分EXP投入も可能。`Engine.train` が残高と投入量を検証し、成長と残高減算を確定する。

### 正式画像・牛娘属・性能・HP移行（VER.048）

既存10種00016騎士／00017弓兵／00018魔法使い／00019スライム／00020ゴブリン／00021オーク／00022ゴーレム／00023ハムスター／00024ドラゴン／00025重騎士の正式4ロール40点と、牛娘属00028ハトホル／00029バアル／00030ナンディの12点を導入。共通No.・種族別No.は正式マスターに一致、既存キー・所有ID不変。重騎士はHUM-0009、Attack採用v01。牛娘属はBOV-0001／2／3・通常属性・NAMED・共通支援、牛娘特性で同陣営盤上BOV人数による最大HP補正を持つ。通常出現はS61F／A51F／B41F、既存ランクウェイト・Rank補正・DEBUG・同種NAMED制限・獲得／合成／覚醒を共用し、初期配布／確定出現なし。生成済み敵は変更しない。

- 竜炎dragonFlame／SKL-00023：マンハッタン距離3以内の中心と周囲8マスの3×3、盤外除外。合法敵へ200%各1Hit、空き中心可・合法敵1体以上・最大到達5。雷撃と共通の中心選択／予告／AI処理を使い、雷撃の十字5は維持。
- 火球fireball／SKL-00024：距離4単体300%×1。狙撃snipe／SKL-00025：距離5単体250%×1。仲良しcompanionship／SKL-00026：距離1単体430%×2、各Hit切捨て、★1Lv1ハムスターはATK3で軽減前12＋12。ハムスターは1駒、移動後の通常攻撃は全駒共通で、移動＋必殺は不可。
- 母神の加護maternalBlessing／SKL-00029・BUF-00010：非攻撃。発動時点の生存盤上同陣営反撃持ち全員（自身含む）へ反撃ダメージ＋100%（従来倍率の2倍、通常ATK100%→200%）。通常反撃50%・始祖内包反撃80%・迎撃固有100%を維持し、二刀の各反撃Hitへ適用（血気乱舞の反撃追撃にも適用）、見切は対象外。敵軍完了3ターンの全Hit／反応後に失効。後出撃には付与せず、再付与は期限更新・重複加算なし。受け手の捕獲／所属変更／消滅／戦闘終了で解除、術者だけの離脱では他の受け手から解除しない。通常反撃の成立条件維持、回復なし。
- 大地粉砕earthShatter／SKL-00030：自身周囲8マスの合法敵（斜め・王含む）へ200%各1Hit。桜花旋風cherryBlossom／SKL-00031：マンハッタン距離3単体200%×2。
- 迎撃intercept／PAS-00016：同一行動の合法自力移動直後の直接通常攻撃Hitの実受け手で、通常反撃条件（実HP減少・双方生存敵対・実攻撃者が反撃射程内・決着前）を満たせば反撃率100%。守護等の転送後判定、支援・移動なし・反応Hitは通常50%（加護も抽選率不変・反撃ダメージ2倍）。既存連鎖・二刀・ゲージを共用。
- 憤怒rage／PAS-00017・BUF-00011：合法反撃1発動の解決完了後、生存同陣営ならLv／★後のATKへ固定＋5。次の攻撃から有効、Hit数非依存・累積無上限。捕獲／所属変更／消滅／終了で解除、保存／再開で二重付与なし。

新必殺はゲージ5・1行動・再充填可、取消／不成立無消費。支援・二刀追加なし。有効な注目固定を優先し、それ以外の挑発中は選定挑発者のみ（射程外は不可）、通常の守護／護衛・回避・軽減・反撃／見切・捕獲・ゲージ・EXPを使用。複数敵は安定ID順・各Hit再検証、使用者死亡／所属変更・対象撃破（単体後続）・決着で停止。合法候補／予告／AIは共通、予測は実状態と乱数を変えない。新技演出は既存共通エフェクトと正式Attack、通常／高速／OFF・スキップを共用。新SE／未採用画像・毒・回復・種族補正なし。

耐久型基礎HPは00002=188／00003=102／00004=100／00005=100／00006=96／00007=82／00008=76。基礎HP200は設計目安で実装上限なし。ハムスターは基礎HP60・ATK3、その他も055の基礎HP×2・ATK=floor((旧ATK+2)/4)へ統一する。37通常種類と王4形態だけが対象で、MOV・RNG・ランク・ID・既存特性／必殺／素材を維持。旧保存は056専用の直接比率移行で中間丸めを防ぐ。

正式52PNGの原本は非公開で無変更保持し、Drive SHA256と記録済み採用SHAを照合。既存LANCZOS／WebP quality86 method6、透過・等比維持で軽量化。公開素材は `assets/characters/<No>/<No>_<key>_<role>.webp`、対応・採用版・SHA・寸法は `assets/characters/ver048-manifest.json`。牛娘属Attackの元効果を保持。既存登録画像は変更しない。原画細部／生成参照受領ログ・商用権利・実機視認性の未確認を保持し、比較転送残件は正式素材登録と分離する。

### 常時特性と共通Hit処理（VER.040）

`PASSIVES`／`TRAIT_LOADOUTS`／`PASSIVE_LOADOUTS` を共通定義・種別割当に用い、敵味方へ同じ処理を適用する。支援は降臨王を除く全308種共通、他は上の確定割当。手動固有技は廃止し、絶対領域展開・旧鉄壁・旧手動合体のIDと定義はdeprecatedな履歴として保持、実行候補から外す。挑発SKL-00006はVER.067の指定3体へ現行ゲージ制で接続する。

- 支援：通常攻撃または敵単体への攻撃必殺の元対象が自身の支援射程内（通常RNG＋援護1＋校内放送1、有効な残像の移動元も可。本指名の前回元対象は距離無制限、目くらましは最終RNG1）で、煙幕・時間停止による参加禁止がなければ、起点以外の同陣営盤上生存駒が個体ID順で支援する。実行支援個体順n=1,2,…に実効ATK×(100＋50×n)%/Hit（整数倍率式・切捨て・最低1）で、150%／200%／250%…・人工的上限なし。シャンパンコール有効側はさらに一律50pt加算し200%／250%／300%…（刻み50pt・同一順・重複なし）。伝言ゲームは前の実行所持者から次の1人だけへ＋50pt。二刀・乱舞の全Hitで同じ個体番号・支援倍率を維持し、乱舞は実効ATK100%へその支援倍率を乗算する。発動者自身を除外し、支援・反撃・見切から支援は連鎖しない。射程は身代わり前の元対象。
- 鼓舞：上下左右の味方の基礎ATK（Lv・戦闘限定加算込み）を各50%強化。複数加算後に切捨て、発動時の位置・生存・同陣営を再評価する。
- 挑発：自身以外の周囲8マス（斜め含む）の敵へ常時。離れれば即解除。複数は現在HP最大→個体ID文字列昇順。直接通常攻撃・攻撃必殺は選定挑発者のみ、射程外なら他敵へ直接攻撃不可。移動・待機・非攻撃技・反撃・見切は制限しない。支援参加は元対象との射程で判定し、他の敵宛の支援Hitは挑発者へ転送。各Hitで候補の生存・所属・距離を再評価する。
- 守護：上下左右の同陣営生存味方（王可）への攻撃を全量肩代わり。仁王立ち中は距離2。各Hitで「絶対守護＞挑発による支援転送＞護衛＞守護」の順、同順位は現在HP最大→個体ID順で再選定。元対象自身は除外し、1Hit1回・連鎖／超過ダメージ転送なし。下位効果は消さない。全量不成立時のみ反撃開始の半量肩代わりを別判定する（前記VER.066規格）。
- 鉄壁：常時20%軽減。重装甲は実攻撃者と実受け手の距離2以上で50%軽減。軽減率は加算・最大100%・最終切捨て。正の攻撃は100%未満なら最低1、100%軽減や回避の0は許容する。甲殻の固定2減算はその後に適用し、0を最低1へ戻さない。軽減・回避・反撃・EXP・捕獲は身代わり後の実受け手へ適用する。
- 二刀：通常攻撃（移動後を含む）・支援・反撃・見切を各2Hitにする。通常／反撃／見切はATK100%、支援は同じ個体の支援コンボ倍率を各Hitに適用。必殺には適用しない。行動側のゲージ増加は発動単位1回。二刀の各被弾Hitには通常の反撃抽選を行い、反撃1発動の出力が二刀2Hitになる。乱舞1発動全体に対する抽選1回は前記例外。
- 明鏡：実HP減少を与えたHitごとに明鏡止水＋1、最大10・1スタック回避10%。回避成功時はceil(現在/2)を消費し、10→5・7→3・1→0。失敗では消費しない。回避・0ダメージ・絶対領域解放の直接Hitでは蓄積しない。戦闘終了・陣営変更で消す。
- 見切：回避消費後に明鏡が1以上残り、実攻撃者が生存敵対かつ自身RNG内なら追加1を消費しATK100%で反撃。二刀で2Hit、発動ゲージ＋1。反撃／見切由来Hitから見切は発生させず、通常の見切Hitによる明鏡蓄積は維持する。
- 反撃：実HP減少を受けた生存駒が、実攻撃者の生存・敵対・射程内を確認し通常の各被弾Hit50%抽選（始祖内包反撃は80%・通常50%との重複なし）（乱舞1発動全体には最初の成立機会1回）、成功でATK100%反撃。二刀なら2Hit、血気乱舞は反撃でも同じ対象へS%（最大80%）で追撃可、母神の加護中は各反撃Hit2倍、発動ゲージ＋1。反撃への反撃も上限なし。0ダメージ・回避・失敗・射程外・死亡・所属変更・決着で停止。支援／ターン消費なし。
- 合体：自力移動直後のスライムが、移動先の上下左右にいる味方スライム全員を吸収する。移動個体が残り、現在HP・最大HP・Lv／battleBonus込みのATKを各加算、鼓舞等外部強化は含めず負傷を回復しない。吸収側のゲージだけ保持し他個体の値は加算しない。吸収者はconsumedUnitsへ移り、撃破／EXP／捕獲なし・同戦闘に再出撃不可。戦闘終了時の本来能力・HPと次戦闘の復帰は旧合体規則を継承。強制移動・交換・再出撃・配置・フェーズ終了では発動しない。
- 移動後の通常攻撃：合法に自力移動できる全駒・敵味方共通。移動＋通常攻撃を1行動で確定し、通常支援が成立する。移動のみ・その場の攻撃も各1行動。移動＋必殺・駒台出撃直後の追加攻撃は不可。PAS-00003《奇襲》の個別割当28種・降臨王2形態と一時付与・所持判定を廃止し、旧IDと履歴のみ保持。代替パッシブなし。《待ち伏せ》は維持。着地後の盤面で射程・挑発・支援を判定し、フェーズ開始時の《注目》固定先を再選定しない。

### 共通パッシブ《牛娘》（VER.051）

cowKin／PAS-00018を00028ハトホル・00029バアル・00030ナンディに追加する。自身以外の同陣営生存盤上BOV1体ごとに、成長・覚醒後の通常最大HPを1.2倍。人数nならfloor(通常最大HP×6^n/5^n)、通常最大HPの切捨て後に乗算し最後に切捨てる。1／2／3体の軍団で1／1.2／1.44倍。Lv1★1単独は118／100／110、3体は169／144／158。ATK・基礎性能・既存特性・必殺・抽選は変更しない。基礎HP200は設計目安であり戦闘中HPの上限ではない。

自身が盤上にいる時だけ適用し、自身・駒台・控え・敵陣営・消滅・HP0を数えない。敵味方共通で戦闘開始・確定配置・再出撃・捕獲・所属／生存変化後にsyncBattleで再評価する。cowAlliesへ人数を保存し、同じ人数ではHPを再換算しない。人数変化時は基礎残HPを旧／新の基礎最大HP比でfloor、生存最低1・HP0維持・上限内。一時追加最大／現在HPを別保持し、重ねて倍率を掛けない。育成・覚醒は人数を維持して既存の最大HP実増分だけ現在HPへ加算し、比率換算を重ねない。

Growth.stats／Engine／予測／AI／ステータスは同じ倍率を参照する。途中保存は人数と補正済みHPを持ち、再開時に人数が同じなら二重換算しない。旧050保存は新しい人数補正を一度適用し、既存balanceRulesVersion50や成長・所有・進捗を維持する。階層終了時に倍率を解除して基礎残HPを持越し、次戦闘で新盤上人数から再適用。全回復・復活は追加しない。

### 透波三人衆（VER.046）

名切 命00001／mikotoは既存値・必殺・素材を維持し透波だけ追加。月城 凪00026／HUM-0010／nagiと緋村 柚00027／HUM-0011／yuzuはA・HUM・NAMED・通常属性、共通支援あり。通常A抽選51F〜、DEBUGは深度無視、同種NAMED盤上1体・別NAMED併存可。図鑑31／所有種類28、未遭遇???・永久記録和集合・初期4体維持、確定出現や新規配布なし。

- 透波PAS-00013：盤上の自身以外の同陣営生存透波持ち1体につき基礎HP+10／基礎ATK+3、Lv・★倍率前。駒台・控え・敵・消滅は不算入。所属／生存／配置／出撃の確定後に各個体一度だけ再評価、元MASTER・永久成長は不変。補正が変わった時だけfloor(旧HP×新最大HP／旧最大HP)、生存最低1・HP0維持・上限内。同じ補正の再計算／再読込では再換算なし。戦闘終了で透波を除いた基礎HP相当へ戻して持越し、合体追加HPと二重適用しない。
- 指揮PAS-00014／BUF-00008：自軍完了ターン5／10／15…の全Hit・反応後、盤上生存の凪ごとに自身以外の盤上味方全員（王含む）の成長後ATK固定+2。累積上限なし・Lv／★倍率再適用なし、鼓舞／天啓等の百分率はその後。駒台対象なし。凪離脱で付与分を消さず、受け手の捕獲／所属変更／消滅／戦闘終了で解除。陣営時計保存・同時計重複なし、行動消費なし。
- 暗殺PAS-00015：通常／支援／見切／必殺の実命中Hitごと独立2%。守護等の転送後の敵対生存非王へ、通常ダメージで倒れなかった時だけ抽選（命中0も可）。王・回避・既撃破は乱数を消費せず即死不可。成功は通常撃破／捕獲／EXPへ、別Hitを追加しない。明鏡は実HP減少・ゲージは命中として一度だけ。生存していない受け手は反撃不可、既存Hit停止／反応制限を維持。
- 一世掃射massVolley／SKL-00027：距離無制限の合法敵盤上全員（王含む、駒台／味方除外）へ実効ATK50%各1Hit。範囲プレビュー→再発動確認、合法敵なし不可。有効な注目固定を優先し、それ以外の挑発中は選定挑発者のみ。安定ID順・各Hit合法性／生存／敵対再検証と決着／使用者死亡・所属変更停止。通常の守護／回避／軽減／反撃／見切・明鏡実ダメ蓄積を共用。ゲージ5・1行動、必殺支援／二刀なし。
- 雲散霧消mistDissolution／SKL-00028・BUF-00009：距離5以内合法敵単体へ実効ATK250%×1Hit、暗殺適用。解決後も使用者が生存・同陣営・戦闘継続なら次の相手1ターンだけ全Hit確定回避。発動した自軍ターンの反応は通常判定、相手の全Hit／支援／反応終了後失効。捕獲／所属変更／消滅／終了でも解除。確定回避では明鏡半減・見切追加1消費ともなし、明鏡0でも射程1内の実攻撃者へ見切。二刀2Hit・暗殺・明鏡蓄積・発動ゲージを共用し、反撃／見切Hitから見切は連鎖しない。取消／不成立は無消費。

反撃／見切は明示的な継続スタックでHit処理を中断・再開し、関数の再帰呼出しを行わない。有限の実HP減少と生存条件で連鎖を止め、元攻撃は各Hitの既存停止条件を再確認して続行する。元対象が生存・敵対なら守護者撃破後も残りHit／支援を続け、王撃破時は即停止する。

`Engine.predictAction`／`predictAttack` は同じ行動処理をJSON複製状態へ適用し、実状態・乱数を消費しない。予測は不確定回避を命中、50%反撃を不発と仮定し、確定100%回避は適用する。確率を含む実戦結果の保証ではない。共通合法判定・守護・支援・移動後判定をAIとUIでも使用する。

## 4. ターンと操作

プレイヤーから交互に、移動＋通常攻撃・移動のみ・その場の通常攻撃・必殺・捕獲手駒再出撃・待機の1行動を実行する。合法な自力移動からの通常攻撃は敵味方の全駒共通。移動＋必殺と再出撃直後の追加攻撃は不可。成立した各行動でtotalActionsを1増やし、未決着ならturnを1増やして相手ターンへ。選択・取消・不正入力で座標・ゲージ・実乱数・行動数を変えない。

### 移動・通常攻撃

移動は上下左右のBFS、通常駒は他の生存駒を通過できず空きマスだけへ着地する。道案内を持つ味方のマスだけは自力移動の経路として通過可（着地・敵・強制移動は不可）。飛行は敵味方駒を飛び越え、同じMOV・占有・足止め判定を自力移動／移動後通常攻撃／プレビュー／AIで共用する。足止め中は自力移動・自発交換不可。通常攻撃は敵駒への直接タップ、マンハッタン射程・射線遮断なし、通常の実効ATK100%／Hit（二刀2Hit、血気乱舞は100%威力・敵現存出血S%（最大80%）の継続連撃）。

味方の青マスは移動先、赤い敵は通常攻撃先、別味方タップは選択切替。有効なメニュー・駒台・Art／Face・詳細等を除く盤面無効領域／背景は選択解除。自力移動できる全駒で青マスを仮選択し、着地後に攻撃可能な赤い敵で移動＋通常攻撃、同じ青マスの再タップで移動のみを確定する。攻撃対象がいない移動先でも移動のみ確定可能。仮選択・取消では実座標・実乱数・行動数を変えない。

### 共通必殺ゲージ・盤面内コマンド

敵味方の各個体に整数0〜5を持つ。新規探索・新規出現個体は0、探索内の同一個体は次階層・捕獲・再捕獲・再出撃・保存再開・編成離脱／再編成でも保持する。`ultimateGauge` と探索内の所有ID対応 `expeditionGauges` で管理し、新しい探索で初期化する。新規永久獲得個体にも探索内の値を引き継ぐ。

実行した通常攻撃（移動後を含む）1回、実行した支援参加1回、反撃／見切発動1回で行動側＋1。二刀・乱舞のHit数によらず1発動＋1、未実行の中断支援は加算しない。命中したHitごとに実受け手＋1、HP減少0でも加算し、回避は加算なし。身代わり前の元対象へは加算しない。撃破／捕獲の前に確定し、最大5で飽和する。0ダメージ命中が増やすのはゲージだけで、明鏡・反撃・EXPの実ダメージ条件は維持。移動・待機・必殺使用自体では加算しないが、必殺の被Hitや反応は通常規則で増える。

必殺実行確定で5消費し1行動、再充填で繰返し使用可。旧CT・自軍経過ターン・戦闘内回数・展開必須条件を撤廃、★1から使用可能。対象・射程・満HP不屈不可・足止め中の交換不可など各技の合法条件を維持する。

選択した発動可能味方のマス内だけに必殺ボタンを置く。王も必殺（未設定／不可時は無効）だけを盤上に表示し、全駒の待機は駒台側へ置く。隣接マスの入力領域を覆わず、選択駒自身の有効コマンドを優先する。盤上の必殺設定個体はHPバーの完全な直下に5区画ゲージを横一列で常時表示し、通常青・MAX黄金、MAXかつ個別条件成立でオーラ。ゲージはHPバーと左端・幅を揃え、現在HPと最大HPをバーの中央、覚醒表示をその上に置く。未設定駒は非表示。詳細では技名・対象・ゲージ・不可理由を閲覧するだけで発動しない。敵ターン・演出・ダイアログ中は行動禁止。

対象指定技は必殺ボタンで合法対象を強調し、対象タップで確定。範囲外・背景・解除は無消費で取消し、通常攻撃へ変換しない。自己技は条件成立時に直接発動する。絶対領域解放と終焉技は最初の必殺ボタンで範囲プレビュー、同じ位置の「発動」を再度押して確定する。解放は距離1〜2の合法敵、終焉技は自身を除く盤上全員で、敵は紫・味方は水色と巻込説明で区別する。対象タップだけで確定せず、範囲外・解除・選択／戦闘状態変化で取消し、回転だけなら維持。確定時に再判定し、ゲージ・明鏡・ターンは取消で消費しない。常設戦闘バーは復活させず、配置と勝利の操作は維持する。

雷撃は必殺ボタンで合法な中心候補を黄金で表示し、中心タップで十字範囲・合法敵をプレビューする。同じ中心の再タップまたは盤内の「発動」で確定、別の合法中心で変更、無効領域／解除で取消。選択・プレビュー・回転で座標／HP／ゲージ／ターン／乱数は変わらない。確定時にEngine.skillCenters／skillTargets／skillAreaと実処理の同じ合法条件を再検証し、保存後に演出する。横縦・空き中心・占有中心を共用し、手裏剣は既存単体対象選択を使う。

### 必殺の効果

- 絶対領域解放：明鏡全量を実行確定時に消費（0可）。自身からマンハッタン距離1〜2の合法敵全員へ実効ATK300%×各1Hit、支援・二刀・直接Hitの明鏡再蓄積なし。発動時に対象IDを確定して文字列順、各対象の生存・敵対・範囲を再確認。挑発中は選定挑発者だけが合法となり他敵を巻き込まない。守護・回避・軽減・反撃は有効。使用者死亡・所属変更・決着で残り停止。
- 強撃：使用者RNG内の合法敵単体へATK200%×1Hit、支援・二刀なし。定義・ID SKL-00013を保持し、ストーンタートルは堅牢、強撃はワイバーン・ウルフに割当。既存定義・ID・性能を維持する。
- 雷撃（thunderstrike／SKL-00015）：麒麟からマンハッタン距離3以内の中心（空き可・盤内）と上下左右の十字5マス、盤外除外。合法敵だけ実効ATK200%×各1Hit、最大到達距離4。味方巻込・支援・二刀なし。挑発中は選定挑発者だけ合法で、空き中心でも迂回不可。合法敵を1体以上含む中心のみ発動できる。発動時に対象ID集合を確定し安定ID順、各対象の生存・敵対・範囲・共通合法条件を再評価、使用者の死亡／所属変更／決着で残り停止。通常の守護・回避・軽減・反撃／見切・命中ゲージ・捕獲を適用し、終焉技の専用例外は使わない。
- 手裏剣（shuriken／SKL-00016）：くノ一から距離4以内の合法敵単体へ実効ATK250%×1Hit。支援・二刀・味方巻込なし。挑発・守護・回避・軽減・反撃は共通。両新技はゲージ5・1行動、再充填で再使用可、取消・不成立は消費なし。
- 堅牢（fortress／SKL-00014／BUF-00006）：ストーンタートルの自己強化。ゲージ5・1行動、満HPでも可、再充填で再使用可。発動後の敵軍3回の行動完了まで実受け手自身の被ダメージを50%追加軽減。鉄壁20%と加算70%、他の軽減とも加算し上限100%。100%未満の正の攻撃は最終切捨て後最低1、100%・回避は0。肩代わり後の実受け手および終焉技にも適用。同じ堅牢は加算せず再発動で期限更新。completedTurns／tacticalEffectsで管理し、最後の全Hit・支援・反撃後に失効。撃破・捕獲・消滅・所属変更・戦闘終了で共通解除、保存再開と予測も同一判定。既存Attackと石色の共通自己強化FXを使用。
- 絶対守護：相手3ターン終了まで、距離不問で盤上の生存味方（王可、自身以外）への攻撃を肩代わり。
- 豪腕（mightyBlow／SKL-00004）：隣接敵へ実効ATK200%×1Hit、支援・二刀なし。元対象へ実ダメージが通り、生存・敵対・盤上のときだけ攻撃方向へ空き最大2マス押出。駒／盤端で止まり衝突ダメージなし。回避・0・別個体への身代わり・撃破では押さない。
- 不屈の一撃：射程1、発動時の最大HP−現在HPの1Hit、満HP不可、支援なし。回避・軽減・守護可能。
- 位置交換：距離3以内の味方1体（王可）と同時交換、経路無視。自身の足止め中は発動不可、足止め対象を他者が交換するのは可。
- 足止め：距離3以内の敵1体（王可）を相手3ターン終了まで自力移動不可。外部交換／押出、攻撃・他技・支援は可能、重複は時間更新。
- 護衛：隣接味方1体（王可）を相手3ターン終了まで肩代わり。効果中も隣接が必要、離れると停止し期間内再隣接で復帰。
- 仁王立ち：相手3ターン終了まで汎用特性「守護」の範囲を距離1から2へ拡張し、終了で1へ戻す。
- 王への憧れ：隣接味方王へ使用者の最大HP・現在HP・Lv／battleBonus込みATK（外部強化除外）を加算し使用者はconsumedUnitsへ。王のゲージは維持し、消滅個体の値を加算しない。次戦闘の本来能力／HP復帰は合体と同じ。

持続は既存の陣営別完了時計 `completedTurns` と `tacticalEffects` で管理する。発動後の相手3ターンの最後の全Hit・支援・反撃が終わってから失効。同種は既存規則で時間更新／競合し、付与元・対象の撃破・捕獲・消滅・所属変更と戦闘終了で関連一時効果を消す。常時挑発は距離で判定し旧持続挑発は移行時に除く。

### 神族王の通常必殺・降臨・終焉技

石像の手動必殺は盤上の他の生存味方が対象の天啓／悪魔の囁きだけ。対象がなければ使用不可で待機可。手動降臨の操作・AI候補は撤廃。降臨中はラグナロク／カタストロフィへ切替。手動必殺は共通ゲージ5・合法確定で5消費・1行動、取消／不成立は無消費。

天啓（revelation／SKL-00017）・悪魔の囁き（devilsWhisper／SKL-00020）は、自身以外の盤上味方1体を距離無制限で選び、BUF-00007としてdivineBlessingStacksを＋1。戦闘中ATK＋20%を加算、上限なし。実効ATK＝floor((Lv／戦闘限定加算込みATK)×(100＋隣接鼓舞数×50＋スタック×20)/100)。鼓舞と重複乗算しない。対象撃破・捕獲・戦闘終了で解除、途中保存は維持。

戦女神降臨（valkyrieDescent／SKL-00018）・邪神降臨（luciferDescent／SKL-00021）は生存石像以外の同陣営生存盤上非王0体かつ再出撃可能な同陣営駒台手駒0体の場合だけ自動発動する履歴／管理ID。盤上0でも再出撃可能な駒台1体以上なら発動しない。HP条件は復活させず、満HPでも両方0なら発動、王HP0は決着優先・復活なし。通常控え・敵保有・消滅・出撃不可を除外する。

駒台は既存再出撃の恒常条件redeployableHandを共用し、実在する駒台の非王・現在所属と同陣営・NAMED制限・待機ストックの生存HPで判定する。通常捕獲手駒はHP0で保存されるが、既存の満HP再出撃が可能なため有効な残存手駒として数える。HP0待機ストックは不可。空きマス・現在手番・演出中等の一時操作可否を条件に含めず、再出撃規則自体は変更しない。敵味方共通、実戦の確定配置・戦闘／階層開始・盤上／駒台／所属／生存変化後に再評価する。配置中・仮選択・予測から実状態／図鑑／保存へ影響を与えない。

降臨でHP・ゲージ・位置・ID・Lv／EXP・一時加算を維持し、ターン／行動を消費しない。一度降臨したら味方再出撃でも逆変身しない。降臨後はMOV4／RNG1・個別パッシブなし、王自身は他味方攻撃へ支援参加せず、他味方から合法な支援を受ける側は可。自軍完了時計ごと全Hit・反応後に成長後ATK固定+1・上限なし・割合補正前、同時計の再開で重複しない。次階層は石像・成長0・一時効果解除、残HP／ゲージを持越し、確定配置後に盤上・駒台の新しい孤立条件を再判定する。旧保存の降臨済み形態・成長回数・時計は維持し、未降臨石像だけ新条件を適用する。新規探索だけ全回復・ゲージ0。他機構の味方判定やラグナロク／カタストロフィの無制限全体射程は変更しない。

ラグナロク（ragnarok／SKL-00019）・カタストロフィ（catastrophe／SKL-00022）は全階層で降臨中・ゲージ5なら使用可。距離無制限の合法敵盤上全員（王含む、駒台／味方除外）へ、発動時実効ATK25%を固定して各1Hit（ATK80なら軽減前各20）。挑発・守護／護衛・回避・軽減・反撃／見切・命中ゲージは通常攻撃必殺と共通。安定ID順・各Hitで生存／敵対／合法性を再検証、王撃破・使用者死亡／所属変更・決着で残対象停止。必殺支援／二刀なし。

旧終焉の300%・味方巻込・非王消滅・専用迂回・決着保留を撤廃。非王撃破は通常捕獲・EXP・勝利後取得候補へ。過去のannihilatedUnits記録は互換保持し、復活・再抽選・過去報酬の再処理は行わない。consumedUnitsの合体復帰は維持する。

### 捕獲手駒の再出撃とAPI

味方駒台から全35マスの空きへ1行動で出撃。敵陣可・戦闘中盤上人数上限なし、王不可・同種NAMED盤上1体制限は維持。探索ストックのhandKind=stockは現在HPとゲージで出撃し回復しない。実際の捕獲・奪還はhandKindを解除し従来の満HP再出撃。同一戦闘ID・出自・所有ID・成長を保ち、駒台では攻撃・特性に参加しない。

移動・攻撃・技・再出撃・待機は共通 `Engine.act` を通す。`moves`／`targets`／`skillTargets`／`ambushTargets`／`deploymentSquares` は表示とAIの共通合法判定。成立した行動・ゲージ・捕獲・結果を演出より先に原子的保存し、再開で再抽選・二重加算しない。

## 5. 勝敗・捕獲・正式獲得

敵王のHP0で勝利、味方王のHP0で敗北。非王全滅では終了せず、王手・詰み判定なし。通常攻撃・必殺は既存の即時王決着、終焉技だけは全対象解決後に勝敗・報酬を確定する。

### 戦闘中の捕獲と永久所有の分離

通常の撃破は非王を敵味方100%捕獲し、王は捕獲不可。捕獲乱数を消費せず、同一ID・出自・Lv／EXP／★で撃破側の駒台へ移す。永久所有は勝利後の獲得抽選まで確定しない。終焉技による撃破非王は非捕獲・獲得候補除外・探索中出撃不可。合体／王への憧れの消滅は撃破・EXP・捕獲へ数えない。

### 勝利後の選択式獲得抽選

勝利時の候補は、その戦闘に出現した敵出自・味方による捕獲履歴あり・勝利時に味方盤上または味方駒台・永久所有未確定・非王の全条件を満たす個体。戦闘内ID単位で扱い、敵に奪い返されたままの個体、消滅した個体、元から所有する駒の奪還、旧版ですでに確定した所有は除外する。所属・居場所・種別・Lv・EXP・覚醒段階と基礎HP残量を返還や一時加算解除の前にスナップショットする。

敵王撃破EXPと階層勝利EXP（初回分を含む）の処理後Rankで、参照Rank・候補別の率・権利数を固定する。Rank1～24は1回、25～49は2回、50～74は3回、75～99は4回、100以上は5回。未使用分の放棄は可能、次階層へ繰り越さない。

ランク別の基礎率／上限（%）：S 5／50、A 10／60、B 20／70、C 40／80、D 60／90、E 70／100、F 80／100。通常率=min(上限,基礎率+(参照Rank−1)×0.1)。最終率=通常率÷実★数（1〜10）。既存Awakening.thresholdsを共用し、繰越素材やLvによる追加ペナルティはない。表示は小数点以下最大2桁、抽選は丸め前、100%は確定成功。 旧保存の未獲得候補は同じ実★と参照Rankのまま今後の抽選率だけ再計算し、確定済み結果・獲得済み候補の率・残り権利と通知待ちは保持する。再抽選・救済覚醒を行わない。

Face・名前・ランク・Lv・覚醒段階・最終率・残り権利を表示し、ランク降順→覚醒降順→Lv降順で並べる。Face→Piece→共通SVG駒影で代替。個体を選び抽選ボタンで即実行し、成功・失敗とも権利1回を消費する。成功済みは再選択不可、失敗なら同じ個体へ残り権利で何度でも再挑戦可能。放棄だけ確認ダイアログを設ける。

成否演出は黄金の王盤に調和する黄金発光。通常1.5秒／高速0.75秒／OFF即時で既存の演出設定を共用し、100%でも同じ時間。抽選結果・権利消費・成功時所有確定・終了状態を演出前に一括保存し、演出中の重複入力を拒否する。再起動時は確定済みの結果を表示して続け、乱数・権利消費・所有追加を再実行しない。回転でも状態を変えない。

権利0・全候補獲得済み・放棄で抽選終了。成功時に所有を一度だけ確定し、各個体の駒台／控えを選ぶ。acquisition.destinationとpendingResult／revealedへ選択待ちを保存し同じ所有IDで再開する。選択完了までacknowledgeAcquisition・次階層を拒否。候補0は抽選省略、100Fは獲得先選択なしで所有確定・探索結果へ。抽選中は育成・管理・帰還不可。敗北は抽選なし。

### 所有確定・HP・探索成果

成功時だけ新しい永久所有IDとNEWを付与し、勝利時点の種別・Lv・EXP・覚醒段階を継承する。ownershipByUnitと成功済み個体IDで重複を防ぐ。同種別個体は別々に獲得可能。既存所有・過去の確定成果は取り消さない。探索結果の新規永久獲得数は実際に確定した所有だけを集計する。

新規獲得のHPと次階層出撃可否は従来通り、味方盤上なら残HP、味方駒台なら最大HP。一時合体加算を引き継がず、本来の最大HP内の基礎残量とする。解除後HP0の駒を生存盤上に残さない。未獲得の新規捕獲個体は抽選終了または敗北時に除去し、所有一覧・次階層へ持ち越さない。

元の所有駒・旧版の確定所有は返還・成長・HP・出撃不可の既存処理を維持する。敵へ奪われたままの所有は探索終了まで出撃不可、新規探索で全所有が回復・復活する。王は捕獲せず勝敗だけを判定する。

## 6. 所有手駒と編成

王は固定で必須。永続所有は通常開始時は王と初期4種、自由選択時は王と選択した2体から始まる。王は専用の固定カード、非王は選択可能な所有一覧へ表示する。コスト制度は廃止し、種類別の編成コスト・合計制限・COST表示は設けない。

初期軍団の編成変更は新規探索前だけ。王込み上限min(12,max(5,3+floor(Rank/5)))を開始時に固定、通常種複数可・同種NAMED1体。固定後setFormationは入替を拒否し、欠員を通常控え・ストックで補充しない。永久所有・探索ストックは上限なし。次の新規探索では全所有から編成できる。

所有カードと駒詳細にLv・ランク・EXPを表示する。編成カードで出撃と控えを切り替える。獲得抽選成功時だけNEWを付与し、個体詳細で解除する。再捕獲や旧確定所有の奪還でNEWを付け直さない。王の固定カード、手駒数と各能力を表示する。

### プレイヤーRank・枠解放・報酬

`PlayerProgress` はキャラクターの `Growth` と独立した永続進行。Rank.1・EXP0で開始し、上限なし。次Rank必要EXPは現在Rank×100、余剰を繰り越し、1回の獲得で複数ランク上昇できる。新規探索・敗北・帰還ではRank・EXP・獲得済み報酬を失わない。

プレイヤーEXPは敵撃破時の敵Lv×10、新規敵個体の初回プレイヤー捕獲時+10、階層勝利で深度×100、初回クリアは同量を追加する。捕獲EXPは永久所有未確定でも付与し、同戦闘同IDの再捕獲で再付与しない。永久獲得成功時に追加EXPはない。既存撃破済みIDと初回勝利記録を維持する。

新規探索の初期編成上限は王込み min(12,max(5,3+floor(Rank/5)))。Rank.1～14は5体、Rank.15/20/25/30/35/40/45で6/7/8/9/10/11/12体に解放する。新しい探索を作るときに `formationLimit` へ固定し、探索中のランク上昇で変更しない。旧版で開始した探索の中断再開時は既に固定された枠・人数・配置を維持し、次の新規探索の編成から新上限を使う。新規探索で以前の選択が上限を超えていても所有や選択を勝手に削除せず、開始を無効化して編成調整を求める。超過中も1体ずつ外せる。戦闘中の捕獲手駒出撃は引き続き空きマスだけが上限で、コスト制はない。

到達した新Rankごとに新Rank×100の経験結晶だけを自動付与する。複数ランク上昇は全Rank分を処理する。手駒自動獲得と10RankごとのB以上確定報酬は廃止し、新規の報酬抽選乱数を使わない。旧版で付与済みの手駒・結晶は取り消さない。

Rank報酬結晶は残高と探索の結晶総獲得へ集計する。rewardedRankを付与済み境界として、EXP・Rank・結晶・通知待ちを同じ行動保存に含める。新しい永久所有は勝利後の獲得抽選成功で追加する。AI予測は実戦の乱数・所有・抽選権を変更しない。

戦闘中のRank演出による中断はなく、pendingRewardsへ保存する。戦闘終了後、獲得抽選を終えた編成／探索結果でRank変化と結晶を一括表示し通知待ちだけ解除する。旧版の未表示手駒報酬は確定済みとして表示する。新規探索と手駒管理にはRank・EXP・編成枠・次の解放・結晶補正に加え、現在の抽選権数・次の抽選権解放Rank（最大時明示）・獲得率ボーナスを表示する。

既存保存はRank.1・EXP0・付与済みRank.1で補完し、過去の行動にEXPや報酬を遡及しない。旧 `records.maxClearedFloor` 以下は初回クリア済みとして `firstClearedFloors` へ記録する。以後は実際に初回勝利した階層を個別記録し、最高到達だけでは初回クリア済みにしない。所有・Lv・EXP・編成・進行中の探索・チェックポイント・個体管理フラグを保持する。旧出撃前保存には新しいRank枠を適用するが、選択を自動削除しない。

### 強化画面の上下「戻る」（VER.051）

強化画面は上部・下部の戻るを保持し、両方とも同じ処理でHOMEの対象選択か戦闘ステータス等の呼び出し元へ戻る。HOMEと戦闘駒台は同じEngine.train・専用強化画面を共用し、対象・結晶投入前後のLv／HP／ATK／EXPと残高を確認する。確定・取消後は呼び出し元へ復帰。上部・下部固定、残りだけ独立スクロール、iOS安全領域と44px以上の下部操作を維持。

### 覚醒・素材消費・EXP継承

王以外の同一キャラクター種別だけを合成し、★1～★10へ覚醒する。実★数＝本体込みの体数、ベース込み累計は1/2/3/4/5/6/7/8/9/10体分。同種の★1素材1体で1段階、★4＋★3＝★7、★10は本体＋素材9体。各素材を実★数分としてベースへ加算し、まとめて選択できる。新しい繰越は0、★10超過分は警告し、最終確認後にだけ消費して超過を破棄する。各画面の必要数・換算・プレビュー・確定は共通AwakeningとEngineの結果を参照する。

VER.096は最大HP・ATK共通でレベル倍率に★倍率を乗算する。旧探索に限り、Lv1の★1〜10補正はHP100/110/120/130/140/160/180/200/220/240%、ATK100/105/110/115/120/130/140/150/160/170%。Lv増分と覚醒増分は加算し、前記Growth.statsで最後にfloorする。Lv10★10ハムスターはHP187／ATK7。MOV・RNG・技性能は変更しない。Growth.stats／addEXPを戦闘・予測・AI・表示・保存・報酬で共用する。

覚醒は新規探索前・抽選後の階層間に加え、味方操作可能ターンの永久所有・味方盤上生存の初期固定軍団と生存自軍所属の出撃済み／味方駒台待機探索ストックをベースに利用可、ターン消費なし。初期固定軍団・永久所有探索ストック以外の盤上個体・一時捕獲・敵保有・消滅・出撃不可・配置／抽選／敵行動／演出中は不可。初期固定軍団は探索中ずっと素材不可。待機ストックは覚醒素材にも可、ランクアップ合成素材不可。通常控えの適格素材は利用可。ロック・お気に入り・異種・同ID・王・敵保有の保護、換算・EXP継承・確認・★10上限を適用し24件ページ。素材に探索ストックを明示。

換算合計・繰越・消失する余剰・素材ID・前後★／Lv／HP／ATK・継承EXPを事前表示し、最終確認を設ける。費用・結晶消費なし。ベースのID・Lv・EXP・お気に入り・ロック等を維持し、素材の累積育成EXPを100%加算する。累積EXPは各Lvへの必要EXP合計＋余剰EXP。共通Growth.addEXPで余剰と複数Lv上昇を処理する。

消費個体は永久所有から削除し、retiredOwnedIdsを同じ保存へ含めて所有同期で復活させない。盤上・両駒台・合体消滅欄・所有ID対応・初期陣形・HP記録・編成候補・当該獲得候補と返還記録からも整合的に除去する。覚醒・素材EXP継承・素材削除を1回の保存へ含め、保存失敗時はメモリー上の所有と探索も戻す。Player EXP・捕獲報酬は発生しない。階層間は旧残HP＋（新最大HP−旧最大HP）、新最大HPを上限とし、覚醒と継承EXPによるLv上昇の増加分を一度だけ加える。残るベース実ID、消費素材実ID、必要体分／選択数、継承EXP・超過、実★／銀金星と前後性能を表示して最終確認する。実★数分を加算し、消化済み繰越は0。全回復はしない。出撃不可個体はHP0・出撃不可を保持し、味方駒台待機・新規獲得の既存HP規則は維持する。次階層に新しい基礎性能と残HPを反映する。短い黄金発光と能力上昇を表示する。

VER.083導入時、旧永久所有の王以外を実IDごとに一度だけ救済する。新★=min(10,旧★別累計[1,2,4,7,11,16,22,29,37,46]＋旧繰越)、消化済み繰越0・超過返還なし。旧★3→4、★4→7、★4＋繰越2→9、★5以上→10。旧形式の繰越を保持した状態で既存性能移行を行い、その後、所有・探索の同じ所有IDと現在HPへ既存の覚醒時最大HP増分を一度だけ反映する。HP0・出撃不可・敵保有制限を保持し、未所有敵・一時捕獲・未獲得候補は対象外。永久所有個体のawakeningRulesVersion:83と移行後データを1つのlocalStorage記録へ保存してから返し、失敗時は元保存を維持して読込保護。再読込・再開で再換算しない。新規取得にも同マーカーを付ける。Lv／EXP・ゲージ・進行・図鑑・WD／無料権・召喚／店舗・確定結果を維持する。

非王の共通星表示は実★1〜5が銀星1〜5、★6〜10が金星1〜5、表示個数=(実★−1)%5+1。数値と詳細・アクセシビリティで実段階を明示し、金星1個を★1と混同させない。未所有★0は星なし、王は覚醒対象外。盤上・駒台・詳細・所有／図鑑・育成／覚醒・合成／獲得へ共用し、テキスト専用選択肢・ログは数値★を維持。表示個数は成長・素材換算・獲得率に使わない。既存領域・文字視認性・操作を維持する。

新規生成非王敵の覚醒はmin(10,max(1,ceil(深度/10)))で固定。1〜10F★1、11〜20F★2、…91〜100F★10。旧確率抽選を置換し、ランク解禁・ウェイト・Rank補正・人数・NAMED・DEBUGの既存条件は維持。捕獲ではLv／EXP／★を保持し、同じ累計素材換算を用いる。生成済み敵の種類／Lv／★は変更・再抽選しない。Rankアップ手駒は従来★1。

### ランクアップ合成

手駒管理の「ランクアップ合成」から、探索前と獲得抽選完了後の階層間に利用できる。戦闘・配置・獲得抽選中は不可。共通RankFusionはF→E→D→C→B→A→S、必要10体分を定義する。同ランクの永久所有非王だけを異種混合で選び、実★1〜10を同じ1〜10体分で換算し、★5×2体または★10×1体で必要10体分とする。Sと王は素材対象外。

1ランク上の実装済み非王種別から均等に1体を100%獲得する。MASTERでimplemented:falseの種別は候補外。NAMEDも抽選対象・素材利用可能だが、Sの素材不可と既存NAMED編成／再出撃制限は維持する。上位候補が空なら実行不可、素材消費・乱数消費なし。現行マスターにはA種別も実装されており、B→Aを含む定義済み各ランクの合成を利用できる。

合成素材は従来のロック・お気に入り・編成中・敵保有・未所有・王・重複ID・異ランクに加え、初期固定軍団・探索ストックを保護する。覚醒だけ待機ストック素材を許可。個体／自動選択は24件、低Lv→低覚醒→低EXP→安定順で10体分まで選び手動調整可。合成取得は通常控えとなり今回のストックへ自動追加しない。

選択個体数・換算合計／必要10体分・消費個体とID・EXP非継承・超過消滅分・獲得予定ランクを最終確認する。10体分未満は不可、実行直前に全条件を再検証する。超過は全消滅して繰り越さない。素材EXP・覚醒・一時能力を一切継承せず、新規所有ID・NEW・Lv.1・EXP0・★1・基礎最大HP満タンで取得する。既存同種個体へ合算せず、自動編成追加も行わない。階層間は既存編成枠内で即使用可能。

Engine.fuseRankで抽選・素材退役・探索内参照除去・所有追加・HPとrankFusionResultを一括確定し、Storage.saveで同じ記録へ保存してから黄金の獲得演出を開始する。覚醒と共通の素材退役処理で次階層・帰還・所有同期による復活を防ぐ。保存失敗は所有・探索を変更前へ戻す。演出は既存設定の通常1500ms／高速750ms／OFF即時。表示待ちを含め結果と新IDを保存し、二重入力を無効化し、再起動は保存結果の表示から再開する。回転・中断で再抽選・重複獲得しない。プレイヤーEXP・捕獲EXP・結晶消費は発生しない。既存覚醒の素材EXP継承は維持する。

### SHOWCASE（鑑賞・個体管理）と独立した編成

SHOWCASEは鑑賞・個体管理、編成は探索から入る独立した操作文脈とする。同じ所有一覧・表示基盤を共用し、所有を複製しない。独立図鑑・従来の大きなPiece／台座／接地／棚／覚醒宝石／お気に入り装飾を維持。SHOWCASEから編成切替・強化・覚醒を廃止し、既存の合成入口・Rank詳細・戻ると階層間の任意管理／獲得結果を保持。編成では初期配置へ進む・開始地点・枠数・1タップ出撃／控え切替・独立詳細を表示。固定軍団・同種NAMED・王固定・上限・出撃不可・永久所有／一時捕獲の区別はEngine共通。

SHOWCASEの個体は通常タップで詳細。編成画面の個体は1タップで合法な出撃／控え切替、独立した「詳細」は編成を変更しない。王固定・変更不可・拒否理由の通知は維持。長押しを必須にせず、8px超移動・スクロール・pointercancelの誤タップ抑止を維持。王・出撃中だけ正式SCF四隅を背面表示。王プレートは上中央・背面のまま、出撃プレートは各ステージ中央下部・台座前面の独立レイヤーへ表示。控えは無装飾・通常状態文字なし。旧chosen細角CSSと下部の見切れる状態行は所有SHOWCASEで置換する。全状態のaria-label／aria-pressed、代表実ID、名前・Lv・ランク・覚醒・NEW・お気に入り・ロックを維持。


### SHOWCASE王・出撃装飾（VER.054）

所有手駒カードだけに適用。状態は既存代表実IDから王→出撃不可→出撃中→探索ストック→控えの順。王は黄金・白金のSCF-KING、出撃中は黄金・蒼玉のSCF-DEP、各TL/TR/BL/BR/PLATEの正式10点。控え・出撃不可・探索ストックは無装飾。必要な出撃不可／探索ストック文字はステージ上部の見える領域に表示し、全文をariaにも残す。同種集約は絞込後の代表個体だけで判定し、別個体の出撃で装飾しない。図鑑・戦闘・詳細・個体選択は変更しない。

最重要：Pieceのサイズ・倍率・位置・足元、既存レスポンシブ、カード高・台座・宝石・月桂樹・棚・キャプション・接地計算は変更しない。061／Issue #68により王SCF-KING-PLATEと出撃SCF-DEP-PLATEを背面sc-state-frameから除外し、各ステージの中央下部・台座正面に重なる独立sc-front-plateへ置く。王・出撃それぞれの正式画像を保持し、同じ画像へ統一しない。幅420×共通k・縦横比420:136、既存台座top＋185×scale基準、中央揃え・ステージ内clampを共用する。既存出撃プレートの位置・寸法・前後関係は不変。王プレートは重複させず、名前／Lv／能力欄を覆わない。重なりは背景／棚→SCF四隅→台座／宝石／月桂樹→Piece→王または出撃プレートと内蔵文字→名前・性能・補助情報。両プレートはz4・pointer-events:none／aria-hiddenで操作を遮らない。四隅は背面を維持する。旧054～060の王プレート上中央／背面だけを上書きし、代表実ID・王固定・状態判定・aria・通常タップ／独立詳細・列数と全寸法を維持する。図鑑・盤上・詳細画面は対象外。

四隅幅は共通倍率k×165、角余白4/3 CSS px。下角はキャプション上のステージ下端を基準。狭幅／狭高では装飾の共通倍率だけを制限する。王・出撃プレートは同じ幅k×420・比率420:136・既存位置計算の中央下部前面。全装飾はpointer-events:none／aria-hidden、タップ判定に影響しない。

正式candidate名10PNGと配置JSONの採用登録・Drive・取得SHA256を照合し原本無変更保持。既存の透過RGBAを完全保持したlossless WebPのみ作成、完成見本をゲームへ貼付しない。SHOWCASE_FRAMESで独立参照、既存SCB／SCS／盤面Corner・キャラ素材は維持。公開パス・ID・ハッシュは assets/showcase/ver054-manifest.json と [VER054_ARCHIVE_HANDOFF.md](VER054_ARCHIVE_HANDOFF.md)。原本リンク・IDは公開しない。

全手駒／出撃中／控え／お気に入りの絞込、NFKC名前検索、ランク・種族・NEW・お気に入り・編成中条件、種族順・ランク／Lv／最大HP／ATK／MOV／RNG／入手順と昇降順を同じ所有一覧・同じ個体へ適用する。旧編成分岐の別配列は使わず切替直後に再絞込・再並び替え。ランク順ではKINGを先頭、他は既存の並び基準を使う。

通常の縦SHOWCASEでは棚の上に「すべて」とアタッカー、タンク、シューター、マジシャン、ヒーラーの紋章と名称を1列で常時表示する。1タップで1条件を選び、チェックと青緑の枠で選択を示す。各条件と組み合わせて絞り込んだ後に集約・並べ替え・表示範囲の分割を行う。「すべて」はロールだけを解除する。選んだロールを所持していない場合と、ほかの条件も適用して該当しない場合は案内を分ける。

縦3列の台座下は1行目に小紋章と名前を中央揃え、王は王冠1個と名前、2行目にランク・Lv・★などと状態マークを表示する。横6列では従来の配置を維持し、縦で選んだロールは回転後も件数欄から解除できる。SHOWCASEと軍団編成の条件とスクロール位置は別々に保持する。図鑑・強化・覚醒の操作は従来どおり。

任意の同種集約は絞込後の最高Lv・同率は所有順先頭の実IDを代表とし、別個体の性能・★・favorite・ロックを混ぜない。SHOWCASEの集約をタップすると対象実個体選択を経て詳細へ進み、曖昧な自動編成は行わない。編成は個体一覧で1タップ切替。図鑑の未遭遇???・永久獲得・王形態・鑑賞とタップ詳細は維持する。

所有・図鑑とも連続縦スクロール、縦3列／横6列。旧所有12枠表示相当の行高（縦の一覧高÷4／横÷2）・縮尺・棚接地を基準に下へ行を追加し、少数／多数で拡縮しない。ヘッダー・編成枠数・下部操作は固定、一覧だけスクロール。棚12件ページ・横スワイプ・前後ボタン・棚番号は廃止。表示付近の行だけを前後1行の余裕付きで描画し、500種規模でも全画像を同時デコードしない。台座・素材の既存キャッシュを共用する。

詳細／個体選択から戻ると検索・絞込・ソート・個体別／集約・スクロール位置を維持する。回転は表示中の先頭個体キーと行内オフセットを基準に可能な範囲で復元し、件数変更時は範囲を補正する。選択条件変更は先頭へ戻す。個体選択・覚醒／ランク合成素材の24件ページ規格は変更しない。NEWは所有個体の詳細確認でだけ解除し、図鑑では変更しない。favorite／locked／isNew／acquiredOrder・既存ID・成長・所有を保持。

個体詳細ではArt／Piece／Face／Attack鑑賞、HP・性能・Lv／EXP／★・特性／必殺、お気に入り／ロック、詳細確認時のNEW解除を維持。SHOWCASE由来の詳細に強化・覚醒・編成切替を置かず、HOMEまたは戦闘駒台の共通専用画面を使う。編成の独立詳細から戻る場合も編成を変更しない。Engine.train／awaken／setFormation／fuseRank・素材保護・換算・確認・原子的保存を共用。覚醒EXP継承／合成非継承・王固定／強化のみを維持。

SCB-KINGの黒金v05原本と旧SCB-S〜F原本を保持する。S〜Fの現行表示は正式採用Ver.03実装用v01の銀／金台座と宝石を独立合成する。正式ガラス棚は従来通り。合成480×260・可視bbox(32,33,448,227)・接地(240,74)を保持し、Pieceのalpha>12可視矩形を等比containして底辺中央を接地へ合わせる。台座幅縦74%／横72%・高さ制約の同率縮小、棚の端意匠を保つ3分割伸縮を維持。背景Floor→棚→SCF→台座本体→宝石→既存月桂樹→Piece→caption／操作、枠単位タップで隣枠へ重ねない。完成スクリーンショットはゲーム素材に使わず、文字・数値・操作は実データから描画する。

### 銀金覚醒宝石・お気に入り台座装飾（VER.057）

正式採用Ver.03実装用v01はS〜Fのランク別960px幅RGBAアトラス7枚と配置JSON。TASK117／118の全7ランク登録・F B採用を確認し、登録SHA256・容量＝原本JSON＝取得原本を照合、原本を無変更保持する。派生WebPはRGBA完全一致のlossless変換。candidate等の旧ファイル名／JSON旧status・checks選択待ちは履歴として保持し、正式採用・Issue #62のB決定を優先する。公開配置マップには必要な矩形・座標・順序・サイズだけを収録し、非公開リンク／IDは公開しない。公開7素材・寸法・ハッシュは assets/showcase/ver057-manifest.json と [VER057_ARCHIVE_HANDOFF.md](VER057_ARCHIVE_HANDOFF.md)。旧047素材／JSONは保持する。

S〜Fは実★1〜5が銀台座・6〜10が金台座、宝石数=(実★−1)%5+1。元アトラスの銀base[0,0,480,260]／金base[480,0,480,260]を480×260へ等倍合成し、実★のstages配列順・sprites矩形・xyをそのまま使用する。中央宝石の正式拡大寸法・偶数配置はJSON通りで独自再拡大しない。A以外の偶数段階は中央なし、Aは口元中央。Fの★5／10だけvariant_f_all_goldを通常stagesに優先し、全5宝石を金色にするB案を使用。中央44×44・xy(218,154)、silver_center_gold_44／gold_center_gold_44、F★5の台座は銀・★10は金。他のF段階は既存蒼玉、旧A比較の中央蒼玉は★5／10へ採用しない。未所有★0は銀base・宝石なしで既存伏せ表示。KINGは専用原本・覚醒なし。お気に入りは既存独立黄金月桂樹で宝石数に含めず、王も従来どおり合成可。

統合所有／個体一覧は表示対象の実IDから★・favoriteを取得。同種集約は既存の絞込後・最高Lvの代表IDを一時表示データへ保持し、同率は元の所有順で先に選ばれた個体を維持する。宝石数と月桂樹・♥表示はその同一個体だけから取得し、別個体の最大★やお気に入りを混ぜない。集約件数・ソート・選択経路は従来通り。図鑑は未遭遇???と情報非公開を維持、遭遇済み／永久獲得済みでも現所有なしならクリーン台座・装飾なし。現所有ありは最高Lvの実代表、自軍王2形態は同じ所有王のfavoriteへ対応し独立所有しない。図鑑永久獲得⭐と覚醒宝石は独立する。

合成は480×260 Canvasで選定base→各宝石→月桂樹の順。月桂樹alphaを元base alphaとのminで制限し、最後に合成alphaを元base alphaへ置換して外形を復元する（乗算しない）。その後だけ既存倍率で等比一回縮放。台座キャッシュはrank／実★（未所有0）／favorite単位、画像デコード共用・所有ID単位で増やさない。覚醒・お気に入り・代表／絞込／編成変更で再描画し、古い非同期結果を新しい枠へ適用しない。既存縦4×3／横2×6の12枠・スワイプ・全身／接地・描画倍率・棚・SCF／出撃装飾・文字・操作領域を維持。変更はSHOWCASE台座と共通星表示だけで、戦闘盤上の所属表示・駒台デザイン・性能・成長・素材消費・保存形式／移行マーカーは変更しない。

SHOWCASEの画面変更だけで新規探索・HP回復・敵再抽選・報酬再付与は起こさない。次階層はHPと出撃不可を引き継ぎ、新規探索だけ全回復・復帰する。王1体での出撃、永久所有上限なしを維持。正式HOME・売却・一般削除・王選択・戦闘台座撤廃は未実装。

### 探索ストック・戦闘中の育成

expeditionParty={version:1,fixedIds,stockIds,reserveIds,ended}で永久所有と今回の所属を分離する。新規探索の駒台は空。勝利抽選の新規取得だけ、無制限ストックか今回使用不可の控えを選ぶ。初期控え・控え送り・合成等の取得から途中復帰させない。

味方盤上生存または味方駒台のストックは一時強化を解除して待機へ戻り、次階層の駒台へ現在HP・ゲージ・所有ID・Lv/EXP/★で持越し、未出撃も保持。敵保有のまま・終焉消滅・出撃不可は使用不可で永久所有のみ保持。合体／王への憧れは基礎残HPの既存復帰規則で同一所有IDを1体だけ戻す。王の他味方判定は実際の駒台ストックを含み、終焉は盤上対象のみ。

駒台の◆はストック、捕は一時捕獲。HP・ゲージ・出撃制限を表示し、駒タップは出撃先選択。自軍手番中、永久所有の生存・自軍所属ストックは出撃後も駒台の強化／覚醒と既存詳細からベース選択でき、待機ストックの導線も維持する。最大HP増分だけ現在HPに足して被ダメージ差・ゲージ・状態・行動・選択中の実IDを保つ。一時捕獲・敵保有・戦闘不能は新たに対象へ加えない。初期固定・出撃中の個体は素材不可、同種・ロック／お気に入り・編成保護、王の強化のみを維持する。覚醒素材は所有・stockIds・両駒台・戦闘参照・HP／ゲージから同時退役し、所有・実戦・保存を一括更新、保存失敗時は消費も巻戻す。覚醒の親子はFace付きの同じ横長カードでLv・★・最大HP・ATKを同位置に置き、親は固定、子だけスクロールする。

floorFlow={floor,stage}はrewards／result／managementを保存。抽選・獲得先・短い結果／Rank通知後だけadvanceで次階層を1回生成し保存してから表示。管理中は停止し再開時は同じ結果から継続。再描画・回転では進行せず、生成済み次階層の再開は敵／報酬を再抽選・再付与しない。旧保存は現在の軍団を固定しストック・控えリストを空で補完、過去取得を推測昇格せず盤面・HP・ゲージ・抽選・所有を保持。

### HPと出撃可否の階層間引き継ぎ

階層突破の自動回復・自動復活は行わない。王を含め、勝利時に味方として盤上で生存する個体は現在HPを引き継ぐ。味方の捕獲手駒欄で待機する個体は次階層から最大HPで出撃できる。新規正式獲得も、盤上なら現在HP、味方手駒欄なら最大HPを引き継ぐ。

敵に奪われたまま、または戦闘不能で次階層に出せない所有個体は、今回の探索終了まで出撃不可。永続所有権とLv・EXPは保持する。所有IDの返還は復活とは別であり、勝利時の所属・居場所を返還処理前に記録して判定する。戦闘中の捕獲・奪還・満HP再出撃は従来どおりで、味方手駒として取り戻せば次階層からも出撃できる。

探索専用expeditionVitalsへ所有ID別HP・unavailableを保持する。敵に奪われたまま終了した個体だけenemyHeldを保持し、合成／覚醒素材としても保護する。旧返還記録の同フラグ補完は終焉消滅を除外する。盤上／駒台と探索中の出撃可否を分けて共通参照し、終焉消滅所有も新規探索では全回復・復帰する。

Lv上昇は従来どおり最大HPの増加分だけ現在HPも増加。出撃不可個体のHP・フラグは維持し、育成による復活は行わない。編成カードと配置時のステータスに現在HP／最大HPを表示し、出撃不可カードは明示して選択不可にする。回復アイテムや階層間の任意回復は提供しない。

### 図鑑の永久遭遇・獲得記録

キャラクター種類単位の `catalog={version:1, encountered:[], acquired:[]}` を永久所有と探索の双方に保持する。Discovery.typeKeys／keyForTypeで現在のMASTERの安定した種類キーへ対応し、正式ID・戦闘内ID・所有ID・Lv・覚醒から分離する。各集合は一意、MASTER順で保存し、acquiredを必ずencounteredへ含める。Discovery.statusはunseen／encountered／acquiredの3状態を読み取る。独立図鑑「王立書庫」で通常307種をこの記録から表示し、未遭遇は？？？・名前／画像／性能未解放で操作不可、遭遇済みは鑑賞と種類別基礎性能／技説明を解放、永久獲得で獲得印を付ける。単なる戦闘内捕獲や遭遇だけでは通常種に獲得印を付けない。

startBattleの合法な敵軍生成・配置確定時に、敵出自全種類の遭遇を登録し、新敵KINGは元キャラの遭遇だけを登録する。王役の出現で永久獲得を付与せず、既得のacquired記録も下げない。preparePlacementもこの確定処理を通る。敵抽選候補・AIの攻撃予測・未保存の仮生成から実データへは登録しない。初期王と選択確定した2個体の正規付与、勝利後のregisterCaptureOwnership成功、fuseRank成功は遭遇と永久獲得を同時登録する。戦闘内の捕獲・再出撃・獲得抽選失敗だけでは永久獲得を登録しない。

所有0、覚醒／合成素材の消費、陣営変更、敗北、帰還、新規探索、階層進行でも両記録を消さない。全セーブデータ初期化だけがリセットし、王を再登録し、初期2体の新規選択へ戻る。選択候補を閲覧するだけでは所有／遭遇／獲得へ登録しない。createCollection／createRun／restoreRun／Storage.load／sync／saveで整合させ、同期はcollectionとexplorationの確定集合の和を取る。双方の配列は別コピーとし、予測のdeep cloneから実際の記録へ副作用を出さない。保存キーとschema 1は変更せず加算移行する。

旧記録にcatalog version 1がなければ、検証済みの現在所有（王・控え含む）、lastRewardDetailsの明示された所有ID＋種類、旧Rank報酬の同じ確定情報、探索結果の確定所有一覧、候補の獲得IDと一致する抽選成功結果、正しいランク・必要数・新IDを備える合成結果、既知の旧命付与フラグから永久獲得を補完する。VER.058の初回選択マーカーと併存する配布済みマーカーは、それだけで命の獲得証拠にはせず、実所有・既得の永久獲得記録を維持する。保存された実戦の敵出自個体は盤上・両駒台・消滅欄から遭遇だけを補完し、旧来の出自未記録個体は実際の敵所属を証拠にする。未実行の探索前は敵遭遇の補完対象外。version 1への移行後は保存済み集合と確定イベントを使い、古い候補を遭遇・所有の根拠として再走査しない。

所有確定の証拠のない捕獲、未実行の抽選候補、retiredOwnedIdsだけの種類推定は永久獲得に使わない。過去に消費・消去され、種類が分かる確定履歴も残らないものは復元できない。不正な全体保存は従来どおり読み込み失敗として元の記録を保護し、自動初期化・上書きをしない。確率・乱数消費・報酬・成長式は変更しない。

### 自軍王2形態の図鑑記録・有効対象374

現行の図鑑対象は実装済み通常372種＋自軍王2形態＝374、所有可能種類は373でking所有個体は1体のまま。RoyalDiscovery.keysを自軍king／valkyrieだけの有効一覧とし、royalCatalogの旧evilKing／lucifer解放記録は削除せず保持する。女神像は初期解放、ヴァルキリーは実降臨でだけ解放し「降臨済み」と表示する。形態解放と通常手駒の永久獲得を別々に表示・集計し、旧敵王2形態は一覧と獲得／遭遇の分母・分子から除外する。

図鑑完成率は有効通常種の永久獲得数＋自軍王の解放形態数を分子、有効通常種数＋有効王形態数（現374）を動的な分母にする。通常永久獲得数と王形態解放数、遭遇／解放数は別表示し、永久獲得フィルタは通常種の実獲得だけを扱う。王の閲覧で王選択・複製・新規付与・独立編成・捕獲等を解放しない。所持0・素材消費・敗北／帰還でも記録を消さず、通常の永久獲得⭐・王解放と個体覚醒★を区別する。

旧セーブは通常catalogを保持し、初期所有女神像と保存中の確実な実戦形態だけ補完する。既存king記録を4形態へ展開せず、消失した過去降臨を推測しない。RoyalDiscovery.migrate／mergeとStorage.load／sync／saveで一意な和集合を双方へ別コピーし、再開／回転／途中離脱で重複・喪失しない。全初期化だけが初期女神像に戻す。図鑑閲覧自体はNEW・所有・解放フラグを変更しない。

### 独立図鑑「王立書庫」・図鑑WD・欲しい手駒（VER.079）

HOME Aへ図鑑・ショップ・召喚の3入口を追加し、図鑑・召喚に加え、VER.081でショップも開放する。既存の探索・SHOWCASE・ガイド・設定と表示は保持。図鑑入口の未受取札は図鑑WDが正の時だけ表示する。

採用済みHOME A・王立書庫A・WD A5と、正式登録された共通部品・追加部品を一度だけ合成。縦390×844／横844×390の基準全体を等比・安全領域内へ配置し、表示と実タップ判定に同じ変換を使う。図鑑は3列／6列、1ページ24件のスクロールとページ切替で全対象を閲覧でき、描画・画像読込を表示中のページへ限定する。原画PNG・採用ZIPを無変更保持し、ゲーム公開物には書庫背景WebP2点と派生コード・公開素材情報だけを含める。既存HOME・戦闘・駒・台座・アイコン素材は変更しない。

通常種の遭遇数（永久入手を含む）・永久入手数・自軍王の解放数を別表示する。対象はMASTERの実装済み非王とRoyalDiscovery.keysから取得し、現行372＋2＝374。完成率は通常永久入手＋解放形態を分子とし小数1桁。通常86種・王2解放なら88/374＝23.5%。女神像初期解放、ヴァルキリー実降臨のみ、敵KINGは元種の遭遇のみとする既存記録を保持する。

名前・No.検索、ランク・種族・通常／NAMED／王形態・状態・欲しい手駒の絞り込み、図鑑番号／HP／ATK／MOV／RNGの昇降順を備える。未遭遇は鍵と？？？で、名前・No.・顔・ランク・能力・詳細を表示しない。検索・属性条件等は解放済みだけを対象とし、未遭遇の能力順には並べず固定順で保持。種族・ランク選択肢も解放済み記録から構成する。遭遇済み詳細は等比Art、基礎性能、パッシブと技説明、通常兵のF/E/D/C/B/A/S＝1/11/21/31/41/51/61F解禁、F/E/D/C/B/A＝1/4/7/11/21/31F以降の通常階／S＝10の倍数階の敵KING候補を示す。王役は入手不可で候補は出現確約と区別する。敵抽選は変更しない。

図鑑WDは通常種の初永久入手1種につき20、通算10種ごとの節目につき追加100。初期選択・永久入手抽選成功・ランクアップ合成等の確定記録を共用し、重複・再入手・遭遇のみ・一時捕獲・王形態には付けない。旧保存は永久所有／探索の確定集合と既存移行の証拠だけを合流し、消費済みの既得種も未受取として初回のみ対象にする。証拠のない過去種を推定せず、078以前の踏破分へは遡及しない。

library079のclaimedTypes／claimedMilestonesで受取済み種類・節目を保存し、画面に内訳・未受取合計・残高前後を示す。手動の一括受取確定時に対象を再集計し、WD残高と受領記録を既存の単一原子的保存へ含める。保存失敗では双方を変更前へ戻して再試行可、0では受取無効・札なし。86種全件未受取は1,720＋800＝2,520、372種は7,440＋3,700＝11,140、9種受取済みから10種目は120 WD。回転・再読込・帰還・新規探索で再加算せず、踏破WDの探索内集計・無料権・連続数は変更しない。

欲しい手駒はlibrary079.wantedへ種類単位・上限なしで保存し、遭遇済みかつ永久未入手の通常種だけ詳細から登録／個別解除できる。所有個体のお気に入りと独立。欲しい手駒だけの一覧にも個別解除を置き、「絞り込みを解除」は登録を消さない。一覧・詳細・該当する敵駒へ採用済み翡翠のしおりと金の羽根を表示し、敵KINGは元種類で判定。駒台への一時捕獲とKING遭遇では維持し、HP・王印・操作を覆わない。

対象の初永久入手確定と同じ保存でachievedへ記録しwantedを解除する。未通知分だけnotifiedへ保存して一度通知し、再入手・再開では繰り返さない。通知はしおり付きで短く表示し、4秒で消去でき、図鑑への操作を持つ。WD受取と別。結果画面にも図鑑入口を置き、閲覧中は次階タイマーを停止、戻ると同じ戦闘／獲得／結果へ復帰する。手動と自動の既存共通ガード・速度を維持し、通知や図鑑閲覧で手番・配置・HP・ゲージ・報酬・所有NEW／保護／お気に入りを変えない。

図鑑・戦闘・召喚・店舗でのしおり連動は実装済み。新規手駒・看板姉妹配布・戦闘バランス変更は行わず、将来項目を保持する。

### 月光の神殿・単発／10連召喚（VER.080）

HOMEの召喚入口から月光の神殿へ。初期通常4体／自由2体確定後、単発200 WD／10連2,000 WD。実装済み非王372種を共用し、S/A/B/C/D/E/F＝3/7/15/25/25/15/10％、ランク内種類均等・重複可。抽選内容はランク率・総対象数・費用と残高を示し、未遭遇の個別情報を開示しない。

summon080はversion80、sinceS、total、nextId、pending、lastを永久保存する。Sなし29回から次はS確定。各SでsinceSを0へ戻し、10連も単発10回を順に解決して天井後の残りを続ける。10連追加保証なし。天井までの残回数／次回確定と、天井と独立した導入後累計を表示。旧保存の累計は0から始め、過去の捕獲・Rank等を召喚回数と推定しない。

確認画面で数量・費用・残高前後・天井と中断探索への追加制限を明示。残高不足・取消ではRNG／通貨／所有を進めず、保存失敗では変更前の所有・残高・図鑑・天井・累計・取引へ一括取消して再試行可。結果・消費・別個体IDと取引を演出前に単一原子的保存で確定し、pending中は次の抽選を拒否する。Lv1・★1の別個体を各枠へ付与し、NAMED重複は所有だけ許可。編成・覚醒条件は維持。探索開始後の入手は現在の盤上／駒台／編成／HP／ゲージを変えず控えとして次の新規探索から使用できる。

取引開始前の永久入手履歴を基準に、抽選順の初出だけNEWと初永久入手を付け、同種の後続は重複扱いで確定後所持数を表示。所有0の既得種も初入手にしない。DiscoveryとLibraryへ接続して図鑑WD未受取を増やし、登録中の欲しい手駒だけ達成・自動解除する。WD自体は王立書庫の手動一括受取で得る。看板姉妹の手駒化・100回ごとの将来配布は行わない。

正式月光の神殿の縦横背景、看板専用Art2点、登録済みの共通部品・旧正式動作、通常9PNG／S10PNG／姉妹共演A10PNG・10連固有部品を接続。原本を無変更保持し、33透過／背景WebPの公開情報はassets/summon/manifest.json。各アトラスを一度だけ埋込み、左上基準の配置とsrc矩形を同じ等比変換へ通す。比較見本・試作HTML・非公開リンクは公開しない。既存キャラ・台座・王盤・HOMEの図柄は維持。

単発は00387の正式時間制御で通常6.10秒、S虹6.80秒、昇格10.00秒、姉妹共演7.90秒。00368の詠唱2.45秒・既存姿勢を維持し、WD吸収・開閉眼・天体儀回転・発光・Art／名前切替を同じ表示時計で合成する。昇格の停止と「……まだ、運命は決まっていませんよ。」、共演で左に姉・右に妹を表示。00386 v02を既存00396〜00399に接続し、掌に追従する天体儀・芯光、姉登場光／掌リンクの透過率と月を避けるマスクを反映。原画の天体儀と回転部品を二重表示しない。結果Artは実キャラ画像を等比表示する。S演出の分岐は通常虹50％／昇格40％／姉妹共演10％、昇格前の見せかけランクはF〜A均等を維持する。

単発結果はArtタップから基礎能力・必殺・パッシブへ。10連は採用部品の縦2列×5段／横5列×2段を使い、同種別枠も枠番号で区別して詳細から同じ一覧へ戻る。HOMEへ戻る・再召喚の確認へ接続。全スキップ／回転／再開は保存済み結果一覧へ移り、取引・天井・累計・NEW・所持数を再処理しない。スキップ後350msのタップを遮断する。結果の確認済み処理は取引IDで一度だけ、次の召喚は別確認・別取引とする。

### 三日月の吊り棚・ショップ（VER.081）

HOMEから入店、初回F店。shop081はversion81、rank、initialized、stock、hold、nextOffer、nextId、pending、lastを永久保存し、再入店・再読込・新規探索で品揃えを引き直さない。初回の陳列生成も表示前に保存する。王・未実装・看板姉妹を除く実装済み372種が対象。既得・未遭遇とも対象とし、各枠のランク抽選後、そのランク内の種類を均等抽選。取り置きも含め同じ陳列内は種別重複なし。

| 店舗 | 枠 | F | E | D | C | B | A | S |
|---|---|---|---|---|---|---|---|---|
| F | 3 | 70 | 30 | 0 | 0 | 0 | 0 | 0 |
| E | 4 | 50 | 35 | 15 | 0 | 0 | 0 | 0 |
| D | 5 | 35 | 30 | 25 | 10 | 0 | 0 | 0 |
| C | 6 | 25 | 25 | 25 | 18 | 7 | 0 | 0 |
| B | 7 | 20 | 20 | 23 | 20 | 12 | 5 | 0 |
| A | 8 | 15 | 15 | 20 | 20 | 17 | 10 | 3 |

F/E/D/C/B/A/Sの基本価格は50/100/200/400/800/1600/3200 WD。F〜Aは各商品在庫1、購入で売り切れ。3点ずつ棚ページを切り替えて全枠を選択可能。台座前面中央に取り置きは金札、売り切れは銀札を表示し、札は操作対象にしない。選択商品のArt・Lv1★1の性能・必殺・パッシブは未遭遇でも購入前に閲覧可能。陳列・選択・閲覧で図鑑の遭遇／入手履歴は更新しない。登録済みの欲しい手駒にはしおりを表示する。

入れ替えは蓄積済みの無料権1回、または50 WDを確認画面で明示的に選ぶ。自動の優先消費なし。無料取り置き1点は期限なし、解除無料。別商品の取り置きには先に解除が必要。更新とA店までの昇格で個体種・価格・割引を維持し、購入で解除する。初期陳列・更新・通常昇格で新規生成の商品1点だけを20％引き。割引取り置きがあれば他の新商品1点も割引となり、合計最大2点、更新を重ねても累積しない。A店のS割引は3200→2560 WD。

投資はF→E200、E→D500、D→C1000、C→B2000、B→A4000、A→S8000 WD。昇格時は更新料金なしで品揃えを生成し、Aまでは取り置きを保持。A→S確認は取り置き・割引終了と通常価格復帰を明示し、取り置きがあれば対象の現価格→通常価格を表示。「購入に戻る」は昇格・消費を行わず、条件を保ったまま取り置き商品（なければ選択商品）の購入確認へ戻る。「Sに昇格」は投資だけを実行し、自動購入しない。S店は全372種を名前・番号・ランクで指名し、通常価格・在庫無制限で何度も購入可能。取り置き・割引・ランダム更新は終了する。

購入はLv1・EXP0・★1の別個体を永久付与し、同種NAMEDの複数所有も許可。既存の編成・覚醒条件を維持。初永久入手だけNEW、所有0の既得種は重複、欲しい手駒の達成・自動解除と図鑑WD手動受取へ接続する。探索開始後は次の新規探索から使用可能と確認時に表示し、既存の盤上・駒台・HP・ゲージ・探索軍団は変えない。

費用・無料権・在庫・店舗・割引・永久個体・図鑑・取引を演出前に単一レコードで原子的に保存。不足・取消・保存失敗では消費／付与なし、保存失敗時は変更前へ巻き戻す。pending中は店舗と召喚の追加取引を拒否し、再読込は保存済みの結果へ。二重タップ・スキップ・回転・再開でも再消費／再付与なし。確認済み処理は取引IDに対し一度だけ。080の天井・累計、既存所有・成長・図鑑履歴・WD・無料権を保持する。

正式縦7／横7背景を等比WebPへ変換しassets/shop/FP.webp〜SP.webp、FL.webp〜SL.webpを独立管理。原PNGと00392 v01元ZIPは無変更保持・SHA256照合。素材情報はassets/shop/manifest.json。00367共通装飾・既存メルティアArt・00368旧正式微笑みと00392 v01札／投資案内を実データへ接続し、比較見本を背景に焼き込まない。横A店下段の取り置き駒はY228.451に上げて札と台座を固定。投資時の縦店主は足元Y565で案内上端579に重ねない。購入時は微笑み、投資はWD拡散→黄金の光→新背景→微笑み→新枠・指名解放案内。通常／高速／OFF、スキップ対応。

00392 v02のおすすめ価格（通常価格取消線→割引額）、取り置き維持案内、未遭遇の全身Art・能力・全パッシブ／必殺のスクロール閲覧、購入前確認を実商品へ接続。00393の正式昇格時間は通常昇格8.20秒、A→S9.00秒。WD拡散、黄金発光、新背景への切替、既存の微笑み、解放案内を合成する。縦は4.38〜5.17秒／4.86〜5.65秒に店主を足元Y565・可視高426へ収め、案内上端579との14pxの隙間を保つ。横は既存のY372・可視高317を維持。解放案内の開始は5.17秒／5.65秒、画面上の継続ボタンから保存済み取引の確認を経て商品一覧・S指名へ進める。

### 召喚・店舗の正式演出接続（VER.081.1）

080／081の公開・同期完成版を継承し、00386 v02・00387本体／補足・00392 v02・00393本体／補足の正式保存・archive登録済みデータから未反映の表示差分を接続する。画像・台座・王盤・HOMEアイコン、キャラクター性能・戦闘・抽選・通貨・所有・保存形式は変更しない。既存画像パスを再利用し、新しい装飾画像や画像の再制作は行わない。公開素材情報はassets/shop/effects-manifest.json、原本は無変更保持。00386 v02は正式登録済みの個別JS／JSONを容量・SHA256照合して使用する。

10連は初回だけWD吸収・詠唱を再生し、F〜Aの結果表示は各0.45秒。後続Sは既存の確定分岐を使い、虹は月食開始1.28秒、昇格は停止3.35秒、共演は姉登場1.57秒からの専用部分を再生し、初回詠唱を繰り返さない。単発と共通の正式部品・モーションを使用し、Sの3分岐確率・昇格の見せかけランク・結果順・NEW／達成・所持数は保存済みの値をそのまま使う。00398の縦横10枠・詳細往復を維持し、00386の共通操作に実際の再召喚費用とHOME復帰を表示する。演出中は残高欄をスキップへ置き換える。

表示用の時刻・シーン・結果保持のみを追加し、Engine／Storageの取引処理は変更しない。表示時計は負値を0に補正する。通常／高速／OFF、全スキップ、回転・途中再開時の保存済み結果復帰と350msの連打持ち越し抑止を維持。演出の完走・中断・再開では再抽選・再購入・二重付与を行わず、導入前の所有ID・育成・HP・編成・WD・無料権・召喚天井・累計を保持する。今回の4件の演出接続残件は解消し、将来の姉妹手駒配布・累計特典は未実装のまま保持する。

### アルシェテルナの再調整（VER.087.1）

No.00070はHP65／ATK1／MOV6／RNG3、S・NAMED・吸血族。PAS-00132専用吸血・PAS-00033始祖・飛行と共通支援を割り当て、裂傷・通常反撃・血気乱舞の独立割当を外す。#94実装を継承し#99／BL-00161／TASK-00415の5点だけを調整、#93は撤回済み。敵味方・敵KING・捕獲後共通で、既存素材と成長・KING倍率を維持。効果全文は吸血族の現行段落に記載。

旧082の回避30%・攻撃時50%の独立2抽選・Sによる回復／血気乱舞・累計B必殺は本人から解除。始祖の自フェーズ距離3出血と敵フェーズの対象固定、上限70%のHP率回避と回避時ATK＋1／全敵出血／ゲージ＋1、被ダメージ時80%反撃を共通Hit・反応スタックへ接続する。確率追撃と能力吸収は必殺の初撃／追撃だけで、通常・支援・反撃・状態ダメージから開始しない。例：HP13/65・ATK1が残HP1／最大HP100・ATK8の味方を直接倒すとHP28/80・ATK5。残HP3の味方へ1Hitで止まれば残HP2＋出血2で自軍終了時に通常の出血死、吸収0。3Hit目で直接倒せば個体ごと切捨ての15%／50%吸収成功。回避時HP回復は廃止。

progenitorPhase0842で実際のフェーズ開始を一度だけ処理し、defeatCauses0842で必殺直接撃破と出血等の状態死を区別する。旧保存へ現在フェーズの効果を遡及実行しない。旧既得HP／ATK・出血期限／累計B・ゲージ・所有ID／Lv／EXP／覚醒・経済／召喚／店舗／結果・既存の探索出撃不可を保持。新しい吸収を戦闘限定の独立一時HP／ATKへ分離し、再開・書出復元で再抽選・再吸収・永久強化をしない。予測／AIは同じ合法対象と処理をコピーへ適用し実状態／実乱数を変えず、確率連撃を確定吸収と表示せず、味方への損失も評価する。084.1のKING段階解禁・独立敵数・HUD6段階・画質／アイコンを維持。通常版とPC版の配布分離だけ085で変更する。

### 覚醒緩和と探索終了後HOME復帰（VER.083）

082公開・同期完成版88276f7を継承し、Issue #90／TASK-00404・BL-00148・BL-00149を実装。実★数で覚醒・合成・永久獲得率を統一し、旧永久所有だけ一度救済する。通常率80%なら★1=80%／★5=16%／★10=8%、表示だけ丸め、抽選は丸め前を用いる。敵生成★・ショップ価格・召喚率、成長式・素材保護・覚醒EXP継承／合成EXP非継承、全素材・082性能・081.1演出は維持する。結果確認はHOME表示と既存の新規探索開始を分け、終了時の回復・再付与を行わない。

### 花吹雪の技説明・最大範囲図（VER.083追補／BL-00150）

春告げの花売り・花冠の森エルフで共通のpetalStorm／SKL-00074へ採用説明「自身から斜め4方向の1・2マス目にいる敵全員に、ATK200%のダメージ。手前に駒がいても奥まで届く。」を表示する。説明に非操作の5×5最大範囲図を併記。中央は「自」、斜め4方向の各1・2マス目の計8マスは「×」でX字に強調し、色と記号の両方、凡例「自身」「攻撃範囲」、読み上げ用範囲説明を備える。「最大範囲（盤端による欠けを除く）」と明示する。

戦闘中の必殺名タップ・盤上個体詳細・初期選択詳細・SHOWCASE／図鑑の既存説明へ同じskillRangeHTMLを共用し、対象技以外には図を追加しない。ゲージ5・1行動等の情報、閉じる操作と縦横の既存表示を維持する。図は盤面・対象を参照／変更せず、技の挙動・射程・判定・威力・他の技・保存処理は変更しない。083の覚醒・旧保存救済・合成・獲得率・HOME復帰をそのまま継承し、公開済v0.0.83は動かさず追補タグで保存する。

### 手動バックアップ・ファイルからの復元（VER.084／Issue #91）

083追補完成版b867f51／v0.0.83-help.1を継承し、BL-00151を実装。設定→データ管理に「バックアップを書き出す」「ファイルから復元」と、この端末での最終書き出し日時（未実施／記録なしを含む）を追加。全初期化は離れた警告区画へ置き、既存の「初期化」完全一致入力を維持する。初期手駒選択前のHOME設定・手駒選択画面、読込エラーの保護画面からも、初期化を経ず復元へ進める。読込エラーの元記録保護・再読込も維持する。

書き出しは端末内の確定済み自動保存を読み出す。編集中のメモリーや他のlocalStorageキーは混ぜない。1つのUTF-8 JSONにgameId=sekasoko-piece、formatVersion=1、gameVersion=0.0.84.2、createdAt（UTC ISO日時）、record={schema:1,collection,exploration}を格納し、ファイル名はsekasoko-piece_VER084_2_日時.jsonとする。画像は同梱せず、外部送信・クラウド同期は行わない。表示・操作設定と最終書き出し日時は、この端末の別キーのものを保持し復元対象にしない。

保存先選択APIがあればファイル選択→書込→closeを待つ。対応する端末ではファイル共有を使い、iPhoneの共有先「ファイルに保存」等へ渡せる。それ以外はBlobのダウンロード操作を行う。中止・失敗時は最終書き出し日時を更新しない。保存APIのclose成功、共有先への受け渡し、ダウンロード操作を区別して端末内キーsekasoko-piece.backup.last-export.v1へ日時と種別を記録する。共有・ダウンロードは保存先への書込完了を保証せず、その旨を画面に示す。日時記録だけ失敗した場合も操作結果と区別する。

復元はファイル選択だけでは現在のゲーム記録・メモリーを変更しない。空または64MiB超を拒否。JSON・作品識別・形式・作成日時・対応ゲーム版0.0.10〜0.0.83（従来対応の追補表記を含む）・0.0.84・0.0.84.1と現行0.0.90を検査し、将来版・他作品・破損・不正な数値／項目・個体ID重複・所有と探索の不一致・編成／盤上／駒台／所有対応／HP・ゲージ／軍団・確定結果等の参照不正を理由付きで拒否する。ファイル内容はJSONデータとしてのみ扱い、表示するファイル名もエスケープする。検査・必要な旧保存移行はdecodeRecordの独立した候補コピーへ行い、本番キーへの仮書き・事前削除や本番の読込エラーフラグ変更を行わない。

確認画面に復元元の日時・版、所有数／Rank／階層／WDの目安、現在の記録と上書き警告を表示する。現在の記録を書き出す導線と戻る／中止を用意し、「現在のデータを上書きして復元」を明示的に押した時だけ確定する。確認中に現在の保存文字列またはプレイ状態が変わったら、更新内容を再表示して再確認し、自動では上書きしない。確定直前に候補を再検査し、保存先sekasoko-piece.save.v096へ同じschema 1の所有＋探索を1回のsetItemで一括置換する。既存データと合成・混合しない。容量不足・書込失敗では元の記録とプレイ状態を維持し、通常プレイ・再試行を可能にする。

成功時は世代番号更新と既存タイマー・表示処理の停止で古い操作を無効化し、所有・探索と盤上DOMを復元した状態へ置き換える。ネットワーク再読込を必須にせず、起動時と共用のresumeSavedGame084で中断配置・戦闘・獲得／合成／召喚・店舗の確定結果・探索結果／HOMEへ通常再開する。復元前の画面の自動保存で旧状態へ戻さず、報酬・抽選・消費・覚醒移行をやり直さない。素材／画質・ゲームルール・既存アイコンを維持。画像分離／全件保存は085で実装済み、任意更新選択と正式起動画面は086で実装済み。

### 永続所有と端末内の自動保存

040の旧保存移行はゲージ0を補完し、探索内の所有ID別ゲージを保持する。明鏡の既存スタックは0〜10で維持。廃止したabsoluteDomain／手動ironWallのskillsと旧持続tauntだけを除き、旧skillUsesは参照しない履歴として残す。他の有効効果、所有・HP・成長・覚醒・図鑑・捕獲・報酬・陣形を保持。ゲージは新規探索で初期化し、素材退役時にその所有IDの対応を削除する。

VER.056はstatRulesVersion=56で一度だけ、保存元版の基礎残HP比を新最大HPへfloor換算する。保存最大HPを優先し、Vitals等は保存元の旧基礎値・旧Lv／覚醒式から復元する。生存基礎HP最低1、HP0と出撃不可を維持。盤上・両駒台・合体消滅・終焉消滅・探索Vitals・獲得候補・保存報酬候補を整合させる。050／052の移行を直列実行せず、元の比率から直接換算して中間丸めを防ぐ。既存kingRulesVersion46／hpRulesVersion48／balanceRulesVersion50／royalHpRulesVersion52も保持し、新規・原子的保存の所有／探索双方に56マーカーを記録する。

合体・王への憧れのbattleBonus.hp／currentHp／atkは基礎残量から分離し、旧数値をその戦闘中だけ厳密保持する。旧保存は吸収元個体の積算履歴がなく新性能で正確に復元できないため、推測倍率を掛けず起動時に一度通知する。次戦闘で一時補正は既存規則どおり解除され、新基準で計算する。所有ID・Lv／EXP／★・所属・形態・ボス倍率・位置・ターン・ゲージ・バフ回数・報酬／抽選／図鑑／探索進捗は維持する。マーカー確定後は再保存／再読込で再移行・報酬再処理・復活を行わない。

旧戦闘の指揮・憤怒・降臨成長の回数と時計は維持し、実加算量は移行時の値を保持する。新規付与だけ指揮+2／憤怒+1／降臨+1、成長後・割合補正前に加算する。既降臨は逆変身せず、石像は既存の孤立条件で自動降臨する。次階層は石像・成長0、一時効果を解除して残HP／ゲージを持越し、新規探索だけ全回復。

王4形態の基礎HP100・ATK3、覚醒補正なし。5F Lv2通常HP108、10F Lv4ボスHP372、20F Lv7ボスHP444、100F Lv34ボスHP1092。ボスHP3倍・残HP／ゲージ継承は維持する。保存元050／051は旧王HP100、052〜055は旧HP50、050以前は当該旧版の王・耐久基礎値を使って直接056へ換算する。既降臨形態・成長回数・時計・ID・位置・所有／EXP・抽選結果／報酬は維持し、敵の種類／Lv／★を再抽選しない。

蓄積済みcommandBonus／rageBonus／royalGrowthの回数と時計は保持し、保存元の実加算量をcommandAttackBonus／rageAttackBonus／royalAttackBonusへ記録する。旧050〜055は回数×5、それ以前は旧係数×1、新規付与だけ指揮+2／憤怒+1／降臨+1。戦闘中の旧加算量を再係数化せず、解除・次戦闘の従来処理を維持する。透波は人数×HP10／ATK3へ動的再計算、牛娘・ボスを二重適用しない。未確定の獲得候補は保存参照Rankで新率を使用し、確定済み抽選結果・取得所有・報酬は再処理しない。

`Engine.createCollection()` は永続所有の王・非王一覧・編成・次IDを作り、`Engine.createRun(collection,true)` はその所有を引き継ぐ出撃前の探索を作る。非王の探索用 `roster` は所有一覧のコピーで、戦闘側の捕獲状態とは分離する。IDカウンターは新規探索でも継続し、同種の個体も別IDで保持する。

`src/storage.js` はlocalStorageのsekasoko-piece.save.v096へschema 1・collection・explorationを1つのJSONとして保存する。行動・編成・探索・獲得抽選・ランクアップ合成の確定と同じ記録へ、双方のcatalogの和集合を保存する。獲得・合成の所有追加と図鑑記録は演出前に一括保存し、合成等の保存失敗時は両者とも変更前のスナップショットへ戻す。再起動で抽選・報酬をやり直さない。

保存対象は全既存の所有・成長・HP・Rank／結晶・固定軍団／ストック／控え・探索・図鑑・抽選／報酬に加え、kingRulesVersion・divineForm・bossHpMultiplier・divineBlessingStacks・royalGrowth／royalGrowthClock・suppaBonus・commandBonus／commandClocks・mistVeil・completedTurns・旧annihilatedUnitsを含む。新効果・自動降臨・即死／捕獲・全Hit・ターン進行を演出前に一括保存。再開／回転／再描画で同時計の加算・抽選・報酬を再処理せず、保存失敗時は所有と戦闘を変更前へ巻き戻す。

VER.010以降の記録は同じ保存キー・形式番号で読み込み、所有・ID・探索を維持したまま新項目だけLv.1・EXP0・結晶0・空の撃破／関与記録で補完する。VER.011以前で陣形がない場合は空の `deploymentLayout` を補完する。既存の戦闘途中の状態は変更しない。VER.012以前でHP引き継ぎ記録がない場合は、保存中の盤上HPと確定済みの所属・返還記録から補完する。出撃不可個体を編成から外し、以後の再開で補完をやり直さない。成長と結晶報酬も行動結果と同じ原子的な記録で保存し、再開時に報酬処理を再実行しない。

VER.033更新前から進行中の戦闘にも新方式を適用する。旧仕様で確定済みの所有・戦闘内ID対応・Lv・EXP・覚醒・Rank・結晶・編成・CPを保護し、既存所有から捕獲EXP付与済みIDを補完する。旧確定所有を没収・重複候補化せず、旧終了済み戦闘に抽選権・抽選・報酬を遡及付与しない。既存の返還と出撃可否も維持する。

VER.034更新時点で生成済みの敵と配置済みの駒は削除・移動・再抽選しない。既に同種NAMEDが複数盤上にいる戦闘や旧配置フェーズもそのまま継続し、新たな違反再出撃だけ拒否する。次回編成で重複を明示して開始前に調整する。新規生成にはnamedFormationVersion=1を保存して厳格に検証する。既存の所有・個体ID・育成・覚醒・獲得抽選は維持する。

VER.016以前の保存は既存所有・育成・探索・編成を維持する。058の新規initialChoiceマーカーがあるデータはこの旧配布の対象外。`collection.grants.mikoto017` がなければ命をLv.1・EXP0で一度だけ付与し、所有／探索の一覧・次IDとフラグを同じ保存に含める。既に命を所有していれば追加せずフラグだけ補完する。盤上・ターン・進行中の編成には挿入しない。付与した個体は現在の探索で出撃不可とし、次の新規探索で回復・復活して編成可能にする。付与を探索の捕獲成果には加算しない。

保存は同じブラウザー・端末内。保存失敗時は通知し、読み取れない既存データは全初期化の確認前に上書きしない。クラウド同期・他端末への移行は未実装。

## 7. 敵編成と階層

通常階・ボス階とも各階の配置生成時に実際の階層を参照する。敵の初期総数はKING 1体を含み、1Fは2体、2～4Fは3体、5～7Fは4体、8～9Fは5体、10～19Fは6体、20～29Fは7体、30～39Fは8体、40～49Fは9体、50～59Fは10体、60～69Fは11体、70～100Fは12体。10FはKINGと随伴5体。ボスと同種族の随伴もその内数。チェックポイントから始めても、開始階・プレイヤーRank・味方の実出撃数で人数を固定しない。更新時に進行中の探索は終了まで保存済みのenemyFormationTotal0841、未保存なら従来のformationLimitを使う。生成済みの敵は削除・再配置・再抽選しない。味方の上限・敵の配置順・Lv・覚醒・ランク解禁・抽選ウェイト・報酬・戦闘中の再出撃規則を維持する。

ENCOUNTER_RULESの深度増減・上限とRank補正を維持。n=min(9,floor((深度-1)/10))の基礎＋n×増減へRank補正後、ENEMY_RANK_UNLOCKSからF1F／E11F／D21F／C31F／B41F／A51F／S61Fで解禁（境界含む）。未解禁・未実装・対象なしを完全除外して残りで再正規化。王は別処理、獲得抽選・合成には適用しない。

| ランク | 基礎 / 10階層ごとの増減 |
| --- | --- |
| S | 1 / +0.5 |
| A | 2 / +0.5 |
| B | 5 / +1 |
| C | 10 / +1 |
| D | 17 / 0 |
| E | 25 / -1 |
| F | 40 / -2 |

全ランク基準のS/A/B/C/D/E/F順では、1～10Fは1/2/5/10/17/25/40、51～60Fは3.5/4.5/10/15/17/20/30、91～100Fは5.5/6.5/14/19/17/16/22。各ランクの実装済み非王から均等に種類を選ぶ。候補が空のランクは除外し、残るウェイトで再正規化する。

プレイヤーRankの遭遇率補正は b=min(100,Rank−1) とし、深度補正後のウェイトにS+0.01b、A+0.02b、F−0.03bを加える。Rank.101で遭遇率補正だけ上限となる。補正後に対象不在ランクを除外して正規化する。新しい戦闘の敵生成に現在Rankを使い、生成済み敵を再抽選しない。ランク報酬の抽選とは分ける。

対象はS＝ドラゴン・名切 命・アダマンタイトゴーレム・麒麟・ハトホル、A＝ゴールデンベヒーモス・フェンリル・月城 凪・緋村 柚・バアル、B＝ゴーレム・重騎士・アイアンゴーレム・デュラハン・ナンディ、C＝魔法使い・ストーンタートル・くノ一、D＝騎士・弓兵・オーク・大盾兵・ワイバーン、E＝ゴブリン・ガーゴイル・山賊、F＝スライム・ハムスター・近衛兵・ウルフ。敵初期Lv=floor((f-1)/3)+1、基礎性能・成長式は維持。通常は深度解禁後の既存ウェイトとRank補正を適用する。

通常敵抽選は解禁済みランクの深度／Rankウェイト・ランク内均等、選出済みNAMEDだけ除外。通常種重複可・無限再抽選なし。設定内独立DEBUG設定「全キャラランダム出現」は初期OFF。ONなら深度・Rank・通常ウェイトを無視し実装済み非王全種類を種類単位で均等抽選、NAMED重複は除外。次の新規生成だけに適用し生成済みは不変。schema1のdebugSettings.allCharactersで保存、未設定／全初期化はOFF。敵数・Lv・覚醒・王補正・報酬は通常と同じ。

各階層の表示名は順に、はじまりの回廊、苔むした階段、忘れられた門、薄明の広間、石像の庭、残響の迷宮、深緑の祭壇、竜影の回廊、世界の継ぎ目、底へ続く扉。

1F～99Fの勝利からのみ次階層へ進める。次階層はプレイヤーターン、`turn=1`、両陣営の捕獲手駒なしで開始する。100F勝利は最終クリアとなり、101Fへ進む操作はない。

## 8. 敵AI

敵AIは各ターンに1行動を選び、実行時と同じ合法性判定を通す。攻撃、移動候補の危険度、移動後の攻撃予測には、守護・鼓舞・支援を含む `predictAttack` を共有する。予測のために実戦のHP、座標、ターン、ログ、所有個体を変更しない。

### 敵KINGの攻撃優先（VER.093）

敵KINGの合法なその場の通常攻撃・移動後通常攻撃・攻撃必殺を共通のコピー予測で比較する。残りHP、反撃による自身や自陣の損失、次の手で倒される危険を攻撃の減点にしない。反撃で自身が確実に撃破されても、プレイヤー側のHPを1以上削れる攻撃は退避・延命再出撃より優先する。

1. プレイヤーKINGの撃破。敵KING以外の敵駒にある既存の勝ち手も維持する。
2. プレイヤー手駒の撃破。
3. 共通予測でプレイヤー側に実HP減少を与える、有効な攻撃必殺。
4. プレイヤー側の実HP減少が最大になる通常攻撃。その場と移動後、守護転送・味方支援を含めて比較する。
5. KING自身の移動・待機候補では、合法な攻撃位置までの経路距離を縮める移動を選ぶ。自身の安全だけを理由とする後退・往復を採用しない。
6. 有効な行動がなければ待機。攻撃できない場合の一般駒の行動・再出撃や、移動もできないKINGの既存の合法な補助技は維持する。

攻撃候補は上の段階、プレイヤー側の撃破数、プレイヤー側の実HP減少合計の順で比較し、同点は先に列挙した候補を保つ。敵KING自身や自陣だけの損失は撃破数・ダメージに加算せず、プレイヤー側の被害0は削れる攻撃として扱わない。実行・支援・反応・決着の打切り順と、敵陣営1ターン1行動を維持する。

接近先は共通の合法移動から選ぶ。合法な通常攻撃位置を終点とする逆向きBFSで経路距離を求め、占有・飛行・道案内・射程・挑発とフェーズ開始時の注目固定を反映。距離が縮む候補だけを採用し、同距離は直近2回の出発座標を避け、次に短い経路を優先する。足止め・時間停止・移動不可なら移動候補なし。移動＋必殺や出撃直後の追加攻撃は作らない。

### 一般駒の既存の攻撃選択

盤上行動の候補では、攻撃可能な対象があれば攻撃候補を評価する。元対象を王として選べるかどうかではなく、一連の攻撃を解決した予測結果で評価する。

- 相手王の撃破：1,000,000点。
- 実際に撃破する個体：1体につき10,000点。
- 全受け手の実HP減少の合計：1HPにつき10点。
- 相手王の実HP減少：さらに1HPにつき40点。

敵KING自身の攻撃は上記の専用優先順で選び、自身の危険による25点減点で置き換えない。守護役の撃破や複数の受け手へのダメージも予測結果に含め、元対象が守護されたままの攻撃を王撃破と誤認しない。敵個体と対象をID文字列順で評価し、同点では先に評価した候補を保つ。

### 移動と危険度

盤上行動で攻撃できなければ全ての合法移動先を評価する。各候補の盤面で相手側の全ての合法な通常攻撃を1回ずつ予測し、個体ごとに最も大きい実HP減少を、その相手ターンの危険度として使う。複数の独立した敵行動を同じターンのダメージとして合算しない。1攻撃内の支援は含める。

- 攻撃可能な位置までの経路距離をBFSで求め、接近、移動後の射程、撃破可能性、予測ダメージを加点する。
- 経路長と、各個体が直近2回に出発した座標への移動を減点する。移動前座標は直近6回分を保持する。
- 一般駒の移動で、王への予測ダメージを増やしたり、新たに王が1攻撃で倒される状態を作ったりする場合は従来どおり減点する。守護役や鼓舞役が動く影響も移動後の盤面で予測する。
- 正の評価がある場合は最良の移動を選ぶ。なければ攻撃位置までの距離を縮める候補へフォールバックする。敵KING自身の移動・待機候補は上記の合法な接近方針を使い、予測被害0を条件にしない。
- 選べる攻撃・有効な移動がなければ待機する。

### 再出撃候補の比較

敵KINGに有効な攻撃がある場合は、延命だけの再出撃で置き換えない。それ以外は既存の盤上行動方針で移動・攻撃・待機から1候補を選び、その候補と合法な再出撃を比較する。敵の手駒がない場合や空きマスがない場合は盤上行動の候補を使う。現在すぐ王を撃破できる攻撃は最優先に保つ。

再出撃可能な敵手駒をID文字列順に調べ、各個体について全ての合法な空きマスを評価する。仮の盤面にその個体を最大HP・敵所属で置き、元の手駒欄から除いたコピーで予測する。

- 自軍王が次の相手攻撃で受ける被害の減少を強く評価し、王が新たに1攻撃で倒される配置は強く減点する。
- 出撃先からの攻撃可能性、敵王との距離、味方弓兵の支援、騎士による実効ATK増加、守護を含む盤面全体の攻撃力を評価する。
- 出撃直後の個体が相手の1攻撃で受ける被害と、すぐ捕獲される危険を減点する。
- 盤上候補の攻撃では王の撃破・捕獲個体の価値・実HP減少を比較値にする。移動は15点、待機は0点を基準とし、出撃候補が上回る場合だけ切り替える。同点では先の候補を維持する。

能力と既存ランク係数を出撃位置・捕獲価値の評価に使い、個別コスト値は使わない。予測は本番状態を変更せず、自陣限定、再捕獲制限、手駒数制限を評価候補の除外条件にしない。

相手の移動とその後の攻撃をまとめて読む多手先探索、王手判定、反復による自動引分は行わない。危険回避と往復抑制は評価によるもので、安全や反復の完全禁止を保証する判定ではない。

敵AIは共通合法候補・実戦解決のコピー予測を使い、実状態・実乱数を変更しない。石像は射程1・移動不可で味方強化／再出撃／通常攻撃／待機を比較。手動降臨候補なし、降臨後MOV4／RNG1・成長ATKで通常攻撃・自力移動／移動後通常攻撃・全体必殺を評価する。新2技も同じ合法／予測へ統合し、旧味方巻込評価は撤廃。暗殺2%は予測で確定即死扱いにせず、確定回避は適用する。堅牢／飛行・既存支援／反応・一般駒の王保護等は共通処理を維持し、大規模先読みは追加しない。

## 9. 画面と表示方向

戦闘画面には作品名を常時表示しない。HUDはVER.076の右隣に世界深度を表示し、ターン・行動フェーズを維持する。縦は上部1段、横は残余情報欄上部、狭幅時は敵駒台上部。戦闘中は選択駒のマス内へ必殺を置き、全駒の待機を味方駒台へ集約し、小型メニューアイコンをHUDへ置く。配置／勝利の操作領域と両方向のメニュー内ログは維持する。文字・枠と無効状態の区別を保つ。

### 論理盤面と表示座標

戦闘の論理盤面は横7列×縦5行のまま扱う。表示だけを向きに応じて変換し、HP、種類、個体ID、論理座標、移動・攻撃判定を変更しない。

- 横向き：横7列×縦5行。表示列 `col=x`、表示行 `row=y`。逆変換は `x=col`、`y=row`。味方が左、敵が右。
- 縦向き：横5列×縦7行。表示列 `col=y`、表示行 `row=6-x`。逆変換は `x=6-row`、`y=col`。味方が下、敵が上。

いずれも表示の左上を `(col,row)=(0,0)` とする。タップ位置は逆変換して戦闘エンジンへ渡す。選択マス、青い移動先、赤い攻撃対象、駒、移動経路、攻撃方向、ダメージ数値、撃破位置を同じ変換に通し、見た位置と行動対象を対応させる。アイコン・HP数値・文字は画面に対して正立させる。アクセシビリティの列・行説明も、その時点の表示座標に合わせる。

戦闘中の床は全面を中立の黒・濃紺石材調で統一する。配置中だけ論理x=0～2の15マスを青、x=3の5マスを中立、x=4～6の15マスを赤にし、戦闘開始で解除する。台座の青／赤銅色、王の黄金枠と操作ハイライトは維持する。

盤面スキンID `00001`《黄金の王盤》v2を正式採用。`BOARD_SKIN.frame` にCorner TL/TR/BL/BR・Edge上下左右・Dividerの新9素材、同じスキンに既存Floor／Emblem／Trayを独立参照する。盤面と敵味方の駒台全体を1つの外周で囲み、角は外周4隅だけ。内部の境界はDivider 2本だけとし、旧版の盤面・駒台個別Corner／Edgeは表示しない。旧素材の原本とWebPは保持する。スキン選択UI・追加スキンはない。

接続仕様の縦1060×1484基準に従って外周を組み、横は外周だけを反時計回り90度回転する。Cornerは指定向きの260×350キャンバスを等比で配置し、透明余白をトリミングしない。上下Edgeは断面52pxを基準倍率で固定して長さだけ伸縮する。左右Edgeは原本Y=0～260／260～524／524～784を表示上で3分割し、中央264pxを等比で保持、両端だけ長さを調整する。Dividerは縦の下側を上下反転、横の左側を反時計回り90度・右側を左右反転する。駒・文字・紋章は正立のまま。

外周は現行BOARD_VIEWの盤面＋駒台外寸へ追従する。装飾倍率は既存外側余白から計算し、縦はq=min(18/76,16/52)、横は同じqに一式共通倍率kを掛ける。盤面の縦50:63／横63:50を素材見本へ合わせて変形・縮小せず、選択やフェーズで盤位置を変えない。SVGの外周表示マスクで素材内の内装断片を隠し、四隅の宝飾部だけ駒台の端へ張り出す。原本ピクセル・キャンバスは変更しない。Dividerの中心は実測した盤面内装と枠の間の余白中央へ合わせ、縦の7px／横の7kpxの各側内余白へ追従する。駒台の見出し・件数・アイコンは装飾より上層。Floor、Tray、正立・不透明度20%のEmblem、グリッド、駒、操作、外周・仕切りは独立レイヤーとし、装飾はpointer-events:noneで入力を遮らない。

正式PNG原本は `assets/board-skins/00001/originals/` に旧5点とv2新9点を無変更で保持する。新規ファイルは `00001_royal_gold_v2_{corner_tl,corner_tr,corner_bl,corner_br,edge_top,edge_bottom,edge_left,edge_right,divider}.png`、接続仕様原本TXTも同所へ保存。同名WebPを親ディレクトリに保存し、新9点合計104,638バイト、流用3点を含む表示用12点合計257,704バイト。`manifest.json` は全14PNGの寸法・形式・原本SHA-256・公開名・WebP容量とframeVersion／activeRolesを保持する。`python3 scripts/build_board_skin.py --v2` は新9点の派生だけを再生成し、旧5点の派生と全原本は維持する。公開パス一覧は `assets/board-skins/00001/README.md`。ゲームHTMLに表示用WebPを埋め込み、個別パスも配信する。非公開Drive情報は公開しない。

### 固定比率と新しい配分

縦は5列×7行、マス幅:高さ10:9、盤本体50:63を維持する。横だけ7列×5行、マス幅:高さ9:10、盤本体63:50へ変更し、縦の一式ジオメトリを90度回転した寸法へ共通倍率を適用する。DOM全体を回転せず、論理座標とDisplay変換は維持。駒・台座・文字・HP／ゲージ・ボタン・駒台内容・中央紋章は正立で、画像比率を保つ。

縦はHUDと現行56px Faceのコンパクトステータス、その下に敵駒台・盤面・味方駒台を置く。戦闘中は常設52pxバーを撤去し、メニューはHUD、必殺は選択マス内、全駒の待機は味方駒台へ。配置中は自動配置／戦闘開始／メニュー、勝利後は帰還／次階層の操作を維持。駒台52px、左右装飾18px・上下16px、情報最小120pxと安全余白を保ち、解放した領域を盤面と情報へ使う。縦5×7、0.9比率・HUD補正維持。

横は040.1の標準縦戦闘基準から安定したBを計算する。viewport短辺s・長辺l、標準縦の上余白t（s≤370は6px、それ以外8px、参照はHUD補正OFF固定）に対しB=max(20,min(s−58,(l−t−280)×50/63))。参照時のsafe areaは0、実際のsafe area・アプリ余白は実測利用可能領域W/Hへ反映する。縦一式は(B+50)×(1.26B+150)、横は外寸を交換しk=min(W/(1.26B+150),H/(B+50))。盤本体1.26Bk×Bk、駒台各52k、内部枠14k、外余白左右16k・上下18kで一式を最大化し上下中央へ配置。透明borderの内余白はpaddingへ合算し小数丸めを避ける。初回横起動から成立し、回転履歴・選択・フェーズに依存しない。固定ステータス予約なし、盤面確定後の残余だけを情報に使う。

残余が80px未満の横画面では040.1同様に通常ステータスを隠し、既存HUDと詳細ボタンを敵駒台上部へ移す。強化／覚醒は味方盤上選択時の味方駒台へ置く。80pxを盤面から予約しない。情報は従来詳細、配置の自動配置／戦闘開始はメニュー、勝利後の帰還／次階層は結果画面下。0px残余でも操作でき、駒台スクロール・拡大一覧で全個体へ到達可能。盤面寸法・位置は配置／戦闘／勝利・選択・手駒数で変わらない。通常情報は黄金枠内の折返し／内部スクロールで対応する。極小kで既存アイコン・文字を収められない場合は可読性と一式収容を両立できず、局所変形や固定status復活では対処しない。

盤面ジオメトリの参照は docs/VER0402_LAYOUT.md。040.2はユーザー実機OK報告（Issue #44前提）を受けて継承。041は同一viewport／safe area／フェーズの盤面・駒台・外周・仕切りを変更せず、黄金ステータスの整列と画像／操作を追加する。UI実測は docs/VER041_UI.md。041の見た目・操作性の最終判断はユーザー。

同じ戦闘フェーズ・画面サイズ・向きでは選択・未選択・手駒数・対象モードで盤面寸法と位置を変えない。配置／勝利の操作領域は維持し、戦闘中だけ常設バーを撤去する。回転は同じ論理座標と選択を各向きへ再投影する。

### 正式フィギュアと戦闘台座なし表示（VER.048）

正式フィギュアをマスいっぱいに表示し、頭部・武器の上方向への少量のはみ出し、等比・全身・従来の共通足元基準を維持する。正式採用縦横v01に従い戦闘盤上だけ青／赤銅台座を非表示、現在所属から味方青HP帯＋丸、敵赤HP帯＋菱形、王黄金マス枠＋KINGを描画する。捕獲／再出撃／所属変更／再読込で同じPieceの表示を切替える。原本・SHOWCASE台座／宝石／月桂樹／棚、駒台・背景・外周は維持する。

タップ領域は元の論理マスのボタンに固定し、画像・陣営帯／マーク・ランク装飾・HP等の装飾はポインター入力を受け取らない。画像が隣のマスへ伸びても、隣マスの選択・移動・攻撃を妨げない。外周のフレーム余白を使い、画像を盤面の矩形で切らない。HP・HPバー・🪞数、選択の青・攻撃の赤、移動範囲を別レイヤーで維持する。盤上に種類名は出さず、アクセシビリティ名に種類・ランクを含める。

### ランク別の四隅装飾

個体のマス四隅にランクを示す。装飾は個体に所属し、移動・回転・捕獲・再出撃へ追従して、空きマスには残さない。敵味方共通。陣営色や操作ハイライトとは独立し、既存ランク値は変更しない。

- F：灰色・短く簡素な角。
- E：銅色・少し長い角。
- D：緑色・長い角。
- C：青色・内側の装飾を追加。
- B：紫色・太い縁と内側装飾。
- A：金色・長く太い装飾。
- S：豪華な黄金色・二重縁と菱形装飾。

### 通常ステータスと説明

ステータスは040.2の盤面・駒台・HUD・各フェーズの必要操作を先に確保した残余だけを使い、盤を縮めない。縦は独立した黄金status枠の左右端を、盤面一式の見える黄金外枠の左右端へ揃える。HUDは従来上部。横通常はHUD・画像・情報・配置／勝利導線を1つの黄金枠内へ収め、その上下端を盤面一式の描画端へ揃える。残余80px未満は既存compactを維持し通常枠を隠す。未選択・選択・画像切替・手駒数で外枠と盤面を動かさない。

整列基準は盤本体やarena全幅ではなく、外周SVGの透明端を除く描画範囲。正式素材のα極値と表示maskから縦の左13q／右11q／上0／下14q（q=18/76）、横はqkを90度回転して求める。status SVGも透明端をviewBoxから除き、通常枠は描画端で揃える。薄い影・突起・アンチエイリアスの微差を分け、実測差は1CSSpx以内を目標とする。新しい黄金枠はCorner v2／Edge v2、背景Floor、画像・ボタン背景Tray、操作ボタン枠Dividerを共用。画像外周と性能情報欄の内側黄金枠・そのための余白を撤廃し、背景をつないだ一体型パネルにする。黄金最外枠・画像比率／配置・Art/Face切替・記憶・詳細・HUD・操作ボタン／メニューの識別枠は維持する。Cornerは等比、辺は長さ方向のみ調整し、内装断片はmaskで隠す。装飾は入力を遮らない。

縦は左に正方形Face、右に性能・状態・特性・必殺名。56px固定を廃止し、status内側余白を除く高さと左右配分（画像側46%、情報側残余）の小さい方へ正方形を最大化。画像枠内6pxを避け、全Faceを縦横比保持・中央containで表示する。未制作駒は既存画像／共通SVG駒影へ代替する。最小情報120pxやHUD・操作・盤面の領域は増減しない。

横は上に独立画像枠、下にコンパクトな情報スクロール枠。下の情報高はmin(max(70,status内高×.34),148,status内高×.55)、画像は残りから間隔6pxを除いた範囲を最大使用する。初期はArt、画像タップと小型⇄表示で大型Faceと切替。Artは登録済みheroBounds／未登録画像のα可視範囲を使い、全身・足元基準・画像比率を保って収める。Faceは全画像を正方形で中央配置し、伸縮・見切れを避ける。切替で枠寸法や盤を動かさず、詳細／攻撃を同時発火させない。従来の詳細ボタンと全身鑑賞画面は維持する。

横の最終モードart/faceだけを sekasoko-piece.ui.landscape-portrait-mode.v1 へUI設定として保存する。新規はArt、縦はFace固定で横の設定を上書きしない。ゲーム保存schema・個体・所有・育成・進行は変更しない。保存不可時は起動中だけ適用する旨を通知する。

名前・陣営・ランク・Lv・覚醒・現在／最大HP・実効ATK・MOV・RNG・バフ／デバフ・守護・特性・必殺名を保持する。基礎ATK／鼓舞や守護役の情報は従来詳細でも閲覧できる。特性名・必殺名はタップで説明を開き、技名・対象・ゲージ・条件を既存データから参照する。説明は戻る／Escapeで閉じ、ターン・HP・ゲージを消費せず発動しない。必殺未設定を明示する。長い名前は折返し、長文や狭幅は内側スクロール／従来詳細へ委ね、情報で盤を押し下げない。

盤上の状態バッジはremaining==nullの常時効果に数値を付けず既存アイコンだけ、有限期限は残りターン、有限0は0、明鏡はスタック数を表示する。挑発は説明側で隣接中と示す。効果データ・戦闘判定・解除・ゲージは変更しない。盤内の必殺と駒台の合法育成は黄金、駒台／待機は紺・サファイア系とし、押下／有効／無効を区別する。マス内当たり判定・対象表示・取消／確定／消費・HP直下5区画は維持し、旧常設バーを復活させない。

捕獲手駒のHPは出撃時最大HP。同じ個体では情報欄のスクロールを保持し、未選択は仮の能力値を出さず同じ枠を保つ。敵・捕獲手駒の閲覧中は戦闘コマンドを表示しない。必殺発動は選択した味方のマス内から行う。

王の画像・名称・No.・性能・特性・技名は現在の形態へ切り替え、KINGと神族DIVを表示する。編成の固定王カードも女神像・KING・MOV0／RNG1を共通マスターから表示し、育成選択の王ランクもKINGとする。王の説明は通常必殺・自動降臨・全体必殺の3条件を閲覧できる。王4形態は正式Art／Piece／Face／Attackを共通参照する。未完成の既存仮キャラは共通SVG駒影を使用し、未採用素材は使わない。

### 個体詳細と鑑賞

横画面は左半分が全身立ち絵、右半分が性能・パッシブ・技の説明。縦画面は上部56%を鑑賞に使い、下部の情報をスクロールできる。立ち絵は縦横比を保って最大化し、未制作キャラは既存アイコンを大きく表示する。パッシブ説明は名称を展開して読む方式。HP・ATK・移動・射程、Lv・EXP・捕獲率・守護・技の条件を維持する。

閉じるボタンは鑑賞画面右上に固定し、情報の末尾にも盤面へ戻る操作を残す。技名・対象・ゲージ・発動不可理由と捕獲手駒の説明を閲覧でき、詳細内に戦闘発動ボタンは置かない。詳細の表示・展開・向き変更では戦闘を進めない。

### 戦闘ステータスからの直接育成（VER.049）

戦闘ステータス上部は詳細ボタンだけを保持し、強化／覚醒は選択中の味方盤上実IDを対象に味方駒台へ集約する。永久所有生存初期固定軍団・出撃済み／待機ストックの育成対象、王は強化のみ。敵・一時捕獲・敵保有・消滅・出撃不可・敵行動／配置中・演出中は不可。既存の盤上詳細内・待機ストック・戦闘外の育成経路を維持し、盤面・Face・ステータス・合法行動・タップ領域を動かさない。

育成・覚醒中は既存の戦闘停止を維持し、戻る／Escapeで同じ戦闘・選択へ復帰する。行動消費・編成変更・全回復・復活なし。素材保護・消費・EXP継承・最大HP実増分・原子的保存・保存失敗巻戻は既存処理を共用する。

### 捕獲手駒欄と選択

ステータスから敵味方の捕獲手駒を分離。縦は敵上／味方下の横スクロール、横は味方左／敵右の縦スクロールで盤面へ密着する。横の見出しは幅いっぱいの28px高、狭幅時はその上にコンパクトHUD／詳細を置き、リストは残りを使い、スクロールバーの予約幅をなくして件数・44px幅カード・32pxアイコンの欠けを防ぐ。保有数は常時表示し、0体でも領域を維持する。件数・選択・スクロールで盤面サイズと位置を動かさない。見出しタップで拡大一覧を開き、全個体へ到達できる。

同種をまとめず個体ID単位のボタンとして表示し、ランク枠・Lv・覚醒★を維持する。種類名・個体IDはアクセシビリティ名と拡大一覧へ表示する。Faceは明示した正方形枠で比率を保ち、未登録・読込失敗はPiece→共通SVG駒影へ代替。駒台・拡大一覧・捕獲演出は同じ描画を共用し、Art／Attackを代替に使わない。従来のサイズ未指定inlineアイコンとArt代替の拡大切り抜きを駒台から除き、敵味方共通で横長断片表示を防ぐ。再描画で両軸スクロール位置を保持し、スワイプの移動量・スクロール量が一定以上なら選択しない。

プレイヤーターンで演出中でなければ、味方手駒のタップで出撃対象を選び、黄金枠と発光・合法空きマスを表示する。再タップまたはEscapeで解除。拡大一覧で選ぶと閉じて出撃先を選ぶ。敵手駒はステータス確認のみで出撃不可。選択・確認・取消では行動を消費しない。

盤上の駒と捕獲手駒の選択は同時に持たず、手駒選択時は通常攻撃モードを解除する。盤上の駒へ選び直せば手駒選択を解除する。待機は王・瞑想以外を含む全駒で共通合法性を使用する。選択した味方盤上駒の駒台側待機で1行動を消費し、旧マス内待機は廃止。

手駒選択中は基礎ATK、保持するパッシブ、出撃時の最大HPを確認でき、手駒欄の間は強化・守護へ参加しない旨を表示する。能力とパッシブの全文は「詳細」のダイアログから確認できる。盤上味方の通常攻撃と、設定済み必殺技へのアクセスも維持する。

### ログ・メニュー・通知

ログは初期状態で折りたたみ、縦横ともHUDの小型メニュー内「戦闘ログ」から開く。盤面やステータスを押し下げず、最大60件を新しい順に表示してパネル内スクロールできる。ログとメニューは同時に開かず、外側タップ・閉じる・Escapeで閉じる。

戦闘中のメニューは小型HUDアイコンから開き、戦闘ログ・遊び方／手駒一覧・演出設定・HUD補正・やり直し等の既存項目を維持。配置／勝利では必要な操作位置に合わせて表示する。ログ／メニュー／詳細を操作しても選択を誤解除しない。HUDメニューとログはFloor／Tray／Dividerを使う黄金UIへ統一し、配置／勝利の既存ボタンも同じ素材で識別する。iOSホーム画面のHUD位置補正OFF／Lv.1〜10と端末ローカル保存を維持する。

捕獲成功はランク・種類・一時手駒への加入を短い通知とログで表示する。永久獲得の成否は勝利後の獲得抽選画面で別に示す。S・Aは短い発光と専用の色を使い、追加の操作停止・待ち時間を設けない。現行ルールでは非王の戦闘内捕獲失敗は発生しない。敵駒の詳細は非王の捕獲率100%・王の捕獲不可を表示する。

### 回転とダイアログ

表示方向またはビューポート寸法の変更を、画面リサイズ、向きのメディアクエリ、Visual Viewportのリサイズから検知する。重複した同じ寸法の通知は再処理しない。

戦闘行動はエンジンで確定してから演出する。演出中に表示が変わった場合は、その行動の残りの見た目の演出を止め、進行中のアニメーションとダメージ表示を取り消して、確定済みの戦闘状態を新しい表示座標へ即時再描画する。

取り消したアニメーションの完了待ちは正常に終了させ、古い向きの終端座標を書き戻さない。見た目を省略しても後続の捕獲通知は同じ行動のイベント列から1回だけ処理する。表示の再同期から戦闘行動・報酬確定・敵AIを実行せず、元の行動処理だけが終了後の相手ターンへ進める。

端末の縦横切替・ウィンドウサイズ変更で探索状態と選択中個体を作り直さない。階層、HP、座標、ターン、ゲージ・技の持続、所有個体、編成、捕獲手駒、ログ、通常攻撃・必殺技・再出撃・味方対象スキルの選択モードを維持する。強調表示とタップ先も同じ論理マスに対応し、向き変更だけで追加の敵行動や新規探索は発生しない。

編成・遊び方・パッシブ説明・駒の詳細・やり直し確認・結果画面はダイアログとして表示し、長い手駒一覧もスクロールして操作できる。縦の階層勝利後は既存の帰還・次階層ボタンをダイアログからバーへ移す。バーを覆わない領域にダイアログを収め、帰還確認・育成等へ移ると元へ戻す。横向きでは元の位置・順序・ラベルを復元する。100Fクリア・敗北・帰還の結果処理は変えない。Tabのフォーカスは開いているダイアログと対応する勝利後バー内に保ち、遊び方、パッシブ説明、駒の詳細、やり直し確認はEscapeで閉じられる。

## 10. 演出と入力制御

### 必殺技の共通演出

`SKILL_VISUALS`／`SKILL_EFFECT_TYPES`／`SKILL_PRESENTATION` は性能から独立。既存7種の共通FX、通常1.5秒／高速0.75秒のArt→Attack、OFF・タップ／キーでのスキップを維持する。範囲・多段・反撃を含む一連の必殺でも1カットイン／1FX、ダメージ表示は実際のattackイベントの順序で1Hitずつ時間差表示する。同一受け手の連続Hitも合算せず、各イベントの実ダメージ／回避／0・hpAfter／maxHpだけを使い再計算しない。守護転送・反撃・撃破・捕獲・終焉技も同じ時系列を消費し二重表示しない。通常はHit間最大160msかつ全Hit約1秒以内、高速は半分。OFFは省略し、タップ／キー・回転で残りを止め確定済み盤面へ同期する。

絶対領域解放は既存の青白い斬撃、雷撃は黄金の落雷（magic/lightning）、手裏剣は高速投擲（projectile/shuriken）、強撃は汎用打撃、堅牢は石色の共通防御FX、絶対守護・豪腕・交換・足止め・護衛・仁王立ち・王への憧れは採用済み演出と素材を流用。手動固有技のカットインは呼び出さず、旧ID／演出設定は履歴として保持する。通常・支援・反撃／見切の突進、受け手の振動・HP・ダメージ・消失・捕獲は共通イベント列から表示する。

技演出設定は端末別キー `sekasoko-piece.ui.skill-effects.v1`、初期通常、ゲーム保存・HUD補正と独立。音源／再生は追加しない。成立した行動と結果を保存した後に表示し、busy・表示世代・クリック透過抑止を維持。回転・pagehide・スキップで省略しても行動・報酬・AIを二重実行せず、次のターン／結果へ1回だけ進む。画像は等比・全身・足元を保ち、原本・既存4素材を変更しない。

### 4種類の独立素材と代替

Pieceは盤面フィギュア、Artは美麗全身、Faceは顔、Attackは攻撃・技発動立ち絵。原本透過PNG・ゲーム用WebPを基本とし、採用済みPiece／Artを変更しない。Face原本は512×512・完全透過・頭から肩、目の高さは上から約40%目安。非人型は特徴の視認性を優先する。枠・背景・ランク装飾はゲーム側で合成する。制作・原本保存はatelier、素材／スキル管理はarchive、表示制御はboard。

No.00001 名切 命は正式Face／Attackを採用済み。他の未登録キャラは代替表示を使用する。Face→Art→Piece→共通SVG駒影、Attack→Art→Piece→共通SVG駒影の順で代替する。顔のArt代替は表示上の顔付近の拡大、AttackのArt代替は動きと発光を加える。素材原本の描き直し・新規生成は行わない。欠損・読込エラーは次候補へ進み、演出タイマーや戦闘を停止しない。正式素材の参照先更新で切り替えられる。規格は assets/characters/MEDIA_SPEC.md を参照する。


画面背景、盤面スキン、マスの操作面、駒の表示層を分ける。背景や装飾はタップを受け取らず、マスと駒のボタンが行動を受け取る。

疑似3D表現はCSSのグラデーション、縁、側面、重ねた影で構成する。盤には金属調の枠、四隅の留め具、手前の厚みと落ち影を付ける。駒は正式大型フィギュアと薄い足元密着型の台座、短い側面・影を重ね、個体のHP数値とHPバーを添える。3Dエンジンや外部モデルは使わず、盤の判定は直交座標のまま扱う。

- 移動：BFSで得た論理マス経路を表示座標へ変換して駒をスライドする。位置は表示中の盤面に対する百分率で表す。
- 攻撃：元対象の表示座標へ向けて攻撃者のアイコンを突進させる。守護を反映した実際の受け手を明滅・振動させ、その表示位置にダメージ数値を出す。HP表示は各ヒットの `hpAfter` に合わせる。
- 守護：実際の守護ゴーレムの位置に「守護の石壁」を示し、その攻撃より前に発光させる。
- 支援：支援する個体の位置に名称を示し、追撃として攻撃演出を行う。
- 撃破：変換後の対象位置で縮小・浮き上がり・消失を表示し、盤面から除去する。
- 捕獲・再出撃：捕獲と保存を先に確定して駒台を更新し、撃破位置から捕獲陣営の駒台へ正方形Face等を吸い込ませ、駒台・追加アイコンを発光させる。通常350ms／高速175ms／OFF即時、複数は並行表示。タップスキップ・回転・再読込で再捕獲しない。再出撃は同じ個体IDの確定位置へ短い出現演出を行う。
- 選択・攻撃対象：それぞれ青系・赤系の光を駒に重ねる。

エンジンの有効な行動結果を受け取ったら、演出中は追加の戦闘行動入力を止め、演出後に盤面・HP・ログ・ターンを同期する。敵の1行動は待ち時間の後に実行する。新規探索には世代番号を付け、前の探索で予約された敵行動を新規探索へ持ち越さない。

追加の支援・守護・撃破演出は、1行動内の件数に応じて1件あたりの時間を短縮する。OSのモーション低減指定がある場合も演出時間を短縮する。回転時は残りの見た目だけを省略し、捕獲通知と決着を同じ行動から1回だけ処理する。

## 11. データと配布構造

- `src/engine.js`：不変の共通マスター、軍団設定 `ARMY_RULES`、パッシブのレジストリ・割当とDOMに依存しない戦闘処理。探索状態、移動経路、攻撃、獲得、編成、進行、AIを管理する。
- `src/storage.js`：永続所有と探索状態の分離、端末内保存・復元・全初期化。
- `src/ui.js`：タップ操作、表示、選択、ダイアログ、演出を管理し、ルール判定はエンジンへ渡す。表示変換 `Display` に論理座標からの投影、逆変換、縦横の列数・行数を集約する。
- `src/showcase.js`：SHOWCASEと軍団編成の棚・絞り込み・個体詳細・表示状態。build時にui.jsの閉包内へ組み込む。
- `src/expedition-ui.js`：獲得先・待機ストック育成・WD結果への実データ接続・競合を防ぐ自動／手動進行・DEBUG設定。ui.jsの閉包内へ組み込む。
- `src/royal-ui.js`／`src/wd-ui.js`：採用済みの共通描画とWin／Streak／Return、実データ・画像参照・等比の安全領域／タップ投影。報酬はここで加算しない。
- `src/shell.html`：HTML構造とCSS。
- `scripts/build.py`：Engine・Storage・UIと全画面データを同じソースから組み立て、通常版のindex.html・manifest.json・sw.js・内容ハッシュruntimeを生成する。--pcは全素材込みdist/sekasoko_piece_ver086_1.htmlを別生成。--prepare --pcはCI用に未追跡runtimeとPCを準備し追跡生成物を上書きしない。--checkは全件の内容と生成物・PC復元内容／ローダー／ヘッダー一致、Git管理ファイル100MiB未満を確認する。
- `scripts/verify_passives.cjs`：固定シードの独立した計算との攻撃予測照合と、AIの移動反例を検証する。`npm run test:oracle` で実行する。
- `tests/`：Node.jsによる戦闘処理検証と、Playwrightによるブラウザー操作検証。
- `scripts/verify_inventory.cjs`：個体ID・出自・所属・居場所・占有・盤面範囲・所有一覧・終戦処理を独立に監査する。`npm run test:inventory` で実行する。
- `assets/characters/`：キャラクター画像用ディレクトリ。全41展示種類の正式4ロール透過WebPを使う。

通常版はHTTPS（開発時localhost HTTP）で初回全件保存後、通信なしで起動・プレイする。PC保存版は全素材込み単一HTMLを直接開く配布方式。外部ライブラリ・外部APIへの実行依存はない。iPhoneは公開URLをSafariで開き、保存完了後にホーム画面追加・機内モード起動を案内する。

GitHub Pagesは検証に合格したmainの軽量index.html・manifest.json・sw.js・全依存runtimeとarchive連携用WebPを配信する。PR・タグpushでは公開しない。PC版・原本・試作・開発資料を通常版の配布／初回保存へ混ぜない。CIは既存検証通過後だけ配布物を作り、承認待ち再実行は同じ成果物を使う。

BGM・効果音、希少度、必殺未設定の非王への追加技、王の任意選択、巨大駒、装備、恒久的なガイド解放、多言語、アプリ化、クラウドセーブは未実装。黄金UI・Face刷新と神族王基盤は現行実装、旧奇襲型7種（個別割当は廃止）・雷撃／手裏剣は現行実装。SHOWCASE・展示台座／棚・王4形態16素材は現行実装。戦闘台座撤廃・覚醒装飾・王選択・既存仮キャラの正式化は未実装。探索アイテム13品は実装済み。自動の階層間回復・陣形ボーナス・追加プリセットは加えず、本編へアクセス・変更しない。

### 正式キャラクター画像

命の採用済み原本は `00001名切命_piece.png`（1265×1244・RGBA）と `00001名切命_art.png`（761×1200・RGBA）。キャラクターマスター・画像管理と照合済み。非公開原本を保持し、公開用に透過WebPへ軽量化する。新規生成・背景／台座の合成は行わない。

- `assets/characters/00001/00001_mikoto_piece.webp`：384×378、50,088バイト。盤面・編成・捕獲手駒・獲得一覧に使用。
- `assets/characters/00001/00001_mikoto_art.webp`：512×807、86,302バイト。既存ステータスと個体詳細に使用。

`CHARACTER_MEDIA` に共通参照を集約し、Piece／Art／Face／Attackを独立参照し、Faceを管理・捕獲手駒・縦通常ステータスへ適用する。画像参照失敗時だけ従来アイコンにフォールバックする。盤上は画像と既存台座を別レイヤーで合成し、陣営で台座色だけを変える。VER.019では描画サイズを拡大し、足元を薄型台座へ統一する。表示座標・論理マスの操作領域・素材原本は維持する。`scripts/build_character_assets.py` は原本を変更せず派生画像を再生成する（開発時のみPillow）。`scripts/build.py` は参照WebPを無変更で通常版のハッシュ付き依存へ集約し全件保存、PC版へ埋め込む。Pagesには既存WebP公開パスも維持する。

### 王4形態の正式16素材

00500女神像／00501戦女神ヴァルキリー／00502邪神像／00503邪神ルシファーに正式Art・Piece・Face・Attackを登録。既導入00500のArt／Piece／Face3WebPを無変更で維持し、残13点を追加。最新採用は00501 Art／Face v02・Attack v04、00502 Piece実装用余白調整v02・Art v05・Attack v02、00503 Piece v04・Attack v03。16原本を登録SHA-256と照合し保持、等比透過WebPだけ公開する。

CHARACTER_MEDIA・ROYAL_FORMS／characterKey／characterInfoの共通形態参照で、戦闘盤Piece・通常ステータス・詳細・SHOWCASE・図鑑・必殺演出を同期する。6技は既存FX／速度／OFF／スキップを維持し正式Attackを使用。降臨だけは変身前Art→確定済み変身後Attack、Art／Attackの可視範囲で等比・全身・足元を揃える。素材は維持し、性能は本書のVER.046王再設計を参照。公開26素材（王16＋展示10）のパス／寸法／ハッシュ・配置基準は assets/showcase/ver044-manifest.json と [VER044_ARCHIVE_HANDOFF.md](VER044_ARCHIVE_HANDOFF.md)。非公開原本リンク・IDは公開しない。

### 名切 命の正式Face・Attack

atelierで正式採用された `00001名切命_face.png`（512×512・RGBA）と `00001名切命_attack.png`（1159×1358・RGBA）を透過WebPへ変換する。Faceは `00001_mikoto_face.webp`（512×512・60,484バイト）、Attackは `00001_mikoto_attack.webp`（725×850・97,370バイト）。原本は非公開のまま保持し、公開用WebPをCHARACTER_MEDIAの独立face／attack参照へ登録する。採用済みPiece／Artのファイルは変更しない。

コレクション・捕獲手駒・縦通常ステータスは正式Face、必殺の後半は正式Attackを使う。広いAttackでも人物の見かけの高さが急変しないよう、Art／Attack両方の透過余白を除く範囲から共通の最大表示高を求め、足元の基準線を揃える。幅と高さへ同じ倍率を適用し、武器を含む可視範囲を描画枠内へ収める。縦は技名パネルの上、横はパネルの右側へ画像領域を置き、文字と人物の重なりを避ける。これは技演出の画像だけに適用し、横ステータスや個体詳細のArt表示は変更しない。

表示基準はCHARACTER_MEDIAのheroBoundsで管理し、ロード待ちで技を停止させない。読込後や素材代替時は同じ処理で調整する。斬撃は従来どおりゲーム側の共通FXで合成し、Attack原本へ描き込まない。`scripts/build_character_assets.py --kinds face attack` で新素材だけを変換できる。

### 配布用の仮アイコン

ユーザー採用済みの文字なし黄金の王冠と剣のPNG原本を `assets/icons/sekasoko_icon_temp.png` に保存する。原本は1254×1254px・RGB・1,906,841バイト。原本を保持したまま、派生画像では白い外周と余白を除去し、外側の角を既存背景色で埋めて正方形の端まで敷き詰める。黄金紋章の図柄は維持し、新規画像生成は行わない。角丸加工はせずiOS側に任せる。

- `assets/icons/icon-square.png`：白い外周・余白を除去した角丸加工なしの正方形。
- `assets/icons/apple-touch-icon.png`：180×180pxのiPhoneホーム画面用画像。
- `assets/icons/favicon-32x32.png`／`favicon-16x16.png`：32×32px／16×16pxのブラウザー用画像。
- `assets/icons/favicon.ico`：16／32／48pxを含む互換用アイコン。

ホーム画面アイコン表示名は `apple-mobile-web-app-title` と `application-name` で「セカソコ！VER.084.2」に統一する。「～手駒編～」は表示名に含めず、以降も最新VERへ更新する。正式作品名は『お気に入りの彼女と、世界の底へ。』、略称はセカソコ！。既存ロゴ画像・アイコンの図柄は維持する。

`src/shell.html` のheadから相対URLと `?v=0.0.8` で参照し、GitHub Pagesは既存の `assets/` 配布処理で公開する。原本情報は `assets/icons/README.md` に記録し、開発環境の `python3 scripts/build_icons.py` で派生サイズを再生成できる。再生成だけがPillowを使い、ゲームやPagesの実行には不要。

通常版の盤と戦闘は全件保存後オフラインで動き、PC配布用単一HTMLはアイコンも内包する。既存ホーム画面アイコンの更新が遅い場合は端末キャッシュのためSafariから追加し直す必要がある。公開URLとPC配布の取得結果は検証欄に記録する。

上部HUDは情報領域の重なりを分離し、暗い背景上で文字を明瞭にする。縦画面では残存していたぼかし付き文字影とタッチ後にも残りうるhover明度フィルターを無効化し、HUDと子要素にfilter・transform・backdrop-filter・透過やブレンドを適用しない。コマンド領域全体の重なりグループを外し、HUDは独立した描画領域と不透明背景で立ち絵のフィルター・背景模様から分離する。上部HUDは小型表示とし、縦の主要操作は下部へ分離する。ホーム画面起動固有のぼやけ解消は該当端末での実機確認を要する。戦闘開始／待機・自動配置／ログ・メニューは不透明な背景、明るい文字と黄金枠、VER表記は明るい金色で表示する。無効ボタンは全体の透過ではなく暗い文字・背景・枠で区別する。盤面優先の配分でもマス比率・黄金装飾・陣営色を維持する。

縦の通知はコマンドバーの直上へ短く表示し、横は従来位置を保つ。通常ステータスの顔を覆わない。配置確定後は不要になった配置案内の通知を消す。

### iOSホーム画面・縦画面のHUD位置補正

創造主の実機報告では、使用中のiPhoneはホーム画面起動の縦HUDでぼやけ、同じ端末のSafari直接起動・横画面では発生しない。iPhone 14でも発生しないとの報告があるが、機種・OS・WebKitの原因は未確定。文字影・filter等の無効化だけでは解消しなかったが、Issue #24ではVER.022の位置補正でユーザー実機の解消確認済みと報告されている。システムのステータスバー／セーフエリア付近の合成処理を回避するための位置補正を用意する。

iOS判定（iPhone／iPad／iPodのUA、またはタッチ対応MacIntel）と、`navigator.standalone === true` または `display-mode: standalone` の両条件を満たす場合にだけ補正設定を扱う。機種名・寸法で不具合の有無を推測せず初期OFFとし、必要な端末だけ設定の既存ボタンでOFF→Lv.1〜Lv.10→OFFを選ぶ。現在値と追加量を明示し、即時反映・ゲーム保存／バックアップと別キーの端末ローカル保存とする。旧onはLv.2、旧off・未設定・破損値はOFF。保存不可時は今回起動中だけ適用し通知する。

iOSホーム画面起動かつ縦向きのLv.1〜10（10px刻み・最大100 CSS px）を、起動・初回保存／差分更新／エラー／再試行からHOME、ショップ、召喚、SHOWCASE／図鑑、編成／強化／覚醒／合成、探索・戦闘・結果、設定／ログ／データ管理、通知と独立演出まで共用。src/hud-correction.jsを通常版・PC版の独立起動とゲームのheadで先行実行し、保存済み設定を初回描画から読む。背景・全画面暗幕を動かさず、前景と操作判定を一度だけ移動。既存の上部余白加算・必殺hero上端だけの補正は廃止し、前景全体の共通移動へ統合する。

OFFでは元の配置に戻り、Lv.1〜10を保存していてもSafari通常起動・非iOS・横向きには補正を適用しない。回転後に縦向きへ戻すと設定に従って再適用する。正常端末のHUDへ自動適用しない。戦闘処理・保存形式・キャラクター性能・画像・その他の採用済みUIは維持する。

### 回転後のviewport・入力領域の再同期（VER.039.1）

Issue #40／BL-00037のiPhoneホーム画面起動で、縦→横→縦の後に指1本分ほど下の操作対象が反応するという報告へ対応する修正候補。当時のHUD補正ON/OFFの両方で再現し、位置補正だけを原因としない。WebKit固有の描画／hit-test不整合を含め原因は未確定。実機での解消確認は未完了。

viewportSignatureは縦横・innerWidth/Height・layout viewport寸法に加え、visualViewportのwidth/height・offsetLeft/Top・pageLeft/Top・scaleとdocument scrollX/Yを含む。同寸法でも位置・拡大率が変われば表示を再同期する。resize・orientationchange・orientation media change・visualViewport resize/scroll・window scrollをrAFへ集約し、ResizeObserverは寸法変更時の既存の即時再計測を維持し、セーフエリアへの追従を次フレームへ遅らせない。イベントが180ms静まった後も最新のsafe-area／固定要素の配置を再計測する。古い待機タイマーを取り消し、複数イベントを重複実行しない。

主操作のDOM配置を確定してから盤面と固定バーの位置を測る。安定後の同一signature再計測ではレイアウトだけを更新し、新しい演出を取り消さず、戦闘・AI・保存・報酬を再実行しない。実際にviewportが変わった場合の既存の表示世代・演出取消・選択やHPの保持を維持する。

iOS standaloneでの回転後に限り、等倍・入力要素の編集外で実際のdocument scrollが残っている場合は、もともとoverflow:hiddenのページ原点へ戻す。駒台・ログ・ダイアログ内のスクロール、キーボードとpinch中は対象外。一般ブラウザのscrollには適用しない。タップ座標への定数加減算・独自転送・強制再読込は行わない。HUD位置補正のOFF／Lv.1〜10と独立した設定、黄金の王盤、盤面寸法・比率、040以降のUIを維持する。

### 初心者向け管理と駒台コマンド（VER.060／Issue #67）

採用済み完成デザイン18枚を見本に、正式画像と紺・黄金の動的パネルを使用。完成PNGの画面貼付や新規独立画像を追加せず、現行黄金の王盤v2・盤面／駒台／SHOWCASEの寸法・Piece接地・台座・棚・059出撃プレート・連続仮想スクロールの縦3列／横6列を維持する。

探索メニューに再開・新規探索・設定・手駒管理／編成・遊び方とログを保持。全初期化は設定→データ管理→確認へ隔離し、文字列「初期化」と完全一致するまで実行不可。実際に削除する所有・成長・覚醒・Rank／EXP・結晶・編成／配置・探索／チェックポイント／記録・図鑑等を明示し、表示・演出・HUD補正の端末設定は保持。取消／削除失敗は既存データを保持し、読込失敗時も元データを上書きせず保護された設定経由で到達できる。キーボード中もモーダル内をスクロール可能。全初期化だけ王固定＋59候補から2体選択へ戻る。新規探索は所有・育成を保持し、既存保存の再選択・自動初期化はしない。

Lv強化・覚醒は既存Growth／Engine.train／awakeningPreview／awakenと原子的保存を共用し、確定直前に実ID・残高・素材合法性を再検証する。確定前は消費せず、連打を無効化し、失敗時は所有と探索を巻き戻す。王はLv強化のみ。★10・超過警告・素材24件ページ・保護・EXP継承・繰越・最大HP増分の現在HP加算・ターン非消費を維持する。

SHOWCASEは通常タップで詳細を開き、明示的な「個体操作」でも実個体を選んで鑑賞・詳細・お気に入り／ロックを操作できる。個体操作一覧は24件、展示は連続スクロール、同種集約は実個体選択を経由。編成の1タップ切替は独立編成文脈だけ、強化・覚醒はHOME／戦闘駒台の専用画面だけに集約する。王固定・NAMED・上限・探索中固定・素材保護を維持。

戦闘中に味方盤上駒を選択している間だけ、味方駒台の既存領域を駒台（件数）／強化／覚醒／待機の4ボタンへ切替。駒台で盤上選択を解除して通常表示へ戻る。敵選択・解除・移動／攻撃／必殺／待機の行動確定時も通常表示。育成・覚醒の完了／取消・回転は同じ生存味方盤上実IDを維持し、消滅／所属変更時は解除する。手駒選択・出撃先選択・配置中・通常駒台の捕獲／ストック区別・HP／ゲージ・スクロール／拡大は維持。

合法なLv強化／覚醒のみ金色発光し、不可時は無効理由を表示。Lvや★の上昇自体は要件としない。敵ターン・演出・モーダル中は実行不可。ステータス右上の強化／覚醒2ボタンを撤廃し、詳細と既存の詳細／戦闘外／待機ストック育成経路は保持する。待機は敵味方全駒で共通canWait／actと手番終了処理を使用、1行動。瞑想本人の合法待機だけゲージ＋1、拍動等の既存経過処理は維持し、AIの既存方針で無意味な待機を優先しない。

### 自力移動後の通常攻撃の演出座標（VER.061／Issue #68）

doAction開始時のcontext.positionsは行動前座標から始め、正常完了したmoveイベントだけDOM配置とcontext.positionsをそのイベントのe.toへ同時更新する。後続の反撃／見切・支援の向き・ダメージ・状態ダメージ・撃破／捕獲はその時点の演出座標を参照し、最終状態の一括参照で途中イベントを壊さない。既存playVisualのgeneration／revision・接続状態・取消判定を維持し、キャンセルされた古い移動はDOM・演出座標とも上書きしない。縦横は既存displayPosition変換を共用する。戦闘計算・乱数・HP／ゲージ・行動順・保存・演出速度は変更しない。

### 支援コンボとSHOWCASE操作（VER.062／Issue #69）

通常攻撃と移動後の通常攻撃は現行実効ATK100%/Hit。支援は同じ行動内で実際に最初の支援Hitを実行した個体だけをn=1,2,…と数え、実効ATK×(100＋50×n)%/Hit。起点は含めず、未実行／範囲外／スキップは加算なし、回避・0ダメージでも実行済みなら1参加。安定ID順・参加条件・注目の対象変更・守護・停止条件は維持。二刀2Hitは同じ番号・倍率、反撃／見切が挟まっても支援番号は継続し反応へ漏らさない。単体攻撃必殺本体は人数に含めず、その後の支援1体目を150％から数える。毒・魅了自傷はコンボ対象外。魅了自傷への置換時は支援なし。主攻撃者離脱後の既存支援継続条件は変更しない。

番号・倍率は行動ローカルで管理し、新規保存項目・永続バフ・人工的上限なし。既存実効ATK評価時点を維持し、整数percentを乗じ100で割って切捨て、その後の軽減・最低1・回避／0・EXP／捕獲／ゲージ・王決着を共用。予測／AIは同じコピー解決で同じ倍率を評価し、実状態・実乱数を消費しない。ATK4の起点＋3支援は防護／回避なしで4＋4＋5＋6＝19、起点＋11支援は103。

各支援個体の最初の実行Hitで、イベントのsupportNumber／supportPercent／supportFirstHitから、最上段右の「n HIT」（金）と「倍率%」（白）を1組だけ更新する。多段や肩代わりで重ねて数えず、実ダメージとは別に表示する。支援側の参加条件・順序・倍率計算は維持する。 目元帯の入場中もこの数値は最上段右に固定する。

SHOWCASEのカード／詳細の非入力領域にuser-select／-webkit-user-select／-webkit-touch-calloutとcontextmenu／selectstart抑止を適用し、入力・選択可能なフォームは維持。長押し必須の遷移をなくし、SHOWCASEは通常タップ詳細、編成は1タップ切替と独立詳細。8px超移動取消・pointercancel・縦横スクロール・キーボード／アクセシビリティを維持。ネイティブOS全体の抑止は保証せず実機iPhoneは未確認。

所有SHOWCASEの個体詳細は下部「展示へ戻る」、上部「‹ 展示へ」と×のいずれも元の展示へ戻る。軍団編成から開いた詳細は「軍団編成へ戻る」「‹ 編成へ」と×で元の編成へ戻る。縦横・iOS安全領域内で常時アクセスでき、画像・情報・操作を覆わない。既存タブ・検索／絞込／並替・集約・展示スクロール復帰を維持。図鑑詳細・戦闘ステータス・強化／覚醒画面自体は対象外。

### 戦闘速度と支援表示（VER.101）

戦闘速度×1／×1.5／×2を設定で切替え、初期×1、専用UI設定キーsekasoko-piece.ui.battle-speed.v1に保存する。技・獲得抽選の通常／高速／OFFとは独立。通常戦闘イベントの移動／突進／被弾／守護／撃破とAI待ちへ一度だけ速度を適用し、技カットイン・獲得抽選はそれぞれ既存設定を使う。実処理と原子的保存は演出前に一度だけ行い、判定順・乱数・結果・busy入力保護を変えない。

新しく出る帯全体を画面左外から右へスライドさせる。最初は速く、定位置へ近づくほど減速して停止し、右端の細い光は入場中だけ表示する。通常・等速は120ms、技演出高速は60msとし、それぞれ戦闘速度（×1／×1.5／×2）で一度だけ割る。等速時の突進150ms＋被弾100msに重ねて再生し、支援の待ち時間は増やさない。演出OFF・低減動作では目元帯を省略し、数値だけを表示する。

通常攻撃または敵単体への攻撃必殺に続く実行支援の初Hitごとに、正式Faceの上端から40％を中心に横長の帯を等比で切り出す。縦440×956は上62・高さ143、横956×440は上8・高さ68を基準に安全領域に合わせる。味方は青、敵は赤。上から6段まで残し、7人目は1段目、8人目は2段目だけを上書きし、同じ順で繰り返す。上書きの際も新しい帯だけがスライドし、他の段は固定する。起点・反撃・反応・未実行支援・多段の後続・分配先は除外。連携終了、決着、スキップ、回転、中断で消去し、次は最上段から開始する。範囲必殺や反撃を起点とする支援、総ダメージと決め演出は追加しない。


## 12. 検証と適用範囲

VER.075公開・正本同期完成版22c0ce6を継承し、Issue #83／TASK348・BL133のアルシェテルナ3効果だけを再調整。既存所有・保存・成長／確率・盤面／SHOWCASE・画像と台座を維持する。

最終結果：必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50093765867（検証コード08bf9a5a531f198062fc139a31f977644443c994）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。差分13ケースで乱舞の成功／失敗・未実行追撃・反撃除外・支援125%／ゲージ・被反撃1抽選、敵別80%と裂傷の重複、S=0／100超・同時回復／満HP、Bの＋2／本人不在／消失後の発動・再使用、B0／取消無消費、旧B初期化・既得HP／ATKと生贄保持・再読込・次戦0、予測／AIの本戦非変更を確認。実際のVER.075保存から所有ID・Lv／EXP／★・HP／ゲージ／状態／進行と再保存を維持。画面で敵直接選択・生贄確認なし・新しい単体必殺演出と状態表示・例外0を確認。公開HTMLは生成物と完全一致、公開ChromiumでVER.076／HOME名の起動確認。素材変更なし。追加CIケース・独立大規模監査・戦闘シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面・バランス／テンポ、Google実画面は未確認。

保存版v0.0.76、HOME追加アプリ表示名「セカソコ！VER.082」。現行仕様／累積履歴・関連マスター・BL133・TASK348と指示更新履歴へ公開実績を差分同期。


### VER.063 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/48999427492（検証44888b6eed2df0459eaceb0ecf14beff577bbcc2）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。初回CI48998248005はテスト失敗なしで10分制限に達したため、検証内容を変えずverify上限だけ15分へ延長。公開HTML34,005,386 bytesが検証済み生成物と完全一致、正式20WebPも公開配信SHA256一致。公開Chromiumで063／HOME名・5体の初期候補・全20画像decodeと例外0を確認。実機iPhone Safari／ホーム画面・バランス／テンポは未確認。


### VER.064 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49003887673（検証24bf7fbee862b8b2031fddb98ccf77128da33c3b）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。公開HTML36,031,619 bytesが検証済み生成物と完全一致、正式36WebPも公開配信SHA256一致。公開Chromiumで064／HOME名・5体の初期候補・全36画像decodeと例外0を確認。実機iPhone Safari／ホーム画面・バランス／テンポは未確認。


### VER.065 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49010950377（検証dec0f76bce61181f6fc25e4354aef785d4c17ffd）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。公開HTML36,032,399 bytesが検証済み生成物と完全一致、公開Chromiumで065／HOME名・3調整の説明・既存73初期候補・例外0を確認。素材変更なし。正本は内容・セル設定のAPI読戻しで確認、Google実画面と実機iPhone Safari／ホーム画面・実プレイのバランス／テンポは未確認。


### VER.066 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49078382881（検証48385b639068bf5cfb6c289f8144af8c5a5b14de）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。公開HTML40,638,214 bytesが検証済み生成物と完全一致、正式56WebPの公開配信SHA256も一致。公開Chromiumで066／HOME名・全56画像decode・例外0を確認。原本は登録SHA256と照合・無変更保持。実機iPhone Safari／ホーム画面・実プレイのバランス／テンポ、Google実画面は未確認。


### VER.067 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49082861426（検証f03cd378a082ba40a77cdb2fa93702666c33974f）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。公開HTML49,253,233 bytesが検証済み生成物と完全一致、正式120WebPの公開配信SHA256も一致。公開Chromiumで067／HOME名・全120画像decode・例外0を確認。原本は登録SHA256と照合・無変更保持。実機iPhone Safari／ホーム画面・実プレイのバランス／テンポ、Google実画面は未確認。


### VER.068 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49093137938（検証5ab0a189c5d83e1926918c947fa909dc836c49c4）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。公開HTML59,149,218 bytesが検証済み生成物と完全一致、正式132WebPの公開配信SHA256も一致。公開Chromiumで068／HOME名・全132画像decode・例外0を確認。原本は登録SHA256と照合・無変更保持。実機iPhone Safari／ホーム画面・実プレイのバランス／テンポ、Google実画面は未確認。


### VER.069 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49132995867（検証92b53d77ddd20f1e543265c892e31fc8ad0698b6）はverify／package_site／deploy全成功。既存必須CIの項目と規模を維持し、engine73／oracle／inventory／ブラウザー操作／縦横表示・回転時の状態保持を通過。公開HTML76,679,292 bytesは検証生成物と完全一致、正式240WebPの公開配信SHA256も一致。公開ChromiumでVER.069／HOME名・240画像decode・例外0を確認。変更範囲では技の範囲／支援例外／射程／移動／状態複製と無効／ゲージ／期限／反応、乱舞70%と自動吸血停止、必殺後1回回復、生贄の2区分・取消／階層継承／新規探索・保存復元、旧HPの始祖／合体分離・一度だけのStorage.load移行を確認。実施済み結果を再利用し追加の網羅検証・新CIケース・独立監査・大量シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面・プレイのバランス／テンポ、Google実画面は未確認。


### VER.070 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49281594752（検証554df18eb06d86935b6d50c2bc70eeb142c400b7）はverify／package_site／deploy全成功。既存必須CIの項目・規模を維持し全通過。差分だけで、両陣営の距離4以上・敵王への出血＋2／7回更新、味方・駒台・撃破済みの除外、全付与後の本人1回回復・反射3敵ターン・非消費、コピー予測一致／本戦非変更、始祖の1＋1＋1→各＋1／20→各＋10／1→0、現在HPと既得加算の維持、保存再開の再加算なしを確認。公開HTML76,679,291 bytesは検証生成物と完全一致、公開ChromiumでVER.070／HOME名の起動・例外0。素材変更なし。既存確認の反復・新CIケース・独立監査・大量シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面・プレイのバランス／テンポ、Google実画面は未確認。


### VER.071 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49305066755（検証コード6953d0db4765657c7648e007820b94798ca5cff8）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。差分確認では正式30人の全値／割当、新7技の対象・移動・扇倍率・期限、予約の初撃回避／次自軍1回／範囲外失効と保存、7特性の個体履歴・参加者加算・主通常開始時MAX・軽減・保管還元・消費前ATK、状態2点の表示と保存値維持を確認。Chromiumで120画像decode・2体選択／同行先選択・回転保持・保存再開・例外0。公開HTML84,299,532 bytesは生成物と完全一致、新120WebPの公開SHA256一致、公開ChromiumのVER.071／HOME名・120画像・起動例外0。新CIケース・独立監査・大規模戦闘シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面、バランス／テンポ、Google実画面は未確認。


### VER.072 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49741030504（検証コード255d348e57ffd1f69daadba9dfc2f920be1b59ad）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。前回CI49737121623はテスト失敗なしで25分上限に達したため、検証の項目・規模を変えずverify上限だけ35分へ延長した。差分確認は正式33人の値・全割当、主要な新13技／16特性、捕獲後即出撃と未練の優先／期限／保存・王の降臨例外、1回蘇生・回収ID／ゲージ、初回HOME／展示／2体選択・既存配置再開、背景保存・縦横のタップ位置、採用ガイド描画と非表示停止を確認。キャラクター132画像decode、HOME縦横の簡潔な表示確認、選択UI取消と回収、例外0。公開HTML99,046,849 bytesは生成物と完全一致、キャラ132＋HOME16の公開148ファイルSHA256一致。公開ChromiumでVER.072／HOME名・132画像・HOME／ガイド起動を確認。既存CIを削減せず入口だけHOMEへ接続。新CIケース・独立監査・大規模シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面、バランス・テンポ、Google実画面は未確認。


### VER.073 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49939145834（検証コードb2186f3733b22bbee038450ab03fc861b8d81461）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。差分では30体の値・全割当／120素材、新20定義の主要条件、予告保存／取消／一度だけ発射、期限・軽減・連鎖／抽選・移動・旧072保存引継ぎを確認。4場面の縦横表示・Face／SVG／ロック・素材行高・盤面固定・回転タップ・捕獲手駒の選択／再出撃、120画像decode・例外0。公開HTMLは生成物と完全一致、正式120WebPの公開SHA256一致、公開ChromiumでVER.073／HOME名と120画像の起動確認。新CIケース・独立監査・大規模シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面・DecompressionStream互換性、バランス／テンポ、Google実画面は未確認。


### VER.074 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/49977813116（検証コード98854e503079ea4e0f67182ad649eb5509893e02）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。変更範囲では縦390×844／横844×390の起動と往復、402×874の上下57／31および874×402の左右62・下21相当、回転後の安全領域遅延、非表示中の回転とHOME復帰を確認。頭頂・顔・扇・銘板・4操作が収まり、陰影2層が四端まで連続、操作中心のタップ判定一致。背景4種と再起動保存、静止Art／採用モーション、タップ反応・ガイド／設定／SHOWCASE／探索の遷移と復帰、表示更新によるEngine状態不変・例外0を確認。公開HTMLは生成物104,396,163 bytesと完全一致、公開ChromiumでVER.074／HOME名・縦横の起動／操作位置を確認。素材・戦闘・性能・既存保存の変更なし。追加CIケース・独立監査・大規模検証・サブエージェントなし。実機iPhone Safari／ホーム画面固有の発生経路と修正結果、Google実画面は未確認。


### VER.075 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50076247519（検証コード6ce945e1a110ceac8336c6dc015ddae5da39fd03）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。差分では4人の全値／割当と正式16原本のSHA256・RGBA／役割、達也のHP順序／累積と反撃死亡、開幕3ターン／独立2抽選、元対象のゲージ0〜5、天秤の次行動期限／支援・守護・達也との乗算、チップ0〜3・抽選分岐・途中撃破・保存再開・予測の本戦非変更を確認。VER.074実保存の所有ID・Lv／EXP／★・HP／ゲージ／状態／進行と再保存を維持。単一HTMLの実起動・16画像decode、4人のステータスと必殺演出・例外0を確認。公開HTMLは生成物と完全一致、16WebPの公開SHA256一致、公開ChromiumでVER.075／HOME名と16画像の起動確認。追加CIケース・独立大規模監査・戦闘シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面・バランス／テンポ、Google実画面は未確認。


### VER.076 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50093765867（検証コード08bf9a5a531f198062fc139a31f977644443c994）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryを同規模で通過。差分13ケースで乱舞の成功／失敗・未実行追撃・反撃除外・支援125%／ゲージ・被反撃1抽選、敵別80%と裂傷の重複、S=0／100超・同時回復／満HP、Bの＋2／本人不在／消失後の発動・再使用、B0／取消無消費、旧B初期化・既得HP／ATKと生贄保持・再読込・次戦0、予測／AIの本戦非変更を確認。実際のVER.075保存から所有ID・Lv／EXP／★・HP／ゲージ／状態／進行と再保存を維持。画面で敵直接選択・生贄確認なし・新しい単体必殺演出と状態表示・例外0を確認。公開HTMLは生成物と完全一致、公開ChromiumでVER.076／HOME名の起動確認。素材変更なし。追加CIケース・独立大規模監査・戦闘シミュレーション・サブエージェントなし。実機iPhone Safari／ホーム画面・バランス／テンポ、Google実画面は未確認。


### VER.077 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50448435611（検証コード72aee09084825d11ab3de32f51082b7536671679）はverify／package_site／deploy全成功。既存engine73・UI25・responsive32とoracle／inventory、完全な生成HTML整合性を同規模で通過。差分7項目・旧076セーブ再読込・出撃後育成／30px素材／独立速度保存／支援重畳の簡潔な確認に合格。公開HTML99,099,053 bytes完全一致、公開ChromiumでHOME名・縦横表示／操作・新KING生成・同一配置／KINGの再開と例外0を確認。 既存回転テストの固定旧王に付随するKING抽選記録・開幕補正も固定データへ整合。追加CIケース・大規模戦闘シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari・Google実画面・ゲームバランスはboard未確認。


### VER.078 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50464484476（検証コードd4d4114720a5566974e537718c47a00eaa18f39c）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過。差分6項目でWD計算例・通算と探索内の区別・二重確定防止・次階開始・旧保存の無遡及と進行保持を確認。採用Win／Streak／Returnの縦横等比表示・44px操作・帰還確認中の停止・0体表示・全実獲得一覧・100Fと帰還文言、保存容量失敗時の一括取消と手動／自動の一度きり進行を確認。公開HTML99,143,236 bytes／WD WebP27,260 bytesが生成物と完全一致し、公開ChromiumでVER.078／HOME名・縦横操作・新規配置／KINGとWD初期化・保存再起動・例外0を確認。TLSは別のPython通信で検証。追加CIケース・大規模戦闘シミュレーション・独立監査・サブエージェントなし。原本照合・原本保持、公開リンクのみの素材manifestを維持。採用部品はarchive担当の管理記録に正式登録完了の報告あり。boardは登録工程の状態を変更せず、実装参照を追記。図鑑WD／ショップ・権利使用は今後の対象。実機iPhone／Safari・Google実画面・ゲームバランスはboard未確認。


### VER.079 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50472211832（検証コードafa10258279dcec372dc6db15f159c61ba5633ec）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過。差分の計算・旧078保存移行4項目、採用画面の縦横／未知保護／8登録と個別解除／保存失敗の一括取消・再試行、敵KING・一時捕獲・実永久入手通知・結果往復と次階再開を確認。公開HTML99,743,199 bytesと書庫背景WebP2点（262,868／236,846 bytes）が生成物と完全一致。公開Chromiumで起動・HOME名／縦横操作・独立図鑑の0受取無効・初期2種分40 WD未受取・新規配置と保存再起動・例外0を確認。 TLSは別のPython通信で検証。正式原画・採用ZIPの容量／SHA256と旧共通部品8ファイルの照合、追加部品のarchive登録報告を接続前に確認。原本と既存履歴を保持し、公開物に非公開リンク・管理情報・試作HTML・比較画像・サンプル値を含めない。追加CIケース・大規模戦闘シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari・ホーム画面、Google実画面・ゲームバランスはboard未確認。


### VER.080 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50476897818（検証コードbc1fe8df5f1c3d34d38f641f88af582a49783c1b）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過。差分4項目、保存失敗の一括取消・再試行、29連続から10連の天井／重複NEW・別個体、採用詠唱／姉妹共演とスキップ、縦横10枠／詳細、途中再開の二重消費・付与防止を確認。公開HTML103,059,862 bytesが生成物と完全一致。公開ChromiumでVER.080／HOME名・縦横操作・神殿表示／WD不足無効・初期配置と保存再開・例外0を確認。 TLSはPython通信で別途検証。原本・採用ZIPを照合して保持、公開素材情報はassets/summon/manifest.json。追加CIケース・大規模戦闘シミュレーション・独立監査・サブエージェントなし。新統合演出の後続差分は残件として保持。実機iPhone／Safari・Google実画面・バランスは未確認。


### VER.081 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50479344027（検証コードf3a2e6a5e795a06962b1bc7c6bf64b2d412acfa1）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過。差分確認は在庫の保存と重複排除、明示選択の更新、割引取り置きとAまでの維持、A→Sの取消・投資のみ・無限指名購入、初回NEW／しおりと別個体、旧080保存・天井／累計の維持。ブラウザーで保存失敗の一括取消・再試行、結果再開、縦横の棚・未遭遇詳細・S再購入と基本操作を確認。A取り置きSの2560→3200警告、横下段札と駒、縦投資の足元、旧正式微笑み・スキップを確認。公開HTML104,153,007 bytesが生成物と完全一致し、公開ChromiumでVER.081／HOME名・F店縦横操作・陳列再開・未遭遇閲覧で履歴不変・不足時無効・例外0を確認。TLSはPython通信で別途検証。追加CIケース・大規模シミュレーション・独立監査・サブエージェントなし。00392 v02／00393の追加演出接続差分は正式登録済みのまま後日対応。実機iPhone／Safari・Google実画面・バランスは未確認。


### VER.081.1 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50485265195（検証コードfacca215e21805238093366c4132661f5a003163）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過。変更箇所は4種類の正式召喚演出とスキップ、確定済み結果・残高の不変、10連同種別枠の詳細往復、店舗の取り置き／全身詳細／購入確認の縦横と閲覧で履歴不変、購入1回分の消費・付与と保存済み結果の再起動を確認。昇格後の縦足元Y565／案内579、正式解放表示・継続操作、共演光の透過率と月マスクを確認。Engine／Storage・全既存WebPに変更なし。公開HTML104,176,805 bytesが生成物と完全一致。公開ChromiumでVER.081.1／HOME名、縦横店舗操作・未遭遇閲覧・陳列保存再開・不足時無効と例外0を確認。TLSはPython通信で別途検証。追加CIケース・大規模検証・戦闘シミュレーション・独立監査・サブエージェントなし。今回4件の演出接続残件は解消。実機iPhone／Safari、Google実画面、バランスは未確認。


### VER.082 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50507792132（検証コード59c479cffebbb180a307e3f94d5fa43f7938be32）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過。既存の特性名称期待値だけ血気乱舞へ更新、新規CIケース追加なし。変更箇所はS0／80／100超・敵味方・回避／0でも追撃抽選、支援番号と倍率、実際の被攻撃からの反撃内追撃、回避率加算とATK、独立2抽選と裂傷／全体出血、見切／必殺と状態ダメージの区別、撃破Hit、フェーズ回復のみ・上限と旧HP／ATK保持、予測／AIの実状態・実乱数不変を確認。実081.1保存のHP・旧加算・B・WD／無料権・召喚進捗保持、ブラウザー起動・反撃と新特性表示・HP／ATK／Bの保存再開を確認。全素材・Storageと保存形式、他性能・必殺・081.1演出は維持。公開HTML104,176,954 bytesが生成物と一致。公開ChromiumでVER.082／HOME名・縦横HOME、No.00070基礎値65/1/6/2・PAS33／34の記述と30%回避、例外0を確認。TLSはPython通信で別途検証。追加大規模検証・シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari、Google実画面、ゲームバランスは未確認。


### VER.083 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50553460785（検証コードd8d5bce600c779239ffc07b7cc69291ddc166ec4）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過。既存ケースの永久率分母と結果からHOME経由の導線期待値だけ更新、新規CIケースなし。実082保存で旧★3→4／4→7／4＋繰越2→9／5以上→10、旧繰越・所有参照／HP増分・HP0と出撃制限、敵／候補の非移行、旧抽選待ちの将来率更新と確定結果／権利保持、旧ATK／HP加算・B・WD／無料権／召喚進捗、移行の一括保存・再読込不変／失敗時の元保存保護を確認。4＋3＝7・超過確認・素材退役とEXP継承、★5×2／★10×1の合成とLv1／EXP0／★1、通常80%の★1／5／10＝80／16／8%を確認。実画面で帰還・敗北・100Fの終了処理、結果確認前後の再読込、HOME移行で非回復・新規探索時回復／復活と報酬非重複、通常1F突破から2Fへの操作不要の自動進行、戦闘中覚醒の実保存失敗・巻戻／再試行・退役・HP／ゲージ／手番／行動数と再開を確認。全素材・082性能と081.1演出、既存進行・保存キーは保持。公開HTML104,177,372 bytesが生成物と一致。公開ChromiumでVER.083／HOME名・縦横HOME、線形素材換算・率・マーカーと082基礎値／特性維持、例外0を確認。TLSはPython通信で別途検証。追加大規模検証・戦闘シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari、Google実画面、ゲームバランス未確認。


### VER.083 追補《花吹雪》検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50554899408（検証コード746e9a52fa3a040f811bbcf9d674095f379be1ab）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過、新規CIケースなし。両キャラの実必殺名タップから採用文、5×5の斜め8マス・中央と凡例、縦横視認性と閉じる操作、状態不変・例外0を確認。エンジンの差分はpetalStorm説明文だけと照合、技判定・Storage・保存データと先行083の覚醒／合成／永久率／旧保存救済／HOME動作を維持。公開HTML104,177,747 bytesが生成物と一致。公開ChromiumでVER.083／HOME名・縦横HOME、線形換算・率・マーカーと082性能、初期選択の既存共通説明から範囲図・凡例の縦横表示と戻るを確認、例外0。TLSはPython通信で別途検証。公開済v0.0.83は保持し、追補をv0.0.83-help.1で保存。追加大規模検証・戦闘シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari、Google実画面は未確認。


### VER.084 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50578941095（検証コード8efaa851f07498fd12e2c26cdff8c60eb8201b97）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過、新規CIケースなし。実083追補保存の更新読込、書出→別進行／新規端末相当での復元→再起動、所有ID・編成・HP／成長／覚醒印・B・図鑑・中断戦闘・WD／無料権・召喚天井／10連確定結果・店舗投資／取り置き／確定購入・探索結果確認前後を確認。旧082覚醒移行は候補検査の本番書込0、確定1回のみ・再開再換算なし。破損・他作品・形式／将来版・ID／参照／数値不正と確定結果の所有ID不足／種別不一致を拒否。実画面で選択のみ／取消は不変、確認中の進行変更は再確認、書込容量失敗で元記録・プレイ維持と再試行、読込エラーから初期化なし復旧、端末別設定保持を確認。初期手駒選択前の入口・縦横確認画面・小縦320pxの44px導線、既存初期化の完全一致確認を保持。Chromiumでは実ダウンロードと実ファイル選択・復元を確認。共有／保存先選択API分岐はモックで取消・失敗・受渡・write／closeを確認し、実機ファイル保存とは区別する。素材／画質・Engine／ゲームルールと083追補を維持。公開HTML104,183,994 bytes、100MiBまで673,606 bytes、公開物と生成物が完全一致。公開ChromiumでVER.084／HOME名、実JSONダウンロード・選択、縦横の上書き確認／取消で元記録不変、花吹雪追補保持・例外0を確認。TLSはPython通信で別途検証。追加大規模検証・戦闘シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari・ホーム画面起動・実保存先選択／共有API、Google実画面は未確認。


### VER.084.1 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50591596903（検証コード1a8567dbf5b37cf3449588078ad88f4fd0088b0a）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過、新規CIケースなし。KINGの範囲両端・境界1/3/4/6/7/9/10/11/19/20/21/29/30/31/39/40/99/100Fで対象種類の均等区間、ボス優先・保存済み抽選の乱数／履歴非重複を確認。開始Rank1/4/5/9/10/14/15/19/20/24/25/29/30/34/35/39/40/44/45/49/50/80の敵数、11/21F新規開始と一般兵1枠内のボス随伴、Rank49→50後の保存再開・ファイル復元11体／次の新規12体を確認。実084生成の1F A-KING・旧12体探索を再抽選せず書出／復元／再開し、新自版・旧対応版の復元と未来／不正版・敵数の拒否を確認。ChromiumのiOS相当UA・standalone条件で6段階と旧on/off/未設定/破損値、再起動・縦横縦・保存失敗セッション限定、320×568の必殺登場／攻撃／終了・比率／上端／技名／スキップ領域、通常ブラウザ・非iOS・横の不適用を確認。通常設定の短い画面操作プレイは騎士＋弓兵が1F勝利（敵KING=木靴の配達娘＋一般兵スライムの計2体、王100/100・騎士53/92・弓兵64/64、スライム1体捕獲、個体EXP75/50）。王＋Fのスライム／ハムスターは1F勝利（敵KING=子狐＋ムササビの計2体、王100/100・スライム40/50・ハムスター12/60、一般兵生存のため候補0、撃破王1体・ハムスターEXP50）。実際のプレイ確認は両編成とも1Fまで、2〜3Fの実プレイは未実施。敵固定・性能変更・勝利保証なし。公開HTML104,184,046 bytes（084比＋52、100MiBまで673,554 bytes）、公開物と生成物が完全一致。公開版の起動・表示名・新規敵数／KING・書出→復元と縦横表示を確認。全素材・画質・保存進行・性能と既存084バックアップ基盤を保持。追加大規模検証・戦闘シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari・ホーム画面のぼやけ解消、Google実画面は未確認。


### VER.084.2 検証・公開結果

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50609468470（検証コード471effaa260844a14656c91451111408c8929d7c）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventoryと生成HTML整合性を同規模で通過、新規CIケースなし。固定分岐でHP3味方に1Hit→残2＋出血2→通常の出血死／吸収0と、3Hit目の直接撃破による吸収を確認。HP13/65・ATK1から味方最大HP100／ATK8の直接撃破で113/165・ATK9、敵の既存出血10なら吸血6を先に別処理し119/165を確認。直接撃破の1回だけの吸収・捕獲／奪還／獲得候補除外、通常・支援・反撃の直接撃破吸血と吸収なし、本人付与の出血死でも特別回復／吸収なしを確認。戦闘限定の一時HP分離と次階層の基礎残HP13、所有対象の探索中不可／次新規探索復帰を確認。自己・自軍KING・駒台の選択拒否／敵KING可・出血0可・取消不成立無消費、守護の実受け手1体だけ、自己／自軍KING肩代わり時に吸収／復活なし、王HP0即時決着、敵KING使用時の同規則を確認。回避・0ダメージ後も独立80%継続、追加支援／二刀／通常追撃なしを確認。HP率0／80／90%と連続Hitの回復後再計算、距離3／4のフェーズ固定・出血、回避時の全敵出血・ゲージ上限と回復／ATK＋1、実被ダメージ時80%反撃1Hit・出血1、旧50%攻撃抽選／S回復なしを確認。実084.1エンジンで作ったセーブ／バックアップを復元し、旧既得HP11／ATK7・HP19・出血7残4回・ゲージ4・B23・WD7777・所有／進行／敵数を保持して効果を再実行しないこと、汎用PAS-00032定義の完全一致を確認。自版084.2と従来対応版／084／084.1の復元、将来版拒否と実乱数／実状態不変の予測・AI、確率技の不確定表示を確認。Chromiumの縦390×844／横844×390／小縦320×568で敵味方の色・確認文言と危険表示、取消／Escの記録・ゲージ不変、確認導線44pxを確認。小縦で正式Art→Attackの発動、113/165・ATK9／ゲージ0／1行動、保存→再起動／書出復元で再吸収なしを確認。公開HTML104,186,432 bytes（084.1比＋2,386、100MiBまで671,168 bytes）と生成物の完全一致、公開版の起動・版／HOME名・実初期選択／配置／開始・No.00070性能／専用ID・対象・自版書出検査・縦横と例外0を確認。084.1の敵数／KING段階／HUD6段階・全素材／画質・単一HTML／既存キーと保存進行を保持。実戦バランスの評価や追加大規模検証・確率シミュレーション・独立監査・サブエージェントなし。実機iPhone／Safari・Google実画面は未確認。

## 通常版の一括保存とPC配布（VER.085／Issue #95）

通常公開URLと既存ゲーム内容・全キャラ定義・正式画像／演出データ／画質は維持。通常版は初回にmanifestで列挙した全1500ファイル・101,779,158 bytesを一括保存し、画像は使用時にだけ読む。index.htmlは10,941 bytes。PC版は同一ソースの全素材内包HTML104,465,128 bytesをGitHub Releasesのv0.0.86.1へ別配布し、Gitや通常初回保存へ含めない。全件整合後はHOME・探索／必殺・図鑑／育成・ショップ／召喚・未閲覧／未所持画像と演出を通信なしで利用できる。

起動用Service WorkerとCacheStorage／IndexedDBは本作パスだけに限定。ファイル名と一覧のSHA256／サイズを検証し、成功分だけ保存量／総量／%へ反映する。4件ずつ取得・検証し全画像のdecodeはしない。失敗・途中終了・容量不足では正常分を残し、不足・破損だけ再試行する。空き容量は総量×1.2＋20MiBを案内し、圏外未完了なら接続が必要なことを表示する。完全なactiveを候補保存中も保持し、全件再確認後にIDBの一取引で版を切り替える。古いタブの完了で新しい版を巻き戻さず、失敗時は健康な保存済み版を起動する。ゲーム中の強制更新は行わない。

ゲームファイルとプレイヤーの保存は別管理。素材準備はlocalStorageを読書きせず、旧保存キーsekasoko-piece.save.v1の原本・新保存キーsekasoko-piece.save.v096・schema1、所有／Lv／EXP／覚醒／HP／ゲージ／進行／確定結果・設定・バックアップ記録を維持する。ゲームの既存resumeSavedGame084が中断先を優先し再抽選・再消費・再報酬をしない。085までの対応旧版と自版のバックアップを読み、未来版は拒否する。素材修復は失われたプレイ記録の復元ではなく、記録消失時は既存の手動バックアップ復元を利用する。

metadataが遅い／圏外の場合は健康な保存済み版を待たせず起動する。086は新版を確認できた起動時だけ追加容量と「更新する／あとで」を表示し、同意前に更新本体・差分を取得しない。未完了候補も次回の再選択を待ち、旧版を維持する。参照元はsrc/boot.html・src/boot.js・src/offline-worker.js、配布準備はscripts/package_site.py、PC配布は検証済みタグからportable-release.ymlで生成する。全過去タグ・素材公開用パスを保持する。

### VER.085の検証と公開

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50613563572（検証コードda20b442a9b3b83e6503a59138ab3071e5c3ef22）。Chromiumで通常版初回1355件の全保存、084.2の中断戦闘／HP／ゲージ／設定とバックアップ往復、完全終了→オフライン再起動、未閲覧／未所持の5体20画像decode、実必殺Art→Attackのオフライン発動・1行動、図鑑・ショップ・召喚と実召喚演出、破損／不足の修復、取得中断→取得済み再利用、容量不足案内／再試行と元セーブ完全維持、候補取得失敗の正常旧版維持を確認。PC版は実HTMLパーサで起動し外部素材要求0、全復元内容・ヘッダー／ローダーが同じソースと一致。既存必須CI engine73／UI25／responsive32・oracle／inventoryと生成整合性、verify／package_site／deploy全成功。追加CIケース・大規模検証・戦闘sim・独立監査・agentsなし。実機iPhone Safari／ホーム画面の機内モード起動は未確認。PC file://はクラウドブラウザ管理ポリシーERR_BLOCKED_BY_ADMINISTRATORのため直接起動未確認、同一バイトのHTTP実起動と全依存内包を確認。 公開通常版index／manifest／swと全1355依存のサイズ／SHA256一致、公開通常版起動、PC Releaseダウンロード一致を確認。PC配布：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.85/sekasoko_piece_ver085.html 。iPhone本人確認はオンライン全保存→完全終了→機内モード→ホーム画面再起動。

## 任意差分更新と黄金起動画面（VER.086／Issue #96）

健康な保存済み版がある起動時にだけ新版metadataを確認し、現在の版→更新後の版と、全候補ファイルの検証から算出した実際の追加取得量を表示する。必要容量と端末の空き容量目安を区別し、PC版は含めない。「更新する」まで新版本体／差分の取得も切替も行わず、「あとで」はそのまま保存済み版へ戻る。同じ起動中は再案内せず、次回起動で再確認する。遅い／失敗した応答は既存版の起動を塞がず、プレイ開始後に更新画面を差し込まない。戦闘中の強制再読込なし。

同意後は085のCacheStorage・内容SHA256／サイズ一覧と原子的切替を共用し、同一内容は版をまたいで再利用する。変更・追加・欠損・破損だけ取得し、失敗しても健康な旧版を維持する。取得済み候補は次回の同意後に再検証して再利用し、未完了の候補を勝手に適用しない。085完成版から086への正常差分は起動HTML10,928＋本体1,269,993＝1,280,921 bytes／2ファイル、画像・演出等1353ファイルは同じバイト列を再利用。部分取得済みなら案内容量もその分だけ減らす。古い本体／起動HTMLは小さなweb-history/v0.0.85として配布し、延期した旧版の不足修復先も維持する。

起動画面は黒背景・既存の黄金紋章（採用済みホーム画面アイコンと同じPNG）・現行正式タイトル『お気に入りの彼女と、世界の底へ。』・金ゲージ。量未確定では割合を出さず、確認／初回保存／更新／修復を区別する。保存中は実際に検証・保存済みの量／総量／%を表示し、失敗を成功扱いにしない。完了後に演出用の待機やタップを加えず、.24秒の表示フェードだけで即操作可能にする。低減動作ではフェードを省き、恒久的な変形／透過を残さない。通常はHOME、既存の中断配置・探索／戦闘・確定結果・読込エラー保護は従来の復帰先へ直接進む。小縦／横とセーフエリアを考慮する。

PC版は同じ正式素材・ソースのVER.086単一HTMLを別生成し、同じ黄金起動画面で復元して外部通信・更新確認を起動条件にしない。バックアップ版0.0.86／VER086ファイル名、旧085受入・未来版拒否、ホーム画面追加名VER.086へ更新。所有／成長／編成／探索／WD／召喚／店舗／確定結果・設定・保存キーschema1は保持。新キャラ追加や戦闘性能・画像の変更なし。

### VER.086の検証と公開

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50615792127（検証コード8825fccd5b9fee87b7f07b6d981167d0934fe434）。実際の085完成保存プロファイルから、遅いmetadataでも旧版開始／遅延応答で割込なし、延期して085の同じ中断戦闘・セーブで再開、次回案内と同意更新を確認。選択前の新版2ファイル取得0・元セーブ不変、初回追加1,280,921 bytesを正確に案内。更新失敗で旧版維持、完全終了後も再選択を待ち、取得済み起動ページを再利用して残り1,269,993 bytes／本体1件だけ実取得。変更なし1353ファイルの再取得0、新旧の一式切替と中断HP／ゲージ／ターン／WD／召喚店舗確定結果・設定／バックアップ記録の保持、更新後完全終了→オフライン再起動、086初回全件保存と更新なし起動を確認。320×568／568×320／844×390で正式タイトル・黄金紋章・容量／両ボタンの収まりと44px操作領域を確認。自版／085バックアップ受入と未来版拒否を確認。PC全素材内包HTMLの実パーサ起動・外部要求0とソース全復元／ローダー一致を確認。必須CIは既存engine73／UI25／responsive32・oracle／inventoryと生成整合性を同規模で通過、verify／package_site／deploy全成功。追加CIケース・大規模検証・戦闘sim・独立監査・agentsなし。iPhone実機Safari／ホーム画面の機内モード再起動、PC file://直接起動（クラウドブラウザ管理ポリシーにより禁止）、Google実画面は未確認。 公開通常版の起動ファイル一致と全1355ファイル整合・実起動、PC Releaseダウンロードの完全一致を確認。通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ 、PC https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.86/sekasoko_piece_ver086.html 。iPhone本人確認はオンライン全保存（更新時は同意）→完全終了→機内モード→ホーム画面から再起動。

## 初期F4体と所有EXPの移行（VER.086.1／Issue #97）（旧探索の互換仕様。現行性能は冒頭参照）

騎士No.00016／弓兵No.00017を初期付与に限らず全体でD→Fへ変更。92/4/2/1・64/3/1/3、既存技／特性／属性／画像／ID・成長式は不変。共通Growth.ranksから必要EXP、敵・KING候補、獲得率、新規召喚／商品、図鑑・育成／覚醒／合成・表示／AIへ反映する。F82／D49以外の内訳・ランク別ウェイト・敵数は変更しない。ハムスター60/3/3/1、岩ころ100/1/1/1はFのまま。Rank1は味方上限3・敵2、Rank5／10は次の新規探索から上限4／5を維持する。

旧所有の2種は旧D累積EXP=300×Lv×(Lv−1)/2＋繰越を一度だけF（次Lv=100×現在Lv）のLv／繰越へ換算する。Lv2 EXP0→Lv3 EXP0。starterRankRulesVersion=861と個体rankRulesVersion=861で新規／移行済みを識別し、同一所有IDの盤上／駒台・関連結果表現にも同期する。所有と探索を同じ保存へ確定。覚醒・継承・ロック／お気に入り・IDを保ち、生存HPには最大HP増分だけ加え、HP0・出撃不可は復活しない。生成済みの非所有敵・敵KINGの階層Lvは換算しない。旧バックアップにも同じ移行を適用し、繰返し読込や復元で二重換算しない。

旧召喚の確定Dランク記録は騎士・弓兵に限り互換受入し、結果・WD・天井・受取を保持する。旧店舗の陳列・取り置き・確定価格・割引・在庫・購入も引き直さず、新規商品だけFの共通候補へ従う。他の不正データ・未来版拒否と元保存保護は維持。自版0.0.86.1と旧086までの対応版バックアップ、VER086_1ファイル名、ホーム画面名を更新する。

通常版の全件保存／任意更新／オフラインと同一素材のPC単一HTMLを維持。パッチ込み表示VER.086.1、PCファイルsekasoko_piece_ver086_1.html。新しい順序値は基本番号×1000＋パッチ番号（086.1=86001、087=87000）とし、旧086の順序86より大きく、後続版とも単調増加する。旧保存済み版の同意延期と修復用の小さな086本体／起動ページ、全過去タグを保持する。086からの追加取得は変更2ファイル1,286,063 bytes、画像・演出等1353件は再利用する。

### VER.086.1の検証と公開

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50620273430（検証コードd0e77c6d1e700e63b60f108c807dce917a94e0ae）。既存engine73/73、差分で両開始方法と同種／NAMED制限、Rank1/5/10枠、F82／D49ほか不変、通常4所有・初期2編成・出撃前の入替・空ストック、図鑑80WD未受取を確認。実086エンジンで作った旧セーブ／バックアップからD Lv2 EXP0→F Lv3 EXP0、同一所有IDの盤上／駒台コピー、最大HP増分だけのHP調整と死亡0／不可維持、覚醒／継承・生成済み敵KING Lv6不変、旧D召喚結果・取り置き価格800／WD4800／天井を保持。繰返し読込・自版／旧版書出復元で再換算なし、将来版／他の不正ランク拒否を確認。Chromiumで両入口・性能閲覧と戻るの保存不変・選び直し、320×568／568×320で全入口44px、通常4体SHOWCASE編成交代と再開・自由選択同種2体の実配置、保存失敗の巻戻し／再試行・二度押しで4体だけを確認。実保存済み086から同意更新で変更2ファイルのみ、戦闘復帰・旧086への巻戻り防止・完全終了後のオフライン再起動を確認。PC HTML実パーサ起動・外部要求0、全復元内容／ヘッダー／ローダーとソース一致を確認。既存必須CI engine73／UI25／responsive32・oracle／inventoryと生成整合性は同規模・全ジョブ成功、追加CIケース・大規模検証・戦闘sim・独立監査・agentsなし。実機iPhone Safari／ホーム画面の機内モード起動、PC file://直接起動（クラウド管理ポリシーで禁止）、Google実画面は未確認。 公開起動ファイルと全1355件の整合・通常版実起動、PC Releaseダウンロード完全一致を確認。PC配布 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.86.1/sekasoko_piece_ver086_1.html 。


## 悪魔30体と魅了・ゲージ連携（VER.087／Issue #98）（旧探索の互換仕様。現行性能は冒頭参照）

086.1完成49310c9を継承。No.00308〜00337／DEM-0024〜0053は全員通常属性、共通支援あり。追加D3／C9／B9／A6／S3。337非王、339展示形態・338所有種類へ接続し、初期選択・通常敵／KING候補・召喚・ショップ・捕獲／獲得抽選・成長／覚醒／合成・編成・図鑑／SHOWCASE／戦闘／保存を既存共通処理で扱う。既存キャラ・重み・敵数・獲得率・成長式・所有ID・確定店舗／召喚記録と、通常F4体／自由2体を維持。新しい付与・補填・再抽選なし。

|No.|種族別No.|名前・実装キー|ランク|HP / ATK / MOV / RNG|必殺技|パッシブ（共通支援を除く）|
|---|---|---|---|---|---|---|
|00308|DEM-0024|蝋印の門番 / `waxSealGatekeeper`|D|94 / 3 / 2 / 1|SKL-00134 門前払い|連帯保証・踏ん張り|
|00309|DEM-0025|欠け角の喧嘩屋 / `chippedHornBrawler`|C|80 / 5 / 3 / 1|SKL-00131 甘い取引|暴君|
|00310|DEM-0026|檻背負いの獄吏 / `cageJailer`|C|100 / 4 / 2 / 1|SKL-00126 夢への招待|返礼のキス・挑発|
|00311|DEM-0027|黒羽の徴税官 / `blackWingTaxCollector`|C|74 / 4 / 3 / 2|SKL-00132 取り立て|魔力感知・飛行|
|00312|DEM-0028|熔鉄の破城魔 / `moltenSiegeDemon`|B|112 / 6 / 1 / 1|SKL-00134 門前払い|大物喰い・重装甲|
|00313|DEM-0029|亡国の旗手 / `fallenStandardBearer`|B|88 / 5 / 2 / 3|SKL-00133 魔王の勅令|連帯保証・鼓舞|
|00314|DEM-0030|赤銅の決闘鬼 / `copperDuelist`|B|82 / 6 / 3 / 1|SKL-00131 甘い取引|前借り|
|00315|DEM-0031|鏡獄の看守長 / `mirrorPrisonWarden`|A|118 / 5 / 2 / 2|SKL-00132 取り立て|暴君・鉄壁・威圧|
|00316|DEM-0032|灰翼の執行官 / `ashWingExecutioner`|A|90 / 7 / 3 / 1|SKL-00134 門前払い|魔力感知・飛行|
|00317|DEM-0033|玉座なき魔王 / `thronelessDemonKing`|S|124 / 8 / 2 / 2|SKL-00133 魔王の勅令|暴君・孤高・飛行|
|00318|DEM-0034|仮面の仲買人 / `maskedBroker`|D|62 / 3 / 2 / 3|SKL-00135 魂の交換|連帯保証・早熟|
|00319|DEM-0035|銀貨喰らい / `coinEater`|C|76 / 4 / 3 / 2|SKL-00132 取り立て|大物喰い・下剋上|
|00320|DEM-0036|砂時計の代書人 / `hourglassScrivener`|C|78 / 4 / 2 / 3|SKL-00133 魔王の勅令|前借り・瞑想|
|00321|DEM-0037|薔薇印の契約魔 / `roseContractDemon`|B|86 / 6 / 2 / 3|SKL-00131 甘い取引|魔力感知・早熟|
|00322|DEM-0038|等価の大公 / `equivalentArchduke`|A|98 / 6 / 2 / 3|SKL-00135 魂の交換|前借り・早熟・ブロック|
|00323|DEM-0039|燭台のリリス / `candelabrumLilith`|C|76 / 4 / 2 / 3|SKL-00135 魂の交換|夢喰い・魔性|
|00324|DEM-0040|宵闇のリリス / `twilightLilith`|B|86 / 5 / 2 / 3|SKL-00126 夢への招待|嫉妬・幻惑|
|00325|DEM-0041|水鏡のリリス / `waterMirrorLilith`|B|86 / 5 / 3 / 2|SKL-00129 夢渡り|誘い香・飛行|
|00326|DEM-0042|凍月のリリス / `frozenMoonLilith`|A|86 / 6 / 2 / 3|SKL-00130 夢の終わり|熱視線・魔性・気品|
|00327|DEM-0043|永夜のリリス / `eternalNightLilith`|S|106 / 6 / 2 / 3|SKL-00128 夜の帳|夢喰い・魔性・幻惑|
|00328|DEM-0044|香売りの夢魔 / `dreamPerfumer`|D|66 / 3 / 3 / 1|SKL-00127 真夜中の口づけ|誘い香|
|00329|DEM-0045|月窓の歌姫 / `moonWindowDiva`|C|74 / 4 / 2 / 3|SKL-00128 夜の帳|熱視線・瞑想|
|00330|DEM-0046|夢宿の給仕 / `dreamInnServer`|C|84 / 4 / 2 / 2|SKL-00126 夢への招待|夢喰い・早熟|
|00331|DEM-0047|緋色の踊り子 / `scarletDancer`|C|82 / 4 / 3 / 1|SKL-00129 夢渡り|返礼のキス・魔性|
|00332|DEM-0048|黒薔薇の侍女 / `blackRoseMaid`|B|88 / 5 / 2 / 3|SKL-00127 真夜中の口づけ|嫉妬・魔性|
|00333|DEM-0049|真珠の占い師 / `pearlDiviner`|B|82 / 4 / 2 / 3|SKL-00127 真夜中の口づけ|熱視線・魔性|
|00334|DEM-0050|茨の座長 / `thornRingmaster`|B|96 / 4 / 2 / 2|SKL-00128 夜の帳|返礼のキス・挑発|
|00335|DEM-0051|夢路の怪盗 / `dreamPathThief`|A|84 / 7 / 3 / 2|SKL-00129 夢渡り|嫉妬・魔性・飛行|
|00336|DEM-0052|琥珀の調香師 / `amberPerfumer`|A|92 / 5 / 3 / 2|SKL-00130 夢の終わり|誘い香・魔性|
|00337|DEM-0053|悪夢の花嫁 / `nightmareBride`|S|90 / 5 / 3 / 2|SKL-00130 夢の終わり|大物喰い・魔性・二刀|

### 新パッシブ10種・必殺技10種

敵味方・KING共通。必殺は通常ゲージ5・1行動、通常の支援／二刀を発生させず、夢の終わり以外の攻撃は1Hit。発動直前に対象・距離・着地先・ゲージ差を再検証し、不成立／取消では消費なし。実効ATKは発動時に固定し、既存の回避・軽減・肩代わり・反応・停止・撃破／捕獲・EXPを利用する。

|登録ID・実装キー|名称|条件・対象|採用効果と確定補足|
|---|---|---|---|
|PAS-00116 / `luringScent`|誘い香|自力移動を伴う行動を終えた時|移動先の上下左右にいる敵全員に魅了＋1。 移動元と移動先が異なる時のみ。移動＋通常攻撃は攻撃解決後に判定。強制移動や駒台からの出撃は除く。《おてんば》《待ち伏せ》と同じ自力移動の範囲。移動を伴う必殺も含む。交換・仮移動・取消を除き、支援・反応後の生存者の確定位置で1行動1回。|
|PAS-00117 / `returnKiss`|返礼のキス|敵の通常攻撃で自身のHPが減り、生き残った時|攻撃した敵に魅了＋2。 多段攻撃でも通常攻撃1回につき1度。支援・反撃・必殺は対象外。実受け手が本人の場合。移動後の通常攻撃を含み、全段回避・実損失0・本人が離脱した場合は不発。攻撃者が生存・敵対中の場合のみ。|
|PAS-00118 / `dreamEater`|夢喰い|敵が魅了で自傷した時|自分の必殺ゲージ＋2。 他の味方が付与した魅了でも有効。二刀などのHit数によらず自傷1回につき1度。自傷開始時の陣営で判定。自傷の解決後、戦闘継続中の盤上生存所持者各自に1回。自傷撃破でも付与元・EXP・捕獲の処理は従来通り。|
|PAS-00119 / `hotGaze`|熱視線|魅了された敵への支援攻撃に参加する時|対象の魅了2つにつき支援射程＋1。最大＋3。 元対象の魅了を消費しない。通常攻撃の射程は変化しない。支援候補選出時と参加直前、元対象の現スタックで再計算。《援護》等と加算し《目くらまし》の最終RNG1を優先。既存の支援順と参加禁止を維持。|
|PAS-00120 / `jealousy`|嫉妬|魅了中の敵が自分以外の味方へ通常攻撃した後|その敵が射程内なら、ATK150%で1回反撃。敵軍1ターンに1回。 通常攻撃の開始時点で魅了と元対象を確認。自傷に変わった攻撃は除く。反撃から支援は発生しない。移動後の通常攻撃を含む。被ダメージは条件にしない。攻撃後の生存・敵対・距離・反撃可否を再確認し、所持者ごとに安定ID順。《咆哮》や時間停止で不可。実発動で回数消費、同一通常攻撃で再帰しない。|
|PAS-00121 / `advanceBorrowing`|前借り|戦闘中、初めて自身の必殺技を使った時|技の解決後に自分の必殺ゲージ＋3。代わりに次の自軍ターン終了まで自力移動できない。 ゲージ上限5。強制移動は妨げない。行動自体は可能。本人固有の代償として既存の《足止め》と独立管理し、《浄化》《時の巻き戻し》等の解除効果では解除不可。通常の足止めが同時に付いた場合はそちらだけ解除可能。《変貌》と同じ戦闘内初回管理。ゲージ消費を伴う発動成立で使用済みとし、取消や不成立は数えない。発動ターンを含め移動を制限し、次の自軍ターン終了時に解除。移動後の通常攻撃や転移を含む本人の自力移動・自発交換は制限し、攻撃・支援・他者の強制移動は維持。捕獲・所属変更で一時制限を解除しても同一戦闘の初回使用権は復活しない。|
|PAS-00122 / `magicSense`|魔力感知|敵が必殺技を使い終えた時|自分の必殺ゲージ＋1。 敵の必殺1回につき1度。被弾の有無・対象・Hit数は問わない。成立した敵の必殺解決後に盤上で生存する各所持者へ1回。攻撃なしの技を含み、取消・発動不成立を除く。予告技の後日の自動発射で再加算しない。|
|PAS-00123 / `tyrant`|暴君|自分が通常攻撃する時|通常攻撃の与ダメージ＋100%。代わりにこの攻撃には味方が支援できない。 移動後の通常攻撃も対象。自分が他の味方の支援に参加することはできる。主攻撃の全Hitに2倍。通常攻撃を置換した魅了自傷・支援・反撃・見切・必殺には乗せない。ATK自体は変えない。|
|PAS-00124 / `jointSurety`|連帯保証|上下左右の味方が敵の攻撃でHPを失った時|自分の必殺ゲージ＋1。敵軍1ターンに1回。 実際にHPを失った味方の位置で判定。毒・出血・自傷・自身への被弾は除く。敵軍ターン中、HP減少時点の上下左右で判定。肩代わり・致死Hitも実受け手基準。所持者ごとに多段・複数対象を通じて1回。|
|PAS-00125 / `giantSlayer`|大物喰い|盤上で現在HPが最も高い敵を通常攻撃する時|その通常攻撃の与ダメージ＋50%。 敵陣営の中で比較し、王も含む。同率は全員対象。攻撃開始時の元対象で判定。現在HPの絶対値で比較。移動後の通常攻撃・二刀を含め全Hitへ1.5倍。《下剋上》等の既存与ダメージ倍率と乗算、自傷には乗せない。|
|SKL-00126 / `dreamInvitation`|夢への招待|距離4以内の王以外の敵1体|自分の上下左右の空きマスを1つ選び、敵をそこへ引き寄せて魅了＋2。 進路上の駒を飛び越す。強制移動を防ぐ相手と、移動先がない場合は選択不可。《踏ん張り》有効。敵を選んで着地先を選択。着地後に付与。ダメージなし。|
|SKL-00127 / `midnightKiss`|真夜中の口づけ|上下左右に隣接する敵1体|魅了＋5。直後に自分がその敵から離れる方向へ最大2マス下がる。 ダメージなし。後退は盤外・占有マスの手前で停止。足止め中や後退先がない場合も魅了を付与。魅了付与後、相手と反対の直線上を1マスずつ。実際に動いた場合は自力移動。|
|SKL-00128 / `nightCurtain`|夜の帳|敵がいる縦1列を指定|列内の敵全員に魅了＋2。既に魅了されていた敵には代わりに＋4。 論理盤の縦列。発動時点で1体ずつ判定。新規＋2と既存＋4は重複しない。距離制限なし。空列は指定不可。列の敵は王を含む。|
|SKL-00129 / `dreamWalk`|夢渡り|盤上の魅了中の敵1体。距離制限なし|その敵の上下左右の空きマスを選んで転移し、ATK300%で攻撃。 魅了は維持。足止め中や着地点がない場合は使えない。転移後の攻撃に支援は発生しない。空きマスへの自力移動。経路は無視。着地後に同じ敵へ1Hit。回避されても位置は維持。|
|SKL-00130 / `dreamEnd`|夢の終わり|距離3以内の魅了中の敵1体|魅了を最大5つ消費。消費数と同じ回数、敵自身のATK100%を威力にして攻撃。 消費前の元対象の実効ATKを固定。術者の必殺攻撃として通常の回避・軽減を適用。魅了自傷は発生せず《夢喰い》も発動しない。発動時に一括消費し、残りの付与元・期限を維持。各Hitで肩代わり・反応・生存を確認。中断による返還や別対象への振替なし。|
|SKL-00131 / `sweetDeal`|甘い取引|距離3以内の敵1体|ATK500%で攻撃。元の対象が生き残った場合、その敵の必殺ゲージを最大にする。 攻撃解決後に適用。回避や肩代わりで元対象が無傷でも有効。元対象が撃破・離脱した場合は付与なし。保管ゲージに影響しない。|
|SKL-00132 / `debtCollection`|取り立て|距離3以内の敵1体と、その上下左右にいる敵|各敵の必殺ゲージを1ずつ奪い、奪えた合計を自分に加算。指定した敵だけにATK200%。 ゲージ消費後に吸収し、続けて単体攻撃。ゲージ0の敵からは奪えない。最大5。王も含め各自の通常ゲージだけが対象。周囲の敵は射程外でも含む。奪える数が0でも単体攻撃可。被弾による加算は奪取の後。|
|SKL-00133 / `demonDecree`|魔王の勅令|距離3以内の敵1体|ATK200%で攻撃。対象の上下左右にいる敵側の仲間1体につき倍率＋100ポイント。最大ATK600%。 攻撃直前の元対象の周囲を参照。対象自身は人数に含めない。周囲へのダメージなし。隣の敵王も数える。0～4体で200～600%。肩代わりで再計算しない。|
|SKL-00134 / `gateRejection`|門前払い|上下左右に隣接する敵1体|ATK250%。HPを減らしたら敵を1マス押し出し、空いたマスに自分が踏み込む。 元対象が生存して実際に1マス動いた時のみ踏み込む。王・移動無効・後方が塞がっている場合は攻撃のみ。自身が足止め中なら追わない。元対象が実際にHPを失った場合に限る。《踏ん張り》有効。押し出しは強制移動、踏み込みは自力移動。相手が動かなければ死亡時も踏み込まない。|
|SKL-00135 / `soulExchange`|魂の交換|自身から距離3以内の味方1体と敵1体。自身を除く|選んだ2体の必殺ゲージの現在値を交換する。 両者の通常ゲージのみ。保管分は維持。ゲージが同じ2体は選択不可。どちらも射程内が条件。各対象は盤上生存中の王も可。味方→敵の順で選択。両者の現在値を同時交換してから《追憶》等の別加算。片側だけの更新は不可。|

前借りの初回使用済み・独立期限、嫉妬／連帯保証の実発動時計を個体に保存。通常の足止めと併存しても浄化・時の巻き戻し等で前借りだけ残り、次の自軍完了で解除。捕獲・所属変更では一時制限を消しても初回使用権は戻らない。予測・AIは同じ対象／移動／反応／ゲージ処理を使い、ライブ状態・乱数を変更しない。非攻撃技に偽の攻撃Hitを作らない。

### 正式120素材・表示と公開

正式採用済みPNG原本は非公開で保持。120点を既存規格の透過WebP（quality82・method4、Piece384×384内、Art512×850内、Face512×512内、Attack850×850内）に同率最適化。ゲーム用合計9,375,280 bytes。00321 Piece v02、00323全4点v02、00324 Piece／Art／Face v03・Attack v04、00328〜00331／00333〜00336全4点v03、残りv01。原本の容量／SHA-256／RGBAを照合し、公開サイズ／パス／ハッシュ／可視境界は `docs/VER087_ASSET_MANIFEST.json` に収録。新旧原本・非公開リンクは公開物へ含めない。既存素材・採用アイコン・画質は維持。

全10技を既存Art→Attackと共通FXへ接続。門前払いは打撃／heavy、他9技は魔法／binding、色#d6a1ff。通常1.5秒／高速0.75秒／OFF・タップスキップを維持。論理列・味方→敵のゲージ差ペア・対象→着地先を確定前に選択でき、取消では手番・状態を変えない。縦横の配置・黄金装飾と立ち絵表示は維持。

### VER.087の検証と公開

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50624159448（検証コード42864f8d8cd5547c731598eea4c3192c6ea6d5ec、保存タグv0.0.87）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventory・生成整合性を同規模で通過。差分20項目で337種のランク内訳・30体の性能／割当・20新定義、10技の合法対象／着地／論理列／反応／倍率／ゲージ、全10特性と魅了自傷／支援／反撃、前借りと通常足止めを浄化・巻き戻しで分離、期限・初回履歴の保存と捕獲再出撃／所属変更後の再発防止、AI／予測の状態不変を確認。実際のChromium UIで対象→着地、論理列、味方→敵交換の確定と選択中の行動不変、縦横表示、正式120WebPのデコード、Art→Attackの共通演出とタップスキップを確認。PC同一HTMLの実パーサ起動・外部要求0。大規模検証・追加CIケース・戦闘sim・独立監査・agentsなし。

通常初回1475件／100,147,082 bytes、086.1差分122件／10,708,412 bytes・共通1353件を再利用。公開root3ファイルと全1475件のSHA／容量が生成物と一致。実保存済み086.1から同意更新、プレイ保存の不変・完全終了後のオフライン再起動を確認。ホーム画面名と表示VER.087、バックアップ0.0.87・旧版互換と単調更新を維持。PC115,373,880 bytesの公開Release取得が生成物と一致。配布先：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.87/sekasoko_piece_ver087.html 。実機iPhone Safari／ホーム画面、PC file://直接起動（クラウド管理ポリシーで禁止）、Google実画面は未確認。専用正本の仕様／累積履歴・各マスター／採用表・BL-00125／00126・TASK-00413と更新履歴を同期／読み戻し。


## アルシェテルナ5点調整（VER.087.1／Issue #99）

087完成8f91500／v0.0.87・#98の必須CI／両版公開／正本同期を継承し、TASK-00414の登録完了を照合。No.00070／archeternaだけ、敵味方・敵KING・捕獲後に同じ規則を適用する。

- PAS-00033／BUF-00019：回避成功時の最大HP5%回復を廃止。各被攻撃Hit直前の固有回避はmin(0.7, max(0, 1−現在HP/最大HP))。満HP0%、残HP30%以下70%。回避のATK固定＋1・全敵出血＋1・ゲージ＋1と回避時反撃なしを維持。外部確定回避／無効、非回避時の80%反撃・ATK100%／命中出血＋1は維持。
- SKL-00049：初撃確定・発動時実効ATK100%、各Hitと割込後に毎回独立70%で同じ元対象へ継続、上限なし。回避・0でも継続抽選。通常ゲージ5・1行動、対象・守護・反応／停止・命中出血＋2・支援／二刀なしを維持。
- 必殺そのものによる直接撃破の実受け手ごとに、解除前の最大HP×15/100とbattleStats ATK×50/100をそれぞれfloor。最大HP・現在HPへ前者を各1回、戦闘限定ATKへ後者を加算。最低保証・端数持越しなし。65/5ならHP＋9・ATK＋2、6/1なら0/0。元の残HP不問、外部一時ATK倍率を重複転写しない。
- PAS-00132の専用吸血は敵への致死Hit時、吸収前の本人最大HPと致死Hit直前の既存出血数から別に1回回復。反撃等の敵直接撃破も専用吸血を維持し能力吸収はなし。味方の必殺直接撃破は吸収だけ。出血死は両方なし。加算0でも既存の直接撃破／消滅／探索中の出撃不可を維持。
- 旧既得HP／ATK・回復結果、保存キー・所有ID・育成／進行・抽選／経済記録は遡及換算・再適用しない。新しい発動から新規則を使う。追加HP先消費・終戦／所属変更時解除・次階の本来HP引継ぎは維持。全337非王・正式素材／アイコン／画質・通常F4体／自由2体と087の悪魔30体を維持。

発動確認・状態／技説明も70%と15%／50%へ一致させ、素材・共通演出を変更しない。ホーム画面名／表示VER.087.1・バックアップ0.0.87.1、PCファイルsekasoko_piece_ver087_1.html。旧版受入と未来版拒否・単調差分更新を維持。

### VER.087.1の検証と公開

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50626400889（検証コード47e55d1ad9a48af5ea23ce04ad9b9e169bed5033、保存v0.0.87.1）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventory・生成整合性を同規模で通過、新規CIケースなし。固定条件で満HP0%／残HP30%と未満70%、連続回避時のHP不変とATK／出血／ゲージ加算・反撃なし、乱数0.75の80%反撃成立／70%必殺継続不成立を確認。65/5→9/2、6/1→0/0、守護と元対象2体の個別floor・端数不繰越、敵の別計算専用吸血・味方吸収のみ、出血死／反撃撃破の除外区分、敵KING／捕獲後を確認。更新前の実087コードで作ったHP113/165・旧吸収bonus100/100/8の保存が更新後とバックアップ復元でも不変。通常保存と旧／新版バックアップを受入れ、未来パッチ拒否・再読込で再加算なし。実Chromiumで087.1起動、状態の70%・確認画面の70%／吸収割合、縦横表示と実発動を確認。PC実HTML起動・外部依存0。大規模検証・確率sim・独立監査・agentsなし。

通常初回1475件／100,147,288 bytes、087差分2件／1,333,338 bytes・共通1473件を再利用。公開root3ファイルと全依存ファイルのSHA／容量が生成物と一致し、実保存済み087から同意更新・保存不変・完全終了後オフライン再起動を確認。PC115,373,713 bytesの公開取得が生成物と一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.87.1/sekasoko_piece_ver087_1.html 。実機iPhone Safari／ホーム画面、PC file://直接起動（クラウド管理ポリシーで禁止）、Google実画面は未確認。現行仕様／累積履歴、No00070・PAS33／132・SKL49・BUF19・共通規格／演出／進捗、BL-00161、TASK-00415と各履歴を同期／読み戻し。archive TASK-00414の完了状態は別管理で維持。


## 水棲族3人・共通地形《水域》（VER.088／Issue #100）（旧探索の互換仕様。現行性能は冒頭参照）

087.1完成9fd2bbf／v0.0.87.1・#99完了、TASK-00416および00340〜00346の正式採用・登録完了を照合。No.00338〜00340／AQU-0001〜0003は全員NAMED、Lv1／★1、共通支援あり。非王340、図鑑342形態、所有341種類。通常敵／KING・随伴・捕獲／獲得・自由2体選択・召喚／店舗・育成／覚醒／合成・図鑑／SHOWCASEへ共通接続。通常F4体・既存のランク率／敵数／性能／所有／確定取引を維持し、自動配布なし。

|No.|種族別No.|名前・実装キー|区分・ランク|HP / ATK / MOV / RNG|特性（共通支援以外）|必殺|
|---|---|---|---|---|---|---|
|00338|AQU-0001|碧海の巫女 ミナリア / `minaria`|天・S|96 / 5 / 2 / 3|湧き水・海の祝福・早熟・瞑想|SKL-00136 生命の潮|
|00339|AQU-0002|深海の探求者 ネレイス / `nereis`|地・A|84 / 6 / 2 / 3|浸食・深海の檻・援護|SKL-00137 ディーププレッシャー|
|00340|AQU-0003|遊泳の旅人 ルルカ / `luluka`|人・B|72 / 4 / 4 / 2|アクアステップ・泡のヴェール・早熟|SKL-00138 トリトンジャーニー|

### TER-00001 水域の所有・期限と共通補正

論理7×5の各マスを通常または一方の陣営所有の水域として、terrain088の座標キーにx／y／side／startsAfter／expiresAtを保存する。付与側の完了時計と発生ターンを除く次の3自軍終了を使い、同マスへの付与は期限更新・敵水域は所有側と期限を置換。古い所有側の時計で新水域を消さない。術者離脱／捕獲／所属変更でも元陣営の地形は期限まで残す。戦闘終了／次階で消去、個体バフ解除では消えない。

自軍水域上の自軍AQU（KING含む）はMOV＋1・ATK割合＋30%。ATKは既存割合補正と加算し、本体位置と実効値参照時点で判定。敵軍水域は全種族MOV－1、最低1・元の0は0。移動起点で歩数を固定し、飛行も同じ、経路・着地で今回の残歩数を変更しない。足止め／前借りの禁止を優先。実移動完了時の水域敷設を後続攻撃・反応の前に反映する。仮移動・取消・外部転移・交換・押し引き・配置／再出撃では自力移動特性を起動しない。

### 6特性・3必殺

|登録ID・実装キー|名称|採用効果・順序|
|---|---|---|
|PAS-00126 / `wellspring`|湧き水|戦闘開始時／自力移動終了時。戦闘開始時と自身の自力移動終了時、自身のマスと上下左右の計5マスを自軍水域に変える。 戦闘開始は配置確定後／自動次戦開始に安定個体ID順で1回。再読込で再発動なし。|
|PAS-00127 / `seaBlessing`|海の祝福|自身が盤上にいる間。自身が盤上にいる間、自軍水域上の味方全員の被攻撃ダメージを30%軽減。自身も対象。同名効果は重複しない。 本人が盤上生存中、王・他種族も含め各Hitの実受け手を参照。同名重複なし、既存割合軽減と加算し上限100%。状態ダメージには無効。|
|PAS-00128 / `erosion`|浸食|通常攻撃・支援攻撃で敵にダメージを与えるたび。通常攻撃・支援攻撃で敵にダメージを与えるたび、その敵の足元を自軍水域に変える。 実HP減少Hitの実受け手マス、致死Hitも残す。通常／移動後の通常攻撃・支援のみ。回避・0・反撃・必殺・状態ダメージ／自傷を除く。|
|PAS-00129 / `deepPrison`|深海の檻|対象が自身から距離3以内かつ自軍水域上にいる間。自身から距離3以内かつ自軍水域上にいる敵は支援攻撃に参加できない。 支援候補と参加直前に本体位置・距離・現所有を再判定。残像で迂回不可、通常／反撃は止めない。|
|PAS-00130 / `aquaStep`|アクアステップ|自力移動終了時。自力移動終了時、移動元と移動先、さらに移動先の上下左右にある空きマスを自軍水域に変える。 移動元と移動先は必ず敷設、隣接はその時点の空きマスだけ。途中マス・隣接占有マスは除く。|
|PAS-00131 / `bubbleVeil`|泡のヴェール|自身が自軍水域上にいる間。自身が自軍水域上にいる間、回避率＋40%。 各Hit前に既存回避と加算し上限100%、回避不可は維持。|
|SKL-00136 / `lifeTide`|生命の潮|縦画面基準で指定した横一列5マスを自軍水域に変え、範囲内の味方全員の毒・出血・魅了を全解除する。 論理x固定・y0〜4の5マス。距離不問・空列可。毒・出血・魅了だけ解除、足止め・前借り／他効果は維持。|
|SKL-00137 / `deepPressure`|ディーププレッシャー|発動確定時に範囲・各元対象とそのマスの地形・術者の実効ATKを固定。発動前の自軍水域・敵軍水域はATK300％、通常マスはATK150％。空きマス・味方の足元を含む範囲全体を自軍水域に変え、範囲内の敵全員に各1Hit。新たに水域になった通常マスは150％のまま。守護等で実受け手が変わっても倍率は元対象のマスを参照。軽減・回避は上書き後の各Hitの実受け手で判定し、回避・無効でも水域は残る。 元対象範囲・各元対象の発動前地形・術者ATKを確定時に固定。範囲全体を自軍水域化してから安定ID順に各1Hit。中心距離3外の隣接敵も対象。新しい水域は150%のまま、守護先で倍率を変えない。軽減／回避は上書き後の実受け手で判定、回避／無効でも水域は残る。|
|SKL-00138 / `tritonJourney`|トリトンジャーニー|盤上の味方1体（王・自身を除く）を、任意の自軍水域の空きマスに転移させる。距離制限なし。転移先で追加行動権は付与しない。 味方→自軍水域の空きマスを順に選択。両方距離不問、王・本人を除く。救出と同じ外部転移で足止め／前借り中も運べるが解除せず、自力移動特性と追加行動権なし。|

必殺は通常ゲージ5・1行動、再充填で再使用可。対象・空き・所有・使用可否を確定直前に再検証し、取消／不成立は無消費。追加支援／二刀なし。実戦・予測・AIは同じ合法対象／Hit／反応／終了を共用。予測／選択は実状態・乱数・保存を変更しない。旧保存の地形欠落は通常マス、保存キー・旧既得加算・アルシェテルナの087.1調整／悪魔30体を維持。

### 正式12素材・操作と公開

3人×Art／Piece／Face／Attack全12点は正式v01の原本名／容量／SHA-256／RGBAを照合して非公開保持。既存規格quality82／method4・等比縮小・透過WebPを使用し、ゲーム用合計1,162,380 bytes。公開パス・寸法・採用版・可視境界・ハッシュはdocs/VER088_ASSET_MANIFEST.json。既存素材／採用アイコン／画質を維持。正式Art→Attackと共通magic／binding・#72dce7、通常1.5秒／高速0.75秒／OFF・スキップ／低減動作を共用。非攻撃技に偽Hitなし。

水面・波紋と青／赤銅の縁、「水・味／敵」で識別。駒・HP・移動／攻撃範囲・操作判定を妨げず、OFFでも表示。選択／詳細で所有側と残り期限を表示。縦横で同じ論理列・十字・転移先を使い、ディーププレッシャーは確定前に各元対象の150%／300%と軽減前威力を表示して取消可能。黄金の王盤と既存の画面配分を維持。ホーム画面名／表示VER.088・バックアップ0.0.88、PCファイルsekasoko_piece_ver088.html。

### VER.088の検証と公開

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50634860441（検証コード04949e2d6b22a8396a0a5648e1b000652ea6ff07、保存v0.0.88）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventory・生成整合性を同規模で通過。差分7項目で配置確定時の開始1回・次の3自軍終了までの期限と保存／復帰、ATK6の通常／自軍水域／敵軍水域で9/18/18と範囲全体上書き、空列の浄化・足止め／前借り維持、アクアステップ起点と外部転移／取消無消費、浸食の致死マス・泡40%回避・海30%軽減、残像を含む本体基準の支援封鎖と所有変更、敵水域の起点MOV／移動禁止優先・予測状態不変と3人／12パスを確認。Chromium実UIで3技の縦横選択・150%／300%確認と取消／確定、地形表示・12素材デコードを確認。PC実HTML起動・外部依存0。大規模sim・追加CIケース・独立監査・agentsなし。

通常初回1487件／101,325,539 bytes、087.1差分14件／2,511,589 bytes。公開root3ファイルと全依存のSHA／容量が生成物と一致。保存済み087.1から同意更新・既存保存不変、完全終了後オフライン再起動を確認。PC116,728,869 bytesの公開Release取得が生成物と一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.88/sekasoko_piece_ver088.html 。専用正本の現行仕様／累積履歴、関連マスター／採用表・BL-00127・TASK-00417と履歴を同期／読み戻し。archive00416は別管理の完了状態を維持。実機iPhone Safari／ホーム画面、PC file://直接起動（クラウド管理ポリシーで禁止）、Google実画面は未確認。


## 探索アイテム13品・メルティアの売場（VER.089／Issue #101）

ITEM_MASTERは13品の価格・効果・対象・説明・予告・公開アイコンの共通定義。店舗ランクを手駒売場と共用し、解放品は累計2／4／6／8／10／12／13品。アイテムの陳列はF3・E4・D5・C6・B7・A8・S9枠。1枠1点で同じ品の重複可。未解放品は表示しない。手駒売場の陳列・取り置き・割引・入れ替え権は維持する。

|ランク|品名|WD|効果|
|---|---|---:|---|
|F|天然水|110|HP15回復|
|F|回復薬|200|HP30回復|
|E|万能薬|150|付与デバフを全解除|
|E|火炎瓶|150|30固定ダメージ|
|D|上級薬|500|HP80回復|
|D|爆発弾|300|80固定ダメージ|
|C|怪力薬|250|この階で実効ATK2倍|
|C|巨人薬|250|この階で現在・最大HP2倍|
|B|特級薬|800|最大HPの50％回復（切り捨て）|
|B|重力玉|500|残HPの40％ダメージ（最低1）|
|A|エリクサー|1500|HP全快|
|A|興奮剤|150|通常必殺ゲージを5にする|
|S|復活薬|2000|前階までに失った所有手駒をHP全快で駒台へ|

### 所持・支給・報酬・中断購入

通常所持items089に配布済み記録と回復薬3個を一度だけ保存。両初期方式・旧データ移行・再読込で増殖しない。新規探索はitemsRun089に支給回復薬1個、既存探索の移行は支給0。支給を先に消費し、未使用支給だけ終了時に消滅。通常・購入・ドロップは探索を跨いで保持。持込・同一ターン／階の使用数上限なし。新規探索だけ中断中購入分を解禁し、購入時以外の再請求なし。

各実勝利の新しい報酬確定で敵KINGの元ランクを保存し、同じ保存トランザクション内で合計3%の1品抽選。F〜A各2品は1.5%ずつ、S復活薬3%、97%なし。通常／ボス・初10F・100F・アイテムKING撃破に適用。店舗未解放でも入手・使用可。各階の確定結果と受取記録を保持し、既に精算済み旧保存・予測・再表示・再開・未踏破階では抽選しない。結果・ログで入手品を表示。

F店は天然水と回復薬を各1点、E～S店は昇格で新たに解放される種類から1枠を保証する。S店は復活薬（2,000 WD）を最低1点保証する。残りはその店で解放済みの全品から各枠独立に均等抽選し、並び順を決める。

初回陳列を保存し、開始階を問わず1階層以上突破した探索の終了時（帰還・途中敗北・100F踏破）に全枠を一度だけ更新する。1F突破後の帰還も対象。0突破・中断再開・再入店・再読込や手駒の入れ替えでは更新しない。昇格時は投資額だけで新ランクの全枠を補充する。

購入は探索外のみ。所持WD不足でも品名・価格・「WD不足」を表示し、購入確定は不可。旧中断購入分のdeferredは同じ探索での使用可能数から除き、支給と新ドロップは別に使える。

### 駒台・対象・効果

生存味方選択時「駒台／強化／覚醒／アイテム／待機」。強化／覚醒の所有資格とは独立。縦は既存下駒台で横、横は既存左駒台で縦スクロール、戻るを固定。選択・対象・予告・確定は同じ駒台、取消と使用後は位置・合法選択を保持。対象選択は駒台または盤上の本人タップ。残数0・対象外・効果なしを灰色／無効化し、数量は実数。支給・使用可・通常所持・次回解禁分を区別。入力不可区間は割り込まない。予告・取消は状態・乱数を変えず、確定直前に再検証し数量と効果を一体保存。保存失敗なら全て巻戻す。1回1個1対象、行動／手番消費なし。

回復・治療・強化は生存盤上味方（KING降臨前後・一時捕獲味方を含む）。回復は現在最大HPまで、満HPは不可、1以上回復できれば可。上級薬95/100→100、特級薬は最大101で50、巨人薬後200で100回復。万能薬は付与デバフ全ての蓄積・残期間（期間挑発・足止め等）を解除。地形・バフ・常時特性・解除不可の前借り代償は維持。

怪力薬は既存ATK加算・割合・威嚇等を計算した最後に2倍。巨人薬は現在／最大HP2倍、同薬重複不可、2薬併用可。既存成長・合体・吸収・盤上動的最大HPと共用。階終了／捕獲で解除し奪還で戻らない。解除は元最大HPへの割合換算切捨て、生存のみ最低1（61/200→30/100、1→1、0の復活なし）。興奮剤は通常ゲージだけ5、満タン不可、ボトルキープ保持。

攻撃3品は距離不問の敵盤上本人（KING可）。回避・軽減・守護無視、無敵・根性有効、無敵0で根性消費なし。重力玉は各使用直前の残HPで再計算し500→300→180、最低1ダメージ。反撃・反射・被弾ゲージなし。駒の撃破者EXP・撃破時特性なし、選択味方を功績に加えず、既存ダメージ関与味方に各50% EXPを同一戦闘同一対象の初回だけ。プレイヤーEXP、通常捕獲・永久獲得抽選・踏破報酬は既存へ接続。継続ダメージや直接消滅と撃破理由を区別。KING0は即決着、以後使用不可。

復活薬は今回探索の前階までに記録された所有非王の喪失階／理由と現在出撃不可を照合。敵に奪われたまま突破も可、今階喪失・消滅・始祖たる所以・自己消費は不可。旧保存の不明履歴を推測しない。元所有ID・Lv・EXP・覚醒を保持し、HP全快で自軍駒台へ1体のみ、不可を解除。固定軍団／ストック／駒台を重複させず、通常再出撃だけ1行動。10F喪失は11Fから対象。

### 正式素材と検証・公開

TASK00418／00419の正式13透過PNG（384×384）と00420／00423の縦横完成見本8点を登録実体／容量／SHAで照合し、原本は非公開保持。①v02・②00423 v01・③④v04、00422条件、00426の既存部品優先条件を反映。追加装飾を新作せず既存売場背景・メルティア・WD・黄金パネル／ボタン／駒台を再利用。13アイコンの等比透過WebP合計424,418bytes、公開パス・採用版・寸法・ハッシュはdocs/VER089_ASSET_MANIFEST.json。完成見本の一枚貼りなし。既存素材／画質・HUD・HOME構成・戦闘性能を維持。通常版／ホーム追加名VER.089・バックアップ0.0.89、PC単一sekasoko_piece_ver089.html。

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50640383076（検証コード30f41aa992055032eb4d5857baa97d39335b633e、保存v0.0.89）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventory・生成一致を同規模で通過。勝利時の予測と確定を区別する既存フィクスチャ期待値だけ更新、新規CIケースなし。差分確認は新規3+支給1／旧保存3一度だけ、持込と中断購入の分離・1050WDでMAX5→残50、回復上限と巨人薬の最大HP200への50%回復・同薬重複不可・実効ATK最終2倍・保管ゲージ維持・行動0、万能薬と解除不可代償、重力500→300→180・無敵0とKING即決着・勝利抽選一度、前階記録のみ復活・同所有ID一意、根性1回・関与25EXPのみ／通常捕獲・被弾ゲージなし、手動バックアップの所持記録保持。実Chromiumの縦横駒台で選択／予告／使用／取消と支給優先・行動0、売場MAX選択／明示購入／次回解禁分を確認。PC実HTMLパーサー起動・外部依存0。大規模sim・独立監査・agentsなし。

通常版初回1500件／101,776,467 bytes、088から差分15件／1,800,137 bytes。公開rootと全依存SHA／容量一致、保存済み088から任意更新・既存項目保持とアイテムだけの追加移行、完全終了後オフライン起動を確認。PC公開Release 117,230,433bytesの取得と同一生成物が一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.89/sekasoko_piece_ver089.html 。専用Docs正本／累積履歴とキャラクターマスター共通規格、制作指示／BL00026、盤面スキン素材規格・Design採用素材の実装状態／公開パス、各履歴を差分同期・読み戻し。atelier00426は別管理、既存部品流用の実装判断を00427へ記録。実機iPhone Safari／ホーム画面、PC file://直接起動（クラウド管理で禁止）、Google実画面は未確認。


## 縦画面HUD補正・主要4能力1行表示（VER.089.1／Issue #102）

089完成30f41aa／v0.0.89・同期5729adc／#101の必須CI・両版公開・正本読戻し完了を継承。戦闘性能・素材・089アイテム・保存キーを維持。

配置／戦闘はそれぞれ同じ選択の補正OFF時の表示可能高・枠・Face・敵駒台・盤面・味方駒台／操作域を基準に算出。iPhoneホーム起動の縦向きは、上端の追加余白を先に確保してHUDを下げ、HUDのフロー行とステータス上部の未使用領域を共用する。共用できた高さだけレイアウトの最小行高を差し引き、ステータス枠高・Face・盤面とマス・両駒台の実寸を維持する。共用分を超える移動は現在のvisualViewport下端（なければinnerHeight）と一度だけの下部安全域・OFF前景下端から得た余白内に限定。既存の上部safe-areaはそのまま一度だけ使い、設定の追加分だけpaddingへ加える。他のiOS端末は従来の前景全体移動を維持。背景全面・主要4能力の太字1行を保持し、同じ条件で移動量は単調非減少。

通常Safari／非iOS／横向きに補正を適用しない。位置はlive DOM矩形で再計算し、タップ座標へ固定値を加えない。回転・選択・配置／戦闘／決着・アイテム予告／取消と復帰で再計算し、二重加算しない。独立した全画面必殺は既存の補正をそのまま使い、戦闘スタックの移動を重ねない。メニュー／ログ／詳細は既存の独立表示を維持。

縦の主要能力はHP現在/最大 → 実効ATK → 現在MOV → 現在RNGの順に横1行で表示。既存のEngine.battleStats／combatInfo／movementRange／normalRangeと現在HPを使い、被弾・回復・強化・アイテム・選択のrenderで更新。値は太字、ラベルと値は一組。利用可能幅と実際の文字幅に応じて間隔・文字寸法を調整し、多桁でも省略・重なり・横スクロールを避ける。Faceと外枠は縮小しない。重複HP概要とATK内訳用の旧段を縦の通常表示から省き、空いた領域を既存パッシブへ渡す。全特性・説明と内部スクロール、詳細のATK内訳を維持。横画面の表示と算出式は維持。

通常版・ホーム追加名VER.089.1、バックアップ0.0.89.1。PCファイルsekasoko_piece_ver089_1.html。URL・アイコン・画質・旧セーブ・通常初回保存／任意差分更新／オフライン起動を維持。

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50642379552（検証コードd89f39cf0def5855be907c98aa482b1c1a95b104、保存v0.0.89.1）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventory・生成一致、追加CIケースなし。変更差分はChromiumのiOSホーム起動条件を模した390×844で同駒OFFと最大設定を比較し、枠／Face／盤面・上下駒台の寸法一致と全体の等量移動を確認。要求50pxに対し実安全余白内13pxへ制限し、設定5は保持。数値太字の4能力1行・幅320の多桁で溢れなし、縦→横→縦で二重加算／タップずれなし、アイテム使用と戻るを確認。PC実HTMLパーサー起動・外部依存0。大規模sim・全画面比較・独立監査・agentsなし。

通常版初回1500件／101,779,158bytes、089から差分2件／1,378,410bytes。公開root／全依存のSHA・容量一致、保存済み089から同意更新・セーブ不変、完全終了後オフライン起動を確認。PC公開Release 117,231,118bytesの取得と同一生成物が一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.89.1/sekasoko_piece_ver089_1.html 。専用Docs現行仕様／累積履歴と共通規格・BL00163／TASK00428、各更新履歴を差分同期・読み戻し。既存の文書書式と累積履歴・セル書式／検証規則／rich／chipを保持。実機iPhoneのぼやけ・Safari／ホーム画面操作感、PC file://直接起動（環境で禁止）、Google実画面は未確認。


## HOME・編成・共通育成画面と種族順（VER.090／Issue #103）

089.1完成d89f39c／v0.0.89.1・同期df2e8b8と#102完了を継承。⑨「所持○体」は追加しない。HOMEは既存背景・ガイド／モーション・黄金枠・探索／SHOWCASE／図鑑／ショップ／召喚／設定を保持し、強化・覚醒・ランクアップ合成の独立3入口を維持し、091で正式円形3画像と縦v03／横v04の6入口配置へ接続。完成見本の貼付なし。縦横で既存ボタンとの重なりを防ぐ。探索開始後は終了までHOME・新たな購入／召喚へ進めず、既に確定した未確認結果だけ復元・確認できる。未確認の終了後HOME合成も中断から結果を再表示し、素材消費／抽選を再実行しない。

縦ショップの投資・入れ替え・アイテム売場は看板娘の顔より上の空きへ配置。同じ座標から描画とタップ域を生成し、既存の立ち絵・モーション・商品棚・S指名・価格／WD・購入導線と横配置を保持する。

HOMEの強化は所有個体選択から共通強化へ、覚醒は実際に★が上がる適格な親だけを対象種類ごとに優先して選択し、共通覚醒へ進む。王は強化のみ。確認・完了・取消で元の選択画面または戦闘へ戻る。帰還・敗北・100Fの結果確認済みHOMEでもその探索状態のまま育成可能。HP回復・復活・探索限定支給は既存の新規探索開始時だけ、Lv／★による既存HP処理は維持。獲得抽選後の階層間はHOMEを経由せず従来の合成入口を使え、戦闘・配置・抽選中の合成は不可。

強化対象・覚醒の親子は既存SHOWCASEの棚・台座・Piece・四隅金枠を使い、縦3列、横の対象一覧6列、横の子一覧3列と固定親で表示。名前・rank・Lv・★・個体ID・個体EXP・最大HP・ATKを保持し、一覧だけスクロールする。出撃切替・長押しは追加しない。覚醒可能な親0体と検索0件を区別し、条件と強化／検索解除の次操作を示す。覚醒画面では残す親を固定し、消費する子との能力を比較。親変更で子選択をリセット。子はLv昇降・★昇降・入手順・種族順、複数選択と再タップ解除、金枠＋チェック、選択中のみ表示。対象は実IDで保持し、並べ替えや絞り込みで別個体へ移さない。下部固定の選択実数・親★前後・継承EXP・解除／自動選択／覚醒確認、確認から戻る時の選択と一覧位置を保持。素材一覧は24件単位で描画。超過警告・最終確認・確定直前の合法性再検証と素材EXP100%継承を維持。

自動選択は手動選択を維持し、親と手動分を含めた★10以内で到達★を最大化。同じ最大値なら低Lv→低★→入手順の優先で選ぶ。手動分だけで★10以上なら追加しない。戦闘中の永久獲得済み・自軍駒台待機ストックを通常控えと同じ条件・優先順位で手動／自動両方に含め、一覧と確認で◆探索ストックと明示。ロック・お気に入り・初期固定軍団・一時捕獲・出撃中ストック等の保護は維持。消費時は所有・駒台・stockIds・戦闘参照から同時に一度退役、保存失敗時は成長と消費を共に戻す。ランクアップ合成の★換算・抽選・自動選択・EXP非継承・ストック禁止は変更しない。

例：親★6＋手動★2、通常控え★1・適格待機★2なら手動分を残して待機★2だけ追加し★10。待機★2がロックなら通常★1を追加し★9。親★9で通常Lv10★1と待機Lv1★1があれば低Lvの待機を選ぶ。取消や選択だけでは消費しない。

SHOWCASE／編成／強化／覚醒／ランクアップ合成／図鑑の6画面へ種族順を追加。種族マスター登録順HUM→GOL→BST→DEM→UND→DRG→DIV→BOV→IDL→PSN→INS→VAM→SHD→TIM→DMI→WRA→GAM→AQU、続いてランク高→駒No.→★多→Lv高→入手順。既存の集約件数・代表個体と素材選択数を維持。未遭遇図鑑は固定順と？？？を維持し、未公開種族／能力をソートへ漏らさない。

通常表示・ホーム追加名VER.091／バックアップ0.0.91、PC単一HTMLはsekasoko_piece_ver091.html。同じ戦闘・性能・正式素材・保存キー／所有／WD／進行・089アイテムを保持。更新前クライアント修復用に088／089／089.1／090／090.1および090.1初回CI版の検証済み起動HTML・ゲームHTML・manifestを保持し、通常版の初回一括保存／任意差分更新／オフライン起動を維持。

必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50646424307（検証コード991c67c1259fa405f9367438bd9e5beec3d43d00、保存v0.0.90）はverify／package_site／deploy全成功。既存engine73／UI25／responsive32・oracle／inventory・生成一致、追加CIケースなし。変更差分は指定の覚醒3例（親6＋手動2＋待機2で10／ロック待機なら通常1で9／親9はLv1待機★1優先）・手動維持と予告不変／同時退役、終了後育成の資格と新規探索／支給なしを確認。Chromium実UI縦横でHOME3入口非重複・共有強化と戻り・SHOWCASEタップ詳細のみ・初出撃前の1タップ交代と独立詳細・探索中HOME無効、戦闘共通覚醒の親子比較／並べ替え／選択中のみ／自動／確認取消／一度消費・行動0、保存失敗時の成長と消費の巻戻しを確認。終了後HOME育成・旧購入結果の一度確認後復帰と購入／召喚停止、未遭遇図鑑の固定順、終了後HOME合成の保存済み未確認結果再開→HOME復帰→再読込で再消費／再抽選なしを確認。PC実HTML起動・外部依存0。大規模sim・独立監査・agentsなし。

通常版初回1500件／101,798,559bytes、089.1から差分2件／1,397,811bytes。公開rootと全依存のSHA／容量一致、保存済み089.1から同意更新・セーブ不変、完全終了後オフライン起動を確認。PC公開Release 117,237,190bytesの取得と同一生成物が一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.90/sekasoko_piece_ver090.html 。専用Docs現行仕様／累積履歴と共通規格、BL00162／TASK00429、各更新履歴を差分同期・読み戻し。既存の書式・検証規則・rich／chip・累積履歴を保持。実機iPhone Safari／ホーム画面と操作感、PC file://直接起動（環境で禁止）、Google実画面は未確認。


## 全画面の縦位置補正・Lv.10と実余白（VER.090.1／Issue #104）

端末の共通設定はOFF→1〜10→OFF（10 CSS px刻み、要求最大100px）。iPhoneで補正キーが存在しない場合だけ初期Lv.3にし、新規／更新とも同じ。明示0・旧offはOFF、旧onは2、保存済み1〜10を優先し、破損値・空文字・読取不能はOFFで起動継続。初期値の決定で既存キーを書き換えず、手動変更は同じキーへ保存。保存不能でも今回の適用と起動を継続する。独立起動／初回保存／任意更新／本編／PCに同じheadモジュールを使う。通常Safari・横向き・非iOSには位置補正を適用せず、iPhone以外の未設定初期値は従来OFF。

HOMEは既存の背景・shade／veilを全面に保持し、前景のキャラ・文字・キャンバス・ボタンを一組で移動。ショップ／召喚／図鑑／報酬の共通RoyalUIは背景専用キャンバスを分け、既存の拡縮・縦横比と前景／DOM操作の位置関係を維持。通常ダイアログ（独立全高SHOWCASE・軍団編成・その詳細を除く）はOFF上端を基準にスクロール領域の高さだけ調整し、文字・キャラ・ボタンを縮小せず戻る／決定へ到達可能。画面切替・開閉・回転・viewport変更・再表示で再計算し、入力座標への固定加算や購入／抽選／報酬の再処理は行わない。

必殺はhero両絵・caption・スキップ表示を一度だけ共通移動し、背景／flash／盤上エフェクトは全面／live盤面位置を維持。捕獲飛行・捕獲通知の盤面アンカー、駒内ダメージ／パッシブは既に補正された盤面／駒台矩形へ追従するため再加算しない。通常通知・王立書庫の入手通知・メニュー／ログは独立前景として扱う。装飾・キャラ素材・戦闘／性能・所有／経験／WD・探索保存は変更しない。

ChromiumでiOSホーム縦向きを模した同一戦闘状態のCSS px比較：390×932はOFF／Lv.5／Lv.10＝0／13／13、320×568も0／13／13。OFF前景下端918.9967／554.9967、visualViewport下端932／568、安全域0（模擬環境）、黄金枠下端を守る実余白は各13.0033。Lv.1は10、Lv.6も13で単調非減少。縦長でも戦闘レイアウトが高さを使うため最大要求100まで移せず、盤面・Face・枠を縮めていない。画像pxをCSS pxへ換算・固定しない。余白が十分な起動390×932と育成390×844はLv.10で実100。390×844のHOMEは48、ショップ17、召喚32、320×568の必殺は12へ制限し下端を保持。機種固有値ではなく現在の矩形から求める。上部のぼやけが残る可能性・これら固定画面の移動上限は実機確認が必要。

検証コード68012284c26fb0abc750541fc1ef18c09bc277bc、保存タグv0.0.90.1。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50732522896 はverify／package_site／deploy全成功。engine73／UI25／responsive32とoracle／inventory・生成整合性、追加CIケースなし。変更差分の起動・HOME／ショップ／召喚・新規育成／詳細／設定・メニュー／戦闘／必殺、Lv0/1/5/6/10・設定即時反映／10再起動・OFF復帰／P-L-P／通常Safari不適用・下端操作／駒選択／演出スキップ・保存不変をChromiumで確認。390×844のHOME／ショップ／育成の表示を確認。大規模sim・独立監査・agentsなし。通常公開rootと全1500依存101,817,520bytesのSHA／容量一致、保存済み090から任意差分更新・セーブ不変・完全終了後オフライン起動。PC実パーサ起動と外部依存0、公開取得117,249,369bytesのSHA／生成物一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.90.1/sekasoko_piece_ver090_1.html。専用Docs現行仕様／累積履歴と共通規格、BL-00164／TASK-00430、各履歴を差分同期・読戻し。既存の書式／検証規則／rich／chip／累積履歴を保持。iPhone実機Safari／ホーム画面のぼやけとsafe-area／操作感、PC file://直接起動（環境で禁止）、Google実画面は未確認。


## アイテム売場の表示と決済（VER.100／Issue #117）

正式見本v01に合わせ、既存の店舗・メルティア・WD・枠と正式13品のWebPを共用する。1ページ3段の棚を購入前後で動かさず、各段の選択枠内に商品・値札・操作範囲を収める。横は右側の一覧とも連動し、空き段を購入できない。

基準は縦390×844／横844×390のCSS px。縦は中心x272、上端y228＋94×段番号、幅156×高さ90。横は中心x393、上端y117＋58×段番号、幅135×高さ56。段番号は0～2。棚・横の一覧・詳細・購入確認は同じ枠IDを参照し、同品が複数あっても購入した枠だけを売り切れにする。

購入確認は縦［13,526,364,288］／横［469,77,364,288］。上・中・下段と商品名、画像、1個、効果、所持数、価格と購入前後の残高を表示する。取消・購入を下部に固定し、まとめ買いと数量変更は廃止。

縮小時はアイテム売場の倍率を最低44/46に保ち、小画面では売場内のスクロールで全操作に到達できる。描画と操作は同じ原点・倍率を使う。回転はページ・選択枠・確認状態を保持して再描画する。

確認中は背後の棚・一覧・ページ・売場切替・HOMEを操作できない。取消では購入しない。明示確定時だけItems.buyで枠ID・在庫・残高・所持数などを再確認し、WD・所持数・shop081の陳列と売り切れを一括保存する。確認後の連打や古い描画からの再決済を拒否し、保存失敗は変更前へ戻す。

通常表示・ホーム追加名VER.102、バックアップ0.0.102（形式は維持し、VER.101を含む従来対応版を読み込める）、PC単一HTMLはsekasoko_piece_ver102.html。旧090.1と090.3初回CI版、101を含む過去版の起動／ゲーム／manifestを修復用に保持し、通常の初回一括保存・任意差分更新・旧セーブ互換・オフライン起動を維持する。VER.101の差し替え前の画像11点は過去版の修復用に限り保持する。現行の画像パス、更新対象、PC版には採用済みの新版を使う。

検証コード06631e36b18895eb7ad44811d9f36c9a0c13d5bb、保存v0.0.90.2。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50758030943 はverify／package_site／deploy全成功。engine73／UI25／responsive32、oracle／inventory・生成整合性、追加CIケースなし。変更差分はChromium模擬iOSホーム・Lv10の縦390×844／横844×390／狭幅320×568で縦棚境界・非重複／横相互選択・未解放／全ロック／ページ先頭／最終空行・回転・短辺44px以上／スクロール到達、多桁、数量5操作・取消／残高不足／0個／連打一重決済を確認。1050WDで回復薬MAX5・1000WD消費・残50、変更／取消で保存不変。PC実HTMLパーサー起動・外部依存0／display-mode経由standalone回転復帰。大規模sim・独立監査・agentsなし。公開rootと全1500依存101,823,634bytesのSHA／容量一致、090.1から任意差分更新・セーブ不変・完全終了後オフライン起動を確認。PC公開取得117,251,205bytesのSHA／生成物一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.90.2/sekasoko_piece_ver090_2.html。専用Docs現行仕様／累積履歴、共通規格、BL-00167／TASK-00437と各履歴を差分同期・読戻し、既存書式／検証規則／rich／chip／累積履歴を保持。iPhone実機Safari／ホーム画面のblur・safe-area・スクロール操作、PC file://直接起動（環境で禁止）、Google実画面は未確認。


## HUD診断ページ・090.2実機追加報告（本編未変更）

利用者のiPhoneホーム画面起動・縦向きでは、VER.090.2のLv.10でも戦闘HUD上部のぼやけが継続し、下端制限による頭打ちを実機確認。ぼやけの根本原因は未確定で、既存のSafari直接起動・横向き・別端末では正常という報告と区別する。下端制限が要求量を適用できない原因であることと、iOSでのぼやけ自体の原因を同一視しない。

独立した診断URLは https://aespawinter0620-boop.github.io/sekasoko-piece/diagnostics/hud/ 。通常版のゲーム、index／manifest／worker・1500件の差分更新対象・PC保存版・画像・セーブ形式は変更しない。別入口の4ファイルだけを公開し、診断にはオンラインが必要。最初に本作の指定セーブ／UI設定だけをメモリへ複製し、ゲーム実行前にlocalStorageを分離する。失敗時は起動しない。診断の進行・設定は通常版へ書き戻さず、他作品の保存を読まない。通常アイコンを削除せず、診断用は別の名前で区別する。

上端／中央には同一文字・同一CSSで14pxと9pxの比較文字を表示し、独立比較層の変換・影・filter・backdrop-filterは使わない。これはゲーム文字の装飾を調整する修正ではない。独立文字と実HUDの差、上端と中央の差を実機で切り分ける。診断値コピーはviewport・DPR／UA・HUD祖先の描画スタイル・矩形／補正量だけで、セーブ／所有／所持／ログを含めず自動送信しない。

現行方式は通常版と同じ下端制限を表示。上端先行確保はiOSホーム起動・縦向き・戦闘画面限定の試験で、OFF時の寸法を保った戦闘表示を、上部領域を先に除いたスクロール枠へ入れる。既存補正は診断内だけOFFにして二重適用を防止。要求量、現行の移動、先に確保した配置量、現在の画面上のHUD差分と表示／範囲外、スクロール量と寸法を分ける。スクロール後も実移動100pxのままと誤表示しない。回転で再計算し、現行方式へ戻せる。

Chromium模擬iOSの同一選択状態・390×932／320×568では、現行Lv10実13px、先行確保100pxで初期HUD差分100px。ステータス枠・表示中の顔・盤面・敵味方駒台の幅と高さは0.5 CSS px未満の差。下端まで100pxスクロールするとHUD差分0pxで上部の枠外になり、現行へ戻すと13px。縦→横→縦・同一文字のCSS一致・通常セーブと設定の不変を確認。実機WebKitのぼやけ解消を確認した結果ではない。

本編へ採用する場合は、同じ寸法のまま100px上端余白を追加するため、約13pxの余白条件で約87pxが下端からはみ出し、戦闘全体の一画面同時表示が失われる。スクロール中はHUD／ステータスが画面外になり、盤面位置の固定も同一スクロール位置での固定へ変わる。常時HUDが必要なら固定HUDとスクロール内容の分離、配置ドラッグとスクロールの使い分け、独立演出・捕獲・メニュー／ログの追従が別途必要。必要な上端安全領域の高さ、実機ぼやけ解消とこれら操作は未確認。本編へのスクロール導入・新しいゲーム版の採番は未実施。影響全文はリポジトリのdocs/HUD_INVESTIGATION_0902.mdに記録する。

診断ページコード9a11fafe33be42a28120ae1a20a55ead3d7cd88f、保存タグhud-diagnostic-0902.1。本編VER.090.2／v0.0.90.2は維持。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50774854752 はverify／package_site／deploy全成功、engine73／UI25／responsive32とoracle／inventory・生成整合性、追加CIケースなし。通常版公開rootと1500依存・既存保存済み版の終了後オフライン起動を確認し、通常index／manifest／workerとゲーム／PC生成元の差分なし。診断4ファイルは公開内容と一致し、公開URLでの起動・現行13px／先行確保100px・通常セーブ／設定不変をChromium模擬iOS条件で確認。専用の現行仕様／累積履歴・共通規格とBL-00164／TASK-00430への追記を差分同期・読戻し、従来の完了状態・本編の版表示・書式／検証規則／rich／chip・累積履歴を保持。新たな正式ゲーム版の採番・本編へのスクロール導入・PC版再配布は行わない。iPhone実機でのぼやけ解消・必要な安全領域高・スクロールと配置／演出の両立、Google実画面は未確認。


## iPhone縦画面・上端先行確保と初期Lv.3（VER.090.3／Issue #106）

090.2完成06631e3／v0.0.90.2と診断追加23b9053を継承。BL-00169／TASK-00446。未設定と明示OFFを区別し、設定説明を更新。iPhoneホーム縦向きの配置・戦闘では毎回その状態のOFFレイアウトを同期計測してから追加上端を確保する。HUD行高＋既存gap、Faceとの隙間、主要能力の可視下端を上限に共用量を求め、既存見出しと本文だけをその範囲内で下げる。上端確保後の短い高さから盤面を再縮小せず、OFFの高さで盤面／マス／駒台を計算。枠・Face・盤面・駒台の寸法と下端操作を保持し、全体スクロール・一時セーブ・診断パネルは本編へ追加しない。

要求量と実移動・不足量・共用量・OFF前景下端・表示下端・安全域・制限理由はbattle-layoutのdata-hud-*属性で読取可能。表示パネルやゲーム保存へ追加しない。保存設定は不足時も維持。実描画／タップ・配置ドラッグの矩形は同じDOMレイアウトで移動し、捕獲と盤上演出はlive矩形に追従、独立必殺／通知／メニューは共通補正を一度だけ適用する。回転・復帰・画面切替で設定を累積せず進行処理を再実行しない。HOME・ショップ・召喚等の背景分離、独立前景と操作の同期、通常ダイアログ内のスクロール、090.2の44px購入判定を保持する。

Chromiumによる模擬CSS px比較（iPhone実測ではない）。上部47／下部34は検証用CSSの安全域、製品コードへ機種値を固定しない。各行は同一選択の配置／戦闘それぞれのOFF寸法を基準とする。

|表示領域・検証安全域|配置 Lv3／Lv10 実移動|戦闘 Lv3／Lv10 実移動|Lv3不足 配置／戦闘|
|---|---|---|---|
|390×932・上47／下34|17／17px|30／37px|13／0px|
|393×894・上47／下34|11／11px|30／30px|19／0px|
|320×568・安全域0|13／13px|20／20px|17／10px|

すべて枠高・Face・盤面／セル・両駒台の幅／高さはOFF差0.15 CSS px未満、主要4能力は1行・スクロール不要、下端安全域内、文書全体スクロール0を確認。全30px／100pxを満たさない条件では、FaceとHUDの非重複、主要能力の可視領域、下端安全域の同時制約が理由。最小の次案は配置画面のHUDをステータス右列へ組み込み、見出し／詳細操作を再配置して不足分を回収する追加設計。寸法緩和・下端見切れ・安全域無視・戦闘全体スクロールは採用しない。実機で全30pxを得た診断スクロール版と同じ結果とは扱わない。

未設定／0／off／on／1／10／破損／空文字、読取・保存不可、再読込、通常Safari・iPad・Android、Lv3／10と縦横復帰、配置／戦闘の進行不変・メニュータップを確認。390×932・安全域0のHOME／アイテム売場／召喚は要求30に実30、購入確認は操作短辺44px以上・取消で従来経路へ戻る。PC実HTML起動と外部依存0。Safari・横向きと他端末の従来描画、正式素材・戦闘／キャラ性能・セーブ形式を維持。

検証コード786d22f3b30711af168757287e763ded719d4d69、注釈付き保存タグv0.0.90.3。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50806919088 のverify／package_site／deploy全成功（engine73／UI25／responsive32、oracle／inventory・生成整合性）。追加CIケース・大規模sim・独立監査・agentsなし。変更箇所は上記Chromium模擬確認、補正後の配置先タップと下端の戦闘開始、PC実HTML起動・外部依存0。配置は従来の選択→配置先タップを維持し、新たなドラッグ操作は追加しない。公開rootと全1500依存101,828,431bytesのSHA／容量一致、保存済み090.2から任意差分更新・セーブ不変・完全終了後オフライン起動。PC公開取得117,254,794bytesが同一生成物と一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.90.3/sekasoko_piece_ver090_3.html。旧090.2正式版の起動／ゲーム／manifestを修復用に保持。専用Docs現行仕様／累積履歴、共通規格、BL-00169／TASK-00446と各履歴を差分同期・読戻し、既存書式／検証規則／rich／chip／累積履歴を保持。iPhone実機のぼやけ解消・各端末の安全域と補正量・操作感、PC file://直接起動（環境で禁止）、Google実画面は未確認。


## HOMEガイド7名・育成円形3種・看板姉妹6演出（VER.091／Issue #107）

090.3完成786d22f／v0.0.90.3・正本同期9aedb4c／#106完了を継承。BL-00165・00166・00168／TASK-00448。00436配置・切替v01、00442縦v03／横v04、00443姉妹本編v01、00444 HOME本編v02、00445円形3種v01と正式Art6点の登録・容量／SHAを照合。原画9点は私有の作業保管に保持し、ゲーム用9WebPは元のRGBAと全画素一致するlossless・exact変換で計4,085,392bytes。公開パス・寸法・SHAはdocs/VER091_ASSET_MANIFEST.json。確認HTML／動画・比較画面・原本ZIP・非公開リンクは公開しない。原画・既存Piece／Art／Face・アイコン図柄とキャラクター性能を変更しない。

ガイドは《旅路の記録官》セオドール、《帰還を待つ侍女》コレット、《星図の案内人》リュカ、《窓辺の灯守》ノエラ、《夜番の監督官》ヴィオラ、《夜食係》ミエル、《始祖の吸血姫》アルシェテルナ。初期はセオドール、保存済み有効IDを復元する。変更画面は縦で(12,500)366×294、横で(386,17)430×356。7候補を4＋3に並べ、背後のHOMEボタンをinert化、決定／取消とキーボード操作を同じUIに接続。取消・プレビューで端末キーやゲーム保存を変更せず、決定時だけガイドキーを書き、保存不能時は今回の適用を通知する。

6名の原画は1024×1536・ミエルのみArt v02、他はv01。P／Lの各(中心X,上端Y,高さ)はセオドール(130,67,776)／(176,52,500)、コレット(139,69,764)／(171,52,536)、リュカ(112,67,764)／(166,54,416)、ノエラ(181,70,840)／(183,51,620)、ヴィオラ(177,69,856)／(185,53,629)、ミエル(115,69,837)／(162,54,551)。ヴィオラの縦左10pxはv02座標に反映済みで再加算しない。リュカの縦プレビューだけ名前帯を右寄せ。既存アルシェテルナは従来の9層／待機／タップを継続し、新6名のモジュールで上書きしない。

新6名は正式HomeMotion444を独立名前空間でそのまま使用。HOMEの単調時計を共有し、待機4.8秒周期・固有2.4秒・タップ1.2秒。最初の固有はHOME開始2.6秒後、以後8.4秒間隔で待機中のみ要求し、タップを優先。セオドールは掌と白騎士を等倍移動し胸／肩を拡大しない。コレットは大小2客、リュカは文字盤と針、ノエラはランタン内の灯、ヴィオラは銀皿と欠けたサブレ、ミエルは手にサブレのないArtを維持。ヴィオラは固有開始1.225秒でwipedを確定し、待機・タップ・候補サムネイル・交代・取消・背景／向き変更を同じHOME訪問の履歴に接続。HOME離脱後に開き直す時だけ清掃状態を初期化する。設定などのダイアログを閉じるだけでは初期化しない。

切替・取消・回転・非表示・離脱は旧描画ループを停止／再配置し、重複演技を残さない。背景4種は別キーのまま。低減動作・読込中・再生不能は静止Artへ戻し、操作を止めない。人物とボタンは共通HOME変換・共通HUD前景補正を一度だけ受け、モーション側の補正levelは0。090.3の未設定Lv.3・保存済みOFF／Lv.1〜10・上端先行確保と下端制限を維持する。

育成入口は強化・覚醒・ランクアップの順。正式288角PNGの円径208を基準に、円径46 CSS pxへ全体288×46/208＝63.6923角で等比表示し、トリミング／反転／追加円枠なし。文字と通知は別描画。縦390×844は育成中心x273、既存3種x344、y454／541／628、判定68×83。横844×390は図鑑／ショップ／召喚を上段y120、育成を下段y209、中心x565／666／767、判定98×83。既存3種も同じ円径46、文字14基準。透明判定部分を含め全6入口をガイドタップより優先。図鑑の未受取札・探索／SHOWCASE・育成条件と探索中のHOME／購入制限を維持する。

看板姉妹は正式SisterMotion443を独立名前空間で使用し、既存SisterMotion080・00387／00393の購入／召喚演出を差し替えない。姉は待機polish「ひと磨き」1.60秒、main↔items売場変更成立時shelf「お目が高い」0.80秒、取り置き追加確定時だけreserve「お預かりします」1.10秒。解除・失敗・購入・処理中にはreserveを要求しない。妹は1回の召喚画面入場でalign「星の時刻合わせ」1.30秒、待機imitate「お姉さまの真似」2.00秒とwander「迷子の一粒」1.80秒を交互に要求。待機仕草の初回6.4秒・次回8.4秒、演技中の低優先要求を積まない。姉妹の先行2本は同じ正式指軌道進行を使い最初の1秒を一致。結晶3粒と色／復帰位置、既存の開眼微笑みv03・詠唱2.45秒・虹・昇格・S共演と単発／10連を維持する。

装飾のRAFと制御器は画面につき1体、背景・商品・パネル／判定の下へ独立透過Canvasで描画し、固定の背景Canvasを動かさない。役の描画1か所で静止Artと切り替えて二重描画しない。操作・取消／解除は仕草を0.12秒で戻し入力を待たせず、取り置き追加・売場変更は同じ入力で汎用inputを重ねない。購入・処理・確認・結果・既存演出は即時優先し装飾を止める。回転は同じ入場・時計を保持し、入場動作を再発火しない。離脱・非表示は停止／破棄または静止へ戻す。演出OFF／低減動作は姉妹装飾を再生しない。描画用のCanvasをHUDの操作下端計算から除き、全画面矩形のために既存補正量を誤制限しない。

モーションから取引・WD・抽選乱数・所有・天井・累計を読み書きしない。取り置き・購入・召喚は従来のEngine／原子的保存で確定後に表示だけ通知し、表示・回転・復元で再処理しない。特典・新たな手駒配布なし。通常版／ホーム追加名VER.091.1、バックアップ0.0.91.1、PC単一HTMLはsekasoko_piece_ver091_1.html。旧090.3の検証済み起動／ゲーム／manifestを修復用に保持する。

検証コード9ef3648efc3cf60a3486d221ef471b1b6b67fbc1、注釈タグv0.0.91。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50813555821 はverify／package_site／deploy全成功（engine73／UI25／responsive32、oracle／inventory・生成整合性）。追加CI・大規模sim・独立監査・agentsなし。Chromium模擬iPhoneの390×844／844×390で7名の表示と選択、候補7件・決定／取消・保存後の再起動、全操作域の画面内配置と非重複、補正OFF／Lv3／10のタップ位置、ヴィオラの消去保持とHOME再表示初期化、ガイドのみ変更時のEngine状態・生セーブ不変、姉妹6演出の発火・割込み・回転を確認。購入と単発召喚の連打でWD消費／個体獲得は各1回、既存演出へ譲渡・結果保存から再起動して再付与なし。PC実HTMLパーサー起動・外部依存0。公開rootと全1509依存106,053,038bytesのSHA／容量一致、090.3から任意差分更新・セーブ不変・終了後offline。PC公開取得122,047,720bytesが同じ生成物と一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.91/sekasoko_piece_ver091.html。専用Docs現行仕様／累積履歴、共通規格、BL-00165／00166／00168・TASK-00448と各履歴を差分同期・読戻し、既存書式／検証規則／rich／chip／累積履歴を保持。iPhone実機の描画・接続の微差／通知と指先の重なり・safe-area／ぼやけ、PC file://直接起動（環境制限）、Google実画面は未確認。


## iOSホーム縦向きのSHOWCASE・軍団編成の全高（VER.091.1／Issue #106追加実機報告）

VER.091完成9ef3648／v0.0.91・正本同期7506880を継承。創造主からiPhoneホーム画面起動・縦向き・Lv.3でSHOWCASEと軍団編成の一覧が潰れる実機報告を受領。Chromiumで完全な潰れは再現していないが、固定上下端・auto高・flex一覧と、汎用モーダルのmax-height／外側スクロール／平行移動が重なっていたため、showcase-modalを汎用計測・移動・外側スクロールから除外する。別モーダルから同じ要素を再利用する際も汎用の監視・data-hud-surfaceを解除する。

iOSホーム起動・縦向きのSHOWCASE／軍団編成／同じ全高の個体詳細は、VisualViewportの上端＋従来の上安全余白＋追加補正量を上端とし、高さをVisualViewport高さ−上安全余白−下安全余白−追加補正量で明示する。上下余白は従来と同じmax(6px, safe-area-inset)。Lv.3は30px、Lv.10は100pxを追加し、OFFは0px。上下端の同時指定／auto高へ依存せず、margin・max-height・二重translateを残さない。外側はスクロールさせず、見出し・操作部以外の残りをmin-height:0の既存flex一覧へ割り当て、一覧と詳細の内部スクロールを維持する。resize／visualViewportのresize・scroll・回転・再表示で更新する。

通常Safari・非iOS・横向きのSHOWCASE配置は従来のまま。戦闘HUD・盤面・駒台・HOME／ショップ等の共通補正、初期Lv.3と保存済みOFF／各Lv.、検索・絞込・仮想描画・詳細・編成規則・戦闘性能・全素材・保存キー／形式は維持する。旧091の検証済み起動／ゲーム／manifestを修復用に追加保持し、任意差分更新・保存互換・オフライン起動を維持する。

検証コード3bf61792eb401ede9e89d8d26127a606cdd0a448、注釈タグv0.0.91.1。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50830288919 のverify／package_site／deploy全成功（engine73／UI25／responsive32・oracle／inventory・生成一致）。Chromium393×894のiPhoneホーム模擬・上安全余白47px／下34pxで、OFF／Lv.3／Lv.10のSHOWCASEと軍団編成の表示・一覧スクロール・検索／ランク絞込・詳細と戻り・編成外す／戻すを確認。一覧高667／637／567px、上端47／77／147px、下端860pxで一定。完全な潰れはChromiumでは未再現であり、実機iPhoneの解消確認は未完了。PC実HTML起動・外部依存0、通常公開rootと全1509依存106,055,140bytesのSHA／容量一致・任意差分更新で生セーブ不変・終了後offline再起動、公開PC122,048,732bytesが同じ生成物と一致：https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.91.1/sekasoko_piece_ver091_1.html。現行仕様と累積履歴・共通規格・TASK-00446／BL-00169と各履歴を差分同期・読戻し。既存書式・検証規則・rich／chip・過去履歴を保持。追加CI／大規模検証／独立監査／agentsなし。実機WebKitの安全域／キーボード／表示、PC file://直接起動とGoogle実画面は未確認。


## ステータスバーA/B独立診断（HUD-SB-0911.1／Issue #108）

VER.091.1／v0.0.91.1・コード3bf6179と正本同期ae329e9を基準とする独立診断。創造主のiPhone 17 Pro Maxでは他アプリと通常Webは鮮明、ホーム画面追加版だけ上端がぼやけるとの実機報告。black-translucentは有力候補であり、原因・解消は未確定。SHOWCASE／軍団編成の高さ修正とは別判定。本編へのタグ削除・補正撤廃は今回行わない。

A：https://aespawinter0620-boop.github.io/sekasoko-piece/diagnostics/hud/statusbar-a.html、ホーム表示名「診断A セカソコ」、初期HTML／描画後DOMともapple-mobile-web-app-status-bar-style=black-translucentを1件。B：https://aespawinter0620-boop.github.io/sekasoko-piece/diagnostics/hud/statusbar-b.html、表示名「診断B セカソコ」、当該タグ自体を省略し両方0件。独立した静的HTMLと共有statusbar.css／statusbar.jsを使い、同一ビルドHUD-SB-0911.1・同じviewport-fit=cover／Webアプリ指定／テーマ色／既存アイコン／座標規則と背景。識別情報と当該metaだけを分ける。補正は初回表示から0px固定で、本編の保存キーを削除・変更せず未設定Lv.3も維持。

上端Y=8／32／56／80／104／128／152 CSS pxの7行と中央50vhに同じ「HUD Aa 0123456789 漢字かな」を16px・600・行高20pxで表示。影・ぼかし・transform・translateなし。高さ360px以下では末尾2行を隠す。左は10px刻み・20px数値のページ座標目盛り。中央文字の下だけを計測用スクロール欄にする。起動方式・A/B・ビルド・実meta件数／値・補正量・上下safe-area・inner／client／VisualViewport寸法／上端とscale・比較文字枠の実測Y／装飾・DPR／画面寸法／UAを表示・コピーする。UAから機種名を推測しない。

実測YはDOM文字枠の上端であり、文字ベースラインや物理画面上端からの距離ではない。スクリーンショットで物理上端と目盛りを照合し、文字が下へ移っただけの場合と、同じ位置で鮮明になった場合を分ける。位置が揃わなければ原因判定は保留。各URLを同じSafariで通常Web対照として確認し、共有からA/Bを別々にホーム追加、縦向きで各アイコンから起動し、同じビルド／OFF／meta件数を確認してスクリーンショットとコピー値を採取する。既存ゲームアイコンは残し、データ消去・再インストールを前提にしない。詳細手順はdocs/STATUSBAR_AB_0911.md。

既存HUD診断のloader.js／runtime.jsを流用せず、ゲーム取得・document.write等のHTML再生成・meta／タイトルの後付け書換え・別入口への自動転送を行わない。Bへの半透明meta再注入経路を持たない。localStorage／sessionStorage／IndexedDB／CacheStorageとService Workerの登録／更新／解除／メッセージを使わず、通常の更新・保存・PC版・初期Lv.3と手動調整・アイコン・既存診断・一覧高修正を維持。ゲーム素材の初回一括取得を要求しない。診断自体はオンラインで開く。実機写真・保存内容・非公開URLを公開リポジトリへ記録しない。

診断コードbef2f2fe3dec66b242e2c0e69c99f3810f3d205c、保存タグhud-statusbar-ab-0911.1。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/50835780240 のverify／package_site／deploy全成功（engine73／UI25／responsive32＋oracle／inventory・生成整合）。公開A/Bの初期HTMLと描画後DOMはA1件／B0件、共通CSS／JSのバイト一致、同一ビルドHUD-SB-0911.1と補正0px。Chromium393×894の通常Web／iOSホーム信号模擬で両入口の初回・再読込と同じURL保持、同一文字／フォント／装飾なし、計測欄非重複、コピーを確認。通常セーブ・HUD10を含む端末設定を維持し、診断から保存／キャッシュ／IDB／SW API呼出0。既存ゲームキャッシュを持つ公開用の合成プロファイルでも保護を確認。本編index／manifest／swと既存アイコンは091.1と同じバイト列であり、本編更新・再保存・PC再公開を要求しない。現行仕様／累積履歴と共通規格、TASK-00449／BL-00171および各履歴を差分同期・読戻し、書式・検証規則・rich／chip・過去履歴を保持。追加CI／大規模検証／独立監査／サブエージェントなし。未確認は実機iPhone／WebKitでの鮮明さ・上下safe-areaと物理表示開始差・実際のホーム追加／再起動、Google実画面。模擬だけで原因や解消を判定せず、本人実機比較後に本編への反映を別途判断する。


## VER.092 全駒の移動後通常攻撃と連携倍率（Issue #109）— 2026年12月23日

VER.091.1完成版と独立診断を含むmain30c55c9を継承。合法に自力移動できる敵味方全駒の移動＋通常攻撃を1行動に共通化。青マス仮選択→赤い敵で攻撃、同じ青マスを再タップして移動のみ確定。取消・不正入力は位置・行動・ゲージ・実乱数を変えない。移動＋必殺、出撃直後の追加攻撃は不可。移動制限・着地後の射程／挑発／支援・注目固定・暴君・降臨王の例外を維持し、予測／AI／実行を同じ処理へ接続。

PAS-00003《奇襲》の個別割当を通常28種と降臨王2形態から解除し、一時付与・所持判定を廃止。ID・旧保存・履歴を保持、代替付与なし。《待ち伏せ》は別特性として維持。《迎撃》は同一行動の自力移動直後の直接通常攻撃を受け、肩代わり後の実HP減少と双方生存・敵対・射程・未決着を満たせば100％。支援・反応・移動なしの攻撃は既存の率。反撃ダメージの一律強化なし。《遅刻常習犯》は出撃の次の自軍ターンだけMOV＋2。関連説明・図鑑・状態表示・遊び方と操作案内を更新。

起点100％、実行支援順n＝1,2,…に（100＋50×n）％＝150／200／250％…。《シャンパンコール》は一律＋50ポイント＝200／250／300％…。同一支援駒の全Hitは同倍率、未実行は数えず、順序・端数・上限なしを維持。発動ターンを除く次の自軍3ターン・非重複・再使用で期間更新。《伝言ゲーム》は直後に実行する1体へさらに＋50ポイント。ATK10・単発の主攻撃＋支援3体は通常70／効果中85を確認。

検証コードbfd8650e4b84303c66620030bd8627acc04cc48f、注釈タグv0.0.92。既存必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51379562662 のverify／package_site／deploy全成功（engine73／UI25／responsive32、既存500盤面の独立oracle、inventory、生成整合）。固定期待値を新倍率へ更新し、ケース数・検証内容を維持。旧非所持駒の敵味方移動後攻撃・移動のみ／取消／移動禁止・迎撃と支援の区別・倍率例／多段／期間更新と終了を変更範囲で確認。追加CIケース・大規模検証・独立監査・サブエージェントなし。

通常公開root／manifest／起動／ゲームが生成物と一致。初回1509依存106,056,409 bytes、091.1から変更依存2件1,570,269 bytes、他1507件の内容ハッシュを維持。表示・ホーム追加名092／バックアップ0.0.92、従来対応バックアップと旧091.1の修復データを保持。URL・アイコン・保存キー・任意差分更新・オフライン基盤は変更なし。https://aespawinter0620-boop.github.io/sekasoko-piece/

PC公開 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.92/sekasoko_piece_ver092.html は122,048,957 bytes・SHA256 d30960578f1e4a1c067c4e10f7253e22cdd6f73cf94372af7b24c17259bcc1e0で生成物と一致（公開assetのストリーム照合）。同一タグのPC公開CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51382090738 成功。PC実HTMLをChromium393×894でHTTP配信して起動し、外部依存0・エラー0、通常開始→仮移動で状態不変→確定1行動とAI1行動→保存・再読込で盤面／行動数／生保存値維持を確認。PC file://直接起動とVER.092の実機iPhone／Safari・機内モード起動は未確認。既存iOS試作・診断は変更なし。

現行仕様全文・累積履歴・関連マスターと各履歴、BL-00180とBL-00176の採用分を差分同期し、TASK-00451のarchive登録完了状態・担当を保持してboard公開実績を追記。既存書式・検証規則・rich／chip・ID・過去履歴と他の保留案を保持。

今回対象外の既存表記差異：旧ヘルプ／PAS-00016の「母神の加護中100％」に対し実装は反撃ダメージ2倍・通常50％／始祖80％／迎撃成立時100％。降臨2技の旧「固定＋5」に対し現行の新規加算は自軍完了ターンごと＋1。数値・当該誤記の訂正を本件へ混ぜず、別件として報告・保留。旧奇襲持ちへの代替特性、反撃の一律強化、鼓舞など他のバランス調整は行わない。


## VER.093 好戦的KING（Issue #110）— 2026年12月24日

VER.092の実装・必須CI・両版公開・注釈v0.0.92・正本同期完了（コードbfd8650／同期402351e／#109クローズ）を確認して継承。敵KINGだけの行動優先を変更。相手KING撃破→手駒撃破→有効な攻撃必殺→支援込みの最大ダメージ通常攻撃を優先し、その場と移動後を比較。HP減少・反撃死・次手の危険を理由に削れる攻撃を退避や延命再出撃へ置き換えない。他の敵駒の既存のKING撃破手は維持する。

撃破数とダメージはプレイヤー側の実被害だけで比較し、自身・自陣の損害を加点しない。被害0の攻撃は削れる手に含めない。KING自身の移動・待機候補では、合法な攻撃位置への距離を縮める接近を採用。共通の移動・射程・固定注目／挑発・占有・飛行等を守り、一般駒の既存AI、能力値・技・反撃威力／率、連携倍率・シャンパンコール、敵陣営1ターン1行動、反応・支援の打切り順を維持。多手先探索や新しいセーブ項目は追加しない。

検証コードb4f8602ec3a3182babc97152bd2ba272cf45d946、注釈タグv0.0.93。必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51460059182 のverify／package_site／deploy全成功（engine73／UI25／responsive32、既存500盤面oracle、inventory、生成整合）。既存のKINGケースを移動不可・移動後攻撃／反撃死・自分だけの被害の区別に更新し、ケース数を維持。差分の固定確認では単騎HP1の迎撃死確実でも相手HP3を削る移動後攻撃、手駒撃破／必殺／他駒の勝ち手、通常階／ボス階のATK10＋支援2体で45ダメージを選ぶこと、危険域への接近、足止めと予測純粋性を確認。キャラ・パッシブ・技・割当の定義は092と一致。追加CIケース・大規模検証・独立監査・サブエージェントなし。

通常公開 https://aespawinter0620-boop.github.io/sekasoko-piece/ のroot／manifest／起動／ゲームが生成物と一致。初回1509依存106,061,135 bytes、092からの変更依存2件1,574,995 bytes、他1507依存の内容ハッシュを保持。表示／ホーム追加名093、バックアップ0.0.93と092を含む従来互換・旧092修復用データを保持。URL・アイコン・保存キー・差分更新／オフライン基盤は変更なし。

PC https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.93/sekasoko_piece_ver093.html は122,050,339 bytes・SHA256 590c57a3d99fd9dba871300d5570db05812f12fcda91b5345b7f01bafecd2ae1で生成物と公開ストリームが一致。PC公開CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51461863198 成功。同じ実HTMLをChromium393×894へHTTP配信して起動、通常開始→仮移動で状態不変→確定1行動＋AI1行動→保存・再読込の盤面／行動数／生保存値維持、外部依存0・エラー0を確認。

現行仕様全文・累積履歴のGitHub／正式Docs、戦闘共通規格と改訂履歴、BL-00172と更新履歴を差分同期・読戻し。既存の書式・検証規則・rich／chip・ID・過去履歴と別案件を保持。既存診断・独立iOS試作は変更なし。VER.093の実機iPhone／Safari・機内モード起動、PC file://直接起動、Google実画面は未確認。

## VER.094 育成の棚・ショップ配置・盤上バフ表示（Issue #111）— 2026年12月26日

VER.093の公開・正本同期完了（コードb4f8602／同期8dd4bae／v0.0.93・#110完了）を継承。強化対象・覚醒の親子・最終確認を、既存SHOWCASEの棚・台座・Piece・四隅金枠で表示。縦3列、横の対象一覧6列、横の子一覧3列と固定親を使う。名前・rank・Lv・★・個体ID・個体EXP・最大HP・ATKと探索ストックを保持。検索・全並べ替え・24件ページ・一覧スクロール、親子の役割、複数選択・能力比較・確認／取消・素材条件を維持し、出撃切替や長押しは追加しない。覚醒可能0体と検索0件を区別し、必要条件と強化／検索解除の次操作を示す。

縦ショップの投資・入れ替え・アイテム売場を看板娘の顔より上の空きへ配置し、同じ座標から描画とタップ域を生成。既存の顔・立ち絵・モーション・商品棚・S指名・購入・WDと横配置は維持。盤上バッジだけで、他個体に付けたBUF効果の付与元行を除外する。実対象・本人対象の1件・鏡・スタック・残りターン・デバフと詳細の付与関係を残し、表示0件の容器を隠す。エンジンは093とバイト一致し、効果・戦闘・育成条件・保存構造は不変。

検証コード394bfd35ebe1e03ff4b1da13d3c0c8ed66745ab3、注釈タグv0.0.94。必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51956268041 のverify／package_site／deploy全成功（engine73／UI25／responsive32、既存500盤面oracle・inventory・生成整合）。差分確認はChromiumの393×894・320×568・844×390・844×330、iPhoneホーム相当HUD OFF／Lv3、80体と0体・同種個体の並べ替え後選択保持・確認取消・縦横回転、バフの3対象／自己対象／デバフ、F・S店とモーション中の顔／タップ域を確認。追加CIケース・大規模検証・独立監査・サブエージェントなし。

通常公開 https://aespawinter0620-boop.github.io/sekasoko-piece/ のroot／manifest／起動／ゲームが生成物と一致。初回1509依存106,067,345 bytes、093から変更2依存1,581,205 bytes・他1507依存を保持。表示・ホーム追加名094、バックアップ0.0.94と093を含む従来互換・旧093修復用データを保持。URL・アイコン・保存キー・差分更新／オフライン基盤は不変。

PC https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.94/sekasoko_piece_ver094.html は122,052,211 bytes・SHA256 adfe5940c8b65a602f56634f210525cff497d7cc9a8273b4a96ed24ff2ce99a3で公開ストリームと一致。PC公開CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51957531477 成功。同じ実HTMLをChromium393×894へHTTP配信し、通常開始・仮移動で状態不変・確定1行動＋AI1行動・保存再読込を確認。外部依存0・エラー0。

現行仕様全文・累積履歴のGitHub／正式Docs、関連マスターと履歴、BL-00182～00184と更新履歴を差分同期・読戻し。既存書式・検証規則・rich／chip・ID・過去履歴を保持。反撃支援BL-00194は保留、095は094同期完了後に着手。既存診断・独立iOS試作は変更なし。実機iPhone／Safari・機内モード起動、PC file://直接起動、Google実画面は未確認。

## VER.095 支援の目元カットイン（Issue #112）— 2026年12月26日

VER.094の実装・必須CI・Web／PC公開・注釈v0.0.94・正本同期と#111完了（コード394bfd3／同期a829480）を確認して継承。BL-00195の目元帯だけを採用。実行イベントのfollowUpかつsupportFirstHit、反撃・反応以外という既存showSupportCombo条件に同期し、敵味方とも実際に攻撃した支援個体の最初の1Hitだけ表示。起点・反撃／再反撃・見切・候補中止・二刀の後続Hit・肩代わり／分配先で増やさない。

既存の正式Faceだけを等比で切り抜き、上端から40％を帯の中心に置く。人型・ハムスター・岩ころの目元を確認。素材がない／取得に失敗した時は帯を省略する。縦の上部情報欄・横の右情報欄の内側へ、味方は青、敵は赤の短い帯を重ね、既存HUD・盤面・当たり判定を動かさない。帯は現行の突進150ms＋被弾100ms内で並行表示し、250msを戦闘速度×1／×1.5／×2で一度だけ除算する。追加await・待機・音・振動はなし。次の支援で差し替え、OFF・低減動作は省略し、回転・スキップ・ページ中断／復帰・決着で消去する。古い終了／画像エラー処理は新しい帯を消さない。現行HIT・倍率キューを保持。

検証コード6863c7ee01596e2ea7a6d6cf7f5213a6ca8a371d、注釈タグv0.0.95。必須CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51959580805 のverify／package_site／deploy全成功（engine73／UI25／responsive32、既存500盤面oracle・inventory・生成整合）。Chromium差分確認で支援0／1／複数、敵側、二刀、肩代わり／反撃開始の分配、途中撃破、反撃のみ、3速度とOFF／低減、回転・中断・取得不可／古いエラー処理、縦393×894／横844×330の表示回数・配置・入力透過・所要時間を照合。UI再生前後の戦闘状態が一致し、Engineは094とバイト一致。追加CIケース・大規模検証・独立監査・サブエージェントなし。

通常公開 https://aespawinter0620-boop.github.io/sekasoko-piece/ のroot／manifest／起動／ゲームが生成物と一致。初回1509依存106,070,022 bytes、094から変更2依存1,583,882 bytes・他1507依存を保持。表示・ホーム追加名095、バックアップ0.0.95と094を含む従来互換・旧094修復用データを保持。既存アイコン・保存キー・差分更新／オフライン基盤・診断・独立iOS試作は不変。

PC https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.95/sekasoko_piece_ver095.html は122,052,140 bytes・SHA256 7a6ded84ebc6d5ab939d7bdfb8945e8228b15c0cbb7c4bdeab11d988b4c46e67で公開ストリームと一致。PC公開CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/51960870030 成功。同じ実HTMLをChromium393×894へHTTP配信し、通常開始・仮移動で状態不変・確定1行動＋AI1行動・保存再読込、外部依存0・エラー0を確認。

現行仕様全文・累積履歴のGitHub／正式Docs、共通演出規格と改訂履歴、BL-00195の目元採用分と更新履歴を差分同期・読戻し。書式・検証規則・rich／chip・ID・過去履歴を保持。反撃支援BL-00194・共通CHAIN・倍率変更・連携数再定義・総ダメージ・決め演出／音／振動／WARNINGは保留を維持し、戦闘結果・乱数・参加条件／順序・AI・ターン・セーブを変更しない。実機iPhone／Safari・機内モード起動、PC file://直接起動、Google実画面は未確認。

## VER.096 5ロール・非王335種・盤面紋章と王冠（Issue #113）— 2026年12月30日

VER.095（v0.0.95、6863c7ee01596e2ea7a6d6cf7f5213a6ca8a371d）を継承。採用7表とキャラNo.で照合し、F82・E60・D51・C47・B39・A33・S23、通常属性267・NAMED 68を適用。初期4種はセオ、カヤ、ソル＆ルナ、コロ。全経路F・NAMED。00220はSへ移し、旧5人を除外。7ランク×5職の汎用必殺と専用技を個別に割り当て、水域を廃止。

《強襲》《守護》《援護》《魔力蓄積》《治癒》を導入。実際の攻撃者と肩代わり後の被弾者で各Hitの相性を150／100／50％から一度だけ適用。異種軽減は残率乗算。非王の最大HP・ATKはLvごとに基礎値の5％を加算し、★1～10の100／105／110／115／120／130／140／150／160／180％を掛けて最後に切り捨てる。王の成長・降臨・必殺は維持。00501の「王」は等倍・追加効果なし。通常駒の敵KINGは元のロールを維持。

新規保存先はsekasoko-piece.save.v096。旧原本を残し、進行中の探索は旧ルールで継続する。結果と報酬の確定・確認後または次の編成前に一度だけ移行。初期4種の重複は移行後最大HP＋ATKが最大の個体を残し、同点は旧編成順。00214・00218・00219・00228・00237は旧IDを保ち新版で除外、補填なし。ルルカの回復は同率なら戦闘ID順、こはるの回復半減は各ヒーラーごとに端数切り捨て。

左下の紋章、青●／赤◆のHPバー、中央の現在値、下の必殺5区画を実装。正式PNGを5職各1点と00501専用の王冠v01に使用。Chromiumの縦320×568・393×894、横667×375・844×330で小型配置、状態併記、満タン・半分・残り1・回復・4桁、支援の目元帯との重なりを確認。反撃支援、相性予告、育成絞り込み、総ダメージ、WARNING、階層難度の変更は対象外。

検証コード 6c850b88e06ea2ce72f6f19fc5b8fdb2001b44d5、注釈タグ v0.0.96。main https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52572176652 のverify・package_site・deploy成功。タグ https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52574528747 のverify成功。既存の生成整合、戦闘73件、予測500盤面・13,264件、個体管理80戦、UI25件、画面回転等32件が合格。守護後の相性・多段治癒、射程・蓄積解除、育成、独立した新規記録と旧仕様の試験用コピーでの再開、移行、二重受領防止、書込失敗時の原本保全を差分確認。

通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ のindex・manifest・起動・ゲームが生成物と一致。ホーム追加名VER.096、バックアップ0.0.96。095を含む従来版の読込と修復用データ、既存アイコンを保持。初回1,515依存・110,292,582 bytes。ローカルHTTP配信のChromiumで初回保存後のオフライン再起動と再読込を確認。

PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.96/sekasoko_piece_ver096.html を https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52574527843 で公開。配布物126,810,814 bytes、SHA256 33a1c9e4357cc98e8c3c87c74ea9a6e52af44c18d6e62b4ea6c5457a98a86885。配信ストリームが生成物と一致。同一HTMLをHTTP配信したChromiumで通常開始・仮移動・確定行動・AI応答・再読込を確認。外部依存とブラウザエラーは0件。実機iPhone／Safari、機内モード起動、PCのfile://直接起動は未確認。実セーブは不使用。

## VER.097 単体攻撃必殺からの支援・盤上HPと王冠・通常開始5体（Issue #114）— 2026年12月30日

VER.096（v0.0.96）を継承。敵味方とも、敵単体を攻撃する必殺に限り、全Hit・固有追撃・割り込みの後、指定した敵が生存・敵対して戦闘が続けば通常の支援列を一度開始する。範囲・全体・複数対象は中心に敵がいる場合も1体にしか当たらない場合も支援なし。主対象のない技、撃破・離脱・味方化、回復・補助・味方指定、反撃・再反撃・支援・遅延効果からは開始しない。追加の対象抽選は行わない。

本体はゲージ5・1行動で既存の倍率とHit数を維持。発動者を除き、支援は参加順に150％・200％・250％…。《シャンパンコール》中は各＋50ポイント。多段も1参加、初Hitにだけ目元帯を表示する。共通支援のヘルプと《電光石火》《桜花旋風》《百花毒蜜》《始祖たる所以》の記載も更新。

盤上のHPバーは陣営色を残し、両軍の●と◆を廃止。満タンでも「40 / 45」のように現在値と最大値を中央に表示し、上部のHP表記を維持。味方の女神像とヴァルキリーには同じ王冠v01を同位置に1つ表示する。敵KINGの紋章、降臨条件、能力、相性は維持。

通常スタートは王＋セオ・カヤ・ソル＆ルナ・コロの5体。テスト自由選択は2体。王込み上限はRank.1〜14が5体、15で6体、以後5ランクごとに1体増え最大12体。敵王込み初期数はRank.1〜4で2体、5〜9で3体、10〜14で4体、以降も従来どおり。編成済みの手駒を自動追加せず、中断探索の固定枠・配置を維持。

検証コード 5a0baa83869fc86aacbb403aeaedf58ee733230e、注釈タグ v0.0.97。main https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52686475668 のverify・package_site・deploy、タグ https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52688149916 のverifyが成功。既存の生成物照合、戦闘73件、パッシブ独立照合、所有・精算、画面操作25件、縦横・回転32件を通過。

距離3・実効ATK6・等倍のカヤは通常6＋9＋12＝27、必殺12＋9＋12＝33。味方と敵、予測と実戦、支援なし、多段、範囲中心と空き中心、途中撃破、回復、反撃を確認。《黄泉の門》は本体と固有追撃2回の後に支援2体が参加。《轟音リフ》の中心のみ・複数・空き中心、《一世掃射》《ディーププレッシャー》はいずれも支援0回。Chromiumで320×568・393×894・667×375・844×330の4桁HP、王冠の降臨前後、支援2体の目元帯を確認。通常／テスト開始、ランク境界、096の検証用データとバックアップで編成・中断復帰を確認。

通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ のindex・manifest・起動ファイル・ゲーム本体を生成物と照合。ホーム追加名VER.097、既存アイコンを維持し、バックアップ0.0.97と書き出し名を同期。ローカルでオフライン再起動と戦闘を確認。

PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.97/sekasoko_piece_ver097.html を https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52688149914 で公開。配布物は126,811,919バイト、SHA-256 bd5ed3c9db6da78734480e9e55965302bf51b1edf56474d6e8f845f3b0fce39d で生成物と一致。ローカルHTTPで開始・行動・再読込を確認。実機iPhone／Safari、ホーム追加の端末動作、PCのfile://直開き、実セーブでの移行は未確認。

## VER.098 守護・治癒の現行維持と攻撃候補・駒台・個体情報・船頭娘（Issue #115）— 2026年12月30日

VER.097を継承。本人訂正に従い《守護》で味方をかばったタンクも《治癒》の対象とする現行処理を維持。マジシャンの範囲必殺は合法中心を金の細枠、選択中心を太枠、巻き込む範囲を紫で表示する。確定前の選び直しと既存の射程・盤端・取消・支援条件を維持した。

敵味方の駒台・各種個体情報に正式なロール紋章を表示し、詳細にロールの短文・基本4値・能力の要点と全文への導線を設けた。通常・移動後・敵を直接指定する攻撃必殺では守護後の受け手に対する相性倍率を候補ごとに表示する。範囲中心には共通倍率を付けず、支援分を含めない。00155 渡し舟の船頭娘《防御態勢》はAttackだけを両手で櫂を構えたv02へ更新した。

同じ陣形でタンクのHP60から被ダメージ3、回復5×2で67。守護時・直接被弾時とも2回、予測と実戦が一致。Chromiumの320×568相当で両軍駒台の8紋章、守護・不利 ×0.5、通常・移動後・必殺の相性表示、中心候補10マスと中央5→盤端4マスへの変更を確認。個体詳細は縦と横の両方で確認し、375×667相当で船頭娘の必殺に567×850のv02派生画像を確認。097の準備中・探索中の検証用セーブとバックアップを引き継ぎ、編成・盤面・所持情報を照合した。

検証コード 46fb35e4441320e244e541cc2d199d314735cff8、注釈タグ v0.0.98。main https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52716305945 のverify・package_site・deploy、タグ https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52718046421 のverifyが成功。生成物・戦闘・予測・捕獲・ブラウザー操作・画面回転を既存CIで検証した。

通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ のindex・manifest・起動ファイル・ゲーム本体を生成物と照合。ホーム追加名VER.098、バックアップ0.0.98と書き出し名を同期。ローカルのChromiumでオフライン再起動、ショップ・図鑑・SHOWCASE・戦闘表示を確認。

PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.98/sekasoko_piece_ver098.html を https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52718044733 で公開。配布物は126,826,333バイト、SHA-256 364476cec01c33da36cf5ef5442a9c820a207b1eeabbc630ad2ab73e6dbd59cd。ローカル生成物と一致。単一HTMLをローカルHTTPで起動し、通常開始・仮移動・戦闘・敵行動・保存再読込、外部通信とページエラー0件を確認。

実機iPhone、Safari、ホーム追加からの実機起動、PCのfile://直接起動、利用者の実セーブでは未確認。

## VER.099 新規37体・専用能力と正式素材148点（Issue #116）— 2026年12月30日

VER.098の公開と正式素材148点の登録を確認後、00341〜00377の37体（NAMED 13・通常属性24）を追加。非王372種、図鑑は自軍王の2形態を含む374枠。既存個体は再配布しない。通常属性はロール共通パッシブとランク別汎用必殺、NAMEDはロール共通パッシブと専用能力を使用する。支援攻撃・成長・覚醒・入手の共通規則を維持した。

専用必殺SKL-00139〜00151・専用パッシブPAS-00133〜00145を各13件反映。00352の《守り傘》と既存の《相合傘》を別IDで保持。00374〜00376はスケルトン娘・剣／盾／杖の独立3体。召喚とネフィリアの追撃演出は追加していない。

37体の正式No.・種族別No.・名称・基礎値・ロール・割当を照合。Art・Piece・Face・Attackは各37点。番号・区分・版・正式ファイル名・原本リンクとSHA-256を全148点で照合し、ゲーム用WebPを生成した。00344・00353・00356・00358のAttackのみv02、ほか144点はv01。00155は前版分。通常Webの派生画像148点もハッシュ照合した。

《魔力抜き》は被弾加算後にゲージを2移動。《山分け》は捕獲時だけ隣接味方に＋1。専用能力の実戦と予測、時雨丸の詳細・駒台・図鑑・必殺、白妙の範囲表示、守護を反映した倍率表示を確認。098の準備中・探索中の検証用セーブとバックアップを引き継いだ。配布用Webの自由選択から白妙とスケルトン娘・剣を編成し、待機と敵の応答後に魔力蓄積3回、オフライン再読込後も編成・蓄積を保持。ローカルでメモリ不足によるChromiumの終了があったため、配布構成での再開と、メモリ使用量を抑えた単独実行での画面回転32件を再確認。既存の戦闘テスト73件と画面回転32件がすべて成功した。

検証コード cf25ee7d633540e123b971f8a23e24f30b11e46b、注釈タグ v0.0.99。main https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52720353045 のverify・package_site・deploy、タグ https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52722231188 のverifyが成功。生成物・戦闘・予測・捕獲・ブラウザー操作・画面回転を既存CIで検証した。

通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ のindex・manifest・起動ファイル・ゲーム本体を生成物と照合。ホーム追加名VER.099、バックアップ0.0.99と書き出し名を同期。ローカルのChromiumでオフライン再起動、ショップ・図鑑・SHOWCASE・戦闘表示を確認。

PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.99/sekasoko_piece_ver099.html を https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52722229920 で公開。配布物は140,741,273バイト、SHA-256 9aef89080e7e068acccbee1686e8b6975c835a1a4176e752d9cc999fdabd5dd0。ローカル生成物と一致。単一HTMLをローカルHTTPで起動し、通常開始・仮移動・戦闘・敵行動・保存再読込、外部通信とページエラー0件を確認。

実機iPhone、Safari、ホーム追加からの実機起動、PCのfile://直接起動、利用者の実セーブでは未確認。

## VER.100 階層別の敵数・支援6段・アイテム売場・アルシェテルナ（Issue #117）— 2026年12月31日

VER.099（v0.0.99）を継承。検証済みコミット 1916ed9ed7bc3e9e0d9df6bb7a91bee50d1a1ce8 に注釈付きタグ v0.0.100 を付け、Web・PC保存版とホーム画面追加用の名前をVER.100に統一した。採用アイコンを維持した。

通常階・ボス階とも、配置時の階層でKINGを含む敵総数を決定する。1Fは2体、2～4Fは3体、5～7Fは4体、8～9Fは5体、10～19Fは6体。以降は10階ごとに1体増え、70～100Fは12体。チェックポイントからの新規探索にも適用する。

通常攻撃・単体攻撃必殺に続いて実行した支援の初Hitごとに、味方は青、敵は赤の目元帯を上から6段まで残す。7人目から順に1段だけ上書きし、最上段右にHIT数・倍率を1組だけ表示する。既存の攻撃時間に重ね、判定・倍率・乱数を維持した。反撃支援や総ダメージ演出は対象外。

アイテム売場はF～S店で3～9枠、各枠1点。F店は天然水と回復薬を各1点、E～S店は新規解放品から1枠を保証し、残りは解放済みの全品から均等に抽選する。購入した枠の売り切れ・所持数・残高を同時に保存する。昇格時と1階層以上突破した探索の終了時に、全枠を1回ずつ更新する。正式見本計10枚は参照に使い、支援と売場は既存素材で描画する。

No.00070 始祖の吸血姫 アルシェテルナをマジシャンに変更し、共通《強襲》を《魔力蓄積》へ差し替えた。基礎値・育成・《始祖》・《始祖たる所以》を継承。更新時に進行中の探索では、中断再開・階移動でも以前の敵数とロールを維持し、次の新規探索から切り替える。

VER.099で作成した検証用セーブとバックアップで、旧探索の再開・2F移動と次の探索での切替を確認。各階層境界・61F開始、実行支援と固有反撃での魔力消費、必殺追撃までの倍率と吸収分の維持を確認した。店舗F～Sの保証枠と売り切れ、帰還・敗北・踏破・昇格時の更新と再読込時の維持も確認した。

Chromiumで縦440×956・横956×440の支援1・6・7・8人目を確認。7人目は最上段、8人目は2段目だけを更新し、回転時に消去した。売場の選択枠は縦156×90・横135×56。F店の購入取消と連打を確認し、260 WDから上段の天然水を1点購入後は150 WD、上段のみ売り切れ、中段WD不足、下段購入可。再読込でも残高・在庫を維持した。

初回CIでは回転テストが従来の支援表示を探して失敗した。新しいHIT・倍率表示と終了時の消去を検査するよう直した。ローカルの生成一致、戦闘73/73、UI 25/25、画面回転・表示32/32に合格。必須CIでパッシブ予測照合・捕獲個体と精算を含め再検証し、mainの検証・梱包・Pages公開、タグの検証、PC版配布が成功した。

main CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52792122891 ／タグCI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52793898444 ／PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52793897085

通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ の起動HTML・manifest・起動データ・ゲーム本体・代表素材が検証済みファイルと一致。初回保存対象は1,663ファイル、122,332,041 bytes。ローカルで初回保存後のオフライン再開を確認した。

PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.100/sekasoko_piece_ver100.html （140,742,725 bytes、SHA-256 9f4fd5cf7264a86f3db7098cea47ba480bfa36032f2a98891f7f0c0f20bb2f94）。公開ファイルとローカル生成物の一致を確認。単一HTMLをローカルHTTPで開き、外部通信なしで通常開始・1手・敵応答・保存再読込まで確認した。

実機iPhone・Safari、実際のホーム画面追加、PCのfile://直接起動、利用者本人のセーブでの移行は未確認。

## VER.101 支援の目元帯のスライドと軍団編成の紋章（Issue #118）— 2026年12月31日

VER.100（v0.0.100）を継承。検証済みコミット 91e05d7b04b944c663ac4380a3673b797d7ad364 に注釈付きタグ v0.0.101 を付け、通常Web・PC保存版・ホーム画面追加用の名前をVER.101に統一した。アイコンと既存素材、セーブ形式、ゲーム進行を維持し、バックアップのゲーム版を0.0.101に更新した。VER.100で作った検証用の探索セーブを両版で読み込み、結果が一致することと旧バックアップが読込検査を通ることを確認した。

実行支援の初Hitで、新しい目元帯全体が画面左外から右へ滑り込み、定位置の手前で減速して止まる。先端の細い光は入場中だけ表示する。縦横6段の位置・正式Faceの切り抜き・味方青と敵赤を維持し、7人目から1段ずつ循環して置き換える。HIT数と倍率は最上段右に固定した。

通常120ms、技演出高速60msをそれぞれ戦闘速度で一度だけ割り、攻撃と並行して再生する。演出OFF・低減動作では数値だけを残す。支援の発生条件・参加順・攻撃判定・乱数・倍率・待ち時間を維持した。反撃支援、総ダメージ、音や振動は追加していない。

軍団編成の手駒一覧だけに採用見本v02の棚札配置を適用した。台座下の1行目は小さな紋章と名前を中央揃えにし、王は名前の左に王冠を1個置く。2行目はランク・Lv・★や王の専用表記、NEW・お気に入り・ロック。行ごとに幅を調整し、絵・台座・詳細ボタン・タップ領域は維持した。通常のSHOWCASE・図鑑・育成・絞り込みに変更はない。見本そのものは組み込んでいない。

Chromiumで縦440×956・横956×440の支援1・6・7・8人目を確認した。既存の段と数値位置は動かず、左外からの入場と停止時の光の消去、速度補正、OFF・低減時の数値、回転時の消去を確認した。軍団編成では幅320pxも含め、王冠、長い名前、状態マーク、編成切替と独立詳細を確認した。通常SHOWCASEでは紋章が従来の位置に残る。

生成一致と必須CI（戦闘、パッシブ予測照合、捕獲個体・精算、UI、回転・表示）に合格。mainの検証・梱包・Pages公開、タグの検証とPC保存版の配布が成功した。

main CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52980823633 ／タグCI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52982566577 ／PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/52982565838

通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ の起動HTML・manifest・起動データ・ゲーム本体・代表素材が検証済みファイルと一致。初回保存対象は1,663ファイル、122,333,888 bytes。VER.100と比較し、起動HTMLと本体以外の1,661ファイルは同一。

PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.101/sekasoko_piece_ver101.html （140,743,875 bytes、SHA-256 dd4dae50d6211cda49f7b8bfcc40c6ba4a3f672da8601a7c350f3070bb4ff876）。公開ファイルがローカル生成物と一致。ローカルHTTPで通常開始・1手・敵応答・保存再読込まで外部通信なしで確認した。

実機iPhone・Safari、実際のホーム画面追加、PCのfile://直接起動、利用者本人のセーブでの確認は未実施。

## VER.102 作画11点・小夏・軍団編成の戻り先・縦SHOWCASE（Issue #119）— 2027年1月1日

VER.101（v0.0.101）を継承。検証済みコミット 92699c72be8ab03d75467de7e9445c2c8beea5cc に注釈付きタグ v0.0.102 を付けた。通常Web・PC保存版・ホーム画面追加用の名前、バックアップのゲーム版と出力ファイル名を更新。アプリアイコン・セーブキー・バックアップ形式は維持した。

採用済みの9体11点を既存の透過WebP規格で変換した。Attack v02は00164 駆け出しの剣舞士、00180 琥珀角の竜娘、00220 白咲 花音、00224 藤崎 エマ、00227 風間 ジュリ、00315 鏡獄の看守長、00051 キラービー。Attack v04は00333 真珠の占い師。00278 鉤爪の崖竜はPiece v02。キラービーはArt v06と正式Face v02も反映し、Pieceは維持した。絵の表示範囲を更新し、00120・00188・00173・00087・00316のAttackは変更していない。

00129／HUM-0049／goldfishGirlを金魚すくいの娘 小夏（こなつ）に改名してNAMED化した。《金魚の舞》PAS-00146は回避可能な各Hitで回避率＋30％。Fシューター、HP46・ATK7・MOV3・RNG1、《援護》《狙撃》と画像4種を維持した。魅了なし。敵味方とも同じ陣営での新たな重複出撃・再出撃を禁止し、複数所持・覚醒利用を維持した。

VER.101で作成した検証用の出撃前・配置中・戦闘中の記録で、読込、続行、保存と再読込、旧バックアップの読込検査を確認。配置済みの敵味方を再抽選せず、重複する小夏も残る。次の編成時には重複を示し、探索中に固定された軍団でも次階に出撃可能な小夏が複数いればプレイヤーが1体を選ぶ。2体目を選んで次階に進んでも両個体の所持・育成情報が残った。回避用の乱数0.29999で回避、0.30で命中を確認した。

HOMEの探索から入る出撃前の軍団編成は「‹ HOME」を表示し、盤面へ戻るときは「‹ 盤面」を維持する。詳細の戻り先も元の一覧に合わせた。通常の縦SHOWCASEは小さな紋章と名前を台座下の1行目に置き、2行目にランク・Lv・★などを表示する。棚の上で「すべて」または5ロールを選べる。横の6列配置、軍団編成の棚札、図鑑・強化・覚醒は維持した。

Chromiumで00341〜00350各1体を使い、ヒーラーの結果が00341・00345・00347の3体になること、検索・お気に入りとの併用、ロールだけの解除、所持なしと該当なしの区別、長い名前、詳細からの位置復帰、回転、軍団編成への条件混入がないことを確認した。

必須CI（生成一致、戦闘、パッシブ予測照合、捕獲個体・精算、UI、回転・表示）に合格し、PagesとPC保存版を公開した。

main CI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/53058480434 ／タグCI https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/53059734133 ／PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/actions/runs/53059733343

通常版 https://aespawinter0620-boop.github.io/sekasoko-piece/ の起動関連ファイル、本体、アイコン、更新画像11点と対応する配信用ファイル11点を照合。初回保存は1,663ファイル、122,348,185 bytes。ローカルでVER.101からの差分更新を実行し、13ファイル（起動データ、本体、修正画像11点、計2,659,406 bytes）だけを取得した。通信を切って再起動し、更新した11点の内容一致を確認した。

PC保存版 https://github.com/aespawinter0620-boop/sekasoko-piece/releases/download/v0.0.102/sekasoko_piece_ver102.html （140,752,136 bytes、SHA-256 1c1ada45b1443841d0893dab01147ae207d4873deffd3f04efb2f64a1a53e956）。公開ファイルと生成物は一致した。ローカルHTTPで通常開始、1手、敵の応答、保存後の再読込まで外部通信なしで確認した。

実機iPhone・Safari、実際のホーム画面追加、PCのfile://直接起動、利用者本人のセーブデータは未確認。
