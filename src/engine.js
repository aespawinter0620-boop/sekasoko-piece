// Each save session uses one set of rules, including prediction, AI and UI.
// Only a pre-096 expedition (and its detached validation) can use the old catalog.
function createRules096(legacy095=false,legacy099=legacy095) {
/* セカソコ！ 手駒編 VER.001 — common character master (all prototype values). */
// Forms share the existing king ownership/type. Only battle presentation and stats switch.
const ROYAL_FORMS=Object.freeze(Object.fromEntries(Object.entries({
  king:{name:'女神像',icon:'♚︎',number:'00500',speciesNumber:'DIV-0001',hp:100,atk:3,move:0,range:1},
  valkyrie:{...(!legacy095?{role:'king'}:{}),name:'戦女神ヴァルキリー',icon:'🪽',number:'00501',speciesNumber:'DIV-0002',hp:100,atk:3,move:4,range:1},
  evilKing:{name:'邪神像',icon:'♜',number:'00502',speciesNumber:'DIV-0003',hp:100,atk:3,move:0,range:1},
  lucifer:{name:'邪神ルシファー',icon:'😈',number:'00503',speciesNumber:'DIV-0004',hp:100,atk:3,move:4,range:1}
}).map(([key,value])=>[key,Object.freeze({...value,species:'DIV',named:false})])));
const characterKey=value=>typeof value==='string'?value:value?.type==='king'?(value.kingType077|| (value.side==='enemy'?(value.divineForm==='ascended'?'lucifer':'evilKing'):(value.divineForm==='ascended'?'valkyrie':'king'))):value?.type;
const characterInfo=value=>ROYAL_FORMS[characterKey(value)]||MASTER[characterKey(value)];
const kingHpScale=piece=>piece.type==='king'&&piece.bossHpMultiplier===3?3:1;
const DRAGON_MASTER073=Object.freeze({"shellHatchling":{"name":"殻かぶりの幼竜","hp":46,"atk":4,"move":1,"range":1,"number":"00274","species":"DRG","speciesNumber":"DRG-0006","named":false,"icon":"✦"},"copperScaleDrake":{"name":"銅鱗の小竜","hp":78,"atk":3,"move":2,"range":1,"number":"00275","species":"DRG","speciesNumber":"DRG-0007","named":false,"icon":"✦"},"sailWingDragon":{"name":"帆翼竜","hp":70,"atk":3,"move":2,"range":2,"number":"00276","species":"DRG","speciesNumber":"DRG-0008","named":false,"icon":"✦"},"whistleDragon":{"name":"呼び笛竜","hp":82,"atk":4,"move":3,"range":1,"number":"00277","species":"DRG","speciesNumber":"DRG-0009","named":false,"icon":"✦"},"cliffClawDragon":{"name":"鉤爪の崖竜","hp":88,"atk":5,"move":2,"range":1,"number":"00278","species":"DRG","speciesNumber":"DRG-0010","named":false,"icon":"✦"},"dragonGatekeeper":{"name":"竜人の門番","hp":112,"atk":4,"move":2,"range":1,"number":"00279","species":"DRG","speciesNumber":"DRG-0011","named":false,"icon":"✦"},"thunderHornWyvern":{"name":"雷角の飛竜","hp":82,"atk":5,"move":3,"range":2,"number":"00280","species":"DRG","speciesNumber":"DRG-0012","named":false,"icon":"✦"},"frostCrownDragon":{"name":"霜冠の白竜","hp":116,"atk":6,"move":2,"range":2,"number":"00281","species":"DRG","speciesNumber":"DRG-0013","named":false,"icon":"✦"},"meteoricIronDragon":{"name":"隕鉄竜","hp":110,"atk":7,"move":2,"range":1,"number":"00282","species":"DRG","speciesNumber":"DRG-0014","named":false,"icon":"✦"},"crimsonAncientDragon":{"name":"紅蓮の古竜","hp":146,"atk":9,"move":2,"range":2,"number":"00283","species":"DRG","speciesNumber":"DRG-0015","named":false,"icon":"✦"},"cloudWhelp":{"name":"綿雲の仔龍","hp":48,"atk":2,"move":3,"range":2,"number":"00284","species":"DRG","speciesNumber":"DRG-0016","named":false,"icon":"✦"},"bellDragon":{"name":"小鈴龍","hp":60,"atk":3,"move":2,"range":3,"number":"00285","species":"DRG","speciesNumber":"DRG-0017","named":false,"icon":"✦"},"waterfallAzureDragon":{"name":"滝登りの蒼龍","hp":74,"atk":4,"move":3,"range":1,"number":"00286","species":"DRG","speciesNumber":"DRG-0018","named":false,"icon":"✦"},"millstoneDragon":{"name":"石臼龍","hp":108,"atk":5,"move":1,"range":1,"number":"00287","species":"DRG","speciesNumber":"DRG-0019","named":false,"icon":"✦"},"whirlpoolDragon":{"name":"渦潮龍","hp":90,"atk":4,"move":2,"range":1,"number":"00288","species":"DRG","speciesNumber":"DRG-0020","named":false,"icon":"✦"},"oniMaskDragon":{"name":"鬼面龍","hp":84,"atk":6,"move":3,"range":1,"number":"00289","species":"DRG","speciesNumber":"DRG-0021","named":false,"icon":"✦"},"goldenRingDragon":{"name":"金環龍","hp":106,"atk":4,"move":2,"range":2,"number":"00290","species":"DRG","speciesNumber":"DRG-0022","named":false,"icon":"✦"},"sakuraDragonPrincess":{"name":"桜霞の竜姫","hp":80,"atk":7,"move":2,"range":3,"number":"00291","species":"DRG","speciesNumber":"DRG-0023","named":false,"icon":"✦"},"sunWheelDragon":{"name":"日輪龍","hp":92,"atk":7,"move":2,"range":3,"number":"00292","species":"DRG","speciesNumber":"DRG-0024","named":false,"icon":"✦"},"heavenDrumThunderDragon":{"name":"天鼓の雷龍","hp":124,"atk":7,"move":2,"range":3,"number":"00293","species":"DRG","speciesNumber":"DRG-0025","named":false,"icon":"✦"},"glassWingDragon":{"name":"硝子羽の透竜","hp":54,"atk":3,"move":3,"range":2,"number":"00294","species":"DRG","speciesNumber":"DRG-0026","named":false,"icon":"✦"},"magnetiteDragon":{"name":"磁鉄竜","hp":88,"atk":3,"move":2,"range":1,"number":"00295","species":"DRG","speciesNumber":"DRG-0027","named":false,"icon":"✦"},"crystalTailDragon":{"name":"水晶尾竜","hp":78,"atk":4,"move":3,"range":1,"number":"00296","species":"DRG","speciesNumber":"DRG-0028","named":false,"icon":"✦"},"starReadingDragonkin":{"name":"星読みの竜人","hp":76,"atk":4,"move":2,"range":3,"number":"00297","species":"DRG","speciesNumber":"DRG-0029","named":false,"icon":"✦"},"moltedDragon":{"name":"抜け殻竜","hp":98,"atk":4,"move":2,"range":1,"number":"00298","species":"DRG","speciesNumber":"DRG-0030","named":false,"icon":"✦"},"boringDragon":{"name":"穿孔竜","hp":94,"atk":6,"move":1,"range":3,"number":"00299","species":"DRG","speciesNumber":"DRG-0031","named":false,"icon":"✦"},"twinMirrorDragon":{"name":"双頭の鏡竜","hp":80,"atk":4,"move":2,"range":1,"number":"00300","species":"DRG","speciesNumber":"DRG-0032","named":false,"icon":"✦"},"eclipseDragon":{"name":"月蝕竜","hp":78,"atk":5,"move":3,"range":2,"number":"00301","species":"DRG","speciesNumber":"DRG-0033","named":false,"icon":"✦"},"deepSeaLanternDragon":{"name":"深海の灯竜","hp":96,"atk":6,"move":2,"range":2,"number":"00302","species":"DRG","speciesNumber":"DRG-0034","named":false,"icon":"✦"},"starDevourerDragon":{"name":"星喰竜","hp":96,"atk":8,"move":1,"range":4,"number":"00303","species":"DRG","speciesNumber":"DRG-0035","named":false,"icon":"✦"}});
const oldMaster = Object.freeze({...{"minaria":{"name":"碧海の巫女 ミナリア","hp":96,"atk":5,"move":2,"range":3,"number":"00338","species":"AQU","speciesNumber":"AQU-0001","named":true,"icon":"≈"},"nereis":{"name":"深海の探求者 ネレイス","hp":84,"atk":6,"move":2,"range":3,"number":"00339","species":"AQU","speciesNumber":"AQU-0002","named":true,"icon":"≈"},"luluka":{"name":"遊泳の旅人 ルルカ","hp":72,"atk":4,"move":4,"range":2,"number":"00340","species":"AQU","speciesNumber":"AQU-0003","named":true,"icon":"≈"}},...{"waxSealGatekeeper":{"name":"蝋印の門番","number":"00308","speciesNumber":"DEM-0024","hp":94,"atk":3,"move":2,"range":1,"species":"DEM","named":false,"icon":"✦"},"chippedHornBrawler":{"name":"欠け角の喧嘩屋","number":"00309","speciesNumber":"DEM-0025","hp":80,"atk":5,"move":3,"range":1,"species":"DEM","named":false,"icon":"✦"},"cageJailer":{"name":"檻背負いの獄吏","number":"00310","speciesNumber":"DEM-0026","hp":100,"atk":4,"move":2,"range":1,"species":"DEM","named":false,"icon":"✦"},"blackWingTaxCollector":{"name":"黒羽の徴税官","number":"00311","speciesNumber":"DEM-0027","hp":74,"atk":4,"move":3,"range":2,"species":"DEM","named":false,"icon":"✦"},"moltenSiegeDemon":{"name":"熔鉄の破城魔","number":"00312","speciesNumber":"DEM-0028","hp":112,"atk":6,"move":1,"range":1,"species":"DEM","named":false,"icon":"✦"},"fallenStandardBearer":{"name":"亡国の旗手","number":"00313","speciesNumber":"DEM-0029","hp":88,"atk":5,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"copperDuelist":{"name":"赤銅の決闘鬼","number":"00314","speciesNumber":"DEM-0030","hp":82,"atk":6,"move":3,"range":1,"species":"DEM","named":false,"icon":"✦"},"mirrorPrisonWarden":{"name":"鏡獄の看守長","number":"00315","speciesNumber":"DEM-0031","hp":118,"atk":5,"move":2,"range":2,"species":"DEM","named":false,"icon":"✦"},"ashWingExecutioner":{"name":"灰翼の執行官","number":"00316","speciesNumber":"DEM-0032","hp":90,"atk":7,"move":3,"range":1,"species":"DEM","named":false,"icon":"✦"},"thronelessDemonKing":{"name":"玉座なき魔王","number":"00317","speciesNumber":"DEM-0033","hp":124,"atk":8,"move":2,"range":2,"species":"DEM","named":false,"icon":"✦"},"maskedBroker":{"name":"仮面の仲買人","number":"00318","speciesNumber":"DEM-0034","hp":62,"atk":3,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"coinEater":{"name":"銀貨喰らい","number":"00319","speciesNumber":"DEM-0035","hp":76,"atk":4,"move":3,"range":2,"species":"DEM","named":false,"icon":"✦"},"hourglassScrivener":{"name":"砂時計の代書人","number":"00320","speciesNumber":"DEM-0036","hp":78,"atk":4,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"roseContractDemon":{"name":"薔薇印の契約魔","number":"00321","speciesNumber":"DEM-0037","hp":86,"atk":6,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"equivalentArchduke":{"name":"等価の大公","number":"00322","speciesNumber":"DEM-0038","hp":98,"atk":6,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"candelabrumLilith":{"name":"燭台のリリス","number":"00323","speciesNumber":"DEM-0039","hp":76,"atk":4,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"twilightLilith":{"name":"宵闇のリリス","number":"00324","speciesNumber":"DEM-0040","hp":86,"atk":5,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"waterMirrorLilith":{"name":"水鏡のリリス","number":"00325","speciesNumber":"DEM-0041","hp":86,"atk":5,"move":3,"range":2,"species":"DEM","named":false,"icon":"✦"},"frozenMoonLilith":{"name":"凍月のリリス","number":"00326","speciesNumber":"DEM-0042","hp":86,"atk":6,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"eternalNightLilith":{"name":"永夜のリリス","number":"00327","speciesNumber":"DEM-0043","hp":106,"atk":6,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"dreamPerfumer":{"name":"香売りの夢魔","number":"00328","speciesNumber":"DEM-0044","hp":66,"atk":3,"move":3,"range":1,"species":"DEM","named":false,"icon":"✦"},"moonWindowDiva":{"name":"月窓の歌姫","number":"00329","speciesNumber":"DEM-0045","hp":74,"atk":4,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"dreamInnServer":{"name":"夢宿の給仕","number":"00330","speciesNumber":"DEM-0046","hp":84,"atk":4,"move":2,"range":2,"species":"DEM","named":false,"icon":"✦"},"scarletDancer":{"name":"緋色の踊り子","number":"00331","speciesNumber":"DEM-0047","hp":82,"atk":4,"move":3,"range":1,"species":"DEM","named":false,"icon":"✦"},"blackRoseMaid":{"name":"黒薔薇の侍女","number":"00332","speciesNumber":"DEM-0048","hp":88,"atk":5,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"pearlDiviner":{"name":"真珠の占い師","number":"00333","speciesNumber":"DEM-0049","hp":82,"atk":4,"move":2,"range":3,"species":"DEM","named":false,"icon":"✦"},"thornRingmaster":{"name":"茨の座長","number":"00334","speciesNumber":"DEM-0050","hp":96,"atk":4,"move":2,"range":2,"species":"DEM","named":false,"icon":"✦"},"dreamPathThief":{"name":"夢路の怪盗","number":"00335","speciesNumber":"DEM-0051","hp":84,"atk":7,"move":3,"range":2,"species":"DEM","named":false,"icon":"✦"},"amberPerfumer":{"name":"琥珀の調香師","number":"00336","speciesNumber":"DEM-0052","hp":92,"atk":5,"move":3,"range":2,"species":"DEM","named":false,"icon":"✦"},"nightmareBride":{"name":"悪夢の花嫁","number":"00337","speciesNumber":"DEM-0053","hp":90,"atk":5,"move":3,"range":2,"species":"DEM","named":false,"icon":"✦"}},...{"youngTatsuya":{"name":"あの頃の達也","number":"00304","speciesNumber":"TIM-0004","species":"TIM","hp":92,"atk":6,"move":4,"range":1,"named":true,"icon":"✦"},"luciana":{"name":"ルチアナ","number":"00305","speciesNumber":"GAM-0001","species":"GAM","hp":96,"atk":6,"move":3,"range":3,"named":true,"icon":"✦"},"rose":{"name":"ロゼ","number":"00306","speciesNumber":"GAM-0002","species":"GAM","hp":88,"atk":5,"move":3,"range":2,"named":true,"icon":"✦"},"milly":{"name":"ミリィ","number":"00307","speciesNumber":"GAM-0003","species":"GAM","hp":76,"atk":4,"move":3,"range":2,"named":true,"icon":"✦"}},
  ...Object.fromEntries(Object.entries(DRAGON_MASTER073).map(([k,v])=>[k,Object.freeze(v)])),
  celestia:Object.freeze({"name":"神聖の盾姫 セレスティア","icon":"🛡️","hp":168,"atk":5,"move":2,"range":1,"number":"00074","species":"SHD","speciesNumber":"SHD-0001","named":true}),
  mireia:Object.freeze({"name":"鏡の盾姫 ミレイア","icon":"🛡️","hp":124,"atk":5,"move":2,"range":2,"number":"00075","species":"SHD","speciesNumber":"SHD-0002","named":true}),
  lynette:Object.freeze({"name":"侍女の盾姫 リネット","icon":"🛡️","hp":140,"atk":3,"move":3,"range":1,"number":"00076","species":"SHD","speciesNumber":"SHD-0003","named":true}),
  calicoCat:Object.freeze({"name":"三毛猫","icon":"🐈","hp":54,"atk":3,"move":4,"range":1,"number":"00077","species":"BST","speciesNumber":"BST-0012","named":false}),
  shibaDog:Object.freeze({"name":"柴犬","icon":"🐕","hp":72,"atk":3,"move":3,"range":1,"number":"00078","species":"BST","speciesNumber":"BST-0013","named":false}),
  whiteRabbit:Object.freeze({"name":"白兎","icon":"🐇","hp":58,"atk":3,"move":4,"range":1,"number":"00079","species":"BST","speciesNumber":"BST-0014","named":false}),
  bat:Object.freeze({"name":"コウモリ","icon":"🦇","hp":44,"atk":3,"move":3,"range":2,"number":"00080","species":"BST","speciesNumber":"BST-0015","named":false}),
  farmer:Object.freeze({"name":"農夫","icon":"🌾","hp":76,"atk":4,"move":2,"range":1,"number":"00081","species":"HUM","speciesNumber":"HUM-0035","named":false}),
  villageGirl:Object.freeze({"name":"村娘","icon":"🌼","hp":56,"atk":2,"move":2,"range":2,"number":"00082","species":"HUM","speciesNumber":"HUM-0036","named":false}),
  merchant:Object.freeze({"name":"行商人","icon":"🧳","hp":66,"atk":3,"move":2,"range":2,"number":"00083","species":"HUM","speciesNumber":"HUM-0037","named":false}),
  willOWisp:Object.freeze({"name":"迷い火","icon":"🔥","hp":42,"atk":2,"move":2,"range":3,"number":"00084","species":"DEM","speciesNumber":"DEM-0008","named":false}),
  ghost:Object.freeze({"name":"ゴースト","icon":"👻","hp":58,"atk":3,"move":3,"range":1,"number":"00085","species":"UND","speciesNumber":"UND-0004","named":false}),
  poisonMushroom:Object.freeze({"name":"毒キノコ","icon":"🍄","hp":68,"atk":3,"move":1,"range":2,"number":"00086","species":"PSN","speciesNumber":"PSN-0004","named":false}),
  ogre:Object.freeze({"name":"オーガ","icon":"👹","hp":108,"atk":5,"move":2,"range":1,"number":"00087","species":"DEM","speciesNumber":"DEM-0009","named":false}),

  teito:Object.freeze({"name":"皇城 帝人","icon":"♛","hp":94,"atk":6,"move":3,"range":1,"number":"00061","species":"HUM","speciesNumber":"HUM-0026","named":true}),
  rihito:Object.freeze({"name":"久世 理人","icon":"♟","hp":68,"atk":4,"move":2,"range":3,"number":"00062","species":"HUM","speciesNumber":"HUM-0027","named":true}),
  sho:Object.freeze({"name":"早瀬 翔","icon":"⚡","hp":76,"atk":5,"move":5,"range":2,"number":"00063","species":"HUM","speciesNumber":"HUM-0028","named":true}),
  shogiClubMember:Object.freeze({"name":"将棋部員","icon":"♟","hp":76,"atk":3,"move":2,"range":3,"number":"00064","species":"HUM","speciesNumber":"HUM-0029","named":false}),
  libraryCommittee:Object.freeze({"name":"図書委員","icon":"📚","hp":76,"atk":3,"move":2,"range":3,"number":"00065","species":"HUM","speciesNumber":"HUM-0030","named":false}),
  ordinaryStudent:Object.freeze({"name":"普通の男子学生","icon":"🎓","hp":84,"atk":4,"move":3,"range":1,"number":"00066","species":"HUM","speciesNumber":"HUM-0031","named":false}),
  judoClubMember:Object.freeze({"name":"柔道部員","icon":"🥋","hp":94,"atk":3,"move":2,"range":1,"number":"00067","species":"HUM","speciesNumber":"HUM-0032","named":false}),
  soccerClubMember:Object.freeze({"name":"サッカー部員","icon":"⚽","hp":70,"atk":3,"move":4,"range":2,"number":"00068","species":"HUM","speciesNumber":"HUM-0033","named":false}),
  baseballClubMember:Object.freeze({"name":"野球部員","icon":"⚾","hp":76,"atk":3,"move":2,"range":2,"number":"00069","species":"HUM","speciesNumber":"HUM-0034","named":false}),

  mika:Object.freeze({"name":"黒咲 美歌","icon":"🎤","hp":110,"atk":4,"move":3,"range":3,"number":"00060","species":"IDL","speciesNumber":"IDL-0002","named":true}),
  archeterna:Object.freeze({"name":"始祖の吸血姫 アルシェテルナ","icon":"🦇","hp":65,"atk":1,"move":6,"range":3,"number":"00070","species":"VAM","speciesNumber":"VAM-0001","named":true}),
  lucia:Object.freeze({"name":"ルシア","icon":"🦇","hp":80,"atk":5,"move":4,"range":1,"number":"00071","species":"VAM","speciesNumber":"VAM-0002","named":true}),
  mirua:Object.freeze({"name":"ミルア","icon":"🦇","hp":70,"atk":4,"move":3,"range":2,"number":"00072","species":"VAM","speciesNumber":"VAM-0003","named":true}),
  valeria:Object.freeze({"name":"ヴァレリア","icon":"🦇","hp":100,"atk":4,"move":2,"range":2,"number":"00073","species":"VAM","speciesNumber":"VAM-0004","named":true}),

  luna:Object.freeze({"name":"七瀬 月","icon":"⭐","hp":150,"atk":5,"move":4,"range":3,"number":"00034","species":"IDL","speciesNumber":"IDL-0001","named":true}),
  meilin:Object.freeze({"name":"ミーリン","icon":"🦋","hp":76,"atk":6,"move":4,"range":1,"number":"00035","species":"PSN","speciesNumber":"PSN-0001","named":true}),
  lucrezia:Object.freeze({"name":"ルクレシア","icon":"🍷","hp":84,"atk":5,"move":2,"range":4,"number":"00036","species":"PSN","speciesNumber":"PSN-0002","named":true}),
  melusine:Object.freeze({"name":"メリュジーヌ","icon":"🐍","hp":120,"atk":7,"move":3,"range":2,"number":"00037","species":"PSN","speciesNumber":"PSN-0003","named":true}),
  lichLord:Object.freeze({"name":"リッチロード","icon":"💀","hp":58,"atk":8,"move":1,"range":5,"number":"00031","species":"UND","speciesNumber":"UND-0002","named":false}),
  iceWitch:Object.freeze({"name":"氷雪の魔女","icon":"❄️","hp":92,"atk":7,"move":3,"range":4,"number":"00032","species":"HUM","speciesNumber":"HUM-0012","named":false}),
  magicGolem:Object.freeze({"name":"マジックゴーレム","icon":"🔷","hp":76,"atk":5,"move":1,"range":2,"number":"00033","species":"GOL","speciesNumber":"GOL-0004","named":false}),
  hathor:Object.freeze({"name": "ハトホル", "icon": "🐄", "hp": 118, "atk": 7, "move": 2, "range": 4, "number": "00028", "species": "BOV", "speciesNumber": "BOV-0001", "named": true}),
  baal:Object.freeze({"name": "バアル", "icon": "🐄", "hp": 100, "atk": 8, "move": 2, "range": 1, "number": "00029", "species": "BOV", "speciesNumber": "BOV-0002", "named": true}),
  nandi:Object.freeze({"name": "ナンディ", "icon": "🐄", "hp": 110, "atk": 5, "move": 2, "range": 3, "number": "00030", "species": "BOV", "speciesNumber": "BOV-0003", "named": true}),

  nagi:Object.freeze({name:"月城 凪",icon:"🏹",hp:78,atk:5,move:2,range:4,number:"00026",species:"HUM",speciesNumber:"HUM-0010",named:true}),
  yuzu:Object.freeze({name:"緋村 柚",icon:"🗡️",hp:76,atk:6,move:4,range:1,number:"00027",species:"HUM",speciesNumber:"HUM-0011",named:true}),
  king: ROYAL_FORMS.king,
  knight: Object.freeze({ name: '騎士', icon: '♞︎', hp: 92, atk: 4, move: 2, range: 1, named: false , number:'00016',species:'HUM',speciesNumber:'HUM-0006'}),
  archer: Object.freeze({ name: '弓兵', icon: '🏹', hp: 64, atk: 3, move: 1, range: 3, named: false , number:'00017',species:'HUM',speciesNumber:'HUM-0007'}),
  mage: Object.freeze({ name: '魔法使い', icon: '🔮', hp: 76, atk: 5, move: 1, range: 3, named: false , number:'00018',species:'HUM',speciesNumber:'HUM-0008'}),
  slime: Object.freeze({ name: 'スライム', icon: '💧', hp: 50, atk: 2, move: 1, range: 1, named: false , number:'00019',species:'DEM',speciesNumber:'DEM-0002'}),
  goblin: Object.freeze({ name: 'ゴブリン', icon: '👺', hp: 66, atk: 3, move: 2, range: 1, named: false , number:'00020',species:'DEM',speciesNumber:'DEM-0003'}),
  orc: Object.freeze({ name: 'オーク', icon: '🪓', hp: 90, atk: 4, move: 1, range: 1, named: false , number:'00021',species:'DEM',speciesNumber:'DEM-0004'}),
  golem: Object.freeze({ name: 'ゴーレム', icon: '🗿', hp: 90, atk: 5, move: 1, range: 1, named: false , number:'00022',species:'GOL',speciesNumber:'GOL-0003'}),
  hamster: Object.freeze({ name: 'ハムスター', icon: '🐹', hp: 60, atk: 3, move: 3, range: 1, named: false , number:'00023',species:'BST',speciesNumber:'BST-0006'}),
  dragon: Object.freeze({ name: 'ドラゴン', icon: '🐉', hp: 140, atk: 8, move: 2, range: 2, named: false , number:'00024',species:'DRG',speciesNumber:'DRG-0002'}),
  heavyKnight: Object.freeze({name:'重騎士',icon:'🛡️',hp:102,atk:5,move:1,range:1, named: false, number:'00025',species:'HUM',speciesNumber:'HUM-0009'}),
  mikoto: Object.freeze({ name: '名切 命', icon: '🗡️', hp: 90, atk: 7, move: 5, range: 1, number:'00001', species:'HUM', speciesNumber:'HUM-0001', named: true }),
  adamantiteGolem: Object.freeze({name:'アダマンタイトゴーレム',icon:'🛡️',hp:188,atk:8,move:1,range:2,number:'00002',species:'GOL',speciesNumber:'GOL-0001',named:false}),
  goldenBehemoth: Object.freeze({name:'ゴールデンベヒーモス',icon:'🦬',hp:102,atk:8,move:1,range:1,number:'00003',species:'BST',speciesNumber:'BST-0001',named:false}),
  ironGolem: Object.freeze({name:'アイアンゴーレム',icon:'🦾',hp:100,atk:5,move:1,range:1,number:'00004',species:'GOL',speciesNumber:'GOL-0002',named:false}),
  stoneTurtle: Object.freeze({name:'ストーンタートル',icon:'🐢',hp:100,atk:4,move:1,range:1,number:'00005',species:'BST',speciesNumber:'BST-0002',named:false}),
  shieldSoldier: Object.freeze({name:'大盾兵',icon:'🛡️',hp:96,atk:3,move:1,range:1,number:'00006',species:'HUM',speciesNumber:'HUM-0002',named:false}),
  gargoyle: Object.freeze({name:'ガーゴイル',icon:'🦇',hp:82,atk:3,move:1,range:1,number:'00007',species:'DEM',speciesNumber:'DEM-0001',named:false}),
  royalGuard: Object.freeze({name:'近衛兵',icon:'🛡️',hp:76,atk:3,move:1,range:1,number:'00008',species:'HUM',speciesNumber:'HUM-0003',named:false}),
  kirin: Object.freeze({"name":"麒麟","icon":"🦄","hp":162,"atk":9,"move":5,"range":1,"number":"00009","species":"BST","speciesNumber":"BST-0003","named":false}),
  fenrir: Object.freeze({"name":"フェンリル","icon":"🐺","hp":96,"atk":7,"move":4,"range":1,"number":"00010","species":"BST","speciesNumber":"BST-0004","named":false}),
  dullahan: Object.freeze({"name":"デュラハン","icon":"⚔️","hp":68,"atk":6,"move":4,"range":1,"number":"00011","species":"UND","speciesNumber":"UND-0001","named":false}),
  kunoichi: Object.freeze({"name":"くノ一","icon":"🥷","hp":80,"atk":5,"move":3,"range":1,"number":"00012","species":"HUM","speciesNumber":"HUM-0004","named":false}),
  wyvern: Object.freeze({"name":"ワイバーン","icon":"🐲","hp":94,"atk":4,"move":3,"range":1,"number":"00013","species":"DRG","speciesNumber":"DRG-0001","named":false}),
  bandit: Object.freeze({"name":"山賊","icon":"🪓","hp":68,"atk":4,"move":3,"range":1,"number":"00014","species":"HUM","speciesNumber":"HUM-0005","named":false}),
  wolf: Object.freeze({"name":"ウルフ","icon":"🐺","hp":64,"atk":3,"move":2,"range":1,"number":"00015","species":"BST","speciesNumber":"BST-0005","named":false}),
  kobold:Object.freeze({"name":"コボルト","icon":"🐶","number":"00038","speciesNumber":"BST-0007","species":"BST","hp":58,"atk":3,"move":2,"range":1,"named":false}),
  mandragora:Object.freeze({"name":"マンドラゴラ","icon":"🌱","number":"00039","speciesNumber":"DEM-0005","species":"DEM","hp":52,"atk":2,"move":1,"range":2,"named":false}),
  metalSpider:Object.freeze({"name":"メタルスパイダー","icon":"🕷️","number":"00040","speciesNumber":"INS-0001","species":"INS","hp":74,"atk":2,"move":2,"range":1,"named":false}),
  apprenticeSwordsman:Object.freeze({"name":"見習い剣士","icon":"⚔️","number":"00041","speciesNumber":"HUM-0013","species":"HUM","hp":70,"atk":3,"move":1,"range":1,"named":false}),
  apprenticeMage:Object.freeze({"name":"見習い魔術師","icon":"🪄","number":"00042","speciesNumber":"HUM-0014","species":"HUM","hp":44,"atk":3,"move":1,"range":2,"named":false}),
  foxCub:Object.freeze({"name":"子狐","icon":"🦊","number":"00043","speciesNumber":"BST-0009","species":"BST","hp":50,"atk":2,"move":3,"range":1,"named":false}),
  yuito:Object.freeze({"name":"流離う結人","icon":"⚔️","number":"00044","speciesNumber":"HUM-0015","species":"HUM","hp":100,"atk":8,"move":3,"range":1,"named":true}),
  iori:Object.freeze({"name":"神影 伊織","icon":"🔮","number":"00045","speciesNumber":"HUM-0016","species":"HUM","hp":62,"atk":4,"move":2,"range":3,"named":true}),
  kyudoGirl:Object.freeze({"name":"弓道少女","icon":"🏹","number":"00046","speciesNumber":"HUM-0017","species":"HUM","hp":54,"atk":4,"move":1,"range":4,"named":false}),
  trackGirl:Object.freeze({"name":"陸上少女","icon":"🏃‍♀️","number":"00047","speciesNumber":"HUM-0018","species":"HUM","hp":76,"atk":4,"move":4,"range":1,"named":false}),
  delinquent:Object.freeze({"name":"不良学生","icon":"👊","number":"00048","speciesNumber":"HUM-0019","species":"HUM","hp":86,"atk":5,"move":2,"range":1,"named":false}),
  skeleton:Object.freeze({"name":"スケルトン","icon":"💀","number":"00049","speciesNumber":"UND-0003","species":"UND","hp":78,"atk":3,"move":1,"range":1,"named":false}),
  lizardman:Object.freeze({"name":"リザードマン","icon":"🦎","number":"00050","speciesNumber":"DEM-0006","species":"DEM","hp":76,"atk":4,"move":2,"range":2,"named":false}),
  killerBee:Object.freeze({"name":"キラービー","icon":"🐝","number":"00051","speciesNumber":"INS-0002","species":"INS","hp":44,"atk":2,"move":2,"range":1,"named":false}),
  mimic:Object.freeze({"name":"ミミック","icon":"🧰","number":"00052","speciesNumber":"DEM-0007","species":"DEM","hp":84,"atk":3,"move":1,"range":1,"named":false}),
  thief:Object.freeze({"name":"シーフ","icon":"🗡️","number":"00053","speciesNumber":"HUM-0020","species":"HUM","hp":56,"atk":4,"move":3,"range":1,"named":false}),
  nun:Object.freeze({"name":"修道女","icon":"✝️","number":"00054","speciesNumber":"HUM-0021","species":"HUM","hp":60,"atk":2,"move":1,"range":2,"named":false}),
  owl:Object.freeze({"name":"オウル","icon":"🦉","number":"00055","speciesNumber":"BST-0011","species":"BST","hp":58,"atk":3,"move":3,"range":2,"named":false}),
  highMage:Object.freeze({"name":"高位魔術師","icon":"🔮","number":"00056","speciesNumber":"HUM-0022","species":"HUM","hp":68,"atk":6,"move":1,"range":4,"named":false}),
  kotone:Object.freeze({"name":"桜庭 琴音","icon":"🎸","number":"00057","speciesNumber":"HUM-0023","species":"HUM","hp":82,"atk":5,"move":2,"range":3,"named":true}),
  shion:Object.freeze({"name":"月代 詩音","icon":"🎸","number":"00058","speciesNumber":"HUM-0024","species":"HUM","hp":100,"atk":5,"move":2,"range":2,"named":true}),
  kanade:Object.freeze({"name":"朝比奈 奏","icon":"🥁","number":"00059","speciesNumber":"HUM-0025","species":"HUM","hp":112,"atk":10,"move":0,"range":1,"named":true}),
  chick:Object.freeze({"name":"ヒヨコ","icon":"🐥","hp":46,"atk":2,"move":3,"range":1,"number":"00088","species":"BST","speciesNumber":"BST-0016","named":false}),
  squirrel:Object.freeze({"name":"リス","icon":"🐿️","hp":48,"atk":3,"move":3,"range":2,"number":"00089","species":"BST","speciesNumber":"BST-0017","named":false}),
  hedgehog:Object.freeze({"name":"ハリネズミ","icon":"🦔","hp":66,"atk":2,"move":1,"range":1,"number":"00090","species":"BST","speciesNumber":"BST-0018","named":false}),
  mole:Object.freeze({"name":"モグラ","icon":"🦡","hp":60,"atk":3,"move":2,"range":1,"number":"00091","species":"BST","speciesNumber":"BST-0019","named":false}),
  duck:Object.freeze({"name":"アヒル","icon":"🦆","hp":62,"atk":2,"move":2,"range":2,"number":"00092","species":"BST","speciesNumber":"BST-0020","named":false}),
  piglet:Object.freeze({"name":"子ブタ","icon":"🐷","hp":70,"atk":3,"move":2,"range":1,"number":"00093","species":"BST","speciesNumber":"BST-0021","named":false}),
  hen:Object.freeze({"name":"母鶏","icon":"🐔","hp":88,"atk":3,"move":2,"range":1,"number":"00094","species":"BST","speciesNumber":"BST-0022","named":false}),
  boar:Object.freeze({"name":"イノシシ","icon":"🐗","hp":82,"atk":4,"move":3,"range":1,"number":"00095","species":"BST","speciesNumber":"BST-0023","named":false}),
  alpaca:Object.freeze({"name":"アルパカ","icon":"🦙","hp":60,"atk":3,"move":2,"range":3,"number":"00096","species":"BST","speciesNumber":"BST-0024","named":false}),
  kangaroo:Object.freeze({"name":"カンガルー","icon":"🦘","hp":78,"atk":4,"move":3,"range":1,"number":"00097","species":"BST","speciesNumber":"BST-0025","named":false}),
  bakersDaughter:Object.freeze({"name":"パン屋の娘","icon":"🥖","hp":52,"atk":2,"move":2,"range":2,"number":"00098","species":"HUM","speciesNumber":"HUM-0038","named":false}),
  woodcutter:Object.freeze({"name":"木こり","icon":"🪓","hp":78,"atk":4,"move":1,"range":1,"number":"00099","species":"HUM","speciesNumber":"HUM-0039","named":false}),
  fisher:Object.freeze({"name":"釣り人","icon":"🎣","hp":58,"atk":3,"move":1,"range":3,"number":"00100","species":"HUM","speciesNumber":"HUM-0040","named":false}),
  laundryGirl:Object.freeze({"name":"洗濯娘","icon":"🧺","hp":54,"atk":2,"move":3,"range":1,"number":"00101","species":"HUM","speciesNumber":"HUM-0041","named":false}),
  postman:Object.freeze({"name":"郵便配達員","icon":"✉️","hp":52,"atk":2,"move":4,"range":1,"number":"00102","species":"HUM","speciesNumber":"HUM-0042","named":false}),
  drunkard:Object.freeze({"name":"酔っ払い","icon":"🍺","hp":64,"atk":3,"move":2,"range":1,"number":"00103","species":"HUM","speciesNumber":"HUM-0043","named":false}),
  blacksmith:Object.freeze({"name":"鍛冶屋","icon":"⚒️","hp":86,"atk":4,"move":1,"range":1,"number":"00104","species":"HUM","speciesNumber":"HUM-0044","named":false}),
  innkeeper:Object.freeze({"name":"宿屋の女将","icon":"🏠","hp":82,"atk":3,"move":2,"range":1,"number":"00105","species":"HUM","speciesNumber":"HUM-0045","named":false}),
  bard:Object.freeze({"name":"吟遊詩人","icon":"🎶","hp":60,"atk":2,"move":2,"range":3,"number":"00106","species":"HUM","speciesNumber":"HUM-0046","named":false}),
  dancer:Object.freeze({"name":"踊り子","icon":"💃","hp":56,"atk":3,"move":3,"range":2,"number":"00107","species":"HUM","speciesNumber":"HUM-0047","named":false}),
  candleBoy:Object.freeze({"name":"ロウソク小僧","icon":"🕯️","hp":52,"atk":2,"move":1,"range":3,"number":"00108","species":"DEM","speciesNumber":"DEM-0010","named":false}),
  jarFrog:Object.freeze({"name":"ツボガエル","icon":"🐸","hp":78,"atk":2,"move":1,"range":1,"number":"00109","species":"BST","speciesNumber":"BST-0026","named":false}),
  cottonCloud:Object.freeze({"name":"わたあめ雲","icon":"☁️","hp":40,"atk":2,"move":2,"range":2,"number":"00110","species":"DEM","speciesNumber":"DEM-0011","named":false}),
  walkingCactus:Object.freeze({"name":"歩くサボテン","icon":"🌵","hp":62,"atk":2,"move":1,"range":3,"number":"00111","species":"DEM","speciesNumber":"DEM-0012","named":false}),
  ghostBroom:Object.freeze({"name":"おばけホウキ","icon":"🧹","hp":48,"atk":2,"move":3,"range":1,"number":"00112","species":"DEM","speciesNumber":"DEM-0013","named":false}),
  pebble:Object.freeze({"name":"岩ころ","icon":"🪨","hp":100,"atk":1,"move":1,"range":1,"number":"00113","species":"GOL","speciesNumber":"GOL-0005","named":false}),
  gemHermitCrab:Object.freeze({"name":"宝石ヤドカリ","icon":"🐚","hp":90,"atk":3,"move":1,"range":1,"number":"00114","species":"BST","speciesNumber":"BST-0027","named":false}),
  balloonFish:Object.freeze({"name":"バルーンフィッシュ","icon":"🐡","hp":68,"atk":2,"move":2,"range":2,"number":"00115","species":"BST","speciesNumber":"BST-0028","named":false}),
  clockworkBeetle:Object.freeze({"name":"カラクリ甲虫","icon":"⚙️","hp":80,"atk":4,"move":2,"range":1,"number":"00116","species":"GOL","speciesNumber":"GOL-0006","named":false}),
  spellbook:Object.freeze({"name":"魔導書","icon":"📖","hp":48,"atk":3,"move":2,"range":3,"number":"00117","species":"DEM","speciesNumber":"DEM-0014","named":false}),
  sparrow:Object.freeze({"name":"スズメ","icon":"🐦","number":"00118","species":"BST","speciesNumber":"BST-0029","hp":42,"atk":2,"move":4,"range":1,"named":false}),
  tanuki:Object.freeze({"name":"タヌキ","icon":"🦝","number":"00119","species":"BST","speciesNumber":"BST-0030","hp":68,"atk":3,"move":2,"range":1,"named":false}),
  flyingSquirrel:Object.freeze({"name":"ムササビ","icon":"🐿️","number":"00120","species":"BST","speciesNumber":"BST-0031","hp":48,"atk":3,"move":4,"range":1,"named":false}),
  firefly:Object.freeze({"name":"ホタル","icon":"✨","number":"00121","species":"INS","speciesNumber":"INS-0003","hp":36,"atk":2,"move":2,"range":3,"named":false}),
  pillBug:Object.freeze({"name":"ダンゴムシ","icon":"🪲","number":"00122","species":"INS","speciesNumber":"INS-0004","hp":74,"atk":2,"move":1,"range":1,"named":false}),
  katydid:Object.freeze({"name":"キリギリス","icon":"🦗","number":"00123","species":"INS","speciesNumber":"INS-0005","hp":46,"atk":3,"move":3,"range":1,"named":false}),
  sikaDeer:Object.freeze({"name":"ニホンジカ","icon":"🦌","number":"00124","species":"BST","speciesNumber":"BST-0032","hp":84,"atk":4,"move":3,"range":1,"named":false}),
  kingfisher:Object.freeze({"name":"カワセミ","icon":"🐦","number":"00125","species":"BST","speciesNumber":"BST-0033","hp":52,"atk":3,"move":3,"range":2,"named":false}),
  rhinocerosBeetle:Object.freeze({"name":"カブトムシ","icon":"🪲","number":"00126","species":"INS","speciesNumber":"INS-0006","hp":88,"atk":4,"move":2,"range":1,"named":false}),
  stagBeetle:Object.freeze({"name":"オオクワガタ","icon":"🪲","number":"00127","species":"INS","speciesNumber":"INS-0007","hp":76,"atk":4,"move":2,"range":1,"named":false}),
  takoyakiVendor:Object.freeze({"name":"たこ焼き屋","icon":"🐙","number":"00128","species":"HUM","speciesNumber":"HUM-0048","hp":72,"atk":3,"move":2,"range":1,"named":false}),
  goldfishGirl:Object.freeze({"name":"金魚すくいの娘","icon":"🐠","number":"00129","species":"HUM","speciesNumber":"HUM-0049","hp":48,"atk":2,"move":3,"range":1,"named":false}),
  ramuneVendor:Object.freeze({"name":"ラムネ売り","icon":"🥤","number":"00130","species":"HUM","speciesNumber":"HUM-0050","hp":56,"atk":2,"move":2,"range":2,"named":false}),
  maskVendor:Object.freeze({"name":"お面屋","icon":"🎭","number":"00131","species":"HUM","speciesNumber":"HUM-0051","hp":58,"atk":3,"move":2,"range":2,"named":false}),
  cottonCandyVendor:Object.freeze({"name":"綿あめ屋","icon":"🍭","number":"00132","species":"HUM","speciesNumber":"HUM-0052","hp":60,"atk":2,"move":2,"range":2,"named":false}),
  hyottoko:Object.freeze({"name":"ひょっとこ","icon":"🎭","number":"00133","species":"HUM","speciesNumber":"HUM-0053","hp":62,"atk":2,"move":3,"range":1,"named":false}),
  fireworksMaker:Object.freeze({"name":"花火師","icon":"🎇","number":"00134","species":"HUM","speciesNumber":"HUM-0054","hp":54,"atk":3,"move":1,"range":3,"named":false}),
  mikoshiBearer:Object.freeze({"name":"神輿の担ぎ手","icon":"🏮","number":"00135","species":"HUM","speciesNumber":"HUM-0055","hp":92,"atk":4,"move":2,"range":1,"named":false}),
  taikoDrummer:Object.freeze({"name":"和太鼓奏者","icon":"🥁","number":"00136","species":"HUM","speciesNumber":"HUM-0056","hp":78,"atk":3,"move":2,"range":2,"named":false}),
  kaguraMaiden:Object.freeze({"name":"神楽巫女","icon":"⛩️","number":"00137","species":"HUM","speciesNumber":"HUM-0057","hp":58,"atk":3,"move":2,"range":3,"named":false}),
  lanternBoy:Object.freeze({"name":"提灯小僧","icon":"🏮","number":"00138","species":"DEM","speciesNumber":"DEM-0015","hp":50,"atk":2,"move":2,"range":3,"named":false}),
  ghostSandals:Object.freeze({"name":"化け草履","icon":"🩴","number":"00139","species":"DEM","speciesNumber":"DEM-0016","hp":54,"atk":2,"move":4,"range":1,"named":false}),
  karakasa:Object.freeze({"name":"からかさ","icon":"☂️","number":"00140","species":"DEM","speciesNumber":"DEM-0017","hp":68,"atk":2,"move":2,"range":1,"named":false}),
  candyApple:Object.freeze({"name":"りんご飴","icon":"🍎","number":"00141","species":"DEM","speciesNumber":"DEM-0018","hp":44,"atk":3,"move":2,"range":2,"named":false}),
  pinwheelSpirit:Object.freeze({"name":"風車の精","icon":"🌬️","number":"00142","species":"DEM","speciesNumber":"DEM-0019","hp":42,"atk":2,"move":3,"range":2,"named":false}),
  origamiCrane:Object.freeze({"name":"折り鶴","icon":"🕊️","number":"00143","species":"DEM","speciesNumber":"DEM-0020","hp":38,"atk":2,"move":4,"range":1,"named":false}),
  daruma:Object.freeze({"name":"だるま","icon":"🔴","number":"00144","species":"GOL","speciesNumber":"GOL-0007","hp":54,"atk":1,"move":1,"range":1,"named":false}),
  manekiNeko:Object.freeze({"name":"招き猫","icon":"🐈","number":"00145","species":"GOL","speciesNumber":"GOL-0008","hp":66,"atk":3,"move":2,"range":2,"named":false}),
  lionDancer:Object.freeze({"name":"獅子舞","icon":"🦁","number":"00146","species":"DEM","speciesNumber":"DEM-0021","hp":86,"atk":4,"move":2,"range":1,"named":false}),
  goldfishDragon:Object.freeze({"name":"金魚竜","icon":"🐲","number":"00147","species":"DRG","speciesNumber":"DRG-0003","hp":60,"atk":2,"move":2,"range":2,"named":false}),
  chronoa:Object.freeze({"name":"未来の死神 クロノア","icon":"⌛","number":"00148","species":"TIM","speciesNumber":"TIM-0001","hp":108,"atk":6,"move":3,"range":2,"named":true}),
  bastet:Object.freeze({"name":"古の猫神 バステト","icon":"🐈","number":"00149","species":"TIM","speciesNumber":"TIM-0002","hp":92,"atk":5,"move":4,"range":1,"named":true}),
  estelle:Object.freeze({"name":"過去の継承者 エステル","icon":"🕰️","number":"00150","species":"TIM","speciesNumber":"TIM-0003","hp":78,"atk":4,"move":3,"range":3,"named":true}),
  springFlowerSeller:Object.freeze({"name":"春告げの花売り","icon":"✦","number":"00151","species":"HUM","speciesNumber":"HUM-0058","hp":44,"atk":2,"move":3,"range":2,"named":false}),
  seamstress:Object.freeze({"name":"仕立屋の針子","icon":"✦","number":"00152","species":"HUM","speciesNumber":"HUM-0059","hp":40,"atk":3,"move":2,"range":2,"named":false}),
  clogCourier:Object.freeze({"name":"木靴の配達娘","icon":"✦","number":"00153","species":"HUM","speciesNumber":"HUM-0060","hp":36,"atk":1,"move":6,"range":1,"named":false}),
  pastryGirl:Object.freeze({"name":"焼き菓子屋の娘","icon":"✦","number":"00154","species":"HUM","speciesNumber":"HUM-0061","hp":54,"atk":2,"move":2,"range":1,"named":false}),
  ferryGirl:Object.freeze({"name":"渡し舟の船頭娘","icon":"✦","number":"00155","species":"HUM","speciesNumber":"HUM-0062","hp":66,"atk":3,"move":2,"range":1,"named":false}),
  tavernGirl:Object.freeze({"name":"酒場の看板娘","icon":"✦","number":"00156","species":"HUM","speciesNumber":"HUM-0063","hp":56,"atk":2,"move":3,"range":2,"named":false}),
  bellGirl:Object.freeze({"name":"時計塔の鐘つき娘","icon":"✦","number":"00157","species":"HUM","speciesNumber":"HUM-0064","hp":74,"atk":3,"move":2,"range":2,"named":false}),
  glassGirl:Object.freeze({"name":"硝子工房の娘","icon":"✦","number":"00158","species":"HUM","speciesNumber":"HUM-0065","hp":52,"atk":4,"move":2,"range":2,"named":false}),
  flagGirl:Object.freeze({"name":"旗振りの楽団娘","icon":"✦","number":"00159","species":"HUM","speciesNumber":"HUM-0066","hp":62,"atk":3,"move":3,"range":2,"named":false}),
  cauldronCook:Object.freeze({"name":"大鍋の料理番","icon":"✦","number":"00160","species":"HUM","speciesNumber":"HUM-0067","hp":90,"atk":4,"move":1,"range":1,"named":false}),
  shieldPage:Object.freeze({"name":"小盾の従騎士","icon":"✦","number":"00161","species":"HUM","speciesNumber":"HUM-0068","hp":72,"atk":3,"move":2,"range":1,"named":false}),
  starChartApprentice:Object.freeze({"name":"星図描きの見習い","icon":"✦","number":"00162","species":"HUM","speciesNumber":"HUM-0069","hp":38,"atk":2,"move":2,"range":3,"named":false}),
  lanternScout:Object.freeze({"name":"ランタン斥候","icon":"✦","number":"00163","species":"HUM","speciesNumber":"HUM-0070","hp":46,"atk":2,"move":4,"range":1,"named":false}),
  noviceSwordDancer:Object.freeze({"name":"駆け出しの剣舞士","icon":"✦","number":"00164","species":"HUM","speciesNumber":"HUM-0071","hp":50,"atk":3,"move":3,"range":1,"named":false}),
  treasureAppraiser:Object.freeze({"name":"宝箱の鑑定士","icon":"✦","number":"00165","species":"HUM","speciesNumber":"HUM-0072","hp":48,"atk":2,"move":2,"range":2,"named":false}),
  trumpetApprentice:Object.freeze({"name":"見習いラッパ手","icon":"✦","number":"00166","species":"HUM","speciesNumber":"HUM-0073","hp":52,"atk":2,"move":3,"range":2,"named":false}),
  meteorArcher:Object.freeze({"name":"流星の弓使い","icon":"✦","number":"00167","species":"HUM","speciesNumber":"HUM-0074","hp":52,"atk":3,"move":2,"range":3,"named":false}),
  tinyHammerHero:Object.freeze({"name":"大槌のちび勇者","icon":"✦","number":"00168","species":"HUM","speciesNumber":"HUM-0075","hp":84,"atk":4,"move":2,"range":1,"named":false}),
  balloonExplorer:Object.freeze({"name":"風船の探検家","icon":"✦","number":"00169","species":"HUM","speciesNumber":"HUM-0076","hp":54,"atk":3,"move":4,"range":2,"named":false}),
  whiteWingWarder:Object.freeze({"name":"白羽の結界師","icon":"✦","number":"00170","species":"HUM","speciesNumber":"HUM-0077","hp":60,"atk":3,"move":2,"range":2,"named":false}),
  moonRabbitGirl:Object.freeze({"name":"月跳びの兎娘","icon":"✦","number":"00171","species":"DMI","speciesNumber":"DMI-0001","hp":40,"atk":2,"move":4,"range":1,"named":false}),
  cloudSheepGirl:Object.freeze({"name":"綿雲の羊娘","icon":"✦","number":"00172","species":"DMI","speciesNumber":"DMI-0002","hp":68,"atk":2,"move":2,"range":1,"named":false}),
  nutSquirrelGirl:Object.freeze({"name":"木の実のリス娘","icon":"✦","number":"00173","species":"DMI","speciesNumber":"DMI-0003","hp":42,"atk":2,"move":3,"range":3,"named":false}),
  pearlMermaid:Object.freeze({"name":"真珠の人魚","icon":"✦","number":"00174","species":"DMI","speciesNumber":"DMI-0004","hp":46,"atk":2,"move":2,"range":2,"named":false}),
  windChimeFoxGirl:Object.freeze({"name":"風鈴の狐娘","icon":"✦","number":"00175","species":"DMI","speciesNumber":"DMI-0005","hp":44,"atk":3,"move":2,"range":2,"named":false}),
  hatterCatGirl:Object.freeze({"name":"帽子屋の猫娘","icon":"✦","number":"00176","species":"DMI","speciesNumber":"DMI-0006","hp":50,"atk":2,"move":3,"range":1,"named":false}),
  flowerCrownElf:Object.freeze({"name":"花冠の森エルフ","icon":"✦","number":"00177","species":"DMI","speciesNumber":"DMI-0007","hp":56,"atk":3,"move":2,"range":3,"named":false}),
  sandSeaWolfGirl:Object.freeze({"name":"砂海の狼娘","icon":"✦","number":"00178","species":"DMI","speciesNumber":"DMI-0008","hp":76,"atk":4,"move":3,"range":1,"named":false}),
  stardustDevil:Object.freeze({"name":"星屑の小悪魔","icon":"✦","number":"00179","species":"DEM","speciesNumber":"DEM-0022","hp":58,"atk":3,"move":3,"range":2,"named":false}),
  amberHornDragonGirl:Object.freeze({"name":"琥珀角の竜娘","icon":"✦","number":"00180","species":"DRG","speciesNumber":"DRG-0004","hp":88,"atk":4,"move":2,"range":1,"named":false}),
  courtMaid:Object.freeze({"name":"宮廷侍女","icon":"✦","number":"00181","species":"HUM","speciesNumber":"HUM-0078","hp":72,"atk":3,"move":3,"range":1,"named":false}),
  rosePerfumer:Object.freeze({"name":"薔薇の香水師","icon":"✦","number":"00182","species":"HUM","speciesNumber":"HUM-0079","hp":62,"atk":3,"move":2,"range":3,"named":false}),
  winemaker:Object.freeze({"name":"ワイン醸造家","icon":"✦","number":"00183","species":"HUM","speciesNumber":"HUM-0080","hp":76,"atk":3,"move":2,"range":2,"named":false}),
  femaleCaptain:Object.freeze({"name":"港町の女船長","icon":"✦","number":"00184","species":"HUM","speciesNumber":"HUM-0081","hp":92,"atk":4,"move":2,"range":1,"named":false}),
  whiteGloveButler:Object.freeze({"name":"白手袋の女執事","icon":"✦","number":"00185","species":"HUM","speciesNumber":"HUM-0082","hp":88,"atk":4,"move":3,"range":1,"named":false}),
  tavernDiva:Object.freeze({"name":"酒場の歌姫","icon":"✦","number":"00186","species":"HUM","speciesNumber":"HUM-0083","hp":68,"atk":3,"move":2,"range":2,"named":false}),
  silverKnight:Object.freeze({"name":"白銀の女騎士","icon":"✦","number":"00187","species":"HUM","speciesNumber":"HUM-0084","hp":110,"atk":5,"move":2,"range":1,"named":false}),
  redRoseLady:Object.freeze({"name":"紅薔薇の貴婦人","icon":"✦","number":"00188","species":"HUM","speciesNumber":"HUM-0085","hp":78,"atk":4,"move":2,"range":2,"named":false}),
  palaceMage:Object.freeze({"name":"王宮魔術師","icon":"✦","number":"00189","species":"HUM","speciesNumber":"HUM-0086","hp":74,"atk":5,"move":1,"range":3,"named":false}),
  maskedPhantomThief:Object.freeze({"name":"仮面の女怪盗","icon":"✦","number":"00190","species":"HUM","speciesNumber":"HUM-0087","hp":76,"atk":4,"move":4,"range":1,"named":false}),
  teahouseOwner:Object.freeze({"name":"茶屋の女将","icon":"✦","number":"00191","species":"HUM","speciesNumber":"HUM-0088","hp":82,"atk":3,"move":2,"range":2,"named":false}),
  scarletParasolArtist:Object.freeze({"name":"朱傘の旅芸人","icon":"✦","number":"00192","species":"HUM","speciesNumber":"HUM-0089","hp":70,"atk":3,"move":3,"range":2,"named":false}),
  biwaPlayer:Object.freeze({"name":"琵琶の奏者","icon":"✦","number":"00193","species":"HUM","speciesNumber":"HUM-0090","hp":64,"atk":4,"move":1,"range":3,"named":false}),
  blackHairedSwordswoman:Object.freeze({"name":"黒髪の女剣客","icon":"✦","number":"00194","species":"HUM","speciesNumber":"HUM-0091","hp":86,"atk":5,"move":2,"range":1,"named":false}),
  jadeApothecary:Object.freeze({"name":"翡翠の薬師","icon":"✦","number":"00195","species":"HUM","speciesNumber":"HUM-0092","hp":72,"atk":3,"move":2,"range":2,"named":false}),
  foreignDancer:Object.freeze({"name":"異国の舞姫","icon":"✦","number":"00196","species":"HUM","speciesNumber":"HUM-0093","hp":70,"atk":3,"move":4,"range":2,"named":false}),
  snowCamelliaMaiden:Object.freeze({"name":"雪椿の巫女","icon":"✦","number":"00197","species":"HUM","speciesNumber":"HUM-0094","hp":82,"atk":4,"move":2,"range":3,"named":false}),
  hundredFlowerCourtesan:Object.freeze({"name":"百花の花魁","icon":"✦","number":"00198","species":"HUM","speciesNumber":"HUM-0095","hp":88,"atk":4,"move":2,"range":2,"named":false}),
  goldenFanStrategist:Object.freeze({"name":"金扇の軍師","icon":"✦","number":"00199","species":"HUM","speciesNumber":"HUM-0096","hp":80,"atk":3,"move":2,"range":3,"named":false}),
  crimsonWarlord:Object.freeze({"name":"紅蓮の女武将","icon":"✦","number":"00200","species":"HUM","speciesNumber":"HUM-0097","hp":104,"atk":5,"move":3,"range":1,"named":false}),
  whiteSnakeBeauty:Object.freeze({"name":"白蛇の美女","icon":"✦","number":"00201","species":"DMI","speciesNumber":"DMI-0009","hp":76,"atk":4,"move":2,"range":2,"named":false}),
  blackPantherWarrior:Object.freeze({"name":"黒豹の女戦士","icon":"✦","number":"00202","species":"DMI","speciesNumber":"DMI-0010","hp":84,"atk":4,"move":4,"range":1,"named":false}),
  butterflyFairy:Object.freeze({"name":"蝶羽の妖精","icon":"✦","number":"00203","species":"DMI","speciesNumber":"DMI-0011","hp":60,"atk":3,"move":4,"range":2,"named":false}),
  coralMermaid:Object.freeze({"name":"珊瑚の人魚","icon":"✦","number":"00204","species":"DMI","speciesNumber":"DMI-0012","hp":74,"atk":3,"move":2,"range":3,"named":false}),
  darkElfBeauty:Object.freeze({"name":"褐色のダークエルフ","icon":"✦","number":"00205","species":"DMI","speciesNumber":"DMI-0013","hp":62,"atk":4,"move":1,"range":4,"named":false}),
  whiteWolfHunter:Object.freeze({"name":"白狼の狩人","icon":"✦","number":"00206","species":"DMI","speciesNumber":"DMI-0014","hp":76,"atk":3,"move":3,"range":2,"named":false}),
  moonlightVampire:Object.freeze({"name":"月光の女吸血鬼","icon":"✦","number":"00207","species":"VAM","speciesNumber":"VAM-0005","hp":92,"atk":4,"move":3,"range":1,"named":false}),
  fallenAngelDiva:Object.freeze({"name":"堕天使の歌姫","icon":"✦","number":"00208","species":"DEM","speciesNumber":"DEM-0023","hp":86,"atk":4,"move":2,"range":3,"named":false}),
  nineTailedFox:Object.freeze({"name":"九尾の妖狐","icon":"✦","number":"00209","species":"DMI","speciesNumber":"DMI-0015","hp":80,"atk":4,"move":3,"range":2,"named":false}),
  azureDragonPrincess:Object.freeze({"name":"蒼天の竜騎姫","icon":"✦","number":"00210","species":"DRG","speciesNumber":"DRG-0005","hp":100,"atk":5,"move":3,"range":1,"named":false}),
  abyssHimari:Object.freeze({"name":"花咲 ひまり","icon":"✦","number":"00211","species":"HUM","speciesNumber":"HUM-0098","hp":74,"atk":3,"move":2,"range":3,"named":true,"reading":"はなさき ひまり","club":"LILY"}),
  abyssKoharu:Object.freeze({"name":"真白 こはる","icon":"✦","number":"00212","species":"HUM","speciesNumber":"HUM-0099","hp":76,"atk":4,"move":3,"range":1,"named":true,"reading":"ましろ こはる","club":"LILY"}),
  abyssRino:Object.freeze({"name":"成瀬 りの","icon":"✦","number":"00213","species":"HUM","speciesNumber":"HUM-0100","hp":68,"atk":3,"move":2,"range":3,"named":true,"reading":"なるせ りの","club":"LILY"}),
  abyssYumi:Object.freeze({"name":"七海 ゆみ","icon":"✦","number":"00214","species":"HUM","speciesNumber":"HUM-0101","hp":80,"atk":3,"move":3,"range":1,"named":true,"reading":"ななみ ゆみ","club":"LILY"}),
  abyssMiku:Object.freeze({"name":"桃瀬 みく","icon":"✦","number":"00215","species":"HUM","speciesNumber":"HUM-0102","hp":78,"atk":4,"move":3,"range":2,"named":true,"reading":"ももせ みく","club":"LILY"}),
  abyssMadoka:Object.freeze({"name":"白石 まどか","icon":"✦","number":"00216","species":"HUM","speciesNumber":"HUM-0103","hp":76,"atk":3,"move":2,"range":3,"named":true,"reading":"しらいし まどか","club":"LILY"}),
  abyssYui:Object.freeze({"name":"星川 ゆい","icon":"✦","number":"00217","species":"HUM","speciesNumber":"HUM-0104","hp":86,"atk":4,"move":2,"range":2,"named":true,"reading":"ほしかわ ゆい","club":"LILY"}),
  abyssHina:Object.freeze({"name":"小鳥遊 ひな","icon":"✦","number":"00218","species":"HUM","speciesNumber":"HUM-0105","hp":82,"atk":4,"move":3,"range":2,"named":true,"reading":"たかなし ひな","club":"LILY"}),
  abyssTsumugi:Object.freeze({"name":"天音 つむぎ","icon":"✦","number":"00219","species":"HUM","speciesNumber":"HUM-0106","hp":90,"atk":4,"move":2,"range":2,"named":true,"reading":"あまね つむぎ","club":"LILY"}),
  abyssKanon:Object.freeze({"name":"白咲 花音","icon":"✦","number":"00220","species":"HUM","speciesNumber":"HUM-0107","hp":88,"atk":4,"move":3,"range":3,"named":true,"reading":"しろさき かのん","club":"LILY"}),
  abyssRuka:Object.freeze({"name":"夏目 ルカ","icon":"✦","number":"00221","species":"HUM","speciesNumber":"HUM-0108","hp":84,"atk":4,"move":3,"range":1,"named":true,"reading":"なつめ るか","club":"ROUGE"}),
  abyssAnna:Object.freeze({"name":"橘 アンナ","icon":"✦","number":"00222","species":"HUM","speciesNumber":"HUM-0109","hp":92,"atk":3,"move":2,"range":1,"named":true,"reading":"たちばな あんな","club":"ROUGE"}),
  abyssRena:Object.freeze({"name":"速水 レナ","icon":"✦","number":"00223","species":"HUM","speciesNumber":"HUM-0110","hp":70,"atk":3,"move":4,"range":1,"named":true,"reading":"はやみ れな","club":"ROUGE"}),
  abyssEma:Object.freeze({"name":"藤崎 エマ","icon":"✦","number":"00224","species":"HUM","speciesNumber":"HUM-0111","hp":66,"atk":4,"move":2,"range":2,"named":true,"reading":"ふじさき えま","club":"ROUGE"}),
  abyssBeni:Object.freeze({"name":"紅林 ベニ","icon":"✦","number":"00225","species":"HUM","speciesNumber":"HUM-0112","hp":88,"atk":5,"move":3,"range":1,"named":true,"reading":"くればやし べに","club":"ROUGE"}),
  abyssNatsu:Object.freeze({"name":"日向 ナツ","icon":"✦","number":"00226","species":"HUM","speciesNumber":"HUM-0113","hp":80,"atk":4,"move":3,"range":2,"named":true,"reading":"ひなた なつ","club":"ROUGE"}),
  abyssJuri:Object.freeze({"name":"風間 ジュリ","icon":"✦","number":"00227","species":"HUM","speciesNumber":"HUM-0114","hp":94,"atk":4,"move":2,"range":1,"named":true,"reading":"かざま じゅり","club":"ROUGE"}),
  abyssKaren:Object.freeze({"name":"不知火 カレン","icon":"✦","number":"00228","species":"HUM","speciesNumber":"HUM-0115","hp":76,"atk":5,"move":4,"range":1,"named":true,"reading":"しらぬい かれん","club":"ROUGE"}),
  abyssSara:Object.freeze({"name":"城ヶ崎 サラ","icon":"✦","number":"00229","species":"HUM","speciesNumber":"HUM-0116","hp":108,"atk":4,"move":2,"range":1,"named":true,"reading":"じょうがさき さら","club":"ROUGE"}),
  abyssTsubaki:Object.freeze({"name":"紅月 椿","icon":"✦","number":"00230","species":"HUM","speciesNumber":"HUM-0117","hp":112,"atk":6,"move":2,"range":1,"named":true,"reading":"あかつき つばき","club":"ROUGE"}),
  abyssShizuku:Object.freeze({"name":"月見 しずく","icon":"✦","number":"00231","species":"HUM","speciesNumber":"HUM-0118","hp":68,"atk":3,"move":2,"range":3,"named":true,"reading":"つきみ しずく","club":"NOIR"}),
  abyssMari:Object.freeze({"name":"黒瀬 まり","icon":"✦","number":"00232","species":"HUM","speciesNumber":"HUM-0119","hp":74,"atk":4,"move":2,"range":2,"named":true,"reading":"くろせ まり","club":"NOIR"}),
  abyssIto:Object.freeze({"name":"如月 いと","icon":"✦","number":"00233","species":"HUM","speciesNumber":"HUM-0120","hp":78,"atk":3,"move":3,"range":2,"named":true,"reading":"きさらぎ いと","club":"NOIR"}),
  abyssHonoka:Object.freeze({"name":"雨宮 ほのか","icon":"✦","number":"00234","species":"HUM","speciesNumber":"HUM-0121","hp":72,"atk":4,"move":2,"range":2,"named":true,"reading":"あまみや ほのか","club":"NOIR"}),
  abyssRan:Object.freeze({"name":"一ノ瀬 蘭","icon":"✦","number":"00235","species":"HUM","speciesNumber":"HUM-0122","hp":78,"atk":4,"move":2,"range":3,"named":true,"reading":"いちのせ らん","club":"NOIR"}),
  abyssMio:Object.freeze({"name":"夜桜 澪","icon":"✦","number":"00236","species":"HUM","speciesNumber":"HUM-0123","hp":82,"atk":4,"move":3,"range":2,"named":true,"reading":"よざくら みお","club":"NOIR"}),
  abyssSae:Object.freeze({"name":"氷室 冴","icon":"✦","number":"00237","species":"HUM","speciesNumber":"HUM-0124","hp":86,"atk":4,"move":2,"range":2,"named":true,"reading":"ひむろ さえ","club":"NOIR"}),
  abyssKaguraShion:Object.freeze({"name":"神楽 紫苑","icon":"✦","number":"00238","species":"HUM","speciesNumber":"HUM-0125","hp":80,"atk":4,"move":2,"range":3,"named":true,"reading":"かぐら しおん","club":"NOIR"}),
  abyssYukino:Object.freeze({"name":"九条 雪乃","icon":"✦","number":"00239","species":"HUM","speciesNumber":"HUM-0126","hp":88,"atk":5,"move":2,"range":2,"named":true,"reading":"くじょう ゆきの","club":"NOIR"}),
  abyssReika:Object.freeze({"name":"一条 麗華","icon":"✦","number":"00240","species":"HUM","speciesNumber":"HUM-0127","hp":96,"atk":4,"move":3,"range":3,"named":true,"reading":"いちじょう れいか","club":"NOIR"}),
  lateGirl:Object.freeze({"name":"遅刻少女","icon":"✦","number":"00241","species":"HUM","speciesNumber":"HUM-0128","hp":46,"atk":3,"move":3,"range":1,"named":false}),
  sleepyGirl:Object.freeze({"name":"居眠り少女","icon":"✦","number":"00242","species":"HUM","speciesNumber":"HUM-0129","hp":58,"atk":2,"move":2,"range":1,"named":false}),
  homeClubMember:Object.freeze({"name":"帰宅部員","icon":"✦","number":"00243","species":"HUM","speciesNumber":"HUM-0130","hp":50,"atk":2,"move":3,"range":1,"named":false}),
  chatterGirl:Object.freeze({"name":"おしゃべり少女","icon":"✦","number":"00244","species":"HUM","speciesNumber":"HUM-0131","hp":42,"atk":2,"move":2,"range":3,"named":false}),
  umbrellaGirl:Object.freeze({"name":"雨傘の少女","icon":"✦","number":"00245","species":"HUM","speciesNumber":"HUM-0132","hp":72,"atk":3,"move":2,"range":1,"named":false}),
  failingStudent:Object.freeze({"name":"赤点常連","icon":"✦","number":"00246","species":"HUM","speciesNumber":"HUM-0133","hp":62,"atk":3,"move":2,"range":1,"named":false}),
  afterSchoolGal:Object.freeze({"name":"放課後ギャル","icon":"✦","number":"00247","species":"HUM","speciesNumber":"HUM-0134","hp":60,"atk":3,"move":3,"range":2,"named":false}),
  windowHonorStudent:Object.freeze({"name":"窓際の優等生","icon":"✦","number":"00248","species":"HUM","speciesNumber":"HUM-0135","hp":66,"atk":4,"move":1,"range":3,"named":false}),
  sukeban:Object.freeze({"name":"スケバン","icon":"✦","number":"00249","species":"HUM","speciesNumber":"HUM-0136","hp":84,"atk":4,"move":2,"range":1,"named":false}),
  classPresident:Object.freeze({"name":"学級委員長","icon":"✦","number":"00250","species":"HUM","speciesNumber":"HUM-0137","hp":86,"atk":4,"move":2,"range":2,"named":false}),
  tableTennisPlayer:Object.freeze({"name":"卓球部員","icon":"✦","number":"00251","species":"HUM","speciesNumber":"HUM-0138","hp":48,"atk":3,"move":2,"range":2,"named":false}),
  sportsManager:Object.freeze({"name":"運動部マネージャー","icon":"✦","number":"00252","species":"HUM","speciesNumber":"HUM-0139","hp":50,"atk":2,"move":3,"range":2,"named":false}),
  rhythmicGymnast:Object.freeze({"name":"新体操部員","icon":"✦","number":"00253","species":"HUM","speciesNumber":"HUM-0140","hp":60,"atk":3,"move":3,"range":1,"named":false}),
  volleyballPlayer:Object.freeze({"name":"バレー部員","icon":"✦","number":"00254","species":"HUM","speciesNumber":"HUM-0141","hp":86,"atk":3,"move":2,"range":1,"named":false}),
  relayRunner:Object.freeze({"name":"リレー選手","icon":"✦","number":"00255","species":"HUM","speciesNumber":"HUM-0142","hp":70,"atk":3,"move":4,"range":1,"named":false}),
  tennisPlayer:Object.freeze({"name":"テニス部員","icon":"✦","number":"00256","species":"HUM","speciesNumber":"HUM-0143","hp":72,"atk":4,"move":3,"range":2,"named":false}),
  cheerClubMember:Object.freeze({"name":"チア部員","icon":"✦","number":"00257","species":"HUM","speciesNumber":"HUM-0144","hp":78,"atk":3,"move":3,"range":2,"named":false}),
  kendoClubMember:Object.freeze({"name":"剣道部員","icon":"✦","number":"00258","species":"HUM","speciesNumber":"HUM-0145","hp":96,"atk":5,"move":2,"range":1,"named":false}),
  basketballAce:Object.freeze({"name":"バスケ部エース","icon":"✦","number":"00259","species":"HUM","speciesNumber":"HUM-0146","hp":80,"atk":5,"move":3,"range":3,"named":false}),
  substituteKeeper:Object.freeze({"name":"助っ人キーパー","icon":"✦","number":"00260","species":"HUM","speciesNumber":"HUM-0147","hp":108,"atk":3,"move":2,"range":1,"named":false}),
  gardeningClubMember:Object.freeze({"name":"園芸部員","icon":"✦","number":"00261","species":"HUM","speciesNumber":"HUM-0148","hp":60,"atk":2,"move":2,"range":1,"named":false}),
  artClubMember:Object.freeze({"name":"美術部員","icon":"✦","number":"00262","species":"HUM","speciesNumber":"HUM-0149","hp":44,"atk":3,"move":2,"range":2,"named":false}),
  photoClubMember:Object.freeze({"name":"写真部員","icon":"✦","number":"00263","species":"HUM","speciesNumber":"HUM-0150","hp":54,"atk":3,"move":2,"range":3,"named":false}),
  broadcastCommittee:Object.freeze({"name":"放送委員","icon":"✦","number":"00264","species":"HUM","speciesNumber":"HUM-0151","hp":62,"atk":2,"move":2,"range":3,"named":false}),
  cleaningCommittee:Object.freeze({"name":"美化委員","icon":"✦","number":"00265","species":"HUM","speciesNumber":"HUM-0152","hp":88,"atk":4,"move":2,"range":1,"named":false}),
  dramaClubMember:Object.freeze({"name":"演劇部員","icon":"✦","number":"00266","species":"HUM","speciesNumber":"HUM-0153","hp":72,"atk":3,"move":3,"range":2,"named":false}),
  disciplineCommittee:Object.freeze({"name":"風紀委員","icon":"✦","number":"00267","species":"HUM","speciesNumber":"HUM-0154","hp":90,"atk":4,"move":2,"range":1,"named":false}),
  quizClubMember:Object.freeze({"name":"クイズ研究部員","icon":"✦","number":"00268","species":"HUM","speciesNumber":"HUM-0155","hp":76,"atk":4,"move":2,"range":3,"named":false}),
  windBandMember:Object.freeze({"name":"吹奏楽部員","icon":"✦","number":"00269","species":"HUM","speciesNumber":"HUM-0156","hp":82,"atk":4,"move":2,"range":3,"named":false}),
  studentCouncilMember:Object.freeze({"name":"生徒会役員","icon":"✦","number":"00270","species":"HUM","speciesNumber":"HUM-0157","hp":94,"atk":5,"move":2,"range":2,"named":false}),
  nephilia:Object.freeze({"name":"黄泉の術姫 ネフィリア","icon":"✦","number":"00271","species":"WRA","speciesNumber":"WRA-0001","hp":84,"atk":5,"move":2,"range":3,"named":true}),
  meldy:Object.freeze({"name":"死癒のナース メルディ","icon":"✦","number":"00272","species":"WRA","speciesNumber":"WRA-0002","hp":88,"atk":6,"move":3,"range":2,"named":true}),
  wraithSayo:Object.freeze({"name":"鎮魂の巫女 小夜","icon":"✦","number":"00273","species":"WRA","speciesNumber":"WRA-0003","hp":76,"atk":4,"move":2,"range":3,"named":true}),
});

// BL-00218/220/226/233/239/244/249. Keyed by character number, independent of display order.
// Rank, role, base HP, ATK, MOV, RNG, named.
const balance096={
  "00016":["F","attacker",80,10,4,1,1],
  "00017":["F","shooter",40,6,1,3,1],
  "00023":["F","attacker",50,5,5,1,1],
  "00113":["F","tank",100,4,1,1,1],
  "00109":["F","tank",140,3,1,1,0],
  "00122":["F","tank",135,4,1,1,0],
  "00008":["F","tank",130,5,1,1,0],
  "00040":["F","tank",120,3,2,1,0],
  "00090":["F","tank",110,7,1,1,0],
  "00161":["F","tank",110,5,2,1,0],
  "00140":["F","tank",105,4,1,2,0],
  "00103":["F","tank",100,6,2,1,0],
  "00133":["F","tank",100,4,3,1,0],
  "00119":["F","tank",90,5,3,1,0],
  "00155":["F","tank",90,4,2,2,0],
  "00100":["F","shooter",32,5,1,4,0],
  "00152":["F","shooter",32,7,1,3,0],
  "00111":["F","shooter",56,5,1,3,0],
  "00174":["F","shooter",46,6,1,3,0],
  "00121":["F","shooter",30,6,2,3,0],
  "00244":["F","shooter",44,5,2,3,0],
  "00173":["F","shooter",34,4,3,3,0],
  "00080":["F","shooter",30,5,4,2,0],
  "00089":["F","shooter",40,6,3,2,0],
  "00156":["F","shooter",48,5,3,2,0],
  "00166":["F","shooter",52,4,3,2,0],
  "00251":["F","shooter",38,7,2,2,0],
  "00092":["F","shooter",56,5,2,2,0],
  "00128":["F","shooter",56,8,2,1,0],
  "00129":["F","shooter",46,7,3,1,1],
  "00042":["F","magician",40,8,2,2,0],
  "00084":["F","magician",30,7,3,3,0],
  "00108":["F","magician",44,7,1,3,0],
  "00110":["F","magician",32,8,3,2,0],
  "00131":["F","magician",46,8,1,2,0],
  "00132":["F","magician",52,7,2,2,0],
  "00138":["F","magician",44,8,3,1,0],
  "00151":["F","magician",38,7,3,2,0],
  "00162":["F","magician",34,8,1,3,0],
  "00165":["F","magician",50,9,2,1,0],
  "00242":["F","magician",38,10,1,1,0],
  "00262":["F","magician",32,9,2,2,0],
  "00039":["F","healer",38,7,1,1,0],
  "00082":["F","healer",45,5,2,1,0],
  "00088":["F","healer",32,6,3,1,0],
  "00098":["F","healer",60,5,1,1,0],
  "00101":["F","healer",52,4,3,1,0],
  "00102":["F","healer",44,4,4,1,0],
  "00130":["F","healer",40,5,2,2,0],
  "00142":["F","healer",34,5,3,2,0],
  "00143":["F","healer",30,5,4,1,0],
  "00154":["F","healer",50,6,1,1,0],
  "00172":["F","healer",68,4,1,1,0],
  "00175":["F","healer",33,6,2,2,0],
  "00243":["F","healer",56,4,2,1,0],
  "00252":["F","healer",40,5,3,1,0],
  "00261":["F","healer",50,5,1,2,0],
  "00284":["F","healer",48,4,2,2,0],
  "00019":["F","attacker",102,8,1,1,0],
  "00015":["F","attacker",64,11,4,1,0],
  "00038":["F","attacker",76,10,3,1,0],
  "00041":["F","attacker",90,10,2,1,0],
  "00043":["F","attacker",68,10,4,1,0],
  "00077":["F","attacker",52,10,5,1,0],
  "00078":["F","attacker",84,9,3,1,0],
  "00081":["F","attacker",86,11,2,1,0],
  "00091":["F","attacker",68,13,2,1,0],
  "00093":["F","attacker",94,8,2,1,0],
  "00099":["F","attacker",82,14,1,1,0],
  "00112":["F","attacker",60,8,3,2,0],
  "00118":["F","attacker",38,8,6,1,0],
  "00120":["F","attacker",56,9,5,1,0],
  "00123":["F","attacker",46,13,3,1,0],
  "00139":["F","attacker",88,7,3,1,0],
  "00141":["F","attacker",44,12,2,2,0],
  "00153":["F","attacker",60,7,6,1,0],
  "00163":["F","attacker",80,7,4,1,0],
  "00164":["F","attacker",58,12,3,1,0],
  "00171":["F","attacker",44,12,4,1,0],
  "00176":["F","attacker",70,11,3,1,0],
  "00241":["F","attacker",74,8,4,1,0],
  "00274":["F","attacker",96,12,1,1,0],
  "00007":["E","tank",150,4,1,1,0],
  "00049":["E","tank",120,7,1,1,0],
  "00052":["E","tank",144,5,1,1,0],
  "00094":["E","tank",128,4,2,1,0],
  "00114":["E","tank",154,3,1,1,0],
  "00115":["E","tank",104,4,2,2,0],
  "00135":["E","tank",124,6,2,1,0],
  "00144":["E","tank",165,2,1,1,0],
  "00160":["E","tank",138,6,1,1,0],
  "00180":["E","tank",112,8,2,1,0],
  "00245":["E","tank",100,5,2,2,0],
  "00254":["E","tank",108,5,3,1,0],
  "00275":["E","tank",136,4,2,1,0],
  "00055":["E","shooter",50,6,3,2,0],
  "00096":["E","shooter",62,6,1,3,0],
  "00107":["E","shooter",56,5,3,2,0],
  "00125":["E","shooter",32,7,4,2,0],
  "00157":["E","shooter",72,5,2,2,0],
  "00158":["E","shooter",40,9,2,2,0],
  "00167":["E","shooter",36,6,2,3,0],
  "00263":["E","shooter",34,8,1,3,0],
  "00264":["E","shooter",36,5,1,4,0],
  "00285":["E","shooter",46,5,3,3,0],
  "00294":["E","shooter",40,6,4,2,0],
  "00085":["E","magician",38,11,3,1,0],
  "00086":["E","magician",54,10,1,2,0],
  "00117":["E","magician",34,9,2,3,0],
  "00134":["E","magician",32,10,1,3,0],
  "00136":["E","magician",58,8,2,2,0],
  "00147":["E","magician",46,9,2,2,0],
  "00177":["E","magician",42,8,2,3,0],
  "00179":["E","magician",34,9,3,2,0],
  "00247":["E","magician",48,8,3,2,0],
  "00054":["E","healer",40,8,1,1,0],
  "00083":["E","healer",56,5,3,1,0],
  "00105":["E","healer",76,5,1,1,0],
  "00106":["E","healer",38,5,2,3,0],
  "00137":["E","healer",42,7,2,1,0],
  "00145":["E","healer",62,6,1,2,0],
  "00159":["E","healer",42,6,3,1,0],
  "00169":["E","healer",36,4,4,2,0],
  "00170":["E","healer",54,6,2,1,0],
  "00079":["E","attacker",52,8,6,1,0],
  "00053":["E","attacker",66,9,5,1,0],
  "00253":["E","attacker",50,11,5,1,0],
  "00051":["E","attacker",42,13,4,1,0],
  "00178":["E","attacker",70,11,4,1,0],
  "00124":["E","attacker",84,8,4,1,0],
  "00095":["E","attacker",96,9,3,1,0],
  "00020":["E","attacker",84,10,3,1,0],
  "00014":["E","attacker",78,11,3,1,0],
  "00097":["E","attacker",72,12,3,1,0],
  "00246":["E","attacker",54,13,3,1,0],
  "00050":["E","attacker",80,10,2,2,0],
  "00116":["E","attacker",110,9,2,1,0],
  "00126":["E","attacker",102,10,2,1,0],
  "00146":["E","attacker",94,11,2,1,0],
  "00127":["E","attacker",84,13,2,1,0],
  "00168":["E","attacker",68,16,2,1,0],
  "00104":["E","attacker",100,14,1,1,0],
  "00006":["D","tank",180,4,1,1,0],
  "00067":["D","tank",136,9,2,1,0],
  "00184":["D","tank",128,7,2,2,0],
  "00265":["D","tank",116,5,3,1,0],
  "00295":["D","tank",150,5,1,2,0],
  "00308":["D","tank",160,7,1,1,0],
  "00222":["D","tank",138,5,2,1,1],
  "00046":["D","shooter",48,6,1,4,0],
  "00069":["D","shooter",76,8,2,2,0],
  "00204":["D","shooter",60,6,2,3,0],
  "00205":["D","shooter",32,9,1,4,0],
  "00206":["D","shooter",62,6,3,2,0],
  "00248":["D","shooter",44,10,1,3,0],
  "00256":["D","shooter",44,8,3,2,0],
  "00211":["D","shooter",56,5,2,3,1],
  "00223":["D","shooter",72,7,4,1,1],
  "00224":["D","shooter",48,8,2,2,1],
  "00231":["D","shooter",50,6,2,3,1],
  "00232":["D","shooter",46,7,2,2,1],
  "00233":["D","shooter",60,6,3,2,1],
  "00234":["D","shooter",58,7,2,2,1],
  "00182":["D","magician",48,8,2,3,0],
  "00193":["D","magician",36,11,1,3,0],
  "00201":["D","magician",62,10,2,2,0],
  "00266":["D","magician",42,11,3,1,0],
  "00213":["D","magician",52,8,2,2,1],
  "00181":["D","healer",52,6,3,1,0],
  "00183":["D","healer",64,6,1,2,0],
  "00186":["D","healer",44,7,2,2,0],
  "00191":["D","healer",82,5,1,1,0],
  "00192":["D","healer",56,5,3,2,0],
  "00195":["D","healer",34,9,2,1,0],
  "00203":["D","healer",38,5,4,2,0],
  "00276":["D","healer",68,5,2,2,0],
  "00318":["D","healer",48,6,2,3,0],
  "00021":["D","attacker",116,16,1,1,0],
  "00013":["D","attacker",96,10,4,1,0],
  "00048":["D","attacker",102,13,2,1,0],
  "00068":["D","attacker",78,10,4,2,0],
  "00087":["D","attacker",124,11,2,1,0],
  "00185":["D","attacker",86,12,3,1,0],
  "00194":["D","attacker",68,16,3,1,0],
  "00196":["D","attacker",58,10,5,2,0],
  "00202":["D","attacker",66,14,4,1,0],
  "00249":["D","attacker",88,14,2,1,0],
  "00255":["D","attacker",56,9,6,1,0],
  "00286":["D","attacker",82,11,4,1,0],
  "00296":["D","attacker",94,11,2,2,0],
  "00328":["D","attacker",58,13,3,2,0],
  "00212":["D","attacker",80,12,3,1,1],
  "00221":["D","attacker",92,10,3,1,1],
  "00005":["C","tank",196,4,1,1,0],
  "00187":["C","tank",146,10,2,1,0],
  "00267":["C","tank",130,7,3,1,0],
  "00287":["C","tank",178,8,1,1,0],
  "00298":["C","tank",142,5,3,2,0],
  "00310":["C","tank",166,6,1,2,0],
  "00227":["C","tank",134,6,2,1,1],
  "00064":["C","shooter",44,7,1,4,0],
  "00199":["C","shooter",74,7,2,3,0],
  "00329":["C","shooter",46,11,1,3,0],
  "00215":["C","shooter",64,8,3,2,1],
  "00216":["C","shooter",50,6,2,3,1],
  "00217":["C","shooter",70,8,2,2,1],
  "00235":["C","shooter",62,8,2,3,1],
  "00018":["C","magician",48,11,2,3,0],
  "00188":["C","magician",58,11,2,2,0],
  "00189":["C","magician",36,14,1,3,0],
  "00198":["C","magician",66,9,2,2,0],
  "00208":["C","magician",46,9,3,3,0],
  "00209":["C","magician",44,11,4,2,0],
  "00236":["C","magician",52,8,3,2,1],
  "00268":["C","magician",56,9,2,3,0],
  "00288":["C","magician",78,10,2,1,0],
  "00297":["C","magician",42,12,1,3,0],
  "00311":["C","magician",50,10,3,2,0],
  "00320":["C","magician",60,12,1,2,0],
  "00323":["C","magician",40,10,3,3,0],
  "00065":["C","healer",48,6,2,3,0],
  "00197":["C","healer",44,9,2,1,0],
  "00250":["C","healer",80,6,2,1,0],
  "00257":["C","healer",50,6,4,1,0],
  "00330":["C","healer",70,6,2,2,0],
  "00012":["C","attacker",60,15,5,1,0],
  "00047":["C","attacker",72,10,6,1,0],
  "00066":["C","attacker",94,13,3,1,0],
  "00190":["C","attacker",74,12,5,1,0],
  "00200":["C","attacker",122,14,2,1,0],
  "00207":["C","attacker",82,16,3,1,0],
  "00210":["C","attacker",115,11,4,1,0],
  "00225":["C","attacker",94,11,3,1,1],
  "00226":["C","attacker",78,10,4,2,1],
  "00258":["C","attacker",96,15,2,1,0],
  "00277":["C","attacker",92,12,3,2,0],
  "00278":["C","attacker",90,17,2,1,0],
  "00309":["C","attacker",132,12,2,1,0],
  "00319":["C","attacker",86,13,3,2,0],
  "00331":["C","attacker",78,14,4,1,0],
  "00022":["B","tank",196,7,1,1,0],
  "00004":["B","tank",224,4,1,1,0],
  "00025":["B","tank",174,9,2,1,0],
  "00076":["B","tank",158,6,3,1,1],
  "00229":["B","tank",152,6,2,1,1],
  "00260":["B","tank",162,5,4,1,0],
  "00270":["B","tank",138,7,3,2,0],
  "00279":["B","tank",186,6,2,1,0],
  "00290":["B","tank",160,7,2,2,0],
  "00312":["B","tank",178,11,1,1,0],
  "00334":["B","tank",144,9,1,2,0],
  "00030":["B","shooter",90,7,2,3,1],
  "00045":["B","shooter",44,10,2,3,1],
  "00062":["B","shooter",52,6,2,3,1],
  "00238":["B","shooter",62,7,2,3,1],
  "00259":["B","shooter",68,8,3,3,0],
  "00269":["B","shooter",76,7,2,3,0],
  "00299":["B","shooter",66,12,1,3,0],
  "00307":["B","shooter",50,7,3,2,1],
  "00313":["B","shooter",86,9,2,2,0],
  "00321":["B","shooter",52,11,2,3,0],
  "00324":["B","shooter",60,9,4,2,0],
  "00333":["B","shooter",46,8,1,4,0],
  "00033":["B","magician",82,10,1,2,0],
  "00056":["B","magician",36,14,1,4,0],
  "00239":["B","magician",52,9,2,2,1],
  "00280":["B","magician",54,12,3,2,0],
  "00150":["B","healer",58,7,3,3,1],
  "00273":["B","healer",54,7,2,3,1],
  "00332":["B","healer",82,8,2,2,0],
  "00340":["B","healer",54,6,4,2,1],
  "00011":["B","attacker",84,17,4,1,0],
  "00061":["B","attacker",108,13,3,1,1],
  "00063":["B","attacker",62,9,5,2,1],
  "00289":["B","attacker",120,14,3,1,0],
  "00300":["B","attacker",132,13,2,1,0],
  "00301":["B","attacker",92,14,3,2,0],
  "00314":["B","attacker",96,19,2,1,0],
  "00325":["B","attacker",90,13,4,2,0],
  "00003":["A","tank",208,12,1,1,0],
  "00058":["A","tank",164,8,2,2,1],
  "00075":["A","tank",156,7,2,2,1],
  "00230":["A","tank",166,11,2,1,1],
  "00281":["A","tank",178,7,3,2,0],
  "00282":["A","tank",220,6,2,1,0],
  "00315":["A","tank",188,9,2,2,0],
  "00026":["A","shooter",48,7,2,4,1],
  "00060":["A","shooter",66,8,3,3,1],
  "00302":["A","shooter",94,10,2,2,0],
  "00306":["A","shooter",56,6,3,3,1],
  "00326":["A","shooter",62,11,3,3,0],
  "00339":["A","shooter",72,8,2,3,1],
  "00031":["A","magician",36,12,1,5,0],
  "00032":["A","magician",48,13,2,4,0],
  "00036":["A","magician",56,10,2,3,1],
  "00057":["A","magician",62,10,2,3,1],
  "00059":["A","magician",88,8,0,1,1],
  "00072":["A","magician",54,11,3,2,1],
  "00291":["A","magician",58,13,3,3,0],
  "00292":["A","magician",72,15,1,2,0],
  "00322":["A","magician",82,11,2,3,0],
  "00272":["A","healer",68,8,3,2,1],
  "00336":["A","healer",78,10,3,2,0],
  "00010":["A","attacker",108,17,4,1,0],
  "00027":["A","attacker",72,9,5,1,1],
  "00029":["A","attacker",142,15,2,1,1],
  "00035":["A","attacker",84,13,4,1,1],
  "00044":["A","attacker",108,16,3,1,1],
  "00071":["A","attacker",86,12,4,1,1],
  "00149":["A","attacker",88,13,5,1,1],
  "00316":["A","attacker",114,18,3,1,0],
  "00335":["A","attacker",78,14,5,2,0],
  "00001":["S","attacker",88,8,5,1,1],
  "00070":["S",legacy099?"attacker":"magician",96,4,6,3,1],
  "00304":["S","attacker",104,10,4,1,1],
  "00317":["S","attacker",132,18,2,1,0],
  "00337":["S","attacker",92,16,5,1,0],
  "00002":["S","tank",232,8,1,1,0],
  "00028":["S","tank",160,6,2,4,1],
  "00034":["S","tank",140,6,3,2,1],
  "00037":["S","tank",184,6,2,2,1],
  "00073":["S","tank",152,7,2,2,1],
  "00074":["S","tank",168,6,2,1,1],
  "00293":["S","shooter",80,10,2,3,0],
  "00303":["S","shooter",54,8,1,4,0],
  "00240":["S","shooter",68,6,3,3,1],
  "00305":["S","shooter",60,8,2,3,1],
  "00024":["S","magician",88,12,2,2,0],
  "00283":["S","magician",64,16,1,2,0],
  "00327":["S","magician",52,14,4,2,0],
  "00148":["S","magician",56,10,3,2,1],
  "00271":["S","magician",64,10,2,2,1],
  "00009":["S","healer",80,10,5,1,0],
  "00220":["S","healer",60,7,3,3,1],
  "00338":["S","healer",72,6,2,2,1],
};
const starterNames096={"00129":"金魚すくいの娘 小夏","00016":"駆け出しの騎士 セオ","00017":"風読みの弓兵 カヤ","00023":"仲良し旅ハム ソル＆ルナ","00113":"居眠り岩ころ コロ"};
const roleLabels096={"attacker":"アタッカー","tank":"タンク","shooter":"シューター","magician":"マジシャン","healer":"ヒーラー","king":"王"};
const generic096={
  attackerF:{"id":"attackerF","kind":"ultimate","name":"強撃","effect":"damage","range":1,"hits":1,"damageMultiplier":2.5,"description":"隣接する敵1体にATK250%。"},
  tankF:{"id":"tankF","kind":"ultimate","name":"防御態勢","effect":"fortress","opposingTurns":3,"reduction":30,"description":"敵の3行動分、自身の被ダメージを30%軽減。"},
  shooterF:{"id":"shooterF","kind":"ultimate","name":"狙撃","effect":"damage","range":5,"hits":1,"damageMultiplier":2,"description":"射程5・敵1体にATK200%。"},
  magicianF:{"id":"magicianF","kind":"ultimate","name":"バースト","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":1,"shape096":"row","description":"射程3・横一列3マスの敵に各ATK100%。味方は対象外。"},
  healerF:{"id":"healerF","kind":"ultimate","name":"ヒール","effect":"heal096","target":"ally","range":2,"healPercent":300,"description":"射程2、自分以外の味方1体を自身のATK300%分回復。"},
  attackerE:{"id":"attackerE","kind":"ultimate","name":"重撃","effect":"damage","range":1,"hits":1,"damageMultiplier":2.75,"description":"隣接する敵1体にATK275%。"},
  tankE:{"id":"tankE","kind":"ultimate","name":"鋼の構え","effect":"fortress","opposingTurns":3,"reduction":35,"description":"敵の3行動分、自身の被ダメージを35%軽減。"},
  shooterE:{"id":"shooterE","kind":"ultimate","name":"精密狙撃","effect":"damage","range":5,"hits":1,"damageMultiplier":2.25,"description":"射程5・敵1体にATK225%。"},
  magicianE:{"id":"magicianE","kind":"ultimate","name":"メガバースト","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":1.1,"shape096":"row","description":"射程3・横一列3マスの敵に各ATK110%。味方は対象外。"},
  healerE:{"id":"healerE","kind":"ultimate","name":"ハイヒール","effect":"heal096","target":"ally","range":2,"healPercent":350,"description":"射程2、自分以外の味方1体を自身のATK350%分回復。"},
  attackerD:{"id":"attackerD","kind":"ultimate","name":"剛撃","effect":"damage","range":1,"hits":1,"damageMultiplier":3,"description":"隣接する敵1体にATK300%。"},
  tankD:{"id":"tankD","kind":"ultimate","name":"堅牢","effect":"fortress","opposingTurns":3,"reduction":40,"description":"敵の3行動分、自身の被ダメージを40%軽減。"},
  shooterD:{"id":"shooterD","kind":"ultimate","name":"急所狙撃","effect":"damage","range":5,"hits":1,"damageMultiplier":2.5,"description":"射程5・敵1体にATK250%。"},
  magicianD:{"id":"magicianD","kind":"ultimate","name":"ギガバースト","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":1.2,"shape096":"cross","description":"射程3・十字5マスの敵に各ATK120%。味方は対象外。"},
  healerD:{"id":"healerD","kind":"ultimate","name":"メガヒール","effect":"heal096","target":"ally","range":2,"healPercent":400,"description":"射程2、自分以外の味方1体を自身のATK400%分回復。"},
  attackerC:{"id":"attackerC","kind":"ultimate","name":"破砕撃","effect":"damage","range":1,"hits":1,"damageMultiplier":3.25,"description":"隣接する敵1体にATK325%。"},
  tankC:{"id":"tankC","kind":"ultimate","name":"不動","effect":"fortress","opposingTurns":3,"reduction":45,"description":"敵の3行動分、自身の被ダメージを45%軽減。"},
  shooterC:{"id":"shooterC","kind":"ultimate","name":"疾風一閃","effect":"damage","range":5,"hits":1,"damageMultiplier":2.75,"description":"射程5・敵1体にATK275%。"},
  magicianC:{"id":"magicianC","kind":"ultimate","name":"エクスプロージョン","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":1.3,"shape096":"cross","description":"射程3・十字5マスの敵に各ATK130%。味方は対象外。"},
  healerC:{"id":"healerC","kind":"ultimate","name":"ヒーリングライト","effect":"heal096","target":"ally","range":2,"healPercent":450,"description":"射程2、自分以外の味方1体を自身のATK450%分回復。"},
  attackerB:{"id":"attackerB","kind":"ultimate","name":"震天撃","effect":"damage","range":1,"hits":1,"damageMultiplier":3.5,"description":"隣接する敵1体にATK350%。"},
  tankB:{"id":"tankB","kind":"ultimate","name":"金剛","effect":"fortress","opposingTurns":3,"reduction":50,"description":"敵の3行動分、自身の被ダメージを50%軽減。"},
  shooterB:{"id":"shooterB","kind":"ultimate","name":"流星一閃","effect":"damage","range":5,"hits":1,"damageMultiplier":3,"description":"射程5・敵1体にATK300%。"},
  magicianB:{"id":"magicianB","kind":"ultimate","name":"ノヴァ","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":1.4,"shape096":"square","description":"射程3・正方形9マスの敵に各ATK140%。味方は対象外。"},
  healerB:{"id":"healerB","kind":"ultimate","name":"聖なる祈り","effect":"heal096","target":"ally","range":2,"healPercent":500,"description":"射程2、自分以外の味方1体を自身のATK500%分回復。"},
  attackerA:{"id":"attackerA","kind":"ultimate","name":"覇王撃","effect":"damage","range":1,"hits":1,"damageMultiplier":3.75,"description":"隣接する敵1体にATK375%。"},
  tankA:{"id":"tankA","kind":"ultimate","name":"難攻不落","effect":"fortress","opposingTurns":3,"reduction":55,"description":"敵の3行動分、自身の被ダメージを55%軽減。"},
  shooterA:{"id":"shooterA","kind":"ultimate","name":"天穿","effect":"damage","range":5,"hits":1,"damageMultiplier":3.25,"description":"射程5・敵1体にATK325%。"},
  magicianA:{"id":"magicianA","kind":"ultimate","name":"スーパーノヴァ","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":1.5,"shape096":"square","description":"射程3・正方形9マスの敵に各ATK150%。味方は対象外。"},
  healerA:{"id":"healerA","kind":"ultimate","name":"天使の祝福","effect":"heal096","target":"ally","range":2,"healPercent":550,"description":"射程2、自分以外の味方1体を自身のATK550%分回復。"},
  attackerS:{"id":"attackerS","kind":"ultimate","name":"天地開闢","effect":"damage","range":1,"hits":1,"damageMultiplier":4,"description":"隣接する敵1体にATK400%。"},
  tankS:{"id":"tankS","kind":"ultimate","name":"神域の盾","effect":"fortress","opposingTurns":3,"reduction":60,"description":"敵の3行動分、自身の被ダメージを60%軽減。"},
  shooterS:{"id":"shooterS","kind":"ultimate","name":"星墜とし","effect":"damage","range":5,"hits":1,"damageMultiplier":3.5,"description":"射程5・敵1体にATK350%。"},
  magicianS:{"id":"magicianS","kind":"ultimate","name":"メテオ","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":1.6,"shape096":"diamond","description":"射程3・ひし形13マスの敵に各ATK160%。味方は対象外。"},
  healerS:{"id":"healerS","kind":"ultimate","name":"女神の奇跡","effect":"heal096","target":"ally","range":2,"healPercent":600,"description":"射程2、自分以外の味方1体を自身のATK600%分回復。"},
};

// VER.099 — the legacy catalog and the order of existing entries stay unchanged.
const additions099={
  rescueAngel:{"name":"救援の天使","number":"00341","speciesNumber":"DIV-0005","species":"DIV","named":false,"rank":"A","role":"healer","hp":64,"atk":10,"move":4,"range":1,"icon":"✦"},
  bowAngel:{"name":"弓の天使","number":"00342","speciesNumber":"DIV-0006","species":"DIV","named":false,"rank":"B","role":"shooter","hp":54,"atk":8,"move":3,"range":3,"icon":"✦"},
  orphena:{"name":"守翼の天使 オルフェナ","number":"00343","speciesNumber":"DIV-0007","species":"DIV","named":true,"rank":"B","role":"tank","hp":156,"atk":6,"move":3,"range":1,"icon":"✦"},
  vanguardAngel:{"name":"先駆けの天使","number":"00344","speciesNumber":"DIV-0008","species":"DIV","named":false,"rank":"C","role":"attacker","hp":76,"atk":12,"move":5,"range":1,"icon":"✦"},
  lunel:{"name":"灯火の聖女 リュネル","number":"00345","speciesNumber":"HUM-0158","species":"HUM","named":true,"rank":"A","role":"healer","hp":76,"atk":8,"move":3,"range":2,"icon":"✦"},
  prayerSaint:{"name":"祈祷の聖女","number":"00346","speciesNumber":"HUM-0159","species":"HUM","named":false,"rank":"B","role":"magician","hp":46,"atk":12,"move":2,"range":3,"icon":"✦"},
  travelingSaint:{"name":"旅装の聖女","number":"00347","speciesNumber":"HUM-0160","species":"HUM","named":false,"rank":"B","role":"healer","hp":82,"atk":7,"move":2,"range":2,"icon":"✦"},
  shieldSaint:{"name":"大盾の聖女","number":"00348","speciesNumber":"HUM-0161","species":"HUM","named":false,"rank":"C","role":"tank","hp":166,"atk":6,"move":2,"range":1,"icon":"✦"},
  astrena:{"name":"天弓の女神 アストレナ","number":"00349","speciesNumber":"DIV-0009","species":"DIV","named":true,"rank":"S","role":"shooter","hp":62,"atk":8,"move":2,"range":3,"icon":"✦"},
  spearGoddess:{"name":"槍の女神","number":"00350","speciesNumber":"DIV-0010","species":"DIV","named":false,"rank":"A","role":"attacker","hp":96,"atk":14,"move":4,"range":1,"icon":"✦"},
  shellYokai:{"name":"甲羅の大妖怪","number":"00351","speciesNumber":"YOK-0001","species":"YOK","named":false,"rank":"B","role":"tank","hp":200,"atk":5,"move":1,"range":1,"icon":"✦"},
  shiguremaru:{"name":"からかさの時雨丸","number":"00352","speciesNumber":"YOK-0002","species":"YOK","named":true,"rank":"C","role":"shooter","hp":70,"atk":7,"move":2,"range":3,"icon":"✦"},
  giantArmYokai:{"name":"大腕の妖怪","number":"00353","speciesNumber":"YOK-0003","species":"YOK","named":false,"rank":"C","role":"attacker","hp":112,"atk":15,"move":2,"range":1,"icon":"✦"},
  lanternSpirit:{"name":"灯火の付喪神","number":"00354","speciesNumber":"YOK-0004","species":"YOK","named":false,"rank":"D","role":"magician","hp":40,"atk":10,"move":2,"range":3,"icon":"✦"},
  littleGuardYokai:{"name":"護衛の小妖怪","number":"00355","speciesNumber":"YOK-0005","species":"YOK","named":false,"rank":"D","role":"tank","hp":124,"atk":5,"move":3,"range":1,"icon":"✦"},
  shirotae:{"name":"雪女 白妙","number":"00356","speciesNumber":"YOK-0006","species":"YOK","named":true,"rank":"S","role":"magician","hp":54,"atk":11,"move":2,"range":2,"icon":"✦"},
  fanYokai:{"name":"扇の妖女","number":"00357","speciesNumber":"YOK-0007","species":"YOK","named":false,"rank":"A","role":"shooter","hp":52,"atk":8,"move":2,"range":4,"icon":"✦"},
  hayateba:{"name":"双鎌の疾葉","number":"00358","speciesNumber":"YOK-0008","species":"YOK","named":true,"rank":"B","role":"attacker","hp":74,"atk":12,"move":5,"range":1,"icon":"✦"},
  flameYokai:{"name":"鬼火の妖女","number":"00359","speciesNumber":"YOK-0009","species":"YOK","named":false,"rank":"B","role":"magician","hp":52,"atk":13,"move":2,"range":2,"icon":"✦"},
  healingVessel:{"name":"癒やしの器の妖女","number":"00360","speciesNumber":"YOK-0010","species":"YOK","named":false,"rank":"C","role":"healer","hp":56,"atk":7,"move":3,"range":1,"icon":"✦"},
  budBeast:{"name":"花蕾の魔物","number":"00361","speciesNumber":"BST-0034","species":"BST","named":false,"rank":"B","role":"healer","hp":58,"atk":8,"move":3,"range":2,"icon":"✦"},
  rinkara:{"name":"鈴殻獣 リンカラ","number":"00362","speciesNumber":"BST-0035","species":"BST","named":true,"rank":"C","role":"tank","hp":140,"atk":5,"move":1,"range":1,"icon":"✦"},
  popol:{"name":"木の実砲 ポポル","number":"00363","speciesNumber":"BST-0036","species":"BST","named":true,"rank":"C","role":"shooter","hp":48,"atk":8,"move":2,"range":3,"icon":"✦"},
  starOreBeast:{"name":"星鉱の魔物","number":"00364","speciesNumber":"BST-0037","species":"BST","named":false,"rank":"D","role":"magician","hp":56,"atk":10,"move":1,"range":2,"icon":"✦"},
  roundHornBeast:{"name":"丸角の突進獣","number":"00365","speciesNumber":"BST-0038","species":"BST","named":false,"rank":"D","role":"attacker","hp":88,"atk":13,"move":3,"range":1,"icon":"✦"},
  fluffShieldBeast:{"name":"綿毛の盾獣","number":"00366","speciesNumber":"BST-0039","species":"BST","named":false,"rank":"E","role":"tank","hp":120,"atk":4,"move":3,"range":1,"icon":"✦"},
  bubbleBeast:{"name":"泡吹きの魔物","number":"00367","speciesNumber":"BST-0040","species":"BST","named":false,"rank":"E","role":"shooter","hp":38,"atk":6,"move":2,"range":3,"icon":"✦"},
  gororo:{"name":"子雷雲 ゴロロ","number":"00368","speciesNumber":"BST-0041","species":"BST","named":true,"rank":"E","role":"magician","hp":54,"atk":8,"move":2,"range":2,"icon":"✦"},
  sproutBeast:{"name":"若葉の魔物","number":"00369","speciesNumber":"BST-0042","species":"BST","named":false,"rank":"F","role":"healer","hp":38,"atk":5,"move":3,"range":1,"icon":"✦"},
  leapingBeast:{"name":"跳ね足の魔物","number":"00370","speciesNumber":"BST-0043","species":"BST","named":false,"rank":"F","role":"attacker","hp":54,"atk":9,"move":5,"range":1,"icon":"✦"},
  lisette:{"name":"宝盗族・天 リゼット","number":"00371","speciesNumber":"THF-0001","species":"THF","named":true,"rank":"A","role":"shooter","hp":54,"atk":7,"move":3,"range":3,"icon":"✦"},
  orse:{"name":"宝盗族・地 オルセ","number":"00372","speciesNumber":"THF-0002","species":"THF","named":true,"rank":"B","role":"magician","hp":54,"atk":10,"move":3,"range":2,"icon":"✦"},
  nicola:{"name":"宝盗族・人 ニコラ","number":"00373","speciesNumber":"THF-0003","species":"THF","named":true,"rank":"C","role":"attacker","hp":78,"atk":12,"move":4,"range":1,"icon":"✦"},
  skeletonSword:{"name":"スケルトン娘・剣","number":"00374","speciesNumber":"UND-0005","species":"UND","named":false,"rank":"C","role":"attacker","hp":84,"atk":14,"move":3,"range":1,"icon":"✦"},
  skeletonShield:{"name":"スケルトン娘・盾","number":"00375","speciesNumber":"UND-0006","species":"UND","named":false,"rank":"C","role":"tank","hp":154,"atk":7,"move":2,"range":1,"icon":"✦"},
  skeletonStaff:{"name":"スケルトン娘・杖","number":"00376","speciesNumber":"UND-0007","species":"UND","named":false,"rank":"C","role":"magician","hp":42,"atk":12,"move":2,"range":3,"icon":"✦"},
  mahiruHoshino:{"name":"学園のセンター 星乃まひる","number":"00377","speciesNumber":"IDL-0003","species":"IDL","named":true,"rank":"B","role":"healer","hp":60,"atk":8,"move":3,"range":2,"icon":"✦"},
  grimReaper:{name:'グリムⅩⅢリィパー',number:'00378',speciesNumber:'RPR-0001',species:'RPR',named:true,rank:'S',role:'attacker',hp:65,atk:13,move:3,range:1,icon:'✦'},
};
const MASTER=legacy095?oldMaster:Object.freeze(Object.fromEntries(Object.entries({...oldMaster,...additions099}).flatMap(([type,m])=>{
  if(additions099[type])return [[type,Object.freeze(m)]];
  if(type==='king')return [[type,m]];
  const row=balance096[m.number];
  if(!row)return [];
  const [rank,role,hp,atk,move,range,named]=row;
  return [[type,Object.freeze({...m,rank,role,hp,atk,move,range,named:!!named,name:starterNames096[m.number]||m.name})]];
})));
const CHARACTER_MEDIA = Object.freeze({
  grimReaper:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0078125,0.0065104,0.9921875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.010582,0.0141176,0.9911817,0.9505882]}},"piece":"assets/characters/00378/00378_grimReaper_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0911458,0.0390625,0.9088542,0.9661458]},"art":"assets/characters/00378/00378_grimReaper_art.webp","face":"assets/characters/00378/00378_grimReaper_face.webp","attack":"assets/characters/00378/00378_grimReaper_attack.webp"}),
  rescueAngel:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0957031,0.0390625,0.9042969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.026455,0.1011765,0.9753086,0.9505882]}},"piece":"assets/characters/00341/00341_rescueAngel_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.109375,0.0364583,0.890625,0.9505208]},"art":"assets/characters/00341/00341_rescueAngel_art.webp","face":"assets/characters/00341/00341_rescueAngel_face.webp","attack":"assets/characters/00341/00341_rescueAngel_attack.webp"}),
  bowAngel:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0664062,0.0390625,0.9335938,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.0776471,0.973545,0.9494118]}},"piece":"assets/characters/00342/00342_bowAngel_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0807292,0.0364583,0.921875,0.9505208]},"art":"assets/characters/00342/00342_bowAngel_art.webp","face":"assets/characters/00342/00342_bowAngel_face.webp","attack":"assets/characters/00342/00342_bowAngel_attack.webp"}),
  orphena:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0488281,0.0390625,0.9511719,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.026455,0.2129412,0.9753086,0.9494118]}},"piece":"assets/characters/00343/00343_orphena_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0677083,0.0364583,0.9322917,0.9505208]},"art":"assets/characters/00343/00343_orphena_art.webp","face":"assets/characters/00343/00343_orphena_face.webp","attack":"assets/characters/00343/00343_orphena_attack.webp"}),
  vanguardAngel:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1152344,0.0390625,0.8847656,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.3552941,0.9753086,0.9494118]}},"piece":"assets/characters/00344/00344_vanguardAngel_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1510417,0.0364583,0.8489583,0.9505208]},"art":"assets/characters/00344/00344_vanguardAngel_art.webp","face":"assets/characters/00344/00344_vanguardAngel_face.webp","attack":"assets/characters/00344/00344_vanguardAngel_attack.webp"}),
  lunel:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0878906,0.0390625,0.9140625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0352734,0.0388235,0.9647266,0.9494118]}},"piece":"assets/characters/00345/00345_lunel_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1770833,0.0364583,0.8255208,0.9505208]},"art":"assets/characters/00345/00345_lunel_art.webp","face":"assets/characters/00345/00345_lunel_face.webp","attack":"assets/characters/00345/00345_lunel_attack.webp"}),
  prayerSaint:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1113281,0.0390625,0.890625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.026455,0.2905882,0.9753086,0.9494118]}},"piece":"assets/characters/00346/00346_prayerSaint_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1666667,0.0364583,0.8333333,0.9505208]},"art":"assets/characters/00346/00346_prayerSaint_art.webp","face":"assets/characters/00346/00346_prayerSaint_face.webp","attack":"assets/characters/00346/00346_prayerSaint_attack.webp"}),
  travelingSaint:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1699219,0.0390625,0.8300781,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.026455,0.2541176,0.9753086,0.9494118]}},"piece":"assets/characters/00347/00347_travelingSaint_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2109375,0.0364583,0.7890625,0.9505208]},"art":"assets/characters/00347/00347_travelingSaint_art.webp","face":"assets/characters/00347/00347_travelingSaint_face.webp","attack":"assets/characters/00347/00347_travelingSaint_attack.webp"}),
  shieldSaint:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0585938,0.0390625,0.9433594,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.34,0.973545,0.9494118]}},"piece":"assets/characters/00348/00348_shieldSaint_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1328125,0.0364583,0.8671875,0.9505208]},"art":"assets/characters/00348/00348_shieldSaint_art.webp","face":"assets/characters/00348/00348_shieldSaint_face.webp","attack":"assets/characters/00348/00348_shieldSaint_attack.webp"}),
  astrena:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0644531,0.0377604,0.9375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.026455,0.0505882,0.9753086,0.9494118]}},"piece":"assets/characters/00349/00349_astrena_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1041667,0.0364583,0.8958333,0.9505208]},"art":"assets/characters/00349/00349_astrena_art.webp","face":"assets/characters/00349/00349_astrena_face.webp","attack":"assets/characters/00349/00349_astrena_attack.webp"}),
  spearGoddess:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0253906,0.0846354,0.9746094,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.026455,0.3623529,0.9753086,0.9494118]}},"piece":"assets/characters/00350/00350_spearGoddess_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1354167,0.0364583,0.8645833,0.9505208]},"art":"assets/characters/00350/00350_spearGoddess_art.webp","face":"assets/characters/00350/00350_spearGoddess_face.webp","attack":"assets/characters/00350/00350_spearGoddess_attack.webp"}),
  shellYokai:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0566406,0.0429688,0.9453125,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.2282353,0.9611993,0.9505882]}},"piece":"assets/characters/00351/00351_shellYokai_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1171875,0.0520833,0.8828125,0.9505208]},"art":"assets/characters/00351/00351_shellYokai_art.webp","face":"assets/characters/00351/00351_shellYokai_face.webp","attack":"assets/characters/00351/00351_shellYokai_attack.webp"}),
  shiguremaru:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0742188,0.046875,0.9277344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.3211765,0.9611993,0.9505882]}},"piece":"assets/characters/00352/00352_shiguremaru_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1171875,0.0494792,0.8828125,0.9505208]},"art":"assets/characters/00352/00352_shiguremaru_art.webp","face":"assets/characters/00352/00352_shiguremaru_face.webp","attack":"assets/characters/00352/00352_shiguremaru_attack.webp"}),
  giantArmYokai:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0644531,0.0507812,0.9355469,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.2294118,0.9611993,0.9505882]}},"piece":"assets/characters/00353/00353_giantArmYokai_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1119792,0.0494792,0.890625,0.9505208]},"art":"assets/characters/00353/00353_giantArmYokai_art.webp","face":"assets/characters/00353/00353_giantArmYokai_face.webp","attack":"assets/characters/00353/00353_giantArmYokai_attack.webp"}),
  lanternSpirit:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0761719,0.046875,0.9238281,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.4094118,0.9611993,0.9505882]}},"piece":"assets/characters/00354/00354_lanternSpirit_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1171875,0.0520833,0.8828125,0.9505208]},"art":"assets/characters/00354/00354_lanternSpirit_art.webp","face":"assets/characters/00354/00354_lanternSpirit_face.webp","attack":"assets/characters/00354/00354_lanternSpirit_attack.webp"}),
  littleGuardYokai:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.2044271,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.2905882,0.9611993,0.9505882]}},"piece":"assets/characters/00355/00355_littleGuardYokai_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.09375,0.0520833,0.9088542,0.9505208]},"art":"assets/characters/00355/00355_littleGuardYokai_art.webp","face":"assets/characters/00355/00355_littleGuardYokai_face.webp","attack":"assets/characters/00355/00355_littleGuardYokai_attack.webp"}),
  shirotae:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1035156,0.0507812,0.8964844,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.1788235,0.9664903,0.9494118]}},"piece":"assets/characters/00356/00356_shirotae_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1276042,0.0494792,0.8723958,0.9505208]},"art":"assets/characters/00356/00356_shirotae_art.webp","face":"assets/characters/00356/00356_shirotae_face.webp","attack":"assets/characters/00356/00356_shirotae_attack.webp"}),
  fanYokai:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1386719,0.0507812,0.8632812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.1952941,0.9611993,0.9494118]}},"piece":"assets/characters/00357/00357_fanYokai_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1484375,0.046875,0.8515625,0.9505208]},"art":"assets/characters/00357/00357_fanYokai_art.webp","face":"assets/characters/00357/00357_fanYokai_face.webp","attack":"assets/characters/00357/00357_fanYokai_attack.webp"}),
  hayateba:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0742188,0.0507812,0.9257812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.3247059,0.9611993,0.9505882]}},"piece":"assets/characters/00358/00358_hayateba_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1276042,0.046875,0.8723958,0.9505208]},"art":"assets/characters/00358/00358_hayateba_art.webp","face":"assets/characters/00358/00358_hayateba_face.webp","attack":"assets/characters/00358/00358_hayateba_attack.webp"}),
  flameYokai:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0839844,0.046875,0.9179688,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.2305882,0.9664903,0.9505882]}},"piece":"assets/characters/00359/00359_flameYokai_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1302083,0.0494792,0.8697917,0.9505208]},"art":"assets/characters/00359/00359_flameYokai_art.webp","face":"assets/characters/00359/00359_flameYokai_face.webp","attack":"assets/characters/00359/00359_flameYokai_attack.webp"}),
  healingVessel:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.21875,0.0442708,0.7832031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.0976471,0.9611993,0.9505882]}},"piece":"assets/characters/00360/00360_healingVessel_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2161458,0.0494792,0.7864583,0.9505208]},"art":"assets/characters/00360/00360_healingVessel_art.webp","face":"assets/characters/00360/00360_healingVessel_face.webp","attack":"assets/characters/00360/00360_healingVessel_attack.webp"}),
  budBeast:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0546875,0.0494792,0.9433594,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.0847059,0.9664903,0.9505882]}},"piece":"assets/characters/00361/00361_budBeast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1927083,0.0520833,0.8046875,0.9505208]},"art":"assets/characters/00361/00361_budBeast_art.webp","face":"assets/characters/00361/00361_budBeast_face.webp","attack":"assets/characters/00361/00361_budBeast_attack.webp"}),
  rinkara:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.1210938,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.1176471,0.9664903,0.9494118]}},"piece":"assets/characters/00362/00362_rinkara_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1640625,0.0494792,0.8359375,0.9505208]},"art":"assets/characters/00362/00362_rinkara_art.webp","face":"assets/characters/00362/00362_rinkara_face.webp","attack":"assets/characters/00362/00362_rinkara_attack.webp"}),
  popol:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.0690104,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.4423529,0.9664903,0.9494118]}},"piece":"assets/characters/00363/00363_popol_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1901042,0.0494792,0.8098958,0.9505208]},"art":"assets/characters/00363/00363_popol_art.webp","face":"assets/characters/00363/00363_popol_face.webp","attack":"assets/characters/00363/00363_popol_attack.webp"}),
  starOreBeast:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.1210938,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.3129412,0.9664903,0.9494118]}},"piece":"assets/characters/00364/00364_starOreBeast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1510417,0.0494792,0.8489583,0.9505208]},"art":"assets/characters/00364/00364_starOreBeast_art.webp","face":"assets/characters/00364/00364_starOreBeast_face.webp","attack":"assets/characters/00364/00364_starOreBeast_attack.webp"}),
  roundHornBeast:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.3515625,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.5752941,0.9664903,0.9494118]}},"piece":"assets/characters/00365/00365_roundHornBeast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0520833,0.0598958,0.9453125,0.9505208]},"art":"assets/characters/00365/00365_roundHornBeast_art.webp","face":"assets/characters/00365/00365_roundHornBeast_face.webp","attack":"assets/characters/00365/00365_roundHornBeast_attack.webp"}),
  fluffShieldBeast:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.2421875,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.4152941,0.9664903,0.9494118]}},"piece":"assets/characters/00366/00366_fluffShieldBeast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1302083,0.0520833,0.8697917,0.9505208]},"art":"assets/characters/00366/00366_fluffShieldBeast_art.webp","face":"assets/characters/00366/00366_fluffShieldBeast_face.webp","attack":"assets/characters/00366/00366_fluffShieldBeast_attack.webp"}),
  bubbleBeast:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0390625,0.2395833,0.9667969,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.3447059,0.9664903,0.9494118]}},"piece":"assets/characters/00367/00367_bubbleBeast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1380208,0.0494792,0.8619792,0.9505208]},"art":"assets/characters/00367/00367_bubbleBeast_art.webp","face":"assets/characters/00367/00367_bubbleBeast_face.webp","attack":"assets/characters/00367/00367_bubbleBeast_attack.webp"}),
  gororo:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.3164062,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1988235,0.9664903,0.9494118]}},"piece":"assets/characters/00368/00368_gororo_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0989583,0.0520833,0.8984375,0.9505208]},"art":"assets/characters/00368/00368_gororo_art.webp","face":"assets/characters/00368/00368_gororo_face.webp","attack":"assets/characters/00368/00368_gororo_attack.webp"}),
  sproutBeast:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0917969,0.0507812,0.9082031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.3564706,0.9664903,0.9505882]}},"piece":"assets/characters/00369/00369_sproutBeast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1979167,0.0494792,0.7994792,0.9505208]},"art":"assets/characters/00369/00369_sproutBeast_art.webp","face":"assets/characters/00369/00369_sproutBeast_face.webp","attack":"assets/characters/00369/00369_sproutBeast_attack.webp"}),
  leapingBeast:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.1757812,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.4247059,0.9664903,0.9505882]}},"piece":"assets/characters/00370/00370_leapingBeast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.15625,0.0520833,0.84375,0.9505208]},"art":"assets/characters/00370/00370_leapingBeast_art.webp","face":"assets/characters/00370/00370_leapingBeast_face.webp","attack":"assets/characters/00370/00370_leapingBeast_attack.webp"}),
  lisette:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1308594,0.0494792,0.8710938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.0964706,0.9770723,0.9505882]}},"piece":"assets/characters/00371/00371_lisette_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2057292,0.046875,0.796875,0.953125]},"art":"assets/characters/00371/00371_lisette_art.webp","face":"assets/characters/00371/00371_lisette_face.webp","attack":"assets/characters/00371/00371_lisette_attack.webp"}),
  orse:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2949219,0.0494792,0.7050781,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1340388,0.0494118,0.8659612,0.9505882]}},"piece":"assets/characters/00372/00372_orse_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2109375,0.046875,0.7890625,0.9505208]},"art":"assets/characters/00372/00372_orse_art.webp","face":"assets/characters/00372/00372_orse_face.webp","attack":"assets/characters/00372/00372_orse_attack.webp"}),
  nicola:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1855469,0.0494792,0.8164062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.1705882,0.9753086,0.9505882]}},"piece":"assets/characters/00373/00373_nicola_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2161458,0.046875,0.7838542,0.9505208]},"art":"assets/characters/00373/00373_nicola_art.webp","face":"assets/characters/00373/00373_nicola_face.webp","attack":"assets/characters/00373/00373_nicola_attack.webp"}),
  skeletonSword:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0917969,0.0494792,0.9082031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.12,0.9753086,0.9505882]}},"piece":"assets/characters/00374/00374_skeletonSword_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1744792,0.046875,0.828125,0.9505208]},"art":"assets/characters/00374/00374_skeletonSword_art.webp","face":"assets/characters/00374/00374_skeletonSword_face.webp","attack":"assets/characters/00374/00374_skeletonSword_attack.webp"}),
  skeletonShield:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0878906,0.0494792,0.9121094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.1517647,0.9770723,0.9505882]}},"piece":"assets/characters/00375/00375_skeletonShield_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1510417,0.046875,0.8515625,0.9505208]},"art":"assets/characters/00375/00375_skeletonShield_art.webp","face":"assets/characters/00375/00375_skeletonShield_face.webp","attack":"assets/characters/00375/00375_skeletonShield_attack.webp"}),
  skeletonStaff:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1015625,0.0494792,0.8984375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0599647,0.0494118,0.9400353,0.9505882]}},"piece":"assets/characters/00376/00376_skeletonStaff_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1588542,0.046875,0.8411458,0.9505208]},"art":"assets/characters/00376/00376_skeletonStaff_art.webp","face":"assets/characters/00376/00376_skeletonStaff_face.webp","attack":"assets/characters/00376/00376_skeletonStaff_attack.webp"}),
  mahiruHoshino:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.21875,0.046875,0.7832031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0970018,0.0494118,0.9029982,0.9505882]}},"piece":"assets/characters/00377/00377_mahiruHoshino_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.21875,0.0442708,0.78125,0.9505208]},"art":"assets/characters/00377/00377_mahiruHoshino_art.webp","face":"assets/characters/00377/00377_mahiruHoshino_face.webp","attack":"assets/characters/00377/00377_mahiruHoshino_attack.webp"}),
  "minaria":Object.freeze({"piece":"assets/characters/00338/00338_minaria_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.15885416666666666,0.044270833333333336,0.8411458333333334,0.9557291666666666]},"art":"assets/characters/00338/00338_minaria_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.103515625,0.046875,0.896484375,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.02292768959435626,0.06235294117647059,0.9770723104056437,0.9529411764705882]}},"face":"assets/characters/00338/00338_minaria_face.webp","attack":"assets/characters/00338/00338_minaria_attack.webp"}),"nereis":Object.freeze({"piece":"assets/characters/00339/00339_nereis_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.19270833333333334,0.044270833333333336,0.8072916666666666,0.9557291666666666]},"art":"assets/characters/00339/00339_nereis_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.171875,0.046875,0.830078125,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.02292768959435626,0.06,0.9770723104056437,0.951764705882353]}},"face":"assets/characters/00339/00339_nereis_face.webp","attack":"assets/characters/00339/00339_nereis_attack.webp"}),"luluka":Object.freeze({"piece":"assets/characters/00340/00340_luluka_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.14583333333333334,0.044270833333333336,0.8541666666666666,0.9557291666666666]},"art":"assets/characters/00340/00340_luluka_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.146484375,0.046875,0.85546875,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.04585537918871252,0.047058823529411764,0.9559082892416225,0.9529411764705882]}},"face":"assets/characters/00340/00340_luluka_face.webp","attack":"assets/characters/00340/00340_luluka_attack.webp"}),"waxSealGatekeeper":Object.freeze({"piece":"assets/characters/00308/00308_waxSealGatekeeper_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.13541666666666666,0.044270833333333336,0.8645833333333334,0.9557291666666666]},"art":"assets/characters/00308/00308_waxSealGatekeeper_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0390625,0.046875,0.9609375,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.02292768959435626,0.22823529411764706,0.9753086419753086,0.9541176470588235]}},"face":"assets/characters/00308/00308_waxSealGatekeeper_face.webp","attack":"assets/characters/00308/00308_waxSealGatekeeper_attack.webp"}),"chippedHornBrawler":Object.freeze({"piece":"assets/characters/00309/00309_chippedHornBrawler_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2265625,0.044270833333333336,0.7734375,0.9583333333333334]},"art":"assets/characters/00309/00309_chippedHornBrawler_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.169921875,0.046875,0.83203125,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.07058823529411765,0.9770723104056437,0.9529411764705882]}},"face":"assets/characters/00309/00309_chippedHornBrawler_face.webp","attack":"assets/characters/00309/00309_chippedHornBrawler_attack.webp"}),"cageJailer":Object.freeze({"piece":"assets/characters/00310/00310_cageJailer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.13802083333333334,0.044270833333333336,0.8645833333333334,0.9557291666666666]},"art":"assets/characters/00310/00310_cageJailer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.103515625,0.049479166666666664,0.896484375,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.02821869488536155,0.04588235294117647,0.9717813051146384,0.9541176470588235]}},"face":"assets/characters/00310/00310_cageJailer_face.webp","attack":"assets/characters/00310/00310_cageJailer_attack.webp"}),"blackWingTaxCollector":Object.freeze({"piece":"assets/characters/00311/00311_blackWingTaxCollector_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.20833333333333334,0.044270833333333336,0.7916666666666666,0.9557291666666666]},"art":"assets/characters/00311/00311_blackWingTaxCollector_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.068359375,0.049479166666666664,0.931640625,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.02292768959435626,0.11176470588235295,0.9770723104056437,0.9529411764705882]}},"face":"assets/characters/00311/00311_blackWingTaxCollector_face.webp","attack":"assets/characters/00311/00311_blackWingTaxCollector_attack.webp"}),"moltenSiegeDemon":Object.freeze({"piece":"assets/characters/00312/00312_moltenSiegeDemon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.109375,0.044270833333333336,0.890625,0.9557291666666666]},"art":"assets/characters/00312/00312_moltenSiegeDemon_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0234375,0.15755208333333334,0.974609375,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.026455026455026454,0.4047058823529412,0.9770723104056437,0.9529411764705882]}},"face":"assets/characters/00312/00312_moltenSiegeDemon_face.webp","attack":"assets/characters/00312/00312_moltenSiegeDemon_attack.webp"}),"fallenStandardBearer":Object.freeze({"piece":"assets/characters/00313/00313_fallenStandardBearer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.14583333333333334,0.044270833333333336,0.8541666666666666,0.9557291666666666]},"art":"assets/characters/00313/00313_fallenStandardBearer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.083984375,0.048177083333333336,0.912109375,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.04938271604938271,0.04588235294117647,0.9506172839506173,0.9529411764705882]}},"face":"assets/characters/00313/00313_fallenStandardBearer_face.webp","attack":"assets/characters/00313/00313_fallenStandardBearer_attack.webp"}),"copperDuelist":Object.freeze({"piece":"assets/characters/00314/00314_copperDuelist_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.18229166666666666,0.044270833333333336,0.8203125,0.9557291666666666]},"art":"assets/characters/00314/00314_copperDuelist_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.12890625,0.045572916666666664,0.869140625,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.026455026455026454,0.04588235294117647,0.9717813051146384,0.9541176470588235]}},"face":"assets/characters/00314/00314_copperDuelist_face.webp","attack":"assets/characters/00314/00314_copperDuelist_attack.webp"}),"mirrorPrisonWarden":Object.freeze({"piece":"assets/characters/00315/00315_mirrorPrisonWarden_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2942708333333333,0.044270833333333336,0.7057291666666666,0.9557291666666666]},"art":"assets/characters/00315/00315_mirrorPrisonWarden_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.25,0.046875,0.748046875,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.0823529,0.9700176,0.9505882]}},"face":"assets/characters/00315/00315_mirrorPrisonWarden_face.webp","attack":"assets/characters/00315/00315_mirrorPrisonWarden_attack.webp"}),"ashWingExecutioner":Object.freeze({"piece":"assets/characters/00316/00316_ashWingExecutioner_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.11979166666666667,0.044270833333333336,0.8802083333333334,0.9557291666666666]},"art":"assets/characters/00316/00316_ashWingExecutioner_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.052734375,0.045572916666666664,0.947265625,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.34,0.957672,0.9505882]}},"face":"assets/characters/00316/00316_ashWingExecutioner_face.webp","attack":"assets/characters/00316/00316_ashWingExecutioner_attack.webp"}),"thronelessDemonKing":Object.freeze({"piece":"assets/characters/00317/00317_thronelessDemonKing_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.046875,0.044270833333333336,0.953125,0.9557291666666666]},"art":"assets/characters/00317/00317_thronelessDemonKing_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.052734375,0.045572916666666664,0.947265625,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.08588235294117647,0.9770723104056437,0.9541176470588235]}},"face":"assets/characters/00317/00317_thronelessDemonKing_face.webp","attack":"assets/characters/00317/00317_thronelessDemonKing_attack.webp"}),"maskedBroker":Object.freeze({"piece":"assets/characters/00318/00318_maskedBroker_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.09375,0.03125,0.90625,0.9557291666666666]},"art":"assets/characters/00318/00318_maskedBroker_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.08203125,0.032552083333333336,0.91796875,0.9557291666666666]},"attack":{"width":567,"height":850,"bounds":[0.05114638447971781,0.03411764705882353,0.9488536155202821,0.9529411764705882]}},"face":"assets/characters/00318/00318_maskedBroker_face.webp","attack":"assets/characters/00318/00318_maskedBroker_attack.webp"}),"coinEater":Object.freeze({"piece":"assets/characters/00319/00319_coinEater_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.12760416666666666,0.03125,0.8697916666666666,0.9557291666666666]},"art":"assets/characters/00319/00319_coinEater_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.033854166666666664,0.970703125,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.03350970017636684,0.03411764705882353,0.9664902998236331,0.9529411764705882]}},"face":"assets/characters/00319/00319_coinEater_face.webp","attack":"assets/characters/00319/00319_coinEater_attack.webp"}),"hourglassScrivener":Object.freeze({"piece":"assets/characters/00320/00320_hourglassScrivener_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.13020833333333334,0.03125,0.8671875,0.9557291666666666]},"art":"assets/characters/00320/00320_hourglassScrivener_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.052734375,0.033854166666666664,0.947265625,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.07411764705882352,0.9735449735449735,0.9541176470588235]}},"face":"assets/characters/00320/00320_hourglassScrivener_face.webp","attack":"assets/characters/00320/00320_hourglassScrivener_attack.webp"}),"roseContractDemon":Object.freeze({"piece":"assets/characters/00321/00321_roseContractDemon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2630208333333333,0.03125,0.7369791666666666,0.9557291666666666]},"art":"assets/characters/00321/00321_roseContractDemon_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.23046875,0.033854166666666664,0.76953125,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.07583774250440917,0.03529411764705882,0.9223985890652557,0.9541176470588235]}},"face":"assets/characters/00321/00321_roseContractDemon_face.webp","attack":"assets/characters/00321/00321_roseContractDemon_attack.webp"}),"equivalentArchduke":Object.freeze({"piece":"assets/characters/00322/00322_equivalentArchduke_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.057291666666666664,0.03125,0.9427083333333334,0.9557291666666666]},"art":"assets/characters/00322/00322_equivalentArchduke_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0390625,0.033854166666666664,0.9609375,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.07882352941176471,0.9735449735449735,0.9541176470588235]}},"face":"assets/characters/00322/00322_equivalentArchduke_face.webp","attack":"assets/characters/00322/00322_equivalentArchduke_attack.webp"}),"candelabrumLilith":Object.freeze({"piece":"assets/characters/00323/00323_candelabrumLilith_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.13802083333333334,0.03125,0.859375,0.9557291666666666]},"art":"assets/characters/00323/00323_candelabrumLilith_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.07421875,0.033854166666666664,0.92578125,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.029982363315696647,0.03411764705882353,0.9700176366843033,0.9529411764705882]}},"face":"assets/characters/00323/00323_candelabrumLilith_face.webp","attack":"assets/characters/00323/00323_candelabrumLilith_attack.webp"}),"twilightLilith":Object.freeze({"piece":"assets/characters/00324/00324_twilightLilith_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.15104166666666666,0.03125,0.8489583333333334,0.9557291666666666]},"art":"assets/characters/00324/00324_twilightLilith_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.025390625,0.033854166666666664,0.974609375,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.03880070546737213,0.03411764705882353,0.9611992945326279,0.9529411764705882]}},"face":"assets/characters/00324/00324_twilightLilith_face.webp","attack":"assets/characters/00324/00324_twilightLilith_attack.webp"}),"waterMirrorLilith":Object.freeze({"piece":"assets/characters/00325/00325_waterMirrorLilith_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.07552083333333333,0.03125,0.9244791666666666,0.9557291666666666]},"art":"assets/characters/00325/00325_waterMirrorLilith_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0546875,0.03515625,0.9453125,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.14941176470588236,0.9735449735449735,0.9541176470588235]}},"face":"assets/characters/00325/00325_waterMirrorLilith_face.webp","attack":"assets/characters/00325/00325_waterMirrorLilith_attack.webp"}),"frozenMoonLilith":Object.freeze({"piece":"assets/characters/00326/00326_frozenMoonLilith_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.17447916666666666,0.03125,0.8229166666666666,0.9557291666666666]},"art":"assets/characters/00326/00326_frozenMoonLilith_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.046875,0.033854166666666664,0.951171875,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.06352941176470588,0.9735449735449735,0.9529411764705882]}},"face":"assets/characters/00326/00326_frozenMoonLilith_face.webp","attack":"assets/characters/00326/00326_frozenMoonLilith_attack.webp"}),"eternalNightLilith":Object.freeze({"piece":"assets/characters/00327/00327_eternalNightLilith_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.13802083333333334,0.03125,0.8619791666666666,0.9557291666666666]},"art":"assets/characters/00327/00327_eternalNightLilith_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.095703125,0.033854166666666664,0.90234375,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.058823529411764705,0.9717813051146384,0.9541176470588235]}},"face":"assets/characters/00327/00327_eternalNightLilith_face.webp","attack":"assets/characters/00327/00327_eternalNightLilith_attack.webp"}),"dreamPerfumer":Object.freeze({"piece":"assets/characters/00328/00328_dreamPerfumer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.08854166666666667,0.044270833333333336,0.890625,0.9557291666666666]},"art":"assets/characters/00328/00328_dreamPerfumer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.091796875,0.036458333333333336,0.931640625,0.9778645833333334]},"attack":{"width":567,"height":850,"bounds":[0.019400352733686066,0.04941176470588235,0.9770723104056437,0.9729411764705882]}},"face":"assets/characters/00328/00328_dreamPerfumer_face.webp","attack":"assets/characters/00328/00328_dreamPerfumer_attack.webp"}),"moonWindowDiva":Object.freeze({"piece":"assets/characters/00329/00329_moonWindowDiva_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.08854166666666667,0.041666666666666664,0.8854166666666666,0.9609375]},"art":"assets/characters/00329/00329_moonWindowDiva_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.001953125,0.006510416666666667,0.982421875,0.9557291666666666]},"attack":{"width":567,"height":850,"bounds":[0.02292768959435626,0.03764705882352941,0.9753086419753086,0.9611764705882353]}},"face":"assets/characters/00329/00329_moonWindowDiva_face.webp","attack":"assets/characters/00329/00329_moonWindowDiva_attack.webp"}),"dreamInnServer":Object.freeze({"piece":"assets/characters/00330/00330_dreamInnServer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.06770833333333333,0.044270833333333336,0.8932291666666666,0.9583333333333334]},"art":"assets/characters/00330/00330_dreamInnServer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.001953125,0.020833333333333332,0.974609375,0.98828125]},"attack":{"width":567,"height":850,"bounds":[0.0,0.03294117647058824,0.9735449735449735,0.9929411764705882]}},"face":"assets/characters/00330/00330_dreamInnServer_face.webp","attack":"assets/characters/00330/00330_dreamInnServer_attack.webp"}),"scarletDancer":Object.freeze({"piece":"assets/characters/00331/00331_scarletDancer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.059895833333333336,0.041666666666666664,0.8697916666666666,0.9583333333333334]},"art":"assets/characters/00331/00331_scarletDancer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.017578125,0.01171875,0.978515625,0.9674479166666666]},"attack":{"width":567,"height":850,"bounds":[0.04938271604938271,0.047058823529411764,0.9365079365079365,0.9541176470588235]}},"face":"assets/characters/00331/00331_scarletDancer_face.webp","attack":"assets/characters/00331/00331_scarletDancer_attack.webp"}),"blackRoseMaid":Object.freeze({"piece":"assets/characters/00332/00332_blackRoseMaid_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.19270833333333334,0.044270833333333336,0.8932291666666666,0.9557291666666666]},"art":"assets/characters/00332/00332_blackRoseMaid_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.07421875,0.046875,0.92578125,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.02821869488536155,0.021176470588235293,0.9805996472663139,0.9694117647058823]}},"face":"assets/characters/00332/00332_blackRoseMaid_face.webp","attack":"assets/characters/00332/00332_blackRoseMaid_attack.webp"}),"pearlDiviner":Object.freeze({"piece":"assets/characters/00333/00333_pearlDiviner_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1171875,0.044270833333333336,0.921875,0.9583333333333334]},"art":"assets/characters/00333/00333_pearlDiviner_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.00390625,0.0026041666666666665,1.0,0.9908854166666666]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.1058824,0.968254,0.9505882]}},"face":"assets/characters/00333/00333_pearlDiviner_face.webp","attack":"assets/characters/00333/00333_pearlDiviner_attack.webp"}),"thornRingmaster":Object.freeze({"piece":"assets/characters/00334/00334_thornRingmaster_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.06510416666666667,0.041666666666666664,0.9505208333333334,0.9583333333333334]},"art":"assets/characters/00334/00334_thornRingmaster_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.001953125,0.02734375,0.984375,0.9609375]},"attack":{"width":567,"height":850,"bounds":[0.005291005291005291,0.02235294117647059,0.9841269841269841,0.991764705882353]}},"face":"assets/characters/00334/00334_thornRingmaster_face.webp","attack":"assets/characters/00334/00334_thornRingmaster_attack.webp"}),"dreamPathThief":Object.freeze({"piece":"assets/characters/00335/00335_dreamPathThief_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.078125,0.044270833333333336,0.8541666666666666,0.9557291666666666]},"art":"assets/characters/00335/00335_dreamPathThief_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03515625,0.013020833333333334,0.94921875,0.9765625]},"attack":{"width":567,"height":850,"bounds":[0.02292768959435626,0.03529411764705882,0.9770723104056437,0.9552941176470588]}},"face":"assets/characters/00335/00335_dreamPathThief_face.webp","attack":"assets/characters/00335/00335_dreamPathThief_attack.webp"}),"amberPerfumer":Object.freeze({"piece":"assets/characters/00336/00336_amberPerfumer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.09375,0.044270833333333336,0.8932291666666666,0.9557291666666666]},"art":"assets/characters/00336/00336_amberPerfumer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.111328125,0.045572916666666664,0.96484375,0.9752604166666666]},"attack":{"width":567,"height":850,"bounds":[0.02821869488536155,0.01411764705882353,0.9929453262786596,0.9658823529411765]}},"face":"assets/characters/00336/00336_amberPerfumer_face.webp","attack":"assets/characters/00336/00336_amberPerfumer_attack.webp"}),"nightmareBride":Object.freeze({"piece":"assets/characters/00337/00337_nightmareBride_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.09635416666666667,0.044270833333333336,0.9348958333333334,0.9557291666666666]},"art":"assets/characters/00337/00337_nightmareBride_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.044921875,0.046875,0.95703125,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.02821869488536155,0.058823529411764705,0.9735449735449735,0.9882352941176471]}},"face":"assets/characters/00337/00337_nightmareBride_face.webp","attack":"assets/characters/00337/00337_nightmareBride_attack.webp"}),...{"youngTatsuya":{"piece":"assets/characters/00304/00304_youngTatsuya_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.08854166666666667,0.044270833333333336,0.8802083333333333,0.9609375]},"art":"assets/characters/00304/00304_youngTatsuya_art.webp","face":"assets/characters/00304/00304_youngTatsuya_face.webp","attack":"assets/characters/00304/00304_youngTatsuya_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.119140625,0.046875,0.8828125,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.021164021164021163,0.024705882352941175,0.9700176366843033,0.96]}}},"luciana":{"piece":"assets/characters/00305/00305_luciana_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.20833333333333334,0.044270833333333336,0.7682291666666667,0.9557291666666667]},"art":"assets/characters/00305/00305_luciana_art.webp","face":"assets/characters/00305/00305_luciana_face.webp","attack":"assets/characters/00305/00305_luciana_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.138671875,0.046875,0.83984375,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.029982363315696647,0.04470588235294118,0.9594356261022927,0.9529411764705882]}}},"rose":{"piece":"assets/characters/00306/00306_rose_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1875,0.044270833333333336,0.9322916666666666,0.9609375]},"art":"assets/characters/00306/00306_rose_art.webp","face":"assets/characters/00306/00306_rose_face.webp","attack":"assets/characters/00306/00306_rose_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.26171875,0.046875,0.95703125,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.13932980599647266,0.047058823529411764,0.9717813051146384,0.9658823529411764]}}},"milly":{"piece":"assets/characters/00307/00307_milly_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2552083333333333,0.044270833333333336,0.7447916666666666,0.9557291666666667]},"art":"assets/characters/00307/00307_milly_art.webp","face":"assets/characters/00307/00307_milly_face.webp","attack":"assets/characters/00307/00307_milly_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.255859375,0.044270833333333336,0.744140625,0.9544270833333334]},"attack":{"width":567,"height":850,"bounds":[0.024691358024691357,0.02235294117647059,0.9611992945326279,0.9670588235294117]}}}},
  ...{"shellHatchling":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0292969,0.2382812,0.9707031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.2494118,0.9700176,0.9505882]}},"piece":"assets/characters/00274/00274_shellHatchling_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0755208,0.0494792,0.9244792,0.9505208]},"art":"assets/characters/00274/00274_shellHatchling_art.webp","face":"assets/characters/00274/00274_shellHatchling_face.webp","attack":"assets/characters/00274/00274_shellHatchling_attack.webp"},"copperScaleDrake":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0292969,0.1809896,0.9707031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.4611765,0.9700176,0.9505882]}},"piece":"assets/characters/00275/00275_copperScaleDrake_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1041667,0.0494792,0.8958333,0.9505208]},"art":"assets/characters/00275/00275_copperScaleDrake_art.webp","face":"assets/characters/00275/00275_copperScaleDrake_face.webp","attack":"assets/characters/00275/00275_copperScaleDrake_attack.webp"},"sailWingDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0703125,0.0494792,0.9296875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.0494118,0.968254,0.9505882]}},"piece":"assets/characters/00276/00276_sailWingDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1015625,0.0494792,0.8984375,0.9505208]},"art":"assets/characters/00276/00276_sailWingDragon_art.webp","face":"assets/characters/00276/00276_sailWingDragon_face.webp","attack":"assets/characters/00276/00276_sailWingDragon_attack.webp"},"whistleDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0292969,0.2916667,0.9707031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.2905882,0.9700176,0.9505882]}},"piece":"assets/characters/00277/00277_whistleDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0416667,0.0494792,0.9583333,0.9505208]},"art":"assets/characters/00277/00277_whistleDragon_art.webp","face":"assets/characters/00277/00277_whistleDragon_face.webp","attack":"assets/characters/00277/00277_whistleDragon_attack.webp"},"cliffClawDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0292969,0.2994792,0.9707031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.4552941,0.9700176,0.9494118]}},"piece":"assets/characters/00278/00278_cliffClawDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0286458,0.0989583,0.9713542,0.9505208]},"art":"assets/characters/00278/00278_cliffClawDragon_art.webp","face":"assets/characters/00278/00278_cliffClawDragon_face.webp","attack":"assets/characters/00278/00278_cliffClawDragon_attack.webp"},"dragonGatekeeper":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0488281,0.0494792,0.9511719,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.24,0.9717813,0.9505882]}},"piece":"assets/characters/00279/00279_dragonGatekeeper_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0755208,0.0494792,0.9244792,0.9505208]},"art":"assets/characters/00279/00279_dragonGatekeeper_art.webp","face":"assets/characters/00279/00279_dragonGatekeeper_face.webp","attack":"assets/characters/00279/00279_dragonGatekeeper_attack.webp"},"thunderHornWyvern":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.0494792,0.9492188,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.3635294,0.9700176,0.9505882]}},"piece":"assets/characters/00280/00280_thunderHornWyvern_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1276042,0.0494792,0.8723958,0.9505208]},"art":"assets/characters/00280/00280_thunderHornWyvern_art.webp","face":"assets/characters/00280/00280_thunderHornWyvern_face.webp","attack":"assets/characters/00280/00280_thunderHornWyvern_attack.webp"},"frostCrownDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.0494792,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.2058824,0.9700176,0.9505882]}},"piece":"assets/characters/00281/00281_frostCrownDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0859375,0.0494792,0.9140625,0.9505208]},"art":"assets/characters/00281/00281_frostCrownDragon_art.webp","face":"assets/characters/00281/00281_frostCrownDragon_face.webp","attack":"assets/characters/00281/00281_frostCrownDragon_attack.webp"},"meteoricIronDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0292969,0.3385417,0.9707031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.3658824,0.9700176,0.9505882]}},"piece":"assets/characters/00282/00282_meteoricIronDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.03125,0.0885417,0.9713542,0.9505208]},"art":"assets/characters/00282/00282_meteoricIronDragon_art.webp","face":"assets/characters/00282/00282_meteoricIronDragon_face.webp","attack":"assets/characters/00282/00282_meteoricIronDragon_attack.webp"},"crimsonAncientDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0390625,0.0507812,0.9609375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.3223529,0.9700176,0.9505882]}},"piece":"assets/characters/00283/00283_crimsonAncientDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.0494792,0.9505208,0.9505208]},"art":"assets/characters/00283/00283_crimsonAncientDragon_art.webp","face":"assets/characters/00283/00283_crimsonAncientDragon_face.webp","attack":"assets/characters/00283/00283_crimsonAncientDragon_attack.webp"},"cloudWhelp":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0273438,0.0507812,0.9707031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1516755,0.0329412,0.8465608,0.9505882]}},"piece":"assets/characters/00284/00284_cloudWhelp_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0651042,0.0390625,0.9348958,0.953125]},"art":"assets/characters/00284/00284_cloudWhelp_art.webp","face":"assets/characters/00284/00284_cloudWhelp_face.webp","attack":"assets/characters/00284/00284_cloudWhelp_attack.webp"},"bellDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0859375,0.0325521,0.9121094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.1129412,0.9717813,0.9505882]}},"piece":"assets/characters/00285/00285_bellDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0729167,0.0390625,0.9244792,0.953125]},"art":"assets/characters/00285/00285_bellDragon_art.webp","face":"assets/characters/00285/00285_bellDragon_face.webp","attack":"assets/characters/00285/00285_bellDragon_attack.webp"},"waterfallAzureDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1835938,0.0325521,0.8164062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1252205,0.0329412,0.8747795,0.9505882]}},"piece":"assets/characters/00286/00286_waterfallAzureDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1614583,0.0390625,0.8385417,0.953125]},"art":"assets/characters/00286/00286_waterfallAzureDragon_art.webp","face":"assets/characters/00286/00286_waterfallAzureDragon_face.webp","attack":"assets/characters/00286/00286_waterfallAzureDragon_attack.webp"},"millstoneDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.0325521,0.9648438,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.0329412,0.952381,0.9505882]}},"piece":"assets/characters/00287/00287_millstoneDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0885417,0.0390625,0.9114583,0.953125]},"art":"assets/characters/00287/00287_millstoneDragon_art.webp","face":"assets/characters/00287/00287_millstoneDragon_face.webp","attack":"assets/characters/00287/00287_millstoneDragon_attack.webp"},"whirlpoolDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.0325521,0.9492188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.28,0.9717813,0.9505882]}},"piece":"assets/characters/00288/00288_whirlpoolDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0807292,0.0390625,0.9166667,0.953125]},"art":"assets/characters/00288/00288_whirlpoolDragon_art.webp","face":"assets/characters/00288/00288_whirlpoolDragon_face.webp","attack":"assets/characters/00288/00288_whirlpoolDragon_attack.webp"},"oniMaskDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0273438,0.0416667,0.9707031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.0329412,0.9611993,0.9494118]}},"piece":"assets/characters/00289/00289_oniMaskDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0989583,0.0390625,0.9010417,0.953125]},"art":"assets/characters/00289/00289_oniMaskDragon_art.webp","face":"assets/characters/00289/00289_oniMaskDragon_face.webp","attack":"assets/characters/00289/00289_oniMaskDragon_attack.webp"},"goldenRingDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0566406,0.0338542,0.9433594,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.0329412,0.9611993,0.9505882]}},"piece":"assets/characters/00290/00290_goldenRingDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0989583,0.0364583,0.9010417,0.953125]},"art":"assets/characters/00290/00290_goldenRingDragon_art.webp","face":"assets/characters/00290/00290_goldenRingDragon_face.webp","attack":"assets/characters/00290/00290_goldenRingDragon_attack.webp"},"sakuraDragonPrincess":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0566406,0.0325521,0.9414062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.0752941,0.9717813,0.9505882]}},"piece":"assets/characters/00291/00291_sakuraDragonPrincess_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1744792,0.0390625,0.8255208,0.953125]},"art":"assets/characters/00291/00291_sakuraDragonPrincess_art.webp","face":"assets/characters/00291/00291_sakuraDragonPrincess_face.webp","attack":"assets/characters/00291/00291_sakuraDragonPrincess_attack.webp"},"sunWheelDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0859375,0.0325521,0.9140625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.1211765,0.9717813,0.9505882]}},"piece":"assets/characters/00292/00292_sunWheelDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0859375,0.0364583,0.9140625,0.953125]},"art":"assets/characters/00292/00292_sunWheelDragon_art.webp","face":"assets/characters/00292/00292_sunWheelDragon_face.webp","attack":"assets/characters/00292/00292_sunWheelDragon_attack.webp"},"heavenDrumThunderDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0566406,0.0325521,0.9433594,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.0705882,0.9717813,0.9494118]}},"piece":"assets/characters/00293/00293_heavenDrumThunderDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.046875,0.0390625,0.953125,0.953125]},"art":"assets/characters/00293/00293_heavenDrumThunderDragon_art.webp","face":"assets/characters/00293/00293_heavenDrumThunderDragon_face.webp","attack":"assets/characters/00293/00293_heavenDrumThunderDragon_attack.webp"},"glassWingDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0371094,0.0520833,0.9609375,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.0517647,0.9611993,0.9482353]}},"piece":"assets/characters/00294/00294_glassWingDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0807292,0.0520833,0.9192708,0.9479167]},"art":"assets/characters/00294/00294_glassWingDragon_art.webp","face":"assets/characters/00294/00294_glassWingDragon_face.webp","attack":"assets/characters/00294/00294_glassWingDragon_attack.webp"},"magnetiteDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.5039062,0.96875,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.3847059,0.9664903,0.9482353]}},"piece":"assets/characters/00295/00295_magnetiteDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0390625,0.0520833,0.9583333,0.9479167]},"art":"assets/characters/00295/00295_magnetiteDragon_art.webp","face":"assets/characters/00295/00295_magnetiteDragon_face.webp","attack":"assets/characters/00295/00295_magnetiteDragon_attack.webp"},"crystalTailDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.1653646,0.96875,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.4223529,0.9664903,0.9482353]}},"piece":"assets/characters/00296/00296_crystalTailDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0442708,0.0520833,0.9557292,0.9479167]},"art":"assets/characters/00296/00296_crystalTailDragon_art.webp","face":"assets/characters/00296/00296_crystalTailDragon_face.webp","attack":"assets/characters/00296/00296_crystalTailDragon_attack.webp"},"starReadingDragonkin":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1210938,0.0520833,0.8789062,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.0670588,0.968254,0.9482353]}},"piece":"assets/characters/00297/00297_starReadingDragonkin_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1927083,0.0494792,0.8072917,0.9479167]},"art":"assets/characters/00297/00297_starReadingDragonkin_art.webp","face":"assets/characters/00297/00297_starReadingDragonkin_face.webp","attack":"assets/characters/00297/00297_starReadingDragonkin_attack.webp"},"moltedDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.1640625,0.9667969,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.3141176,0.9664903,0.9482353]}},"piece":"assets/characters/00298/00298_moltedDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0755208,0.0520833,0.9244792,0.9479167]},"art":"assets/characters/00298/00298_moltedDragon_art.webp","face":"assets/characters/00298/00298_moltedDragon_face.webp","attack":"assets/characters/00298/00298_moltedDragon_attack.webp"},"boringDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.2174479,0.96875,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.3117647,0.968254,0.9482353]}},"piece":"assets/characters/00299/00299_boringDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0546875,0.0520833,0.9453125,0.9479167]},"art":"assets/characters/00299/00299_boringDragon_art.webp","face":"assets/characters/00299/00299_boringDragon_face.webp","attack":"assets/characters/00299/00299_boringDragon_attack.webp"},"twinMirrorDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.046875,0.0520833,0.953125,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1647059,0.9664903,0.9482353]}},"piece":"assets/characters/00300/00300_twinMirrorDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0703125,0.0520833,0.9296875,0.9479167]},"art":"assets/characters/00300/00300_twinMirrorDragon_art.webp","face":"assets/characters/00300/00300_twinMirrorDragon_face.webp","attack":"assets/characters/00300/00300_twinMirrorDragon_attack.webp"},"eclipseDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.0520833,0.9492188,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.0847059,0.968254,0.9482353]}},"piece":"assets/characters/00301/00301_eclipseDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.078125,0.0520833,0.921875,0.9479167]},"art":"assets/characters/00301/00301_eclipseDragon_art.webp","face":"assets/characters/00301/00301_eclipseDragon_face.webp","attack":"assets/characters/00301/00301_eclipseDragon_attack.webp"},"deepSeaLanternDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0859375,0.0520833,0.9121094,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.0517647,0.9611993,0.9482353]}},"piece":"assets/characters/00302/00302_deepSeaLanternDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1328125,0.0520833,0.8671875,0.9479167]},"art":"assets/characters/00302/00302_deepSeaLanternDragon_art.webp","face":"assets/characters/00302/00302_deepSeaLanternDragon_face.webp","attack":"assets/characters/00302/00302_deepSeaLanternDragon_attack.webp"},"starDevourerDragon":{"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.0768229,0.9667969,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1388235,0.9664903,0.9482353]}},"piece":"assets/characters/00303/00303_starDevourerDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0833333,0.0520833,0.9166667,0.9479167]},"art":"assets/characters/00303/00303_starDevourerDragon_art.webp","face":"assets/characters/00303/00303_starDevourerDragon_face.webp","attack":"assets/characters/00303/00303_starDevourerDragon_attack.webp"}},
  lateGirl:Object.freeze({"piece":"assets/characters/00241/00241_lateGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1979167,0.0494792,0.8020833,0.9505208]},"art":"assets/characters/00241/00241_lateGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2578125,0.0494792,0.7421875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.3211765,0.9700176,0.9494118]}},"face":"assets/characters/00241/00241_lateGirl_face.webp","attack":"assets/characters/00241/00241_lateGirl_attack.webp"}),
  sleepyGirl:Object.freeze({"piece":"assets/characters/00242/00242_sleepyGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2447917,0.0494792,0.7578125,0.9505208]},"art":"assets/characters/00242/00242_sleepyGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3164062,0.0494792,0.6835938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1728395,0.0494118,0.8289242,0.9505882]}},"face":"assets/characters/00242/00242_sleepyGirl_face.webp","attack":"assets/characters/00242/00242_sleepyGirl_attack.webp"}),
  homeClubMember:Object.freeze({"piece":"assets/characters/00243/00243_homeClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2473958,0.0494792,0.7526042,0.9505208]},"art":"assets/characters/00243/00243_homeClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2558594,0.0507812,0.7441406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.0494118,0.9382716,0.9494118]}},"face":"assets/characters/00243/00243_homeClubMember_face.webp","attack":"assets/characters/00243/00243_homeClubMember_attack.webp"}),
  chatterGirl:Object.freeze({"piece":"assets/characters/00244/00244_chatterGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2109375,0.0494792,0.7890625,0.9505208]},"art":"assets/characters/00244/00244_chatterGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2421875,0.0494792,0.7578125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1728395,0.0494118,0.8289242,0.9505882]}},"face":"assets/characters/00244/00244_chatterGirl_face.webp","attack":"assets/characters/00244/00244_chatterGirl_attack.webp"}),
  umbrellaGirl:Object.freeze({"piece":"assets/characters/00245/00245_umbrellaGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2682292,0.0494792,0.7317708,0.9505208]},"art":"assets/characters/00245/00245_umbrellaGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2792969,0.0507812,0.7207031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0723104,0.0494118,0.9259259,0.9505882]}},"face":"assets/characters/00245/00245_umbrellaGirl_face.webp","attack":"assets/characters/00245/00245_umbrellaGirl_attack.webp"}),
  failingStudent:Object.freeze({"piece":"assets/characters/00246/00246_failingStudent_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2291667,0.0494792,0.7708333,0.9505208]},"art":"assets/characters/00246/00246_failingStudent_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3027344,0.0494792,0.6972656,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1710758,0.0494118,0.8289242,0.9505882]}},"face":"assets/characters/00246/00246_failingStudent_face.webp","attack":"assets/characters/00246/00246_failingStudent_attack.webp"}),
  afterSchoolGal:Object.freeze({"piece":"assets/characters/00247/00247_afterSchoolGal_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2578125,0.0494792,0.7447917,0.9505208]},"art":"assets/characters/00247/00247_afterSchoolGal_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2753906,0.0494792,0.7246094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2398589,0.0494118,0.7601411,0.9505882]}},"face":"assets/characters/00247/00247_afterSchoolGal_face.webp","attack":"assets/characters/00247/00247_afterSchoolGal_attack.webp"}),
  windowHonorStudent:Object.freeze({"piece":"assets/characters/00248/00248_windowHonorStudent_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2916667,0.0494792,0.7083333,0.9505208]},"art":"assets/characters/00248/00248_windowHonorStudent_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2988281,0.0507812,0.703125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1657848,0.0494118,0.8359788,0.9505882]}},"face":"assets/characters/00248/00248_windowHonorStudent_face.webp","attack":"assets/characters/00248/00248_windowHonorStudent_attack.webp"}),
  sukeban:Object.freeze({"piece":"assets/characters/00249/00249_sukeban_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2265625,0.0494792,0.7734375,0.9505208]},"art":"assets/characters/00249/00249_sukeban_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.234375,0.0494792,0.765625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.0494118,0.968254,0.9505882]}},"face":"assets/characters/00249/00249_sukeban_face.webp","attack":"assets/characters/00249/00249_sukeban_attack.webp"}),
  classPresident:Object.freeze({"piece":"assets/characters/00250/00250_classPresident_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2604167,0.0494792,0.7395833,0.9505208]},"art":"assets/characters/00250/00250_classPresident_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3378906,0.0507812,0.6640625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2045855,0.0494118,0.7954145,0.9505882]}},"face":"assets/characters/00250/00250_classPresident_face.webp","attack":"assets/characters/00250/00250_classPresident_attack.webp"}),
  tableTennisPlayer:Object.freeze({"piece":"assets/characters/00251/00251_tableTennisPlayer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2578125,0.0494792,0.7421875,0.9505208]},"art":"assets/characters/00251/00251_tableTennisPlayer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2539062,0.0507812,0.7480469,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.0976471,0.9770723,0.9505882]}},"face":"assets/characters/00251/00251_tableTennisPlayer_face.webp","attack":"assets/characters/00251/00251_tableTennisPlayer_attack.webp"}),
  sportsManager:Object.freeze({"piece":"assets/characters/00252/00252_sportsManager_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2942708,0.0494792,0.7057292,0.9505208]},"art":"assets/characters/00252/00252_sportsManager_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2773438,0.0507812,0.7246094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.0505882,0.9647266,0.9494118]}},"face":"assets/characters/00252/00252_sportsManager_face.webp","attack":"assets/characters/00252/00252_sportsManager_attack.webp"}),
  rhythmicGymnast:Object.freeze({"piece":"assets/characters/00253/00253_rhythmicGymnast_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3177083,0.0494792,0.6848958,0.9505208]},"art":"assets/characters/00253/00253_rhythmicGymnast_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2929688,0.0507812,0.7089844,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0564374,0.0494118,0.9435626,0.9505882]}},"face":"assets/characters/00253/00253_rhythmicGymnast_face.webp","attack":"assets/characters/00253/00253_rhythmicGymnast_attack.webp"}),
  volleyballPlayer:Object.freeze({"piece":"assets/characters/00254/00254_volleyballPlayer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2786458,0.0494792,0.7213542,0.9505208]},"art":"assets/characters/00254/00254_volleyballPlayer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2402344,0.0507812,0.7597656,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0405644,0.0494118,0.9594356,0.9505882]}},"face":"assets/characters/00254/00254_volleyballPlayer_face.webp","attack":"assets/characters/00254/00254_volleyballPlayer_attack.webp"}),
  relayRunner:Object.freeze({"piece":"assets/characters/00255/00255_relayRunner_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.203125,0.0494792,0.796875,0.9505208]},"art":"assets/characters/00255/00255_relayRunner_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2167969,0.0494792,0.7851562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.1611765,0.9770723,0.9505882]}},"face":"assets/characters/00255/00255_relayRunner_face.webp","attack":"assets/characters/00255/00255_relayRunner_attack.webp"}),
  tennisPlayer:Object.freeze({"piece":"assets/characters/00256/00256_tennisPlayer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.265625,0.0494792,0.734375,0.9505208]},"art":"assets/characters/00256/00256_tennisPlayer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1972656,0.0507812,0.8046875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.1811765,0.9770723,0.9505882]}},"face":"assets/characters/00256/00256_tennisPlayer_face.webp","attack":"assets/characters/00256/00256_tennisPlayer_attack.webp"}),
  cheerClubMember:Object.freeze({"piece":"assets/characters/00257/00257_cheerClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.203125,0.0494792,0.796875,0.9505208]},"art":"assets/characters/00257/00257_cheerClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1542969,0.0507812,0.8476562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.0505882,0.9470899,0.9505882]}},"face":"assets/characters/00257/00257_cheerClubMember_face.webp","attack":"assets/characters/00257/00257_cheerClubMember_attack.webp"}),
  kendoClubMember:Object.freeze({"piece":"assets/characters/00258/00258_kendoClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2630208,0.0494792,0.7369792,0.9505208]},"art":"assets/characters/00258/00258_kendoClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1992188,0.0494792,0.8027344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.0941176,0.9770723,0.9494118]}},"face":"assets/characters/00258/00258_kendoClubMember_face.webp","attack":"assets/characters/00258/00258_kendoClubMember_attack.webp"}),
  basketballAce:Object.freeze({"piece":"assets/characters/00259/00259_basketballAce_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2786458,0.0494792,0.7213542,0.9505208]},"art":"assets/characters/00259/00259_basketballAce_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2675781,0.0494792,0.7324219,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1604938,0.0505882,0.8377425,0.9505882]}},"face":"assets/characters/00259/00259_basketballAce_face.webp","attack":"assets/characters/00259/00259_basketballAce_attack.webp"}),
  substituteKeeper:Object.freeze({"piece":"assets/characters/00260/00260_substituteKeeper_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2864583,0.0494792,0.7135417,0.9505208]},"art":"assets/characters/00260/00260_substituteKeeper_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3144531,0.0507812,0.6875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.1611765,0.9770723,0.9505882]}},"face":"assets/characters/00260/00260_substituteKeeper_face.webp","attack":"assets/characters/00260/00260_substituteKeeper_attack.webp"}),
  gardeningClubMember:Object.freeze({"piece":"assets/characters/00261/00261_gardeningClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2578125,0.0494792,0.7421875,0.9505208]},"art":"assets/characters/00261/00261_gardeningClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3183594,0.0494792,0.6796875,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.1093474,0.0494118,0.8888889,0.9505882]}},"face":"assets/characters/00261/00261_gardeningClubMember_face.webp","attack":"assets/characters/00261/00261_gardeningClubMember_attack.webp"}),
  artClubMember:Object.freeze({"piece":"assets/characters/00262/00262_artClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2213542,0.0494792,0.78125,0.9505208]},"art":"assets/characters/00262/00262_artClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.28125,0.0494792,0.7167969,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0634921,0.0494118,0.9382716,0.9505882]}},"face":"assets/characters/00262/00262_artClubMember_face.webp","attack":"assets/characters/00262/00262_artClubMember_attack.webp"}),
  photoClubMember:Object.freeze({"piece":"assets/characters/00263/00263_photoClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1979167,0.0494792,0.7994792,0.9505208]},"art":"assets/characters/00263/00263_photoClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3183594,0.0494792,0.6816406,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.1851852,0.0505882,0.8165785,0.9505882]}},"face":"assets/characters/00263/00263_photoClubMember_face.webp","attack":"assets/characters/00263/00263_photoClubMember_attack.webp"}),
  broadcastCommittee:Object.freeze({"piece":"assets/characters/00264/00264_broadcastCommittee_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1640625,0.0494792,0.8333333,0.9505208]},"art":"assets/characters/00264/00264_broadcastCommittee_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2363281,0.0494792,0.7636719,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2081129,0.0494118,0.7901235,0.9505882]}},"face":"assets/characters/00264/00264_broadcastCommittee_face.webp","attack":"assets/characters/00264/00264_broadcastCommittee_attack.webp"}),
  cleaningCommittee:Object.freeze({"piece":"assets/characters/00265/00265_cleaningCommittee_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2265625,0.0494792,0.7734375,0.9505208]},"art":"assets/characters/00265/00265_cleaningCommittee_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2988281,0.0494792,0.703125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.1823529,0.9700176,0.9505882]}},"face":"assets/characters/00265/00265_cleaningCommittee_face.webp","attack":"assets/characters/00265/00265_cleaningCommittee_attack.webp"}),
  dramaClubMember:Object.freeze({"piece":"assets/characters/00266/00266_dramaClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2083333,0.0494792,0.7916667,0.953125]},"art":"assets/characters/00266/00266_dramaClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2832031,0.0494792,0.7148438,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0881834,0.0494118,0.9135802,0.9505882]}},"face":"assets/characters/00266/00266_dramaClubMember_face.webp","attack":"assets/characters/00266/00266_dramaClubMember_attack.webp"}),
  disciplineCommittee:Object.freeze({"piece":"assets/characters/00267/00267_disciplineCommittee_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2421875,0.0494792,0.7578125,0.9505208]},"art":"assets/characters/00267/00267_disciplineCommittee_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3007812,0.0507812,0.6992188,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.1375661,0.0494118,0.8624339,0.9505882]}},"face":"assets/characters/00267/00267_disciplineCommittee_face.webp","attack":"assets/characters/00267/00267_disciplineCommittee_attack.webp"}),
  quizClubMember:Object.freeze({"piece":"assets/characters/00268/00268_quizClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2265625,0.0494792,0.7734375,0.9505208]},"art":"assets/characters/00268/00268_quizClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3085938,0.0494792,0.6914062,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.2151675,0.0494118,0.7865961,0.9505882]}},"face":"assets/characters/00268/00268_quizClubMember_face.webp","attack":"assets/characters/00268/00268_quizClubMember_attack.webp"}),
  windBandMember:Object.freeze({"piece":"assets/characters/00269/00269_windBandMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2578125,0.0494792,0.7421875,0.9505208]},"art":"assets/characters/00269/00269_windBandMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3046875,0.0494792,0.6953125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1234568,0.0494118,0.8765432,0.9494118]}},"face":"assets/characters/00269/00269_windBandMember_face.webp","attack":"assets/characters/00269/00269_windBandMember_attack.webp"}),
  studentCouncilMember:Object.freeze({"piece":"assets/characters/00270/00270_studentCouncilMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2421875,0.0494792,0.7578125,0.9505208]},"art":"assets/characters/00270/00270_studentCouncilMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3007812,0.0494792,0.7011719,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.0505882,0.9541446,0.9505882]}},"face":"assets/characters/00270/00270_studentCouncilMember_face.webp","attack":"assets/characters/00270/00270_studentCouncilMember_attack.webp"}),
  nephilia:Object.freeze({"piece":"assets/characters/00271/00271_nephilia_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1640625,0.0494792,0.8359375,0.9505208]},"art":"assets/characters/00271/00271_nephilia_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0625,0.0481771,0.9355469,0.9453125]},"attack":{"width":567,"height":850,"bounds":[0.0352734,0.0482353,0.962963,0.9517647]}},"face":"assets/characters/00271/00271_nephilia_face.webp","attack":"assets/characters/00271/00271_nephilia_attack.webp"}),
  meldy:Object.freeze({"piece":"assets/characters/00272/00272_meldy_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2083333,0.0494792,0.7916667,0.9505208]},"art":"assets/characters/00272/00272_meldy_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2324219,0.0,0.8007812,0.9973958]},"attack":{"width":567,"height":850,"bounds":[0.0123457,0.0023529,0.9929453,0.9988235]}},"face":"assets/characters/00272/00272_meldy_face.webp","attack":"assets/characters/00272/00272_meldy_attack.webp"}),
  wraithSayo:Object.freeze({"piece":"assets/characters/00273/00273_wraithSayo_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1744792,0.0494792,0.8255208,0.9505208]},"art":"assets/characters/00273/00273_wraithSayo_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1347656,0.0494792,0.8652344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0758377,0.0505882,0.9259259,0.9505882]}},"face":"assets/characters/00273/00273_wraithSayo_face.webp","attack":"assets/characters/00273/00273_wraithSayo_attack.webp"}),

  abyssHimari:Object.freeze({"piece":"assets/characters/00211/00211_abyssHimari_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3046875,0.0494792,0.6953125,0.9505208]},"art":"assets/characters/00211/00211_abyssHimari_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2382812,0.0507812,0.7617188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1463845,0.0494118,0.8536155,0.9505882]}},"face":"assets/characters/00211/00211_abyssHimari_face.webp","attack":"assets/characters/00211/00211_abyssHimari_attack.webp"}),
  abyssKoharu:Object.freeze({"piece":"assets/characters/00212/00212_abyssKoharu_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3177083,0.0494792,0.6822917,0.9505208]},"art":"assets/characters/00212/00212_abyssKoharu_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3476562,0.0494792,0.6523438,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2257496,0.0505882,0.7724868,0.9505882]}},"face":"assets/characters/00212/00212_abyssKoharu_face.webp","attack":"assets/characters/00212/00212_abyssKoharu_attack.webp"}),
  abyssRino:Object.freeze({"piece":"assets/characters/00213/00213_abyssRino_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.28125,0.0494792,0.7161458,0.9505208]},"art":"assets/characters/00213/00213_abyssRino_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2792969,0.0494792,0.71875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0934744,0.0494118,0.9065256,0.9505882]}},"face":"assets/characters/00213/00213_abyssRino_face.webp","attack":"assets/characters/00213/00213_abyssRino_attack.webp"}),
  abyssYumi:Object.freeze({"piece":"assets/characters/00214/00214_abyssYumi_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3203125,0.0494792,0.6796875,0.9505208]},"art":"assets/characters/00214/00214_abyssYumi_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2539062,0.0494792,0.7460938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.0576471,0.9382716,0.9494118]}},"face":"assets/characters/00214/00214_abyssYumi_face.webp","attack":"assets/characters/00214/00214_abyssYumi_attack.webp"}),
  abyssMiku:Object.freeze({"piece":"assets/characters/00215/00215_abyssMiku_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.296875,0.0520833,0.703125,0.9505208]},"art":"assets/characters/00215/00215_abyssMiku_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2148438,0.0494792,0.7851562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.0494118,0.9470899,0.9494118]}},"face":"assets/characters/00215/00215_abyssMiku_face.webp","attack":"assets/characters/00215/00215_abyssMiku_attack.webp"}),
  abyssMadoka:Object.freeze({"piece":"assets/characters/00216/00216_abyssMadoka_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3203125,0.0494792,0.6796875,0.9505208]},"art":"assets/characters/00216/00216_abyssMadoka_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2460938,0.0494792,0.7539062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1428571,0.0505882,0.8553792,0.9505882]}},"face":"assets/characters/00216/00216_abyssMadoka_face.webp","attack":"assets/characters/00216/00216_abyssMadoka_attack.webp"}),
  abyssYui:Object.freeze({"piece":"assets/characters/00217/00217_abyssYui_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2994792,0.0494792,0.7005208,0.9505208]},"art":"assets/characters/00217/00217_abyssYui_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2695312,0.0507812,0.7304688,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2081129,0.0494118,0.7918871,0.9505882]}},"face":"assets/characters/00217/00217_abyssYui_face.webp","attack":"assets/characters/00217/00217_abyssYui_attack.webp"}),
  abyssHina:Object.freeze({"piece":"assets/characters/00218/00218_abyssHina_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3229167,0.0494792,0.6770833,0.9505208]},"art":"assets/characters/00218/00218_abyssHina_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2832031,0.0494792,0.7148438,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1164021,0.0494118,0.8835979,0.9505882]}},"face":"assets/characters/00218/00218_abyssHina_face.webp","attack":"assets/characters/00218/00218_abyssHina_attack.webp"}),
  abyssTsumugi:Object.freeze({"piece":"assets/characters/00219/00219_abyssTsumugi_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3307292,0.0494792,0.6692708,0.9505208]},"art":"assets/characters/00219/00219_abyssTsumugi_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.265625,0.0494792,0.7324219,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.0776471,0.968254,0.9494118]}},"face":"assets/characters/00219/00219_abyssTsumugi_face.webp","attack":"assets/characters/00219/00219_abyssTsumugi_attack.webp"}),
  abyssKanon:Object.freeze({"piece":"assets/characters/00220/00220_abyssKanon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.265625,0.0494792,0.7317708,0.9505208]},"art":"assets/characters/00220/00220_abyssKanon_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1035156,0.0507812,0.8964844,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.0505882,0.9382716,0.9505882]}},"face":"assets/characters/00220/00220_abyssKanon_face.webp","attack":"assets/characters/00220/00220_abyssKanon_attack.webp"}),
  abyssRuka:Object.freeze({"piece":"assets/characters/00221/00221_abyssRuka_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2682292,0.0520833,0.7317708,0.9505208]},"art":"assets/characters/00221/00221_abyssRuka_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2597656,0.0481771,0.7402344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0881834,0.0494118,0.9100529,0.9494118]}},"face":"assets/characters/00221/00221_abyssRuka_face.webp","attack":"assets/characters/00221/00221_abyssRuka_attack.webp"}),
  abyssAnna:Object.freeze({"piece":"assets/characters/00222/00222_abyssAnna_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2447917,0.0520833,0.7552083,0.9505208]},"art":"assets/characters/00222/00222_abyssAnna_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2871094,0.0455729,0.7128906,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.0494118,0.9647266,0.9494118]}},"face":"assets/characters/00222/00222_abyssAnna_face.webp","attack":"assets/characters/00222/00222_abyssAnna_attack.webp"}),
  abyssRena:Object.freeze({"piece":"assets/characters/00223/00223_abyssRena_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1953125,0.0520833,0.8046875,0.9505208]},"art":"assets/characters/00223/00223_abyssRena_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2851562,0.046875,0.7148438,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0723104,0.0494118,0.9276896,0.9505882]}},"face":"assets/characters/00223/00223_abyssRena_face.webp","attack":"assets/characters/00223/00223_abyssRena_attack.webp"}),
  abyssEma:Object.freeze({"piece":"assets/characters/00224/00224_abyssEma_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2864583,0.0520833,0.7135417,0.9505208]},"art":"assets/characters/00224/00224_abyssEma_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3242188,0.046875,0.6738281,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.0505882,0.9594356,0.9505882]}},"face":"assets/characters/00224/00224_abyssEma_face.webp","attack":"assets/characters/00224/00224_abyssEma_attack.webp"}),
  abyssBeni:Object.freeze({"piece":"assets/characters/00225/00225_abyssBeni_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2421875,0.0520833,0.7578125,0.9505208]},"art":"assets/characters/00225/00225_abyssBeni_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1640625,0.0481771,0.8359375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.0858824,0.9770723,0.9494118]}},"face":"assets/characters/00225/00225_abyssBeni_face.webp","attack":"assets/characters/00225/00225_abyssBeni_attack.webp"}),
  abyssNatsu:Object.freeze({"piece":"assets/characters/00226/00226_abyssNatsu_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.25,0.0520833,0.75,0.9505208]},"art":"assets/characters/00226/00226_abyssNatsu_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3222656,0.046875,0.6757812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1093474,0.0494118,0.8906526,0.9505882]}},"face":"assets/characters/00226/00226_abyssNatsu_face.webp","attack":"assets/characters/00226/00226_abyssNatsu_attack.webp"}),
  abyssJuri:Object.freeze({"piece":"assets/characters/00227/00227_abyssJuri_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.265625,0.0520833,0.7369792,0.9505208]},"art":"assets/characters/00227/00227_abyssJuri_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.28125,0.0455729,0.71875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.0658824,0.9559083,0.9505882]}},"face":"assets/characters/00227/00227_abyssJuri_face.webp","attack":"assets/characters/00227/00227_abyssJuri_attack.webp"}),
  abyssKaren:Object.freeze({"piece":"assets/characters/00228/00228_abyssKaren_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2239583,0.0520833,0.7760417,0.9505208]},"art":"assets/characters/00228/00228_abyssKaren_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.21875,0.046875,0.7792969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.1258824,0.9770723,0.9505882]}},"face":"assets/characters/00228/00228_abyssKaren_face.webp","attack":"assets/characters/00228/00228_abyssKaren_attack.webp"}),
  abyssSara:Object.freeze({"piece":"assets/characters/00229/00229_abyssSara_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2552083,0.0520833,0.7421875,0.9505208]},"art":"assets/characters/00229/00229_abyssSara_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0742188,0.046875,0.9257812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.0741176,0.9770723,0.9505882]}},"face":"assets/characters/00229/00229_abyssSara_face.webp","attack":"assets/characters/00229/00229_abyssSara_attack.webp"}),
  abyssTsubaki:Object.freeze({"piece":"assets/characters/00230/00230_abyssTsubaki_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2604167,0.0520833,0.7395833,0.9505208]},"art":"assets/characters/00230/00230_abyssTsubaki_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1679688,0.0481771,0.8300781,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0405644,0.0494118,0.957672,0.9494118]}},"face":"assets/characters/00230/00230_abyssTsubaki_face.webp","attack":"assets/characters/00230/00230_abyssTsubaki_attack.webp"}),
  abyssShizuku:Object.freeze({"piece":"assets/characters/00231/00231_abyssShizuku_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2760417,0.0494792,0.7239583,0.9505208]},"art":"assets/characters/00231/00231_abyssShizuku_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1933594,0.0494792,0.8066406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.0705882,0.968254,0.9505882]}},"face":"assets/characters/00231/00231_abyssShizuku_face.webp","attack":"assets/characters/00231/00231_abyssShizuku_attack.webp"}),
  abyssMari:Object.freeze({"piece":"assets/characters/00232/00232_abyssMari_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3046875,0.0494792,0.6953125,0.953125]},"art":"assets/characters/00232/00232_abyssMari_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2988281,0.0494792,0.7011719,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.1164021,0.0494118,0.8835979,0.9494118]}},"face":"assets/characters/00232/00232_abyssMari_face.webp","attack":"assets/characters/00232/00232_abyssMari_attack.webp"}),
  abyssIto:Object.freeze({"piece":"assets/characters/00233/00233_abyssIto_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2942708,0.0494792,0.7057292,0.9505208]},"art":"assets/characters/00233/00233_abyssIto_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3535156,0.0481771,0.6464844,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0582011,0.0494118,0.9435626,0.9505882]}},"face":"assets/characters/00233/00233_abyssIto_face.webp","attack":"assets/characters/00233/00233_abyssIto_attack.webp"}),
  abyssHonoka:Object.freeze({"piece":"assets/characters/00234/00234_abyssHonoka_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2890625,0.0494792,0.7109375,0.9505208]},"art":"assets/characters/00234/00234_abyssHonoka_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2792969,0.0494792,0.7207031,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.1640212,0.0494118,0.8359788,0.9505882]}},"face":"assets/characters/00234/00234_abyssHonoka_face.webp","attack":"assets/characters/00234/00234_abyssHonoka_attack.webp"}),
  abyssRan:Object.freeze({"piece":"assets/characters/00235/00235_abyssRan_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3072917,0.0494792,0.6927083,0.953125]},"art":"assets/characters/00235/00235_abyssRan_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2695312,0.0494792,0.7285156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1252205,0.0494118,0.8747795,0.9505882]}},"face":"assets/characters/00235/00235_abyssRan_face.webp","attack":"assets/characters/00235/00235_abyssRan_attack.webp"}),
  abyssMio:Object.freeze({"piece":"assets/characters/00236/00236_abyssMio_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2786458,0.0494792,0.7213542,0.953125]},"art":"assets/characters/00236/00236_abyssMio_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1464844,0.0481771,0.8535156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.0494118,0.9647266,0.9505882]}},"face":"assets/characters/00236/00236_abyssMio_face.webp","attack":"assets/characters/00236/00236_abyssMio_attack.webp"}),
  abyssSae:Object.freeze({"piece":"assets/characters/00237/00237_abyssSae_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2916667,0.0494792,0.7083333,0.9505208]},"art":"assets/characters/00237/00237_abyssSae_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2207031,0.0494792,0.7792969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0652557,0.0494118,0.9329806,0.9494118]}},"face":"assets/characters/00237/00237_abyssSae_face.webp","attack":"assets/characters/00237/00237_abyssSae_attack.webp"}),
  abyssKaguraShion:Object.freeze({"piece":"assets/characters/00238/00238_abyssKaguraShion_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2369792,0.0494792,0.7630208,0.9505208]},"art":"assets/characters/00238/00238_abyssKaguraShion_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1328125,0.0494792,0.8671875,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1329412,0.968254,0.9505882]}},"face":"assets/characters/00238/00238_abyssKaguraShion_face.webp","attack":"assets/characters/00238/00238_abyssKaguraShion_attack.webp"}),
  abyssYukino:Object.freeze({"piece":"assets/characters/00239/00239_abyssYukino_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3020833,0.0494792,0.6953125,0.9505208]},"art":"assets/characters/00239/00239_abyssYukino_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3300781,0.0494792,0.671875,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.1781305,0.0494118,0.8218695,0.9505882]}},"face":"assets/characters/00239/00239_abyssYukino_face.webp","attack":"assets/characters/00239/00239_abyssYukino_attack.webp"}),
  abyssReika:Object.freeze({"piece":"assets/characters/00240/00240_abyssReika_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2552083,0.0494792,0.7421875,0.9505208]},"art":"assets/characters/00240/00240_abyssReika_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0917969,0.0494792,0.9101562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.0494118,0.9365079,0.9494118]}},"face":"assets/characters/00240/00240_abyssReika_face.webp","attack":"assets/characters/00240/00240_abyssReika_attack.webp"}),

  springFlowerSeller:Object.freeze({"piece":"assets/characters/00151/00151_springFlowerSeller_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2890625,0.0494792,0.7109375,0.9505208]},"art":"assets/characters/00151/00151_springFlowerSeller_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2011719,0.0494792,0.7988281,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.0505882,0.9365079,0.9494118]}},"face":"assets/characters/00151/00151_springFlowerSeller_face.webp","attack":"assets/characters/00151/00151_springFlowerSeller_attack.webp"}),
  seamstress:Object.freeze({"piece":"assets/characters/00152/00152_seamstress_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2890625,0.0494792,0.7109375,0.9505208]},"art":"assets/characters/00152/00152_seamstress_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2617188,0.0494792,0.7363281,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2222222,0.0505882,0.7760141,0.9494118]}},"face":"assets/characters/00152/00152_seamstress_face.webp","attack":"assets/characters/00152/00152_seamstress_attack.webp"}),
  clogCourier:Object.freeze({"piece":"assets/characters/00153/00153_clogCourier_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.21875,0.0494792,0.78125,0.9505208]},"art":"assets/characters/00153/00153_clogCourier_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1875,0.0494792,0.8125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0405644,0.1858824,0.9594356,0.9494118]}},"face":"assets/characters/00153/00153_clogCourier_face.webp","attack":"assets/characters/00153/00153_clogCourier_attack.webp"}),
  pastryGirl:Object.freeze({"piece":"assets/characters/00154/00154_pastryGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2708333,0.0494792,0.7291667,0.9505208]},"art":"assets/characters/00154/00154_pastryGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2460938,0.0494792,0.7539062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2063492,0.0505882,0.7936508,0.9505882]}},"face":"assets/characters/00154/00154_pastryGirl_face.webp","attack":"assets/characters/00154/00154_pastryGirl_attack.webp"}),
  ferryGirl:Object.freeze({"piece":"assets/characters/00155/00155_ferryGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2552083,0.0494792,0.7421875,0.9505208]},"art":"assets/characters/00155/00155_ferryGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2089844,0.0494792,0.7910156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.0705882,0.9770723,0.9505882]}},"face":"assets/characters/00155/00155_ferryGirl_face.webp","attack":"assets/characters/00155/00155_ferryGirl_attack.webp"}),
  tavernGirl:Object.freeze({"piece":"assets/characters/00156/00156_tavernGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2057292,0.0494792,0.7916667,0.9505208]},"art":"assets/characters/00156/00156_tavernGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1796875,0.0494792,0.8203125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1869489,0.0505882,0.8130511,0.9505882]}},"face":"assets/characters/00156/00156_tavernGirl_face.webp","attack":"assets/characters/00156/00156_tavernGirl_attack.webp"}),
  bellGirl:Object.freeze({"piece":"assets/characters/00157/00157_bellGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.296875,0.0494792,0.703125,0.9505208]},"art":"assets/characters/00157/00157_bellGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2910156,0.0494792,0.7089844,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0864198,0.0494118,0.9118166,0.9505882]}},"face":"assets/characters/00157/00157_bellGirl_face.webp","attack":"assets/characters/00157/00157_bellGirl_attack.webp"}),
  glassGirl:Object.freeze({"piece":"assets/characters/00158/00158_glassGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2604167,0.0494792,0.7369792,0.9505208]},"art":"assets/characters/00158/00158_glassGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2519531,0.0507812,0.7460938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0987654,0.0494118,0.9012346,0.9505882]}},"face":"assets/characters/00158/00158_glassGirl_face.webp","attack":"assets/characters/00158/00158_glassGirl_attack.webp"}),
  flagGirl:Object.freeze({"piece":"assets/characters/00159/00159_flagGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1822917,0.0494792,0.8177083,0.9505208]},"art":"assets/characters/00159/00159_flagGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1347656,0.0494792,0.8671875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.0505882,0.9506173,0.9505882]}},"face":"assets/characters/00159/00159_flagGirl_face.webp","attack":"assets/characters/00159/00159_flagGirl_attack.webp"}),
  cauldronCook:Object.freeze({"piece":"assets/characters/00160/00160_cauldronCook_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2552083,0.0494792,0.7421875,0.9505208]},"art":"assets/characters/00160/00160_cauldronCook_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1757812,0.0494792,0.8242188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.1223529,0.952381,0.9494118]}},"face":"assets/characters/00160/00160_cauldronCook_face.webp","attack":"assets/characters/00160/00160_cauldronCook_attack.webp"}),
  shieldPage:Object.freeze({"piece":"assets/characters/00161/00161_shieldPage_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.265625,0.0546875,0.7317708,0.9505208]},"art":"assets/characters/00161/00161_shieldPage_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2753906,0.0455729,0.7226562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1287478,0.1435294,0.8712522,0.9494118]}},"face":"assets/characters/00161/00161_shieldPage_face.webp","attack":"assets/characters/00161/00161_shieldPage_attack.webp"}),
  starChartApprentice:Object.freeze({"piece":"assets/characters/00162/00162_starChartApprentice_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2291667,0.0520833,0.7708333,0.9505208]},"art":"assets/characters/00162/00162_starChartApprentice_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1738281,0.0455729,0.8242188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.0458824,0.9488536,0.9505882]}},"face":"assets/characters/00162/00162_starChartApprentice_face.webp","attack":"assets/characters/00162/00162_starChartApprentice_attack.webp"}),
  lanternScout:Object.freeze({"piece":"assets/characters/00163/00163_lanternScout_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.265625,0.0520833,0.734375,0.9505208]},"art":"assets/characters/00163/00163_lanternScout_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.25,0.0455729,0.7480469,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0793651,0.1,0.9223986,0.9494118]}},"face":"assets/characters/00163/00163_lanternScout_face.webp","attack":"assets/characters/00163/00163_lanternScout_attack.webp"}),
  noviceSwordDancer:Object.freeze({"piece":"assets/characters/00164/00164_noviceSwordDancer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2239583,0.0520833,0.7760417,0.9505208]},"art":"assets/characters/00164/00164_noviceSwordDancer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.171875,0.0455729,0.8261719,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.0894118,0.9559083,0.9494118]}},"face":"assets/characters/00164/00164_noviceSwordDancer_face.webp","attack":"assets/characters/00164/00164_noviceSwordDancer_attack.webp"}),
  treasureAppraiser:Object.freeze({"piece":"assets/characters/00165/00165_treasureAppraiser_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2734375,0.0520833,0.7239583,0.9505208]},"art":"assets/characters/00165/00165_treasureAppraiser_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2480469,0.0455729,0.7519531,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1904762,0.0541176,0.8077601,0.9505882]}},"face":"assets/characters/00165/00165_treasureAppraiser_face.webp","attack":"assets/characters/00165/00165_treasureAppraiser_attack.webp"}),
  trumpetApprentice:Object.freeze({"piece":"assets/characters/00166/00166_trumpetApprentice_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1796875,0.0520833,0.8177083,0.9505208]},"art":"assets/characters/00166/00166_trumpetApprentice_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1894531,0.046875,0.8125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1816578,0.0458824,0.8165785,0.9494118]}},"face":"assets/characters/00166/00166_trumpetApprentice_face.webp","attack":"assets/characters/00166/00166_trumpetApprentice_attack.webp"}),
  meteorArcher:Object.freeze({"piece":"assets/characters/00167/00167_meteorArcher_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2135417,0.0520833,0.7864583,0.9505208]},"art":"assets/characters/00167/00167_meteorArcher_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1914062,0.0455729,0.8066406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.0470588,0.9382716,0.9505882]}},"face":"assets/characters/00167/00167_meteorArcher_face.webp","attack":"assets/characters/00167/00167_meteorArcher_attack.webp"}),
  tinyHammerHero:Object.freeze({"piece":"assets/characters/00168/00168_tinyHammerHero_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.140625,0.0520833,0.8567708,0.9505208]},"art":"assets/characters/00168/00168_tinyHammerHero_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1289062,0.0455729,0.8710938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.021164,0.1776471,0.9770723,0.9494118]}},"face":"assets/characters/00168/00168_tinyHammerHero_face.webp","attack":"assets/characters/00168/00168_tinyHammerHero_attack.webp"}),
  balloonExplorer:Object.freeze({"piece":"assets/characters/00169/00169_balloonExplorer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1796875,0.0546875,0.8203125,0.9505208]},"art":"assets/characters/00169/00169_balloonExplorer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1933594,0.0455729,0.8046875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1181658,0.0458824,0.8800705,0.9494118]}},"face":"assets/characters/00169/00169_balloonExplorer_face.webp","attack":"assets/characters/00169/00169_balloonExplorer_attack.webp"}),
  whiteWingWarder:Object.freeze({"piece":"assets/characters/00170/00170_whiteWingWarder_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.265625,0.0520833,0.7369792,0.9505208]},"art":"assets/characters/00170/00170_whiteWingWarder_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2539062,0.0455729,0.7460938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1005291,0.0458824,0.8994709,0.9505882]}},"face":"assets/characters/00170/00170_whiteWingWarder_face.webp","attack":"assets/characters/00170/00170_whiteWingWarder_attack.webp"}),
  moonRabbitGirl:Object.freeze({"piece":"assets/characters/00171/00171_moonRabbitGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2760417,0.0729167,0.7239583,0.9505208]},"art":"assets/characters/00171/00171_moonRabbitGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2402344,0.0507812,0.7578125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.26,0.9470899,0.9505882]}},"face":"assets/characters/00171/00171_moonRabbitGirl_face.webp","attack":"assets/characters/00171/00171_moonRabbitGirl_attack.webp"}),
  cloudSheepGirl:Object.freeze({"piece":"assets/characters/00172/00172_cloudSheepGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2083333,0.0729167,0.7916667,0.9505208]},"art":"assets/characters/00172/00172_cloudSheepGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.203125,0.0507812,0.7949219,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1340388,0.0505882,0.8659612,0.9505882]}},"face":"assets/characters/00172/00172_cloudSheepGirl_face.webp","attack":"assets/characters/00172/00172_cloudSheepGirl_attack.webp"}),
  nutSquirrelGirl:Object.freeze({"piece":"assets/characters/00173/00173_nutSquirrelGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1744792,0.0729167,0.8255208,0.9505208]},"art":"assets/characters/00173/00173_nutSquirrelGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1464844,0.0507812,0.8554688,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.0505882,0.9400353,0.9494118]}},"face":"assets/characters/00173/00173_nutSquirrelGirl_face.webp","attack":"assets/characters/00173/00173_nutSquirrelGirl_attack.webp"}),
  pearlMermaid:Object.freeze({"piece":"assets/characters/00174/00174_pearlMermaid_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.21875,0.0598958,0.78125,0.9375]},"art":"assets/characters/00174/00174_pearlMermaid_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1230469,0.0494792,0.8769531,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0564374,0.0635294,0.9435626,0.9364706]}},"face":"assets/characters/00174/00174_pearlMermaid_face.webp","attack":"assets/characters/00174/00174_pearlMermaid_attack.webp"}),
  windChimeFoxGirl:Object.freeze({"piece":"assets/characters/00175/00175_windChimeFoxGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2265625,0.0729167,0.7734375,0.9505208]},"art":"assets/characters/00175/00175_windChimeFoxGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1972656,0.0507812,0.8027344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.0505882,0.9470899,0.9505882]}},"face":"assets/characters/00175/00175_windChimeFoxGirl_face.webp","attack":"assets/characters/00175/00175_windChimeFoxGirl_attack.webp"}),
  hatterCatGirl:Object.freeze({"piece":"assets/characters/00176/00176_hatterCatGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.15625,0.0729167,0.84375,0.9505208]},"art":"assets/characters/00176/00176_hatterCatGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.203125,0.0507812,0.796875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.06,0.9506173,0.9505882]}},"face":"assets/characters/00176/00176_hatterCatGirl_face.webp","attack":"assets/characters/00176/00176_hatterCatGirl_attack.webp"}),
  flowerCrownElf:Object.freeze({"piece":"assets/characters/00177/00177_flowerCrownElf_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.203125,0.0729167,0.796875,0.9505208]},"art":"assets/characters/00177/00177_flowerCrownElf_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1503906,0.0507812,0.8496094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.1164706,0.952381,0.9505882]}},"face":"assets/characters/00177/00177_flowerCrownElf_face.webp","attack":"assets/characters/00177/00177_flowerCrownElf_attack.webp"}),
  sandSeaWolfGirl:Object.freeze({"piece":"assets/characters/00178/00178_sandSeaWolfGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.234375,0.0729167,0.7630208,0.9505208]},"art":"assets/characters/00178/00178_sandSeaWolfGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2578125,0.0507812,0.7421875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.1564706,0.952381,0.9505882]}},"face":"assets/characters/00178/00178_sandSeaWolfGirl_face.webp","attack":"assets/characters/00178/00178_sandSeaWolfGirl_attack.webp"}),
  stardustDevil:Object.freeze({"piece":"assets/characters/00179/00179_stardustDevil_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2161458,0.0729167,0.7838542,0.9505208]},"art":"assets/characters/00179/00179_stardustDevil_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1757812,0.0507812,0.8242188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0917108,0.0529412,0.9065256,0.9494118]}},"face":"assets/characters/00179/00179_stardustDevil_face.webp","attack":"assets/characters/00179/00179_stardustDevil_attack.webp"}),
  amberHornDragonGirl:Object.freeze({"piece":"assets/characters/00180/00180_amberHornDragonGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1822917,0.0729167,0.8177083,0.9505208]},"art":"assets/characters/00180/00180_amberHornDragonGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1679688,0.0507812,0.8320312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.1270588,0.952381,0.9505882]}},"face":"assets/characters/00180/00180_amberHornDragonGirl_face.webp","attack":"assets/characters/00180/00180_amberHornDragonGirl_attack.webp"}),
  courtMaid:Object.freeze({"piece":"assets/characters/00181/00181_courtMaid_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.28125,0.0494792,0.71875,0.9505208]},"art":"assets/characters/00181/00181_courtMaid_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2050781,0.0494792,0.7929688,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.0858824,0.9700176,0.9505882]}},"face":"assets/characters/00181/00181_courtMaid_face.webp","attack":"assets/characters/00181/00181_courtMaid_attack.webp"}),
  rosePerfumer:Object.freeze({"piece":"assets/characters/00182/00182_rosePerfumer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2395833,0.0494792,0.7604167,0.9505208]},"art":"assets/characters/00182/00182_rosePerfumer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2109375,0.0507812,0.7871094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1181658,0.0505882,0.8818342,0.9505882]}},"face":"assets/characters/00182/00182_rosePerfumer_face.webp","attack":"assets/characters/00182/00182_rosePerfumer_attack.webp"}),
  winemaker:Object.freeze({"piece":"assets/characters/00183/00183_winemaker_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2708333,0.0494792,0.7291667,0.9505208]},"art":"assets/characters/00183/00183_winemaker_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2382812,0.0494792,0.7617188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1463845,0.0494118,0.8518519,0.9505882]}},"face":"assets/characters/00183/00183_winemaker_face.webp","attack":"assets/characters/00183/00183_winemaker_attack.webp"}),
  femaleCaptain:Object.freeze({"piece":"assets/characters/00184/00184_femaleCaptain_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.203125,0.0494792,0.796875,0.9505208]},"art":"assets/characters/00184/00184_femaleCaptain_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.125,0.0507812,0.8730469,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0740741,0.1929412,0.9241623,0.9505882]}},"face":"assets/characters/00184/00184_femaleCaptain_face.webp","attack":"assets/characters/00184/00184_femaleCaptain_attack.webp"}),
  whiteGloveButler:Object.freeze({"piece":"assets/characters/00185/00185_whiteGloveButler_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3020833,0.0494792,0.6979167,0.9505208]},"art":"assets/characters/00185/00185_whiteGloveButler_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3417969,0.0494792,0.65625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0564374,0.1211765,0.9435626,0.9505882]}},"face":"assets/characters/00185/00185_whiteGloveButler_face.webp","attack":"assets/characters/00185/00185_whiteGloveButler_attack.webp"}),
  tavernDiva:Object.freeze({"piece":"assets/characters/00186/00186_tavernDiva_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2786458,0.0494792,0.7213542,0.9505208]},"art":"assets/characters/00186/00186_tavernDiva_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2148438,0.0507812,0.7851562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0846561,0.0494118,0.9153439,0.9494118]}},"face":"assets/characters/00186/00186_tavernDiva_face.webp","attack":"assets/characters/00186/00186_tavernDiva_attack.webp"}),
  silverKnight:Object.freeze({"piece":"assets/characters/00187/00187_silverKnight_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2473958,0.0494792,0.75,0.9505208]},"art":"assets/characters/00187/00187_silverKnight_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2226562,0.0507812,0.7773438,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1247059,0.968254,0.9505882]}},"face":"assets/characters/00187/00187_silverKnight_face.webp","attack":"assets/characters/00187/00187_silverKnight_attack.webp"}),
  redRoseLady:Object.freeze({"piece":"assets/characters/00188/00188_redRoseLady_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2447917,0.0494792,0.7552083,0.9505208]},"art":"assets/characters/00188/00188_redRoseLady_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1289062,0.0494792,0.8710938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.010582,0.0635294,0.9594356,0.9494118]}},"face":"assets/characters/00188/00188_redRoseLady_face.webp","attack":"assets/characters/00188/00188_redRoseLady_attack.webp"}),
  palaceMage:Object.freeze({"piece":"assets/characters/00189/00189_palaceMage_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1744792,0.0494792,0.8255208,0.9505208]},"art":"assets/characters/00189/00189_palaceMage_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1464844,0.0494792,0.8535156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.0741176,0.9700176,0.9505882]}},"face":"assets/characters/00189/00189_palaceMage_face.webp","attack":"assets/characters/00189/00189_palaceMage_attack.webp"}),
  maskedPhantomThief:Object.freeze({"piece":"assets/characters/00190/00190_maskedPhantomThief_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.234375,0.0494792,0.765625,0.9505208]},"art":"assets/characters/00190/00190_maskedPhantomThief_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1914062,0.0494792,0.8085938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.1505882,0.9664903,0.9505882]}},"face":"assets/characters/00190/00190_maskedPhantomThief_face.webp","attack":"assets/characters/00190/00190_maskedPhantomThief_attack.webp"}),
  teahouseOwner:Object.freeze({"piece":"assets/characters/00191/00191_teahouseOwner_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2760417,0.0546875,0.7239583,0.9505208]},"art":"assets/characters/00191/00191_teahouseOwner_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2617188,0.046875,0.7382812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1622575,0.0458824,0.8377425,0.9494118]}},"face":"assets/characters/00191/00191_teahouseOwner_face.webp","attack":"assets/characters/00191/00191_teahouseOwner_attack.webp"}),
  scarletParasolArtist:Object.freeze({"piece":"assets/characters/00192/00192_scarletParasolArtist_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2083333,0.0520833,0.7916667,0.9505208]},"art":"assets/characters/00192/00192_scarletParasolArtist_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1953125,0.0455729,0.8046875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0405644,0.1117647,0.9594356,0.9494118]}},"face":"assets/characters/00192/00192_scarletParasolArtist_face.webp","attack":"assets/characters/00192/00192_scarletParasolArtist_attack.webp"}),
  biwaPlayer:Object.freeze({"piece":"assets/characters/00193/00193_biwaPlayer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2161458,0.0520833,0.7838542,0.9505208]},"art":"assets/characters/00193/00193_biwaPlayer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1621094,0.0455729,0.8378906,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.0458824,0.9470899,0.9494118]}},"face":"assets/characters/00193/00193_biwaPlayer_face.webp","attack":"assets/characters/00193/00193_biwaPlayer_attack.webp"}),
  blackHairedSwordswoman:Object.freeze({"piece":"assets/characters/00194/00194_blackHairedSwordswoman_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2317708,0.0520833,0.7682292,0.9505208]},"art":"assets/characters/00194/00194_blackHairedSwordswoman_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2753906,0.0455729,0.7246094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1693122,0.0458824,0.8289242,0.9494118]}},"face":"assets/characters/00194/00194_blackHairedSwordswoman_face.webp","attack":"assets/characters/00194/00194_blackHairedSwordswoman_attack.webp"}),
  jadeApothecary:Object.freeze({"piece":"assets/characters/00195/00195_jadeApothecary_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2369792,0.0520833,0.7630208,0.9505208]},"art":"assets/characters/00195/00195_jadeApothecary_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.203125,0.046875,0.7949219,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1746032,0.0458824,0.8236332,0.9494118]}},"face":"assets/characters/00195/00195_jadeApothecary_face.webp","attack":"assets/characters/00195/00195_jadeApothecary_attack.webp"}),
  foreignDancer:Object.freeze({"piece":"assets/characters/00196/00196_foreignDancer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1770833,0.0520833,0.8229167,0.9505208]},"art":"assets/characters/00196/00196_foreignDancer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0820312,0.0455729,0.9179688,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.1270588,0.9770723,0.9494118]}},"face":"assets/characters/00196/00196_foreignDancer_face.webp","attack":"assets/characters/00196/00196_foreignDancer_attack.webp"}),
  snowCamelliaMaiden:Object.freeze({"piece":"assets/characters/00197/00197_snowCamelliaMaiden_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2265625,0.0520833,0.7734375,0.9505208]},"art":"assets/characters/00197/00197_snowCamelliaMaiden_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2148438,0.046875,0.7851562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.0823529,0.9770723,0.9494118]}},"face":"assets/characters/00197/00197_snowCamelliaMaiden_face.webp","attack":"assets/characters/00197/00197_snowCamelliaMaiden_attack.webp"}),
  hundredFlowerCourtesan:Object.freeze({"piece":"assets/characters/00198/00198_hundredFlowerCourtesan_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2239583,0.0520833,0.7760417,0.9505208]},"art":"assets/characters/00198/00198_hundredFlowerCourtesan_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1835938,0.0455729,0.8144531,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.0458824,0.9382716,0.9505882]}},"face":"assets/characters/00198/00198_hundredFlowerCourtesan_face.webp","attack":"assets/characters/00198/00198_hundredFlowerCourtesan_attack.webp"}),
  goldenFanStrategist:Object.freeze({"piece":"assets/characters/00199/00199_goldenFanStrategist_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2578125,0.0520833,0.7421875,0.9505208]},"art":"assets/characters/00199/00199_goldenFanStrategist_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2480469,0.046875,0.7519531,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.021164,0.0788235,0.978836,0.9505882]}},"face":"assets/characters/00199/00199_goldenFanStrategist_face.webp","attack":"assets/characters/00199/00199_goldenFanStrategist_attack.webp"}),
  crimsonWarlord:Object.freeze({"piece":"assets/characters/00200/00200_crimsonWarlord_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2005208,0.0520833,0.7994792,0.9505208]},"art":"assets/characters/00200/00200_crimsonWarlord_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2460938,0.046875,0.7539062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0634921,0.0458824,0.9365079,0.9494118]}},"face":"assets/characters/00200/00200_crimsonWarlord_face.webp","attack":"assets/characters/00200/00200_crimsonWarlord_attack.webp"}),
  whiteSnakeBeauty:Object.freeze({"piece":"assets/characters/00201/00201_whiteSnakeBeauty_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2083333,0.0729167,0.7916667,0.9505208]},"art":"assets/characters/00201/00201_whiteSnakeBeauty_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.109375,0.0507812,0.8886719,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.0941176,0.9506173,0.9505882]}},"face":"assets/characters/00201/00201_whiteSnakeBeauty_face.webp","attack":"assets/characters/00201/00201_whiteSnakeBeauty_attack.webp"}),
  blackPantherWarrior:Object.freeze({"piece":"assets/characters/00202/00202_blackPantherWarrior_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2395833,0.0729167,0.7604167,0.9505208]},"art":"assets/characters/00202/00202_blackPantherWarrior_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1992188,0.0507812,0.8007812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.5341176,0.952381,0.9505882]}},"face":"assets/characters/00202/00202_blackPantherWarrior_face.webp","attack":"assets/characters/00202/00202_blackPantherWarrior_attack.webp"}),
  butterflyFairy:Object.freeze({"piece":"assets/characters/00203/00203_butterflyFairy_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1328125,0.0598958,0.8645833,0.9375]},"art":"assets/characters/00203/00203_butterflyFairy_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0703125,0.0494792,0.9296875,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.0835294,0.952381,0.9164706]}},"face":"assets/characters/00203/00203_butterflyFairy_face.webp","attack":"assets/characters/00203/00203_butterflyFairy_attack.webp"}),
  coralMermaid:Object.freeze({"piece":"assets/characters/00204/00204_coralMermaid_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2317708,0.0598958,0.7682292,0.9401042]},"art":"assets/characters/00204/00204_coralMermaid_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1621094,0.0494792,0.8359375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1005291,0.0494118,0.8994709,0.9494118]}},"face":"assets/characters/00204/00204_coralMermaid_face.webp","attack":"assets/characters/00204/00204_coralMermaid_attack.webp"}),
  darkElfBeauty:Object.freeze({"piece":"assets/characters/00205/00205_darkElfBeauty_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2317708,0.0729167,0.7682292,0.9505208]},"art":"assets/characters/00205/00205_darkElfBeauty_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1523438,0.0507812,0.8457031,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1111111,0.0505882,0.8871252,0.9494118]}},"face":"assets/characters/00205/00205_darkElfBeauty_face.webp","attack":"assets/characters/00205/00205_darkElfBeauty_attack.webp"}),
  whiteWolfHunter:Object.freeze({"piece":"assets/characters/00206/00206_whiteWolfHunter_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.203125,0.0729167,0.796875,0.9505208]},"art":"assets/characters/00206/00206_whiteWolfHunter_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1328125,0.0507812,0.8691406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.0682353,0.9506173,0.9494118]}},"face":"assets/characters/00206/00206_whiteWolfHunter_face.webp","attack":"assets/characters/00206/00206_whiteWolfHunter_attack.webp"}),
  moonlightVampire:Object.freeze({"piece":"assets/characters/00207/00207_moonlightVampire_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2317708,0.0729167,0.765625,0.9505208]},"art":"assets/characters/00207/00207_moonlightVampire_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0546875,0.0507812,0.9453125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.1729412,0.952381,0.9505882]}},"face":"assets/characters/00207/00207_moonlightVampire_face.webp","attack":"assets/characters/00207/00207_moonlightVampire_attack.webp"}),
  fallenAngelDiva:Object.freeze({"piece":"assets/characters/00208/00208_fallenAngelDiva_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.125,0.0729167,0.875,0.9505208]},"art":"assets/characters/00208/00208_fallenAngelDiva_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0800781,0.0520833,0.9199219,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.0505882,0.9506173,0.9494118]}},"face":"assets/characters/00208/00208_fallenAngelDiva_face.webp","attack":"assets/characters/00208/00208_fallenAngelDiva_attack.webp"}),
  nineTailedFox:Object.freeze({"piece":"assets/characters/00209/00209_nineTailedFox_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0911458,0.0729167,0.9088542,0.9479167]},"art":"assets/characters/00209/00209_nineTailedFox_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0488281,0.0559896,0.9511719,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.1258824,0.952381,0.9505882]}},"face":"assets/characters/00209/00209_nineTailedFox_face.webp","attack":"assets/characters/00209/00209_nineTailedFox_attack.webp"}),
  azureDragonPrincess:Object.freeze({"piece":"assets/characters/00210/00210_azureDragonPrincess_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1328125,0.0729167,0.8671875,0.9505208]},"art":"assets/characters/00210/00210_azureDragonPrincess_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1113281,0.0507812,0.8886719,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.3470588,0.9506173,0.9494118]}},"face":"assets/characters/00210/00210_azureDragonPrincess_face.webp","attack":"assets/characters/00210/00210_azureDragonPrincess_attack.webp"}),

  sparrow:Object.freeze({"piece":"assets/characters/00118/00118_sparrow_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1067708,0.0859375,0.8932292,0.9505208]},"art":"assets/characters/00118/00118_sparrow_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0527344,0.3268229,0.9453125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1682353,0.968254,0.9505882]}},"face":"assets/characters/00118/00118_sparrow_face.webp","attack":"assets/characters/00118/00118_sparrow_attack.webp"}),
  tanuki:Object.freeze({"piece":"assets/characters/00119/00119_tanuki_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.1822917,0.9505208,0.9505208]},"art":"assets/characters/00119/00119_tanuki_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.3476562,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0899471,0.0788235,0.9100529,0.9505882]}},"face":"assets/characters/00119/00119_tanuki_face.webp","attack":"assets/characters/00119/00119_tanuki_attack.webp"}),
  flyingSquirrel:Object.freeze({"piece":"assets/characters/00120/00120_flyingSquirrel_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0546875,0.0494792,0.9401042,0.9505208]},"art":"assets/characters/00120/00120_flyingSquirrel_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.2447917,0.9648438,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0176367,0.1458824,0.9700176,0.9494118]}},"face":"assets/characters/00120/00120_flyingSquirrel_face.webp","attack":"assets/characters/00120/00120_flyingSquirrel_attack.webp"}),
  firefly:Object.freeze({"piece":"assets/characters/00121/00121_firefly_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1015625,0.34375,0.9010417,0.9505208]},"art":"assets/characters/00121/00121_firefly_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.5559896,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.4,0.9700176,0.9494118]}},"face":"assets/characters/00121/00121_firefly_face.webp","attack":"assets/characters/00121/00121_firefly_attack.webp"}),
  pillBug:Object.freeze({"piece":"assets/characters/00122/00122_pillBug_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0546875,0.4114583,0.9453125,0.9505208]},"art":"assets/characters/00122/00122_pillBug_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.6145833,0.9492188,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.2045855,0.5552941,0.7936508,0.9494118]}},"face":"assets/characters/00122/00122_pillBug_face.webp","attack":"assets/characters/00122/00122_pillBug_attack.webp"}),
  katydid:Object.freeze({"piece":"assets/characters/00123/00123_katydid_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0598958,0.0677083,0.9401042,0.9505208]},"art":"assets/characters/00123/00123_katydid_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.1927083,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.16,0.9700176,0.9505882]}},"face":"assets/characters/00123/00123_katydid_face.webp","attack":"assets/characters/00123/00123_katydid_attack.webp"}),
  sikaDeer:Object.freeze({"piece":"assets/characters/00124/00124_sikaDeer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1484375,0.0494792,0.8515625,0.9505208]},"art":"assets/characters/00124/00124_sikaDeer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.0507812,0.9472656,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.5011765,0.9700176,0.9505882]}},"face":"assets/characters/00124/00124_sikaDeer_face.webp","attack":"assets/characters/00124/00124_sikaDeer_attack.webp"}),
  kingfisher:Object.freeze({"piece":"assets/characters/00125/00125_kingfisher_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.078125,0.1276042,0.921875,0.9505208]},"art":"assets/characters/00125/00125_kingfisher_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.3645833,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.4835294,0.9611993,0.9505882]}},"face":"assets/characters/00125/00125_kingfisher_face.webp","attack":"assets/characters/00125/00125_kingfisher_attack.webp"}),
  rhinocerosBeetle:Object.freeze({"piece":"assets/characters/00126/00126_rhinocerosBeetle_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.0677083,0.9505208,0.9505208]},"art":"assets/characters/00126/00126_rhinocerosBeetle_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.3736979,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.1035294,0.9700176,0.9505882]}},"face":"assets/characters/00126/00126_rhinocerosBeetle_face.webp","attack":"assets/characters/00126/00126_rhinocerosBeetle_attack.webp"}),
  stagBeetle:Object.freeze({"piece":"assets/characters/00127/00127_stagBeetle_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.3333333,0.9505208,0.9505208]},"art":"assets/characters/00127/00127_stagBeetle_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.5351562,0.96875,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.4435294,0.9700176,0.9505882]}},"face":"assets/characters/00127/00127_stagBeetle_face.webp","attack":"assets/characters/00127/00127_stagBeetle_attack.webp"}),
  takoyakiVendor:Object.freeze({"piece":"assets/characters/00128/00128_takoyakiVendor_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2265625,0.0520833,0.7734375,0.9505208]},"art":"assets/characters/00128/00128_takoyakiVendor_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2226562,0.0455729,0.7753906,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0811287,0.1270588,0.9188713,0.9494118]}},"face":"assets/characters/00128/00128_takoyakiVendor_face.webp","attack":"assets/characters/00128/00128_takoyakiVendor_attack.webp"}),
  goldfishGirl:Object.freeze({"piece":"assets/characters/00129/00129_goldfishGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2604167,0.0546875,0.7395833,0.9505208]},"art":"assets/characters/00129/00129_goldfishGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2597656,0.0455729,0.7402344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1252205,0.1011765,0.8747795,0.9505882]}},"face":"assets/characters/00129/00129_goldfishGirl_face.webp","attack":"assets/characters/00129/00129_goldfishGirl_attack.webp"}),
  ramuneVendor:Object.freeze({"piece":"assets/characters/00130/00130_ramuneVendor_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2734375,0.0520833,0.7265625,0.9505208]},"art":"assets/characters/00130/00130_ramuneVendor_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2363281,0.0455729,0.7636719,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1058201,0.0717647,0.8959436,0.9505882]}},"face":"assets/characters/00130/00130_ramuneVendor_face.webp","attack":"assets/characters/00130/00130_ramuneVendor_attack.webp"}),
  maskVendor:Object.freeze({"piece":"assets/characters/00131/00131_maskVendor_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2708333,0.0520833,0.7291667,0.9505208]},"art":"assets/characters/00131/00131_maskVendor_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2597656,0.0455729,0.7402344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0723104,0.0894118,0.9294533,0.9494118]}},"face":"assets/characters/00131/00131_maskVendor_face.webp","attack":"assets/characters/00131/00131_maskVendor_attack.webp"}),
  cottonCandyVendor:Object.freeze({"piece":"assets/characters/00132/00132_cottonCandyVendor_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1380208,0.0520833,0.8619792,0.9505208]},"art":"assets/characters/00132/00132_cottonCandyVendor_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.15625,0.046875,0.84375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.1494118,0.9664903,0.9494118]}},"face":"assets/characters/00132/00132_cottonCandyVendor_face.webp","attack":"assets/characters/00132/00132_cottonCandyVendor_attack.webp"}),
  hyottoko:Object.freeze({"piece":"assets/characters/00133/00133_hyottoko_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1640625,0.0625,0.8359375,0.9505208]},"art":"assets/characters/00133/00133_hyottoko_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1035156,0.0455729,0.8945312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1093474,0.0470588,0.8906526,0.9458824]}},"face":"assets/characters/00133/00133_hyottoko_face.webp","attack":"assets/characters/00133/00133_hyottoko_attack.webp"}),
  fireworksMaker:Object.freeze({"piece":"assets/characters/00134/00134_fireworksMaker_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2421875,0.0546875,0.7578125,0.9505208]},"art":"assets/characters/00134/00134_fireworksMaker_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2421875,0.0455729,0.7578125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0917108,0.0458824,0.9065256,0.9505882]}},"face":"assets/characters/00134/00134_fireworksMaker_face.webp","attack":"assets/characters/00134/00134_fireworksMaker_attack.webp"}),
  mikoshiBearer:Object.freeze({"piece":"assets/characters/00135/00135_mikoshiBearer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2317708,0.0520833,0.7682292,0.9505208]},"art":"assets/characters/00135/00135_mikoshiBearer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1933594,0.0455729,0.8066406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.1858824,0.9647266,0.9505882]}},"face":"assets/characters/00135/00135_mikoshiBearer_face.webp","attack":"assets/characters/00135/00135_mikoshiBearer_attack.webp"}),
  taikoDrummer:Object.freeze({"piece":"assets/characters/00136/00136_taikoDrummer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2395833,0.0520833,0.7604167,0.9505208]},"art":"assets/characters/00136/00136_taikoDrummer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2011719,0.0455729,0.7988281,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1305115,0.08,0.8694885,0.9505882]}},"face":"assets/characters/00136/00136_taikoDrummer_face.webp","attack":"assets/characters/00136/00136_taikoDrummer_attack.webp"}),
  kaguraMaiden:Object.freeze({"piece":"assets/characters/00137/00137_kaguraMaiden_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2447917,0.0520833,0.7526042,0.9505208]},"art":"assets/characters/00137/00137_kaguraMaiden_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2519531,0.0455729,0.7480469,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0758377,0.0458824,0.9241623,0.9505882]}},"face":"assets/characters/00137/00137_kaguraMaiden_face.webp","attack":"assets/characters/00137/00137_kaguraMaiden_attack.webp"}),
  lanternBoy:Object.freeze({"piece":"assets/characters/00138/00138_lanternBoy_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1770833,0.0651042,0.8229167,0.9479167]},"art":"assets/characters/00138/00138_lanternBoy_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.1419271,0.9492188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.2694118,0.9488536,0.9505882]}},"face":"assets/characters/00138/00138_lanternBoy_face.webp","attack":"assets/characters/00138/00138_lanternBoy_attack.webp"}),
  ghostSandals:Object.freeze({"piece":"assets/characters/00139/00139_ghostSandals_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0989583,0.2734375,0.9010417,0.9505208]},"art":"assets/characters/00139/00139_ghostSandals_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.4570312,0.9492188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.5270588,0.9506173,0.9494118]}},"face":"assets/characters/00139/00139_ghostSandals_face.webp","attack":"assets/characters/00139/00139_ghostSandals_attack.webp"}),
  karakasa:Object.freeze({"piece":"assets/characters/00140/00140_karakasa_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1614583,0.0625,0.8385417,0.9505208]},"art":"assets/characters/00140/00140_karakasa_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.1848958,0.9492188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.1847059,0.9470899,0.9494118]}},"face":"assets/characters/00140/00140_karakasa_face.webp","attack":"assets/characters/00140/00140_karakasa_attack.webp"}),
  candyApple:Object.freeze({"piece":"assets/characters/00141/00141_candyApple_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1848958,0.0703125,0.8177083,0.9505208]},"art":"assets/characters/00141/00141_candyApple_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0683594,0.0950521,0.9316406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.1717647,0.9488536,0.9482353]}},"face":"assets/characters/00141/00141_candyApple_face.webp","attack":"assets/characters/00141/00141_candyApple_attack.webp"}),
  pinwheelSpirit:Object.freeze({"piece":"assets/characters/00142/00142_pinwheelSpirit_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1796875,0.0546875,0.8203125,0.9427083]},"art":"assets/characters/00142/00142_pinwheelSpirit_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0664062,0.0455729,0.9316406,0.9544271]},"attack":{"width":567,"height":850,"bounds":[0.0846561,0.1094118,0.9153439,0.8905882]}},"face":"assets/characters/00142/00142_pinwheelSpirit_face.webp","attack":"assets/characters/00142/00142_pinwheelSpirit_attack.webp"}),
  origamiCrane:Object.freeze({"piece":"assets/characters/00143/00143_origamiCrane_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0833333,0.1901042,0.9166667,0.8125]},"art":"assets/characters/00143/00143_origamiCrane_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.2981771,0.9492188,0.7018229]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.2094118,0.9506173,0.7905882]}},"face":"assets/characters/00143/00143_origamiCrane_face.webp","attack":"assets/characters/00143/00143_origamiCrane_attack.webp"}),
  daruma:Object.freeze({"piece":"assets/characters/00144/00144_daruma_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.15625,0.1197917,0.8463542,0.9505208]},"art":"assets/characters/00144/00144_daruma_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.25,0.9492188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.2482353,0.9488536,0.9494118]}},"face":"assets/characters/00144/00144_daruma_face.webp","attack":"assets/characters/00144/00144_daruma_attack.webp"}),
  manekiNeko:Object.freeze({"piece":"assets/characters/00145/00145_manekiNeko_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1822917,0.0625,0.8151042,0.9479167]},"art":"assets/characters/00145/00145_manekiNeko_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.1367188,0.9492188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.1482353,0.9488536,0.9494118]}},"face":"assets/characters/00145/00145_manekiNeko_face.webp","attack":"assets/characters/00145/00145_manekiNeko_attack.webp"}),
  lionDancer:Object.freeze({"piece":"assets/characters/00146/00146_lionDancer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0911458,0.0911458,0.9088542,0.9505208]},"art":"assets/characters/00146/00146_lionDancer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.3242188,0.9492188,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.4482353,0.9488536,0.9494118]}},"face":"assets/characters/00146/00146_lionDancer_face.webp","attack":"assets/characters/00146/00146_lionDancer_attack.webp"}),
  goldfishDragon:Object.freeze({"piece":"assets/characters/00147/00147_goldfishDragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0807292,0.0989583,0.921875,0.9010417]},"art":"assets/characters/00147/00147_goldfishDragon_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.1992188,0.9492188,0.7994792]},"attack":{"width":567,"height":850,"bounds":[0.0511464,0.2317647,0.9488536,0.7682353]}},"face":"assets/characters/00147/00147_goldfishDragon_face.webp","attack":"assets/characters/00147/00147_goldfishDragon_attack.webp"}),
  chronoa:Object.freeze({"piece":"assets/characters/00148/00148_chronoa_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1145833,0.015625,0.8854167,0.9713542]},"art":"assets/characters/00148/00148_chronoa_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1015625,0.0299479,0.8964844,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0546737,0.0305882,0.9453263,0.9505882]}},"face":"assets/characters/00148/00148_chronoa_face.webp","attack":"assets/characters/00148/00148_chronoa_attack.webp"}),
  bastet:Object.freeze({"piece":"assets/characters/00149/00149_bastet_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1354167,0.015625,0.8645833,0.9713542]},"art":"assets/characters/00149/00149_bastet_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1367188,0.03125,0.8613281,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.0305882,0.9717813,0.9494118]}},"face":"assets/characters/00149/00149_bastet_face.webp","attack":"assets/characters/00149/00149_bastet_attack.webp"}),
  estelle:Object.freeze({"piece":"assets/characters/00150/00150_estelle_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1145833,0.015625,0.8854167,0.9739583]},"art":"assets/characters/00150/00150_estelle_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1972656,0.03125,0.8027344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0723104,0.0305882,0.9259259,0.9505882]}},"face":"assets/characters/00150/00150_estelle_face.webp","attack":"assets/characters/00150/00150_estelle_attack.webp"}),

  chick:Object.freeze({"piece":"assets/characters/00088/00088_chick_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1822917,0.0625,0.8151042,0.9505208]},"art":"assets/characters/00088/00088_chick_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.0768229,0.9492188,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.1317647,0.968254,0.9494118]}},"face":"assets/characters/00088/00088_chick_face.webp","attack":"assets/characters/00088/00088_chick_attack.webp"}),
  squirrel:Object.freeze({"piece":"assets/characters/00089/00089_squirrel_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1536458,0.0494792,0.84375,0.9505208]},"art":"assets/characters/00089/00089_squirrel_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.1106771,0.9609375,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.2823529,0.968254,0.9505882]}},"face":"assets/characters/00089/00089_squirrel_face.webp","attack":"assets/characters/00089/00089_squirrel_attack.webp"}),
  hedgehog:Object.freeze({"piece":"assets/characters/00090/00090_hedgehog_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0598958,0.1171875,0.9401042,0.9505208]},"art":"assets/characters/00090/00090_hedgehog_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.3619792,0.96875,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0811287,0.4176471,0.9171076,0.9505882]}},"face":"assets/characters/00090/00090_hedgehog_face.webp","attack":"assets/characters/00090/00090_hedgehog_attack.webp"}),
  mole:Object.freeze({"piece":"assets/characters/00091/00091_mole_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0833333,0.359375,0.9140625,0.9505208]},"art":"assets/characters/00091/00091_mole_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0664062,0.5403646,0.9277344,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.5670588,0.9506173,0.9494118]}},"face":"assets/characters/00091/00091_mole_face.webp","attack":"assets/characters/00091/00091_mole_attack.webp"}),
  duck:Object.freeze({"piece":"assets/characters/00092/00092_duck_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.171875,0.0833333,0.828125,0.9505208]},"art":"assets/characters/00092/00092_duck_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0683594,0.1536458,0.9316406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.3458824,0.968254,0.9505882]}},"face":"assets/characters/00092/00092_duck_face.webp","attack":"assets/characters/00092/00092_duck_attack.webp"}),
  piglet:Object.freeze({"piece":"assets/characters/00093/00093_piglet_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1536458,0.0520833,0.8463542,0.9505208]},"art":"assets/characters/00093/00093_piglet_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0390625,0.1705729,0.9609375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.3552941,0.9700176,0.9494118]}},"face":"assets/characters/00093/00093_piglet_face.webp","attack":"assets/characters/00093/00093_piglet_attack.webp"}),
  hen:Object.freeze({"piece":"assets/characters/00094/00094_hen_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1640625,0.0494792,0.8359375,0.9505208]},"art":"assets/characters/00094/00094_hen_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.09375,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1494118,0.968254,0.9505882]}},"face":"assets/characters/00094/00094_hen_face.webp","attack":"assets/characters/00094/00094_hen_attack.webp"}),
  boar:Object.freeze({"piece":"assets/characters/00095/00095_boar_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0572917,0.0572917,0.9401042,0.9505208]},"art":"assets/characters/00095/00095_boar_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.03125,0.2955729,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.3494118,0.9611993,0.9494118]}},"face":"assets/characters/00095/00095_boar_face.webp","attack":"assets/characters/00095/00095_boar_attack.webp"}),
  alpaca:Object.freeze({"piece":"assets/characters/00096/00096_alpaca_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2395833,0.0494792,0.7604167,0.9505208]},"art":"assets/characters/00096/00096_alpaca_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1347656,0.0494792,0.8632812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.1223529,0.9611993,0.9505882]}},"face":"assets/characters/00096/00096_alpaca_face.webp","attack":"assets/characters/00096/00096_alpaca_attack.webp"}),
  kangaroo:Object.freeze({"piece":"assets/characters/00097/00097_kangaroo_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1875,0.0494792,0.8125,0.9505208]},"art":"assets/characters/00097/00097_kangaroo_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0566406,0.0507812,0.9433594,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.0541176,0.9611993,0.9505882]}},"face":"assets/characters/00097/00097_kangaroo_face.webp","attack":"assets/characters/00097/00097_kangaroo_attack.webp"}),
  bakersDaughter:Object.freeze({"piece":"assets/characters/00098/00098_bakersDaughter_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2447917,0.0729167,0.7552083,0.9505208]},"art":"assets/characters/00098/00098_bakersDaughter_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2519531,0.0455729,0.7480469,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0705467,0.0482353,0.9276896,0.9494118]}},"face":"assets/characters/00098/00098_bakersDaughter_face.webp","attack":"assets/characters/00098/00098_bakersDaughter_attack.webp"}),
  woodcutter:Object.freeze({"piece":"assets/characters/00099/00099_woodcutter_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1276042,0.1041667,0.8723958,0.9505208]},"art":"assets/characters/00099/00099_woodcutter_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1699219,0.046875,0.828125,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.2082353,0.9664903,0.9505882]}},"face":"assets/characters/00099/00099_woodcutter_face.webp","attack":"assets/characters/00099/00099_woodcutter_attack.webp"}),
  fisher:Object.freeze({"piece":"assets/characters/00100/00100_fisher_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1588542,0.09375,0.8411458,0.9505208]},"art":"assets/characters/00100/00100_fisher_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1347656,0.046875,0.8632812,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.1152941,0.9382716,0.9505882]}},"face":"assets/characters/00100/00100_fisher_face.webp","attack":"assets/characters/00100/00100_fisher_attack.webp"}),
  laundryGirl:Object.freeze({"piece":"assets/characters/00101/00101_laundryGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2421875,0.0755208,0.7578125,0.9505208]},"art":"assets/characters/00101/00101_laundryGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1601562,0.046875,0.8339844,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0687831,0.1705882,0.9294533,0.9494118]}},"face":"assets/characters/00101/00101_laundryGirl_face.webp","attack":"assets/characters/00101/00101_laundryGirl_attack.webp"}),
  postman:Object.freeze({"piece":"assets/characters/00102/00102_postman_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2526042,0.0520833,0.7473958,0.9505208]},"art":"assets/characters/00102/00102_postman_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2460938,0.0455729,0.7539062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.2776471,0.9594356,0.9505882]}},"face":"assets/characters/00102/00102_postman_face.webp","attack":"assets/characters/00102/00102_postman_attack.webp"}),
  drunkard:Object.freeze({"piece":"assets/characters/00103/00103_drunkard_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1328125,0.0703125,0.8645833,0.9505208]},"art":"assets/characters/00103/00103_drunkard_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0371094,0.046875,0.9628906,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.0823529,0.9611993,0.9505882]}},"face":"assets/characters/00103/00103_drunkard_face.webp","attack":"assets/characters/00103/00103_drunkard_attack.webp"}),
  blacksmith:Object.freeze({"piece":"assets/characters/00104/00104_blacksmith_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2109375,0.078125,0.7890625,0.9505208]},"art":"assets/characters/00104/00104_blacksmith_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1972656,0.0455729,0.8027344,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0582011,0.2329412,0.9417989,0.9505882]}},"face":"assets/characters/00104/00104_blacksmith_face.webp","attack":"assets/characters/00104/00104_blacksmith_attack.webp"}),
  innkeeper:Object.freeze({"piece":"assets/characters/00105/00105_innkeeper_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1458333,0.0520833,0.8515625,0.9505208]},"art":"assets/characters/00105/00105_innkeeper_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0585938,0.046875,0.9414062,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0405644,0.0764706,0.9594356,0.9494118]}},"face":"assets/characters/00105/00105_innkeeper_face.webp","attack":"assets/characters/00105/00105_innkeeper_attack.webp"}),
  bard:Object.freeze({"piece":"assets/characters/00106/00106_bard_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1822917,0.0520833,0.8177083,0.9505208]},"art":"assets/characters/00106/00106_bard_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2324219,0.0455729,0.765625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0846561,0.08,0.9153439,0.9494118]}},"face":"assets/characters/00106/00106_bard_face.webp","attack":"assets/characters/00106/00106_bard_attack.webp"}),
  dancer:Object.freeze({"piece":"assets/characters/00107/00107_dancer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1197917,0.0755208,0.8802083,0.9505208]},"art":"assets/characters/00107/00107_dancer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.046875,0.0989583,0.953125,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0652557,0.1047059,0.9347443,0.9505882]}},"face":"assets/characters/00107/00107_dancer_face.webp","attack":"assets/characters/00107/00107_dancer_attack.webp"}),
  candleBoy:Object.freeze({"piece":"assets/characters/00108/00108_candleBoy_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1901042,0.0494792,0.8098958,0.9505208]},"art":"assets/characters/00108/00108_candleBoy_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0839844,0.0494792,0.9160156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.3505882,0.957672,0.9505882]}},"face":"assets/characters/00108/00108_candleBoy_face.webp","attack":"assets/characters/00108/00108_candleBoy_attack.webp"}),
  jarFrog:Object.freeze({"piece":"assets/characters/00109/00109_jarFrog_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1302083,0.0494792,0.8723958,0.9505208]},"art":"assets/characters/00109/00109_jarFrog_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.1210938,0.9570312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.2929412,0.957672,0.9505882]}},"face":"assets/characters/00109/00109_jarFrog_face.webp","attack":"assets/characters/00109/00109_jarFrog_attack.webp"}),
  cottonCloud:Object.freeze({"piece":"assets/characters/00110/00110_cottonCloud_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0520833,0.1614583,0.9505208,0.9505208]},"art":"assets/characters/00110/00110_cottonCloud_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.2447917,0.9570312,0.7552083]},"attack":{"width":567,"height":850,"bounds":[0.0617284,0.1564706,0.9541446,0.8423529]}},"face":"assets/characters/00110/00110_cottonCloud_face.webp","attack":"assets/characters/00110/00110_cottonCloud_attack.webp"}),
  walkingCactus:Object.freeze({"piece":"assets/characters/00111/00111_walkingCactus_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1328125,0.0494792,0.8671875,0.9505208]},"art":"assets/characters/00111/00111_walkingCactus_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.2109375,0.9570312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.2917647,0.957672,0.9505882]}},"face":"assets/characters/00111/00111_walkingCactus_face.webp","attack":"assets/characters/00111/00111_walkingCactus_attack.webp"}),
  ghostBroom:Object.freeze({"piece":"assets/characters/00112/00112_ghostBroom_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1432292,0.0494792,0.8567708,0.9505208]},"art":"assets/characters/00112/00112_ghostBroom_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1464844,0.0507812,0.8515625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.2623529,0.957672,0.9505882]}},"face":"assets/characters/00112/00112_ghostBroom_face.webp","attack":"assets/characters/00112/00112_ghostBroom_attack.webp"}),
  pebble:Object.freeze({"piece":"assets/characters/00113/00113_pebble_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0598958,0.0494792,0.9401042,0.9505208]},"art":"assets/characters/00113/00113_pebble_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.3216146,0.9570312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.3882353,0.957672,0.9505882]}},"face":"assets/characters/00113/00113_pebble_face.webp","attack":"assets/characters/00113/00113_pebble_attack.webp"}),
  gemHermitCrab:Object.freeze({"piece":"assets/characters/00114/00114_gemHermitCrab_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0625,0.0494792,0.9375,0.9505208]},"art":"assets/characters/00114/00114_gemHermitCrab_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.046875,0.2486979,0.9550781,0.9479167]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.3505882,0.957672,0.9505882]}},"face":"assets/characters/00114/00114_gemHermitCrab_face.webp","attack":"assets/characters/00114/00114_gemHermitCrab_attack.webp"}),
  balloonFish:Object.freeze({"piece":"assets/characters/00115/00115_balloonFish_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.171875,0.9505208,0.9505208]},"art":"assets/characters/00115/00115_balloonFish_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.2460938,0.9570312,0.7539062]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.2247059,0.957672,0.7752941]}},"face":"assets/characters/00115/00115_balloonFish_face.webp","attack":"assets/characters/00115/00115_balloonFish_attack.webp"}),
  clockworkBeetle:Object.freeze({"piece":"assets/characters/00116/00116_clockworkBeetle_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.1432292,0.9505208,0.9505208]},"art":"assets/characters/00116/00116_clockworkBeetle_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.4492188,0.9570312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.5505882,0.957672,0.9505882]}},"face":"assets/characters/00116/00116_clockworkBeetle_face.webp","attack":"assets/characters/00116/00116_clockworkBeetle_attack.webp"}),
  spellbook:Object.freeze({"piece":"assets/characters/00117/00117_spellbook_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.3697917,0.9505208,0.9505208]},"art":"assets/characters/00117/00117_spellbook_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.3007812,0.9550781,0.7005208]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.2776471,0.957672,0.7223529]}},"face":"assets/characters/00117/00117_spellbook_face.webp","attack":"assets/characters/00117/00117_spellbook_attack.webp"}),

  celestia:Object.freeze({"piece":"assets/characters/00074/00074_celestia_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1015625,0.0130208,0.8984375,0.9713542]},"art":"assets/characters/00074/00074_celestia_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0585938,0.0195312,0.9394531,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.0188235,0.9717813,0.9494118]}},"face":"assets/characters/00074/00074_celestia_face.webp","attack":"assets/characters/00074/00074_celestia_attack.webp"}),
  mireia:Object.freeze({"piece":"assets/characters/00075/00075_mireia_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0911458,0.015625,0.90625,0.9713542]},"art":"assets/characters/00075/00075_mireia_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0390625,0.0195312,0.9609375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0194004,0.08,0.9805996,0.9635294]}},"face":"assets/characters/00075/00075_mireia_face.webp","attack":"assets/characters/00075/00075_mireia_attack.webp"}),
  lynette:Object.freeze({"piece":"assets/characters/00076/00076_lynette_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.046875,0.015625,0.953125,0.9739583]},"art":"assets/characters/00076/00076_lynette_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0292969,0.0182292,0.96875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0194004,0.0823529,0.9805996,0.9505882]}},"face":"assets/characters/00076/00076_lynette_face.webp","attack":"assets/characters/00076/00076_lynette_attack.webp"}),
  calicoCat:Object.freeze({"piece":"assets/characters/00077/00077_calicoCat_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1744792,0.0494792,0.8255208,0.9505208]},"art":"assets/characters/00077/00077_calicoCat_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0703125,0.0833333,0.9296875,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.1082353,0.968254,0.9505882]}},"face":"assets/characters/00077/00077_calicoCat_face.webp","attack":"assets/characters/00077/00077_calicoCat_attack.webp"}),
  shibaDog:Object.freeze({"piece":"assets/characters/00078/00078_shibaDog_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1223958,0.0494792,0.875,0.9505208]},"art":"assets/characters/00078/00078_shibaDog_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0507812,0.1640625,0.9492188,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.3294118,0.9664903,0.9505882]}},"face":"assets/characters/00078/00078_shibaDog_face.webp","attack":"assets/characters/00078/00078_shibaDog_attack.webp"}),
  whiteRabbit:Object.freeze({"piece":"assets/characters/00079/00079_whiteRabbit_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.140625,0.0494792,0.8567708,0.9505208]},"art":"assets/characters/00079/00079_whiteRabbit_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0625,0.0598958,0.9335938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0652557,0.0658824,0.9329806,0.9494118]}},"face":"assets/characters/00079/00079_whiteRabbit_face.webp","attack":"assets/characters/00079/00079_whiteRabbit_attack.webp"}),
  bat:Object.freeze({"piece":"assets/characters/00080/00080_bat_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0520833,0.0729167,0.9479167,0.8802083]},"art":"assets/characters/00080/00080_bat_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0097656,0.2929688,0.9902344,0.8502604]},"attack":{"width":567,"height":850,"bounds":[0.0123457,0.2364706,0.9876543,0.8505882]}},"face":"assets/characters/00080/00080_bat_face.webp","attack":"assets/characters/00080/00080_bat_attack.webp"}),
  farmer:Object.freeze({"piece":"assets/characters/00081/00081_farmer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0625,0.0520833,0.9375,0.9505208]},"art":"assets/characters/00081/00081_farmer_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0605469,0.046875,0.9394531,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0582011,0.1070588,0.9417989,0.9494118]}},"face":"assets/characters/00081/00081_farmer_face.webp","attack":"assets/characters/00081/00081_farmer_attack.webp"}),
  villageGirl:Object.freeze({"piece":"assets/characters/00082/00082_villageGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1666667,0.0520833,0.8307292,0.9505208]},"art":"assets/characters/00082/00082_villageGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.15625,0.0455729,0.8417969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0493827,0.0647059,0.9488536,0.9494118]}},"face":"assets/characters/00082/00082_villageGirl_face.webp","attack":"assets/characters/00082/00082_villageGirl_attack.webp"}),
  merchant:Object.freeze({"piece":"assets/characters/00083/00083_merchant_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0911458,0.0520833,0.90625,0.9505208]},"art":"assets/characters/00083/00083_merchant_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.0455729,0.9570312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0246914,0.0658824,0.9753086,0.9494118]}},"face":"assets/characters/00083/00083_merchant_face.webp","attack":"assets/characters/00083/00083_merchant_attack.webp"}),
  willOWisp:Object.freeze({"piece":"assets/characters/00084/00084_willOWisp_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1536458,0.0494792,0.8463542,0.9505208]},"art":"assets/characters/00084/00084_willOWisp_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2011719,0.125,0.796875,0.8736979]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.1776471,0.957672,0.8223529]}},"face":"assets/characters/00084/00084_willOWisp_face.webp","attack":"assets/characters/00084/00084_willOWisp_attack.webp"}),
  ghost:Object.freeze({"piece":"assets/characters/00085/00085_ghost_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.109375,0.0494792,0.890625,0.9505208]},"art":"assets/characters/00085/00085_ghost_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.109375,0.1549479,0.890625,0.8398438]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.1458824,0.957672,0.8552941]}},"face":"assets/characters/00085/00085_ghost_face.webp","attack":"assets/characters/00085/00085_ghost_attack.webp"}),
  poisonMushroom:Object.freeze({"piece":"assets/characters/00086/00086_poisonMushroom_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0494792,0.0520833,0.9505208,0.9505208]},"art":"assets/characters/00086/00086_poisonMushroom_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0429688,0.3893229,0.9570312,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.3741176,0.957672,0.9494118]}},"face":"assets/characters/00086/00086_poisonMushroom_face.webp","attack":"assets/characters/00086/00086_poisonMushroom_attack.webp"}),
  ogre:Object.freeze({"piece":"assets/characters/00087/00087_ogre_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0885417,0.0494792,0.9140625,0.9505208]},"art":"assets/characters/00087/00087_ogre_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0546875,0.0494792,0.9433594,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0405644,0.2788235,0.9647266,0.9505882]}},"face":"assets/characters/00087/00087_ogre_face.webp","attack":"assets/characters/00087/00087_ogre_attack.webp"}),

  teito:Object.freeze({"piece":"assets/characters/00061/00061_teito_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3020833,0.0494792,0.6979167,0.9505208]},"art":"assets/characters/00061/00061_teito_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2832031,0.0494792,0.7167969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.0494118,0.9470899,0.9505882]}},"face":"assets/characters/00061/00061_teito_face.webp","attack":"assets/characters/00061/00061_teito_attack.webp"}),
  rihito:Object.freeze({"piece":"assets/characters/00062/00062_rihito_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3125,0.0494792,0.6875,0.9505208]},"art":"assets/characters/00062/00062_rihito_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3183594,0.0494792,0.6816406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1040564,0.0505882,0.8959436,0.9505882]}},"face":"assets/characters/00062/00062_rihito_face.webp","attack":"assets/characters/00062/00062_rihito_attack.webp"}),
  sho:Object.freeze({"piece":"assets/characters/00063/00063_sho_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3098958,0.0494792,0.6901042,0.9505208]},"art":"assets/characters/00063/00063_sho_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2539062,0.0494792,0.7460938,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.0494118,0.9700176,0.9494118]}},"face":"assets/characters/00063/00063_sho_face.webp","attack":"assets/characters/00063/00063_sho_attack.webp"}),
  shogiClubMember:Object.freeze({"piece":"assets/characters/00064/00064_shogiClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2682292,0.0494792,0.734375,0.9505208]},"art":"assets/characters/00064/00064_shogiClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2714844,0.0494792,0.7285156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2063492,0.0494118,0.7918871,0.9505882]}},"face":"assets/characters/00064/00064_shogiClubMember_face.webp","attack":"assets/characters/00064/00064_shogiClubMember_attack.webp"}),
  libraryCommittee:Object.freeze({"piece":"assets/characters/00065/00065_libraryCommittee_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.3046875,0.0494792,0.6953125,0.9505208]},"art":"assets/characters/00065/00065_libraryCommittee_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3320312,0.0494792,0.6660156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.2486772,0.0505882,0.7495591,0.9505882]}},"face":"assets/characters/00065/00065_libraryCommittee_face.webp","attack":"assets/characters/00065/00065_libraryCommittee_attack.webp"}),
  ordinaryStudent:Object.freeze({"piece":"assets/characters/00066/00066_ordinaryStudent_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2864583,0.0494792,0.7135417,0.9505208]},"art":"assets/characters/00066/00066_ordinaryStudent_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.3300781,0.0494792,0.6679688,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.1146384,0.0494118,0.8853616,0.9494118]}},"face":"assets/characters/00066/00066_ordinaryStudent_face.webp","attack":"assets/characters/00066/00066_ordinaryStudent_attack.webp"}),
  judoClubMember:Object.freeze({"piece":"assets/characters/00067/00067_judoClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1276042,0.0546875,0.8723958,0.9505208]},"art":"assets/characters/00067/00067_judoClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0683594,0.0690104,0.9316406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.1141176,0.9611993,0.9505882]}},"face":"assets/characters/00067/00067_judoClubMember_face.webp","attack":"assets/characters/00067/00067_judoClubMember_attack.webp"}),
  soccerClubMember:Object.freeze({"piece":"assets/characters/00068/00068_soccerClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2135417,0.0546875,0.7864583,0.9505208]},"art":"assets/characters/00068/00068_soccerClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1015625,0.0481771,0.8984375,0.9466146]},"attack":{"width":567,"height":850,"bounds":[0.015873,0.0682353,0.984127,0.9505882]}},"face":"assets/characters/00068/00068_soccerClubMember_face.webp","attack":"assets/characters/00068/00068_soccerClubMember_attack.webp"}),
  baseballClubMember:Object.freeze({"piece":"assets/characters/00069/00069_baseballClubMember_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2083333,0.0598958,0.7916667,0.9505208]},"art":"assets/characters/00069/00069_baseballClubMember_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1054688,0.0416667,0.8925781,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.1517647,0.9664903,0.9505882]}},"face":"assets/characters/00069/00069_baseballClubMember_face.webp","attack":"assets/characters/00069/00069_baseballClubMember_attack.webp"}),

  mika:Object.freeze({"piece":"assets/characters/00060/00060_mika_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0729167,0.0052083,0.9270833,0.9947917]},"art":"assets/characters/00060/00060_mika_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0488281,0.0286458,0.9550781,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.042328,0.0423529,0.9559083,0.9505882]}},"face":"assets/characters/00060/00060_mika_face.webp","attack":"assets/characters/00060/00060_mika_attack.webp"}),
  lucia:Object.freeze({"art":"assets/characters/00071/00071_lucia_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2109375,0.0208333,0.7890625,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.021164,0.0388235,0.9805996,0.9494118]}},"piece":"assets/characters/00071/00071_lucia_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1927083,0.015625,0.8072917,0.9661458]},"face":"assets/characters/00071/00071_lucia_face.webp","attack":"assets/characters/00071/00071_lucia_attack.webp"}),
  valeria:Object.freeze({"art":"assets/characters/00073/00073_valeria_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0390625,0.0260417,0.9628906,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.0188235,0.968254,0.9505882]}},"piece":"assets/characters/00073/00073_valeria_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1119792,0.015625,0.8854167,0.9713542]},"face":"assets/characters/00073/00073_valeria_face.webp","attack":"assets/characters/00073/00073_valeria_attack.webp"}),
  mirua:Object.freeze({"art":"assets/characters/00072/00072_mirua_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2558594,0.0286458,0.8554688,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.0811287,0.0188235,0.9188713,0.9494118]}},"piece":"assets/characters/00072/00072_mirua_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1510417,0.015625,0.8489583,0.9661458]},"face":"assets/characters/00072/00072_mirua_face.webp","attack":"assets/characters/00072/00072_mirua_attack.webp"}),
  archeterna:Object.freeze({"art":"assets/characters/00070/00070_archeterna_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1152344,0.0208333,0.8847656,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0687831,0.0188235,0.9294533,0.9494118]}},"piece":"assets/characters/00070/00070_archeterna_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2708333,0.015625,0.7291667,0.9739583]},"face":"assets/characters/00070/00070_archeterna_face.webp","attack":"assets/characters/00070/00070_archeterna_attack.webp"}),

  kobold:Object.freeze({"piece":"assets/characters/00038/00038_kobold_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0989583,0.0182292,0.9010417,0.9557292]},"art":"assets/characters/00038/00038_kobold_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0742188,0.2005208,0.9257812,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0458554,0.2258824,0.9541446,0.9529412]}},"face":"assets/characters/00038/00038_kobold_face.webp","attack":"assets/characters/00038/00038_kobold_attack.webp"}),
  mandragora:Object.freeze({"piece":"assets/characters/00039/00039_mandragora_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.046875,0.0208333,0.953125,0.9557292]},"art":"assets/characters/00039/00039_mandragora_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1035156,0.3098958,0.8964844,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.047619,0.1988235,0.952381,0.9517647]}},"face":"assets/characters/00039/00039_mandragora_face.webp","attack":"assets/characters/00039/00039_mandragora_attack.webp"}),
  metalSpider:Object.freeze({"piece":"assets/characters/00040/00040_metalSpider_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1119792,0.3411458,0.8880208,0.9557292]},"art":"assets/characters/00040/00040_metalSpider_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0273438,0.4557292,0.9726562,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0458554,0.5588235,0.9541446,0.9517647]}},"face":"assets/characters/00040/00040_metalSpider_face.webp","attack":"assets/characters/00040/00040_metalSpider_attack.webp"}),
  apprenticeSwordsman:Object.freeze({"piece":"assets/characters/00041/00041_apprenticeSwordsman_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1354167,0.0182292,0.8645833,0.9557292]},"art":"assets/characters/00041/00041_apprenticeSwordsman_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.171875,0.0481771,0.8261719,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0458554,0.0470588,0.9541446,0.9517647]}},"face":"assets/characters/00041/00041_apprenticeSwordsman_face.webp","attack":"assets/characters/00041/00041_apprenticeSwordsman_attack.webp"}),
  apprenticeMage:Object.freeze({"piece":"assets/characters/00042/00042_apprenticeMage_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1380208,0.0182292,0.8619792,0.9557292]},"art":"assets/characters/00042/00042_apprenticeMage_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1191406,0.0481771,0.8808594,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0864198,0.0470588,0.9135802,0.9529412]}},"face":"assets/characters/00042/00042_apprenticeMage_face.webp","attack":"assets/characters/00042/00042_apprenticeMage_attack.webp"}),
  foxCub:Object.freeze({"piece":"assets/characters/00043/00043_foxCub_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1276042,0.3125,0.8697917,0.9557292]},"art":"assets/characters/00043/00043_foxCub_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0488281,0.4309896,0.9492188,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0458554,0.4270588,0.9541446,0.9529412]}},"face":"assets/characters/00043/00043_foxCub_face.webp","attack":"assets/characters/00043/00043_foxCub_attack.webp"}),
  yuito:Object.freeze({"art":"assets/characters/00044/00044_yuito_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1757812,0.0351562,0.8242188,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.0152941,0.9700176,0.94]}},"piece":"assets/characters/00044/00044_yuito_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0,0.0078125,0.9869792,0.9895833]},"face":"assets/characters/00044/00044_yuito_face.webp","attack":"assets/characters/00044/00044_yuito_attack.webp"}),
  iori:Object.freeze({"art":"assets/characters/00045/00045_iori_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.234375,0.0416667,0.765625,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.037037,0.0152941,0.9594356,0.9494118]}},"piece":"assets/characters/00045/00045_iori_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0182292,0.0390625,0.953125,0.984375]},"face":"assets/characters/00045/00045_iori_face.webp","attack":"assets/characters/00045/00045_iori_attack.webp"}),
  kyudoGirl:Object.freeze({"art":"assets/characters/00046/00046_kyudoGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0644531,0.0234375,0.9335938,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0352734,0.02,0.962963,0.9411765]}},"piece":"assets/characters/00046/00046_kyudoGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0,0.0104167,0.9296875,0.9895833]},"face":"assets/characters/00046/00046_kyudoGirl_face.webp","attack":"assets/characters/00046/00046_kyudoGirl_attack.webp"}),
  trackGirl:Object.freeze({"art":"assets/characters/00047/00047_trackGirl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.140625,0.0520833,0.859375,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.0705467,0.0176471,0.9700176,0.9423529]}},"piece":"assets/characters/00047/00047_trackGirl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0520833,0.0182292,0.9348958,0.9895833]},"face":"assets/characters/00047/00047_trackGirl_face.webp","attack":"assets/characters/00047/00047_trackGirl_attack.webp"}),
  skeleton:Object.freeze({"piece":"assets/characters/00049/00049_skeleton_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1458333,0.0442708,0.8541667,0.9557292]},"art":"assets/characters/00049/00049_skeleton_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1152344,0.015625,0.8847656,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.1705882,0.9717813,0.9529412]}},"face":"assets/characters/00049/00049_skeleton_face.webp","attack":"assets/characters/00049/00049_skeleton_attack.webp"}),
  lizardman:Object.freeze({"piece":"assets/characters/00050/00050_lizardman_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0833333,0.0442708,0.9166667,0.9557292]},"art":"assets/characters/00050/00050_lizardman_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0546875,0.0169271,0.9433594,0.9518229]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.4411765,0.973545,0.9529412]}},"face":"assets/characters/00050/00050_lizardman_face.webp","attack":"assets/characters/00050/00050_lizardman_attack.webp"}),
  killerBee:Object.freeze({"piece":"assets/characters/00051/00051_killerBee_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0442708,0.1067708,0.9557292,0.9557292]},"art":"assets/characters/00051/00051_killerBee_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0195312,0.1979167,0.9785156,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.2423529,0.968254,0.9494118]}},"face":"assets/characters/00051/00051_killerBee_face.webp","attack":"assets/characters/00051/00051_killerBee_attack.webp"}),
  mimic:Object.freeze({"piece":"assets/characters/00052/00052_mimic_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0598958,0.0442708,0.9401042,0.9557292]},"art":"assets/characters/00052/00052_mimic_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1054688,0.4010417,0.8925781,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.2023529,0.9700176,0.9517647]}},"face":"assets/characters/00052/00052_mimic_face.webp","attack":"assets/characters/00052/00052_mimic_attack.webp"}),
  thief:Object.freeze({"piece":"assets/characters/00053/00053_thief_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1744792,0.0442708,0.8255208,0.9557292]},"art":"assets/characters/00053/00053_thief_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0996094,0.015625,0.9003906,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0282187,0.2023529,0.973545,0.9517647]}},"face":"assets/characters/00053/00053_thief_face.webp","attack":"assets/characters/00053/00053_thief_attack.webp"}),
  nun:Object.freeze({"piece":"assets/characters/00054/00054_nun_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2083333,0.0442708,0.7916667,0.9557292]},"art":"assets/characters/00054/00054_nun_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2011719,0.015625,0.796875,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.1922399,0.0482353,0.8059965,0.9529412]}},"face":"assets/characters/00054/00054_nun_face.webp","attack":"assets/characters/00054/00054_nun_attack.webp"}),
  owl:Object.freeze({"piece":"assets/characters/00055/00055_owl_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0442708,0.125,0.9557292,0.9557292]},"art":"assets/characters/00055/00055_owl_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0800781,0.0494792,0.9199219,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.015873,0.3423529,0.984127,0.9529412]}},"face":"assets/characters/00055/00055_owl_face.webp","attack":"assets/characters/00055/00055_owl_attack.webp"}),
  highMage:Object.freeze({"piece":"assets/characters/00056/00056_highMage_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1041667,0.0442708,0.8958333,0.9557292]},"art":"assets/characters/00056/00056_highMage_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1035156,0.0494792,0.8964844,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0229277,0.0588235,0.9770723,0.9529412]}},"face":"assets/characters/00056/00056_highMage_face.webp","attack":"assets/characters/00056/00056_highMage_attack.webp"}),
  kotone:Object.freeze({"piece":"assets/characters/00057/00057_kotone_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0390625,0.0755208,0.8697917,0.9479167]},"art":"assets/characters/00057/00057_kotone_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2167969,0.046875,0.7832031,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0705467,0.0152941,0.9294533,0.9364706]}},"face":"assets/characters/00057/00057_kotone_face.webp","attack":"assets/characters/00057/00057_kotone_attack.webp"}),
  shion:Object.freeze({"art":"assets/characters/00058/00058_shion_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1289062,0.015625,0.8691406,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.0152941,0.9647266,0.94]}},"piece":"assets/characters/00058/00058_shion_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0598958,0.0026042,0.9661458,1.0]},"face":"assets/characters/00058/00058_shion_face.webp","attack":"assets/characters/00058/00058_shion_attack.webp"}),
  kanade:Object.freeze({"art":"assets/characters/00059/00059_kanade_art.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0371094,0.2591146,0.9609375,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0440917,0.0435294,0.9717813,0.9494118]}},"piece":"assets/characters/00059/00059_kanade_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0364583,0.0078125,0.9609375,0.9947917]},"face":"assets/characters/00059/00059_kanade_face.webp","attack":"assets/characters/00059/00059_kanade_attack.webp"}),
  luna:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.2128906,0.0130208,0.7871094,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0194004,0.0764706,0.9805996,0.9505882]}},"piece":"assets/characters/00034/00034_luna_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.125,0.0182292,0.875,0.9505208]},"art":"assets/characters/00034/00034_luna_art.webp","face":"assets/characters/00034/00034_luna_face.webp","attack":"assets/characters/00034/00034_luna_attack.webp"}),
  meilin:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0917969,0.0,0.9296875,0.9973958]},"attack":{"width":567,"height":850,"bounds":[0.0017637,0.0,1.0,0.9941176]}},"piece":"assets/characters/00035/00035_meilin_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2369792,0.0494792,0.7604167,0.9505208]},"art":"assets/characters/00035/00035_meilin_art.webp","face":"assets/characters/00035/00035_meilin_face.webp","attack":"assets/characters/00035/00035_meilin_attack.webp"}),
  lucrezia:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0214844,0.0039062,0.9785156,0.9986979]},"attack":{"width":567,"height":850,"bounds":[0.0,0.0552941,1.0,0.9752941]}},"piece":"assets/characters/00036/00036_lucrezia_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1510417,0.0494792,0.8463542,0.9505208]},"art":"assets/characters/00036/00036_lucrezia_art.webp","face":"assets/characters/00036/00036_lucrezia_face.webp","attack":"assets/characters/00036/00036_lucrezia_attack.webp"}),
  melusine:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0,0.0,1.0,1.0]},"attack":{"width":567,"height":850,"bounds":[0.0017637,0.0035294,0.9964727,0.9964706]}},"piece":"assets/characters/00037/00037_melusine_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1119792,0.0494792,0.8854167,0.9505208]},"art":"assets/characters/00037/00037_melusine_art.webp","face":"assets/characters/00037/00037_melusine_face.webp","attack":"assets/characters/00037/00037_melusine_attack.webp"}),
  lichLord:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0273438,0.0195312,0.9726562,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0335097,0.0188235,0.9647266,0.9494118]}},"piece":"assets/characters/00031/00031_lichLord_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.09375,0.0494792,0.90625,0.9505208]},"art":"assets/characters/00031/00031_lichLord_art.webp","face":"assets/characters/00031/00031_lichLord_face.webp","attack":"assets/characters/00031/00031_lichLord_attack.webp"}),
  iceWitch:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.0182292,0.9667969,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.005291,0.1235294,0.9929453,0.9494118]}},"piece":"assets/characters/00032/00032_iceWitch_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1041667,0.0494792,0.8932292,0.9505208]},"art":"assets/characters/00032/00032_iceWitch_art.webp","face":"assets/characters/00032/00032_iceWitch_face.webp","attack":"assets/characters/00032/00032_iceWitch_attack.webp"}),
  magicGolem:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.015625,0.0195312,0.9804688,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0035273,0.0247059,0.994709,0.9505882]}},"piece":"assets/characters/00033/00033_magicGolem_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1588542,0.0494792,0.8385417,0.9505208]},"art":"assets/characters/00033/00033_magicGolem_art.webp","face":"assets/characters/00033/00033_magicGolem_face.webp","attack":"assets/characters/00033/00033_magicGolem_attack.webp"}),
  knight:Object.freeze({"heroBounds":{"attack":{"width":567,"height":850,"bounds":[0.0388007,0.0188235,0.9611993,0.9494118]},"art":{"width":512,"height":768,"bounds":[0.0332031,0.0104167,0.9648438,0.9505208]}},"piece":"assets/characters/00016/00016_knight_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1197917,0.0130208,0.8802083,0.9505208]},"face":"assets/characters/00016/00016_knight_face.webp","attack":"assets/characters/00016/00016_knight_attack.webp","art":"assets/characters/00016/00016_knight_art.webp"}),
  archer:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.1191406,0.0104167,0.8808594,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0458554,0.02,0.952381,0.9505882]}},"art":"assets/characters/00017/00017_archer_art.webp","piece":"assets/characters/00017/00017_archer_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1901042,0.0130208,0.8098958,0.9505208]},"face":"assets/characters/00017/00017_archer_face.webp","attack":"assets/characters/00017/00017_archer_attack.webp"}),
  mage:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0761719,0.0104167,0.9238281,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0529101,0.0188235,0.9470899,0.9505882]}},"face":"assets/characters/00018/00018_mage_face.webp","art":"assets/characters/00018/00018_mage_art.webp","piece":"assets/characters/00018/00018_mage_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1328125,0.0130208,0.8645833,0.9505208]},"attack":"assets/characters/00018/00018_mage_attack.webp"}),
  slime:Object.freeze({"heroBounds":{"attack":{"width":567,"height":850,"bounds":[0.1640212,0.5564706,0.8359788,0.9505882]},"art":{"width":512,"height":768,"bounds":[0.1640625,0.5742188,0.8339844,0.9505208]}},"piece":"assets/characters/00019/00019_slime_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1796875,0.3880208,0.8203125,0.9505208]},"attack":"assets/characters/00019/00019_slime_attack.webp","face":"assets/characters/00019/00019_slime_face.webp","art":"assets/characters/00019/00019_slime_art.webp"}),
  goblin:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0683594,0.2486979,0.9316406,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0687831,0.1835294,0.9312169,0.9494118]}},"piece":"assets/characters/00020/00020_goblin_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1484375,0.1510417,0.8515625,0.9505208]},"art":"assets/characters/00020/00020_goblin_art.webp","face":"assets/characters/00020/00020_goblin_face.webp","attack":"assets/characters/00020/00020_goblin_attack.webp"}),
  orc:Object.freeze({"heroBounds":{"attack":{"width":567,"height":850,"bounds":[0.042328,0.0211765,0.957672,0.9494118]},"art":{"width":512,"height":768,"bounds":[0.03125,0.0104167,0.9667969,0.9505208]}},"piece":"assets/characters/00021/00021_orc_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0729167,0.0130208,0.9270833,0.9505208]},"face":"assets/characters/00021/00021_orc_face.webp","attack":"assets/characters/00021/00021_orc_attack.webp","art":"assets/characters/00021/00021_orc_art.webp"}),
  golem:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0195312,0.0273438,0.984375,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.015873,0.1941176,0.984127,0.9494118]}},"piece":"assets/characters/00022/00022_golem_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0390625,0.0130208,0.9583333,0.9505208]},"art":"assets/characters/00022/00022_golem_art.webp","face":"assets/characters/00022/00022_golem_face.webp","attack":"assets/characters/00022/00022_golem_attack.webp"}),
  hamster:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.015625,0.375,0.984375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.015873,0.44,0.9823633,0.9494118]}},"art":"assets/characters/00023/00023_hamster_art.webp","piece":"assets/characters/00023/00023_hamster_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.140625,0.3385417,0.859375,0.9505208]},"face":"assets/characters/00023/00023_hamster_face.webp","attack":"assets/characters/00023/00023_hamster_attack.webp"}),
  dragon:Object.freeze({"heroBounds":{"attack":{"width":567,"height":850,"bounds":[0.015873,0.2611765,0.984127,0.9505882]},"art":{"width":512,"height":768,"bounds":[0.015625,0.1106771,0.984375,0.9505208]}},"face":"assets/characters/00024/00024_dragon_face.webp","attack":"assets/characters/00024/00024_dragon_attack.webp","piece":"assets/characters/00024/00024_dragon_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0234375,0.1536458,0.9765625,0.9505208]},"art":"assets/characters/00024/00024_dragon_art.webp"}),
  heavyKnight:Object.freeze({"heroBounds":{"attack":{"width":567,"height":850,"bounds":[0.015873,0.1741176,0.984127,0.9494118]},"art":{"width":512,"height":768,"bounds":[0.0214844,0.0104167,0.9765625,0.9505208]}},"piece":"assets/characters/00025/00025_heavyKnight_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1822917,0.0130208,0.8177083,0.9505208]},"face":"assets/characters/00025/00025_heavyKnight_face.webp","attack":"assets/characters/00025/00025_heavyKnight_attack.webp","art":"assets/characters/00025/00025_heavyKnight_art.webp"}),
  hathor:Object.freeze({"heroBounds":{"attack":{"width":567,"height":850,"bounds":[0.0564374,0.02,0.9435626,0.9470588]},"art":{"width":512,"height":768,"bounds":[0.0566406,0.0182292,0.9414062,0.9505208]}},"piece":"assets/characters/00028/00028_hathor_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1692708,0.0494792,0.828125,0.9505208]},"face":"assets/characters/00028/00028_hathor_face.webp","attack":"assets/characters/00028/00028_hathor_attack.webp","art":"assets/characters/00028/00028_hathor_art.webp"}),
  baal:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0351562,0.0182292,0.9648438,0.9492188]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.0188235,0.9664903,0.9494118]}},"piece":"assets/characters/00029/00029_baal_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0729167,0.0520833,0.9244792,0.9505208]},"art":"assets/characters/00029/00029_baal_art.webp","face":"assets/characters/00029/00029_baal_face.webp","attack":"assets/characters/00029/00029_baal_attack.webp"}),
  nandi:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0566406,0.0182292,0.9433594,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0670194,0.0223529,0.9435626,0.9470588]}},"piece":"assets/characters/00030/00030_nandi_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1171875,0.0494792,0.8802083,0.9505208]},"face":"assets/characters/00030/00030_nandi_face.webp","art":"assets/characters/00030/00030_nandi_art.webp","attack":"assets/characters/00030/00030_nandi_attack.webp"}),

  nagi:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0332031,0.0182292,0.9609375,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0299824,0.0188235,0.9700176,0.9494118]}},"piece":"assets/characters/00026/00026_nagi_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1927083,0.0494792,0.8072917,0.9505208]},"art":"assets/characters/00026/00026_nagi_art.webp","face":"assets/characters/00026/00026_nagi_face.webp","attack":"assets/characters/00026/00026_nagi_attack.webp"}),
  yuzu:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0351562,0.0195312,0.9628906,0.9505208]},"attack":{"width":567,"height":850,"bounds":[0.0388007,0.02,0.9611993,0.9505882]}},"piece":"assets/characters/00027/00027_yuzu_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1796875,0.0494792,0.8203125,0.9505208]},"art":"assets/characters/00027/00027_yuzu_art.webp","face":"assets/characters/00027/00027_yuzu_face.webp","attack":"assets/characters/00027/00027_yuzu_attack.webp"}),

  king:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.160156,0.049479,0.839844,0.951823]},"attack":{"width":567,"height":850,"bounds":[0.164021,0.048235,0.837743,0.951765]}},"piece":"assets/characters/00500/00500_king_piece.webp","art":"assets/characters/00500/00500_king_art.webp","face":"assets/characters/00500/00500_king_face.webp","attack":"assets/characters/00500/00500_king_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.2734375,0.0520833,0.7291667,0.9479167]}}),
  adamantiteGolem:Object.freeze({"piece":"assets/characters/00002/00002_adamantiteGolem_piece.webp","art":"assets/characters/00002/00002_adamantiteGolem_art.webp","face":"assets/characters/00002/00002_adamantiteGolem_face.webp","attack":"assets/characters/00002/00002_adamantiteGolem_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.011719,0.098958,0.990234,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.017637,0.084706,0.982363,0.952941]}},"pieceBounds":{"width":384,"height":384,"bounds":[0.1119792,0.0104167,0.8958333,0.9713542]}}),
  goldenBehemoth:Object.freeze({"piece":"assets/characters/00003/00003_goldenBehemoth_piece.webp","art":"assets/characters/00003/00003_goldenBehemoth_art.webp","face":"assets/characters/00003/00003_goldenBehemoth_face.webp","attack":"assets/characters/00003/00003_goldenBehemoth_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.011719,0.242188,0.988281,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.012346,0.265882,0.987654,0.951765]}},"pieceBounds":{"width":384,"height":384,"bounds":[0.0651042,0.0494792,0.9348958,0.9505208]}}),
  ironGolem:Object.freeze({"piece":"assets/characters/00004/00004_ironGolem_piece.webp","art":"assets/characters/00004/00004_ironGolem_art.webp","face":"assets/characters/00004/00004_ironGolem_face.webp","attack":"assets/characters/00004/00004_ironGolem_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.011719,0.03125,0.988281,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.014109,0.274118,0.985891,0.951765]}},"pieceBounds":{"width":384,"height":384,"bounds":[0.1119792,0.0182292,0.9010417,0.9921875]}}),
  stoneTurtle:Object.freeze({"piece":"assets/characters/00005/00005_stoneTurtle_piece.webp","art":"assets/characters/00005/00005_stoneTurtle_art.webp","face":"assets/characters/00005/00005_stoneTurtle_face.webp","attack":"assets/characters/00005/00005_stoneTurtle_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.011719,0.328125,0.988281,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.012346,0.4,0.987654,0.952941]}},"pieceBounds":{"width":384,"height":384,"bounds":[0.0390625,0.0494792,0.9609375,0.96875]}}),
  shieldSoldier:Object.freeze({"piece":"assets/characters/00006/00006_shieldSoldier_piece.webp","art":"assets/characters/00006/00006_shieldSoldier_art.webp","face":"assets/characters/00006/00006_shieldSoldier_face.webp","attack":"assets/characters/00006/00006_shieldSoldier_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.021484,0.018229,0.976562,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.022928,0.134118,0.977072,0.951765]}},"pieceBounds":{"width":384,"height":384,"bounds":[0.0859375,0.0052083,0.9427083,0.984375]}}),
  gargoyle:Object.freeze({"piece":"assets/characters/00007/00007_gargoyle_piece.webp","art":"assets/characters/00007/00007_gargoyle_art.webp","face":"assets/characters/00007/00007_gargoyle_face.webp","attack":"assets/characters/00007/00007_gargoyle_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.011719,0.082031,0.988281,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.010582,0.194118,0.987654,0.951765]}},"pieceBounds":{"width":384,"height":384,"bounds":[0.03125,0.1770833,0.96875,0.9505208]}}),
  royalGuard:Object.freeze({"piece":"assets/characters/00008/00008_royalGuard_piece.webp","art":"assets/characters/00008/00008_royalGuard_art.webp","face":"assets/characters/00008/00008_royalGuard_face.webp","attack":"assets/characters/00008/00008_royalGuard_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.123047,0.015625,0.876953,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.012346,0.167059,0.987654,0.951765]}},"pieceBounds":{"width":384,"height":384,"bounds":[0.1692708,0.0052083,0.7916667,0.9921875]}}),
  kirin:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.013672,0.045573,0.988281,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.040564,0.048235,0.959436,0.952941]}},"piece":"assets/characters/00009/00009_kirin_piece.webp","art":"assets/characters/00009/00009_kirin_art.webp","face":"assets/characters/00009/00009_kirin_face.webp","attack":"assets/characters/00009/00009_kirin_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.046875,0.0234375,0.953125,0.9505208]}}),
  fenrir:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.011719,0.182292,0.984375,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.017637,0.182353,0.982363,0.951765]}},"piece":"assets/characters/00010/00010_fenrir_piece.webp","art":"assets/characters/00010/00010_fenrir_art.webp","face":"assets/characters/00010/00010_fenrir_face.webp","attack":"assets/characters/00010/00010_fenrir_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0234375,0.0598958,0.9765625,0.9505208]}}),
  dullahan:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.037109,0.046875,0.962891,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.005291,0.171765,0.996473,0.952941]}},"piece":"assets/characters/00011/00011_dullahan_piece.webp","art":"assets/characters/00011/00011_dullahan_art.webp","face":"assets/characters/00011/00011_dullahan_face.webp","attack":"assets/characters/00011/00011_dullahan_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0989583,0.1875,0.8984375,0.9505208]}}),
  kunoichi:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.103516,0.015625,0.892578,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.031746,0.016471,0.968254,0.952941]}},"piece":"assets/characters/00012/00012_kunoichi_piece.webp","art":"assets/characters/00012/00012_kunoichi_art.webp","face":"assets/characters/00012/00012_kunoichi_face.webp","attack":"assets/characters/00012/00012_kunoichi_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.171875,0.0260417,0.8255208,0.9505208]}}),
  wyvern:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.011719,0.044271,0.988281,0.950521]},"attack":{"width":567,"height":850,"bounds":[0.010582,0.071765,0.989418,0.952941]}},"piece":"assets/characters/00013/00013_wyvern_piece.webp","art":"assets/characters/00013/00013_wyvern_art.webp","face":"assets/characters/00013/00013_wyvern_face.webp","attack":"assets/characters/00013/00013_wyvern_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0520833,0.0234375,0.9479167,0.9505208]}}),
  bandit:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.050781,0.007812,0.947266,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.010582,0.087059,0.989418,0.952941]}},"piece":"assets/characters/00014/00014_bandit_piece.webp","art":"assets/characters/00014/00014_bandit_art.webp","face":"assets/characters/00014/00014_bandit_face.webp","attack":"assets/characters/00014/00014_bandit_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.15625,0.0260417,0.8411458,0.9505208]}}),
  wolf:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.013672,0.226562,0.988281,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.012346,0.330588,0.987654,0.952941]}},"piece":"assets/characters/00015/00015_wolf_piece.webp","art":"assets/characters/00015/00015_wolf_art.webp","face":"assets/characters/00015/00015_wolf_face.webp","attack":"assets/characters/00015/00015_wolf_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0208333,0.109375,0.9791667,0.9505208]}}),
  mikoto:Object.freeze({"piece":"assets/characters/00001/00001_mikoto_piece.webp","art":"assets/characters/00001/00001_mikoto_art.webp","face":"assets/characters/00001/00001_mikoto_face.webp","attack":"assets/characters/00001/00001_mikoto_attack.webp","heroBounds":{"art":{"width":512,"height":807,"bounds":[0.013672,0,0.990234,0.996283]},"attack":{"width":725,"height":850,"bounds":[0.051034,0,0.990345,0.995294]}},"pieceBounds":{"width":384,"height":378,"bounds":[0.015625,0.0,0.9427083,1.0]}}),
  valkyrie:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.013672,0.015625,0.986328,0.950521]},"attack":{"width":567,"height":850,"bounds":[0.014109,0.103529,0.984127,0.951765]}},"piece":"assets/characters/00501/00501_valkyrie_piece.webp","art":"assets/characters/00501/00501_valkyrie_art.webp","face":"assets/characters/00501/00501_valkyrie_face.webp","attack":"assets/characters/00501/00501_valkyrie_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0572917,0.0494792,0.9427083,0.9479167]}}),
  evilKing:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.023438,0.016927,0.974609,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.022928,0.016471,0.975309,0.952941]}},"piece":"assets/characters/00502/00502_evilKing_piece.webp","art":"assets/characters/00502/00502_evilKing_art.webp","face":"assets/characters/00502/00502_evilKing_face.webp","attack":"assets/characters/00502/00502_evilKing_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0651042,0.0494792,0.9348958,0.9505208]}}),
  lucifer:Object.freeze({"heroBounds":{"art":{"width":512,"height":768,"bounds":[0.027344,0.018229,0.972656,0.951823]},"attack":{"width":567,"height":850,"bounds":[0.028219,0.016471,0.973545,0.952941]}},"piece":"assets/characters/00503/00503_lucifer_piece.webp","art":"assets/characters/00503/00503_lucifer_art.webp","face":"assets/characters/00503/00503_lucifer_face.webp","attack":"assets/characters/00503/00503_lucifer_attack.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.0416667,0.0494792,0.9583333,0.9505208]}}),
  delinquent:Object.freeze({"piece":"assets/characters/00048/00048_delinquent_piece.webp","pieceBounds":{"width":384,"height":384,"bounds":[0.1223958,0.0625,0.890625,0.9401042]},"art":"assets/characters/00048/00048_delinquent_art.webp","face":"assets/characters/00048/00048_delinquent_face.webp","attack":"assets/characters/00048/00048_delinquent_attack.webp","heroBounds":{"art":{"width":512,"height":768,"bounds":[0.0351562,0.0598958,0.9648438,0.953125]},"attack":{"width":567,"height":850,"bounds":[0.0652557,0.0470588,0.9347443,0.9517647]}}}),
});
const SHOWCASE_MEDIA=Object.freeze({"bases":{"KING":"assets/showcase/scb-king.webp","S":"assets/showcase/scb-s.webp","A":"assets/showcase/scb-a.webp","B":"assets/showcase/scb-b.webp","C":"assets/showcase/scb-c.webp","D":"assets/showcase/scb-d.webp","E":"assets/showcase/scb-e.webp","F":"assets/showcase/scb-f.webp"},"shelves":{"portrait":"assets/showcase/glass-portrait.webp","landscape":"assets/showcase/glass-landscape.webp"}});
// Approved skin art is independent of character media and combat rules.
const BOARD_SKIN=Object.freeze({id:'00001',name:'黄金の王盤',status:'approved',
  floor:'assets/board-skins/00001/00001_royal_gold_floor.webp',
  emblem:'assets/board-skins/00001/00001_royal_gold_emblem.webp',
  tray:'assets/board-skins/00001/00001_royal_gold_tray.webp',
  frame:Object.freeze({version:2,
    cornerTL:'assets/board-skins/00001/00001_royal_gold_v2_corner_tl.webp',
    cornerTR:'assets/board-skins/00001/00001_royal_gold_v2_corner_tr.webp',
    cornerBL:'assets/board-skins/00001/00001_royal_gold_v2_corner_bl.webp',
    cornerBR:'assets/board-skins/00001/00001_royal_gold_v2_corner_br.webp',
    edgeTop:'assets/board-skins/00001/00001_royal_gold_v2_edge_top.webp',
    edgeBottom:'assets/board-skins/00001/00001_royal_gold_v2_edge_bottom.webp',
    edgeLeft:'assets/board-skins/00001/00001_royal_gold_v2_edge_left.webp',
    edgeRight:'assets/board-skins/00001/00001_royal_gold_v2_edge_right.webp',
    divider:'assets/board-skins/00001/00001_royal_gold_v2_divider.webp'})});
/* Presentation-only masters; skill timing and combat parameters stay in SKILLS. */
const SKILL_EFFECT_TYPES=Object.freeze(['slash','impact','projectile','magic','selfBuff','allyBuff','merge']);
const SKILL_PRESENTATION=Object.freeze({normal:Object.freeze({unique:1000,ultimate:1500}),fast:Object.freeze({unique:500,ultimate:750}),off:Object.freeze({unique:0,ultimate:0})});
const SKILL_IMAGE_ROLES=Object.freeze({face:'face',intro:'art',action:'attack'});
const oldVisuals=Object.freeze(Object.fromEntries([["lifeTide","magic","#72dce7","binding","≈"],["deepPressure","magic","#72dce7","binding","≈"],["tritonJourney","magic","#72dce7","binding","≈"],["dreamInvitation","magic","#d6a1ff","binding","✦"],["midnightKiss","magic","#d6a1ff","binding","✦"],["nightCurtain","magic","#d6a1ff","binding","✦"],["dreamWalk","magic","#d6a1ff","binding","✦"],["dreamEnd","magic","#d6a1ff","binding","✦"],["sweetDeal","magic","#d6a1ff","binding","✦"],["debtCollection","magic","#d6a1ff","binding","✦"],["demonDecree","magic","#d6a1ff","binding","✦"],["gateRejection","impact","#d6a1ff","heavy","✦"],["soulExchange","magic","#d6a1ff","binding","✦"],["youngTatsuya","slash","#e3ae58","cross","✦"],["highLow","magic","#e7c16c","blossom","✦"],["fateScale","magic","#e6bb83","binding","✦"],["jackpot","magic","#f6de86","meteor","✦"],
  ...[["scorchingBreath","magic","#ff925d","fire","✦"],["dive","impact","#b9e4ff","heavy","✦"],["ironTail","impact","#d7c48f","heavy","✦"],["lightningChain","magic","#ffe27c","lightning","✦"],["meteorSwarm","magic","#bcb4ff","blossom","✦"],["inhalation","magic","#b2def9","binding","✦"],["roar","magic","#edc784","roar","✦"],["wingBlessing","allyBuff","#a4e8ff","blessing","✦"],["resonance","allyBuff","#abf2e7","blessing","✦"],["homing","allyBuff","#d7e8ff","shield","✦"]],
  ["surpriseTest","magic","#ffc7e9","binding","✦"],
  ["belongingsCheck","magic","#ffc7e9","binding","✦"],
  ["threePointer","projectile","#ffc7e9","shuriken","✦"],
  ["groupPhoto","magic","#ffc7e9","blossom","✦"],
  ["collectiveResponsibility","impact","#ffc7e9","heavy","✦"],
  ["springCleaning","impact","#ffc7e9","heavy","✦"],
  ["folkDance","magic","#ffc7e9","mist","✦"],
  ["batonPass","allyBuff","#ffc7e9","blessing","✦"],
  ["schoolBroadcast","allyBuff","#ffc7e9","blessing","✦"],
  ["hallwayDiscipline","magic","#ffc7e9","binding","✦"],
  ["gatesOfYomi","magic","#ffc7e9","binding","✦"],
  ["terminalPrescription","magic","#ffc7e9","mist","✦"],
  ["soulGuidance","allyBuff","#ffc7e9","blessing","✦"],

  ["houseNomination","magic","#ffc7e9","binding","✦"],
  ["accompaniedArrival","allyBuff","#ffc7e9","blessing","✦"],
  ["seatChange","magic","#ffc7e9","mist","✦"],
  ["champagneTower","magic","#ffc7e9","blossom","✦"],
  ["extension","impact","#ffc7e9","heavy","✦"],
  ["champagneCall","allyBuff","#ffc7e9","blessing","✦"],
  ["bill","magic","#ffc7e9","binding","✦"],

  ["thrownKiss","magic","#ffc7e9","blossom","✦"],
  ["petalStorm","magic","#ffc7e9","blossom","✦"],
  ["slipSlash","slash","#ffc7e9","triple","✦"],
  ["threadShot","projectile","#ffc7e9","shuriken","✦"],
  ["allTogether","impact","#ffc7e9","heavy","✦"],
  ["shareGauge","allyBuff","#ffc7e9","blessing","✦"],
  ["protectiveCharm","allyBuff","#ffc7e9","blessing","✦"],
  ["blind","magic","#ffc7e9","frost","✦"],
  ["fullCheer","allyBuff","#ffc7e9","blessing","✦"],
  ["duel","slash","#ffc7e9","triple","✦"],
  ["flowerPath","slash","#ffc7e9","triple","✦"],
  ["echoStrike","magic","#ffc7e9","lightning","✦"],
  ["fragranceSpread","magic","#ffc7e9","mist","✦"],
  ["madBloom","magic","#ffc7e9","blossom","✦"],
  ["switcheroo","magic","#ffc7e9","binding","✦"],
  ["encirclement","magic","#ffc7e9","binding","✦"],
  ["cheers","allyBuff","#ffc7e9","blessing","✦"],
  ["flowerHaze","allyBuff","#ffc7e9","blessing","✦"],
  ["curtainCall","slash","#ffc7e9","triple","✦"],

  ["pincer","slash","#b8dfff","triple","✦"],
  ["sweep","slash","#b8dfff","triple","✦"],
  ["flyingKick","impact","#b8dfff","heavy","✦"],
  ["ricochet","projectile","#b8dfff","shuriken","✦"],
  ["pursuit","slash","#b8dfff","triple","✦"],
  ["grandBloom","magic","#b8dfff","lightning","✦"],
  ["recklessStrike","impact","#b8dfff","heavy","✦"],
  ["pull","magic","#b8dfff","binding","✦"],
  ["intimidate","magic","#b8dfff","roar","✦"],
  ["seal","magic","#b8dfff","binding","✦"],
  ["smokescreen","magic","#b8dfff","mist","✦"],
  ["rescue","allyBuff","#b8dfff","exchange","✦"],
  ["refreshment","allyBuff","#b8dfff","blessing","✦"],
  ["purify","allyBuff","#b8dfff","blessing","✦"],
  ["tailwind","allyBuff","#b8dfff","blessing","✦"],
  ["doomsdaySelection","slash","#b8dfff","triple","✦"],
  ["sandsOfStasis","magic","#b8dfff","frost","✦"],
  ["rewindTime","allyBuff","#b8dfff","blessing","✦"],

  ["counterStart","selfBuff","#b9d9f1","shield","🛡️"],["poisonSpores","magic","#8be394","binding","☠"],
  ["imperialOrder","allyBuff","#ffdf81","blessing","♛"],["boardControl","allyBuff","#73b8ff","exchange","⇄"],["lightningFlash","slash","#d6f5ff","triple","ϟ"],
  ['charmSong','magic','#ff93d4','blessing','♡'],['ancestralRite','magic','#db617f','cannon','✧'],['bloodBlossom','slash','#df456e','triple','✦'],['crimsonMist','magic','#b64462','mist','✦'],['bloodMirror','selfBuff','#d7708c','shield','◇'],
  ['ironCleave','slash','#d6f5ff','triple','✦'],['psychokinesis','magic','#c18cff','binding','⌘'],['blessing','allyBuff','#ffdf81','blessing','✧'],['roaringRiff','magic','#ff93d4','lightning','ϟ'],['distortion','magic','#bd80ff','frost','✦'],['improvisation','magic','#ffdf81','finale','♫'],
  ['nectarBlossom','slash','#d68cff','triple','✦'],['poisonedChalice','magic','#b98cff','binding','☠'],['venomSerpent','magic','#8be394','lightning','☠'],['soloStage','magic','#ff93d4','blessing','★'],
  ['necromancy','magic','#bd80ff','necromancy','✧'],['absoluteZero','magic','#9beaff','frost','❄'],['magicCannon','magic','#63cfff','cannon','◆'],
  ['dragonFlame','magic','#ffdf81','lightning','ϟ'],['fireball','magic','#ffdf81','lightning','ϟ'],['snipe','projectile','#d6f5ff','shuriken','✥'],['companionship','impact','#ffb166','heavy','✹'],['maternalBlessing','allyBuff','#ffdf81','blessing','✧'],['earthShatter','impact','#ff675c','heavy','✹'],['cherryBlossom','slash','#d6f5ff','triple','✦'],
  ['massVolley','projectile','#b5e9ff','volley','✧'],['mistDissolution','slash','#d5c9ff','mist','✦'],
  ['absoluteDomain','selfBuff','#d6f5ff','mirrors','◇'],
  ['absoluteRelease','slash','#d6f5ff','triple','✦'],
  ['ironWall','selfBuff','#b9d9f1','shield','🛡️'],
  ['indomitableStrike','impact','#ff675c','heavy','✹'],
  ['merge','merge','#8dedca','fusion','●'],
  ['royalAspiration','merge','#ffdf81','royal','♛'],
  ['absoluteGuard','allyBuff','#ffda73','barrier','◇'],
  ['mightyBlow','impact','#ff675c','heavy','✹'],
  ['heavyStrike','impact','#ffb166','heavy','✹'],
  ['taunt','magic','#ffa34d','roar','◉'],
  ['positionSwap','allyBuff','#73b8ff','exchange','⇄'],
  ['immobilize','magic','#c18cff','binding','⌘'],
  ['escort','allyBuff','#b9d9f1','shield','🛡️'],
  ['unyieldingStance','selfBuff','#c3c4ad','stone','▰'],
  ['thunderstrike','magic','#ffdf81','lightning','ϟ'],['shuriken','projectile','#d6f5ff','shuriken','✥'],
  ['fortress','selfBuff','#c3c4ad','stone','▣'],
  ['revelation','allyBuff','#ffdf81','blessing','✧'],['devilsWhisper','allyBuff','#db789a','blessing','✧'],
  ['valkyrieDescent','selfBuff','#fff2c9','descent','🪽'],['luciferDescent','selfBuff','#dc6176','descent','😈'],
  ['ragnarok','magic','#fff2c9','finale','✦'],['catastrophe','magic','#d95e85','finale','✦']
].map(([id,type,color,variant,glyph])=>[id,Object.freeze({type,color,variant,glyph,images:SKILL_IMAGE_ROLES,sound:null})])));
const TACTICAL_EFFECTS = Object.freeze({fateScale:{id:'DEB-00013',name:'運命の天秤',icon:'✦',description:'指定敵への通常・支援は確定クリティカル。発動行動を除く次の自軍1行動の解決終了まで。'},
roar:Object.freeze({id:"DEB-00012",name:"咆哮",icon:"✦"}),wingBlessing:Object.freeze({id:"BUF-00033",name:"翼の祝福",icon:"✦"}),homing:Object.freeze({id:"BUF-00034",name:"帰巣",icon:"✦"}),
schoolBroadcast:Object.freeze({id:"BUF-00032",name:"校内放送",icon:"✦"}),

champagneCall:Object.freeze({id:"BUF-00031",name:"シャンパンコール",icon:"✦"}),

protectiveCharm:Object.freeze({"id":"BUF-00026","name":"まもり札","icon":"✦"}),
fullCheer:Object.freeze({"id":"BUF-00027","name":"全力応援","icon":"✦"}),
blind:Object.freeze({"id":"DEB-00010","name":"目くらまし","icon":"✦"}),
encirclement:Object.freeze({"id":"DEB-00011","name":"包囲令","icon":"✦"}),
flowerHaze:Object.freeze({"id":"BUF-00029","name":"花霞","icon":"✦"}),

intimidate:Object.freeze({"id":"DEB-00006","name":"威嚇","icon":"✦"}),
seal:Object.freeze({"id":"DEB-00007","name":"封印","icon":"✦"}),
smokescreen:Object.freeze({"id":"DEB-00008","name":"煙幕","icon":"✦"}),
tailwind:Object.freeze({"id":"BUF-00022","name":"追い風","icon":"✦"}),
timeStop:Object.freeze({"id":"DEB-00009","name":"時間停止","icon":"✦"}),

  counterStart:Object.freeze({id:"BUF-00021",name:"反撃開始",icon:"🛡️"}),
  bloodMirror:Object.freeze({id:"BUF-00020",name:"血漿の鏡",icon:"◇"}),
  maternalBlessing:Object.freeze({id:"BUF-00010",name:"母神の加護",icon:"✧"}),
  absoluteGuard:Object.freeze({id:'BUF-00003',name:'絶対守護',icon:'◇'}),
  taunt:Object.freeze({id:'DEB-00001',name:'挑発',icon:'◉'}),
  immobilize:Object.freeze({id:'DEB-00002',name:'足止め',icon:'⌘'}),
  escort:Object.freeze({id:'BUF-00004',name:'護衛',icon:'🛡️'}),
  fortress:Object.freeze({id:'BUF-00006',name:'堅牢',icon:'▣',damageReduction:.5}),
  unyieldingStance:Object.freeze({id:'BUF-00005',name:'仁王立ち',icon:'▰'})
});
const BUFFS = Object.freeze({
  meikyoShisui:Object.freeze({id:'BUF-00001',name:'明鏡',icon:'🪞',maxStacks:10,evasionPerStack:.1})
});
const DIVINE_SKILLS=Object.freeze({
  revelation:{id:'revelation',archiveId:'SKL-00017',name:'天啓',kind:'ultimate',effect:'divineBlessing',range:10,target:'ally',description:'自身以外の盤上味方1体を距離無制限で強化。当戦闘中ATK＋20%を加算、重複上限なし。鼓舞と加算して最後に切捨て。対象撃破・捕獲・戦闘終了で解除。ゲージ5・1行動。'},
  devilsWhisper:{id:'devilsWhisper',archiveId:'SKL-00020',name:'悪魔の囁き',kind:'ultimate',effect:'divineBlessing',range:10,target:'ally',description:'天啓と同じ効果。自身以外の盤上味方1体へ距離無制限の戦闘中ATK＋20%、加算重複。対象撃破・捕獲・戦闘終了で解除。ゲージ5・1行動。'},
  valkyrieDescent:{id:'valkyrieDescent',archiveId:'SKL-00018',name:'戦女神降臨',kind:'ultimate',effect:'descent',automatic:true,description:"生存石像以外の同陣営生存盤上非王0体かつ再出撃可能な同陣営駒台手駒0体で即時自動降臨。ゲージ・HP・位置・成長維持、行動消費なし。MOV4/RNG1、降臨時は加算なし。自軍ターン完了ごとにLv/覚醒補正後ATK固定+1（割合補正前）。次階層は石像・成長0。手動発動不可。"},
  luciferDescent:{id:'luciferDescent',archiveId:'SKL-00021',name:'邪神降臨',kind:'ultimate',effect:'descent',automatic:true,description:"生存石像以外の同陣営生存盤上非王0体かつ再出撃可能な同陣営駒台手駒0体で即時自動降臨。ゲージ・HP・位置・成長維持、行動消費なし。MOV4/RNG1、降臨時は加算なし。自軍ターン完了ごとにLv/覚醒補正後ATK固定+1（割合補正前）。次階層は石像・成長0。手動発動不可。"},
  ragnarok:{id:'ragnarok',archiveId:'SKL-00019',name:'ラグナロク',kind:'ultimate',effect:'globalStrike',area:10,allEnemies:true,hits:1,damageMultiplier:.25,description:'降臨中、全階層で敵盤上全員へ発動時実効ATK25%各1Hit。味方・駒台対象外。挑発・守護・回避・軽減・反撃/見切有効、通常捕獲。ゲージ5・1行動・再充填で再使用可。'},
  catastrophe:{id:'catastrophe',archiveId:'SKL-00022',name:'カタストロフィ',kind:'ultimate',effect:'globalStrike',area:10,allEnemies:true,hits:1,damageMultiplier:.25,description:'降臨中、全階層で敵盤上全員へ発動時実効ATK25%各1Hit。味方・駒台対象外。挑発・守護・回避・軽減・反撃/見切有効、通常捕獲。ゲージ5・1行動・再充填で再使用可。'}
});
const oldSkills = Object.freeze(Object.fromEntries(Object.entries({...{"lifeTide":{"id":"lifeTide","archiveId":"SKL-00136","kind":"ultimate","name":"生命の潮","description":"縦画面基準で指定した横一列5マスを自軍水域に変え、範囲内の味方全員の毒・出血・魅了を全解除する。","effect":"lifeTide","modern088":true,"centerRange":10,"column088":true},"deepPressure":{"id":"deepPressure","archiveId":"SKL-00137","kind":"ultimate","name":"ディーププレッシャー","description":"発動確定時に範囲・各元対象とそのマスの地形・術者の実効ATKを固定。発動前の自軍水域・敵軍水域はATK300％、通常マスはATK150％。空きマス・味方の足元を含む範囲全体を自軍水域に変え、範囲内の敵全員に各1Hit。新たに水域になった通常マスは150％のまま。守護等で実受け手が変わっても倍率は元対象のマスを参照。軽減・回避は上書き後の各Hitの実受け手で判定し、回避・無効でも水域は残る。","effect":"deepPressure","modern088":true,"range":3,"hits":1,"waterCross088":true},"tritonJourney":{"id":"tritonJourney","archiveId":"SKL-00138","kind":"ultimate","name":"トリトンジャーニー","description":"盤上の味方1体（王・自身を除く）を、任意の自軍水域の空きマスに転移させる。距離制限なし。転移先で追加行動権は付与しない。","effect":"tritonJourney","modern088":true,"range":10,"rescue":true,"waterRescue088":true}},...{"dreamInvitation":{"id":"dreamInvitation","archiveId":"SKL-00126","name":"夢への招待","kind":"ultimate","effect":"dreamInvitation","modern087":true,"description":"距離4以内の王以外の敵1体。自分の上下左右の空きマスを1つ選び、敵をそこへ引き寄せて魅了＋2。","range":4,"rescue":true,"pull087":true},"midnightKiss":{"id":"midnightKiss","archiveId":"SKL-00127","name":"真夜中の口づけ","kind":"ultimate","effect":"midnightKiss","modern087":true,"description":"上下左右に隣接する敵1体。魅了＋5。直後に自分がその敵から離れる方向へ最大2マス下がる。","range":1},"nightCurtain":{"id":"nightCurtain","archiveId":"SKL-00128","name":"夜の帳","kind":"ultimate","effect":"nightCurtain","modern087":true,"description":"敵がいる縦1列を指定。列内の敵全員に魅了＋2。既に魅了されていた敵には代わりに＋4。","centerRange":10,"column087":true},"dreamWalk":{"id":"dreamWalk","archiveId":"SKL-00129","name":"夢渡り","kind":"ultimate","effect":"dreamWalk","modern087":true,"description":"盤上の魅了中の敵1体。距離制限なし。その敵の上下左右の空きマスを選んで転移し、ATK300%で攻撃。","range":10,"rescue":true,"walk087":true,"charmed087":true,"hits":1},"dreamEnd":{"id":"dreamEnd","archiveId":"SKL-00130","name":"夢の終わり","kind":"ultimate","effect":"dreamEnd","modern087":true,"description":"距離3以内の魅了中の敵1体。魅了を最大5つ消費。消費数と同じ回数、敵自身のATK100%を威力にして攻撃。","range":3,"charmed087":true,"hits":5},"sweetDeal":{"id":"sweetDeal","archiveId":"SKL-00131","name":"甘い取引","kind":"ultimate","effect":"sweetDeal","modern087":true,"description":"距離3以内の敵1体。ATK500%で攻撃。元の対象が生き残った場合、その敵の必殺ゲージを最大にする。","range":3,"hits":1},"debtCollection":{"id":"debtCollection","archiveId":"SKL-00132","name":"取り立て","kind":"ultimate","effect":"debtCollection","modern087":true,"description":"距離3以内の敵1体と、その上下左右にいる敵。各敵の必殺ゲージを1ずつ奪い、奪えた合計を自分に加算。指定した敵だけにATK200%。","range":3,"hits":1},"demonDecree":{"id":"demonDecree","archiveId":"SKL-00133","name":"魔王の勅令","kind":"ultimate","effect":"demonDecree","modern087":true,"description":"距離3以内の敵1体。ATK200%で攻撃。対象の上下左右にいる敵側の仲間1体につき倍率＋100ポイント。最大ATK600%。","range":3,"hits":1},"gateRejection":{"id":"gateRejection","archiveId":"SKL-00134","name":"門前払い","kind":"ultimate","effect":"gateRejection","modern087":true,"description":"上下左右に隣接する敵1体。ATK250%。HPを減らしたら敵を1マス押し出し、空いたマスに自分が踏み込む。","range":1,"hits":1},"soulExchange":{"id":"soulExchange","archiveId":"SKL-00135","name":"魂の交換","kind":"ultimate","effect":"soulExchange","modern087":true,"description":"自身から距離3以内の味方1体と敵1体。自身を除く。選んだ2体の必殺ゲージの現在値を交換する。","range":3,"pairEnemies":true,"gaugeSwap087":true}},...{"youngTatsuya":{"id":"youngTatsuya","archiveId":"SKL-00122","name":"あの頃の達也","kind":"ultimate","effect":"youngTatsuya","modern075":true,"range":1,"description":"敵単体にATK100%×2Hit。自身のHPを5%消費し、自身のATKが20%上昇する。 隣接する敵1体。発動時実効ATK100%×2Hit。二刀で必殺のHit数を増やさない。消費・回復はそれぞれ最大HPの5%を切り捨て。消費は最低HP1、回復は最大HPまで。2Hitと割込反応の解決 → HP消費 → 該当撃破の回復 → ATK強化。両Hit回避でも消費と強化あり。反撃で倒れた本人は復活しない。発動後、次の攻撃から戦闘中のATK＋20%。使用ごとに20ポイント加算、累積上限なし。","hits":2},"highLow":{"id":"highLow","archiveId":"SKL-00123","name":"ハイロー","kind":"ultimate","effect":"highLow","modern075":true,"range":3,"description":"距離3以内の敵1体。外れはATK100%、大当たりはATK600%。専用特性2種を適用。 戦闘開始から自軍第3ターン終了まで＋25ポイント。捕獲・再出撃で期間をリセットしない。通常・支援・《ハイロー》で独立2回抽選。片方以上の成功で成立し、2回成功でも1回分。開幕3ターンの実効成功率75%、以降43.75%。大当たり600%／外れ100%の1撃に通常クリティカル倍率を重ねない。","hits":1,"randomDamage":true},"fateScale":{"id":"fateScale","archiveId":"SKL-00124","name":"運命の天秤","kind":"ultimate","effect":"fateScale","modern075":true,"range":3,"description":"距離3以内の敵1体を指定。次の自軍1行動終了まで、味方全員がその敵に行う通常・支援攻撃のみ確定クリティカル。倍率は200%、ロゼは250%。直接ダメージなし。クリティカルの重複なし。 DEB-00013。発動行動を除き、次の自軍1行動の支援を含む解決終了まで。移動や待機でも期限終了。守護時も元対象で判定。再付与は期限更新のみ。指定した敵1体への味方の通常・支援限定。ロゼ250%、他200%。必殺・反撃・他の敵は対象外。自然発生と重複なし。"},"jackpot":{"id":"jackpot","archiveId":"SKL-00125","name":"ジャックポット","kind":"ultimate","effect":"jackpot","modern075":true,"range":3,"description":"距離3以内の敵1体。チップを全消費し、消費直前の確率で最大3回抽選。成功ごとにATK200%→300%→500%で攻撃。初回失敗はATK100%で終了。2回目以降の失敗は追加攻撃なしで終了。 0枚でも使用可。発動確定時に消費前の率を固定して全消費。最大3回同率で抽選し、回避とは別判定。対象撃破で終了。必殺ではチップを獲得しない。初回失敗のみ100%、後続失敗は追加攻撃なし。3成功で合計1000%。","hits":1,"randomDamage":true}},...DIVINE_SKILLS,...{"scorchingBreath":{"id":"scorchingBreath","archiveId":"SKL-00112","name":"灼熱の息吹","kind":"ultimate","effect":"scorchingBreath","modern073":true,"description":"上下左右の1方向、盤端まで。直線上を予告し、次の自軍ターン開始時にそのマスにいる敵全員へ各ATK350%。 敵がいる方向を選択。予告マスと威力は発動時に固定し双方に表示。術者の移動・捕獲・時間停止・決着で中止。発射時に敵がいなくても消費分は戻らない。発射自体は行動を消費しない。","centerRange":1,"lineRange":10,"hits":1},"dive":{"id":"dive","archiveId":"SKL-00113","name":"急降下","kind":"ultimate","effect":"dive","modern073":true,"description":"距離3以内の空きマス。駒を飛び越えて着地し、着地点の周囲8マスの敵全員へ各ATK150%。 着地点の周囲に攻撃可能な敵が必要。足止め中は使えない。自力移動として扱い、待ち伏せは攻撃解決後。","centerRange":3,"square":true,"hits":1,"landing073":true},"ironTail":{"id":"ironTail","archiveId":"SKL-00114","name":"鉄尾","kind":"ultimate","effect":"ironTail","modern073":true,"description":"上下左右に隣接する敵1体。ATK250%。敵の真後ろが盤外または他の駒で塞がっていればATK450%。 術者から敵へ進んだ先の1マスを発動時に確認。敵味方どちらの駒も壁になる。移動・押し出しは発生しない。","range":1,"hits":1},"lightningChain":{"id":"lightningChain","archiveId":"SKL-00115","name":"雷鎖","kind":"ultimate","effect":"lightningChain","modern073":true,"description":"距離3以内の敵1体を起点。起点にATK250%。そこから上下左右につながる他の敵全員へ各ATK100%。 敵の連なりを発動時に固定。斜め・味方・空きマスでは途切れる。分岐しても元対象ごとに1回。起点を倒しても連鎖する。","range":3,"hits":1},"meteorSwarm":{"id":"meteorSwarm","archiveId":"SKL-00116","name":"流星群","kind":"ultimate","effect":"meteorSwarm","modern073":true,"description":"自身から距離3以内の敵。範囲内の敵から毎回1体を無作為に選び、ATK90%の攻撃を5回。 同じ敵の再選可。各回の生存・所属・対象可否を再確認し、候補なしで終了。1体なら最大計450%。プレビューや取消で乱数を進めない。","area":3,"hits":5},"inhalation":{"id":"inhalation","archiveId":"SKL-00117","name":"吸い込み","kind":"ultimate","effect":"inhalation","modern073":true,"description":"自身から上下左右の直線上、距離3以内。各方向で最も手前の敵を、自分の隣まで一斉に引き寄せる。最大4体。 各方向で最初の駒だけを見る。味方、王、踏ん張り持ち、既に隣接中の駒の奥には届かない。1体以上が移動可能なときだけ発動。ダメージなし。","area":3},"roar":{"id":"roar","archiveId":"SKL-00118","name":"咆哮","kind":"ultimate","effect":"roar","modern073":true,"description":"距離2以内の敵全員。次の自軍3ターンの間、対象の反撃・見切・待ち伏せを封じる。 対象を発動時に固定。通常攻撃・支援・回避そのものは止めない。重複は期限更新。捕獲・所属変更・戦闘終了で解除。","area":2},"wingBlessing":{"id":"wingBlessing","archiveId":"SKL-00119","name":"翼の祝福","kind":"ultimate","effect":"wingBlessing","modern073":true,"description":"自分を含む盤上の味方全員。次の自軍3ターンの間、味方が《飛行》を得る。 付与時の盤上のみ。既存の飛行は維持。着地・足止め・MOVは現行通り。再付与は期限更新。捕獲・所属変更・戦闘終了で解除。","area":10,"target":"ally","includeSelf":true},"resonance":{"id":"resonance","archiveId":"SKL-00120","name":"共鳴","kind":"ultimate","effect":"resonance","modern073":true,"description":"自身以外の味方1体と、その味方と同種族の味方全員。選んだ種族の味方全員の必殺ゲージを＋2。術者は含まない。 盤上のみ。選択した本人も含めて各1回。MAX5まで。増加できる味方が必要。余剰分は保管しない。","range":10,"target":"ally"},"homing":{"id":"homing","archiveId":"SKL-00121","name":"帰巣","kind":"ultimate","effect":"homing","modern073":true,"description":"自軍の王に上下左右で隣接する空きマス。距離を問わず指定マスへ移動し、敵軍2ターンの間、王へのダメージを肩代わり。 移動元は選択不可。足止め中は使用不可。王と隣接中だけ《護衛》と同じ処理。王の移動に追従しない。再隣接で残り時間内は再開。","centerRange":10,"landing073":true}},surpriseTest:{"id":"surpriseTest","archiveId":"SKL-00099","name":"抜き打ちテスト","kind":"ultimate","effect":"surpriseTest","modern072":true,"description":"ATK200%。対象の必殺ゲージが0の場合、ATK450%に上昇する。","range":3,"hits":1},belongingsCheck:{"id":"belongingsCheck","archiveId":"SKL-00100","name":"持ち物検査","kind":"ultimate","effect":"belongingsCheck","modern072":true,"description":"必殺ゲージを2減少させる。下限0。攻撃ダメージなし。","area":2},threePointer:{"id":"threePointer","archiveId":"SKL-00101","name":"スリーポイント","kind":"ultimate","effect":"threePointer","modern072":true,"description":"ATK150%の攻撃を3回行う。合計ATK450%。","range":3,"exactRange":3,"hits":3},groupPhoto:{"id":"groupPhoto","archiveId":"SKL-00102","name":"集合写真","kind":"ultimate","effect":"groupPhoto","modern072":true,"description":"ATK100%。範囲内の味方1体につき威力＋50%。自身も含む。最大ATK400%。","centerRange":3,"square":true,"hits":1},collectiveResponsibility:{"id":"collectiveResponsibility","archiveId":"SKL-00103","name":"連帯責任","kind":"ultimate","effect":"collectiveResponsibility","modern072":true,"description":"指定した敵1体にATK250%。さらに、対象と同じ種族の他の敵全員に、距離を問わずATK100%。","range":3,"hits":1},springCleaning:{"id":"springCleaning","archiveId":"SKL-00104","name":"大掃除","kind":"ultimate","effect":"springCleaning","modern072":true,"description":"ATK150%。HPダメージを与えた敵を自身から離れる方向へ最大2マス押し出す。王は押し出し対象外。","area":1,"hits":1},folkDance:{"id":"folkDance","archiveId":"SKL-00105","name":"フォークダンス","kind":"ultimate","effect":"folkDance","modern072":true,"description":"敵味方を問わず時計回りに90度移動させる。空きマスも含めて同時に移動する。自身の位置は変化しない。","area":1,"rotation":true},batonPass:{"id":"batonPass","archiveId":"SKL-00106","name":"バトンパス","kind":"ultimate","effect":"batonPass","modern072":true,"description":"対象の必殺ゲージをMAXにする。","range":1,"target":"ally"},schoolBroadcast:{"id":"schoolBroadcast","archiveId":"SKL-00107","name":"校内放送","kind":"ultimate","effect":"schoolBroadcast","modern072":true,"description":"次の自軍3ターンの間、支援攻撃時のRNG＋1。重複不可。","area":10,"target":"ally","includeSelf":true,"ownTurns":3},hallwayDiscipline:{"id":"hallwayDiscipline","archiveId":"SKL-00108","name":"廊下に立ってなさい！","kind":"ultimate","effect":"hallwayDiscipline","modern072":true,"description":"対象と同じ横列の左右どちらかの端にある空きマスへ強制移動させ、敵軍1ターンの間、足止めを付与する。移動先は使用者が選択。攻撃ダメージなし。","range":3,"targetNotKing":true,"rescue":true,"hallway":true},gatesOfYomi:{"id":"gatesOfYomi","archiveId":"SKL-00109","name":"黄泉の門","kind":"ultimate","effect":"gatesOfYomi","modern072":true,"description":"ATK200%で攻撃後、自軍の駒台の捕獲手駒1体につきATK50%で1回追撃。回数上限なし。捕獲手駒は消費しない。","range":4,"hits":1},terminalPrescription:{"id":"terminalPrescription","archiveId":"SKL-00110","name":"終末の処方","kind":"ultimate","effect":"terminalPrescription","modern072":true,"description":"ATK300%で攻撃。この攻撃で対象を撃破・捕獲した場合、その駒を撃破されたマスに最大HPで即座に自軍として再出撃させる。《蘇生処置》も適用。","range":3,"hits":1},soulGuidance:{"id":"soulGuidance","archiveId":"SKL-00111","name":"霊魂の導き","kind":"ultimate","effect":"soulGuidance","modern072":true,"description":"選んだ1体を自軍の駒台へ取り戻す。敵が再出撃済みの駒、生贄・合体などで消滅した駒は対象外。","range":10,"handRecall":true},houseNomination:{"id":"houseNomination","archiveId":"SKL-00092","name":"場内指名","kind":"ultimate","effect":"houseNomination","modern071":true,"description":"魅了＋3。敵軍3ターンの間、対象を挑発して自身を狙わせる。","range":3,"opposingTurns":3},accompaniedArrival:{"id":"accompaniedArrival","archiveId":"SKL-00093","name":"同伴出勤","kind":"ultimate","effect":"accompaniedArrival","modern071":true,"description":"自身が選んだ空きマスに移動し、選んだ味方を自身の移動元へ移動させる。","range":1,"target":"ally","targetNotKing":true,"rescue":true,"companionMove":true},seatChange:{"id":"seatChange","archiveId":"SKL-00094","name":"席替え","kind":"ultimate","effect":"seatChange","modern071":true,"description":"指定した敵2体の位置を交換する。","range":3,"pairEnemies":true,"targetNotKing":true},champagneTower:{"id":"champagneTower","archiveId":"SKL-00095","name":"シャンパンタワー","kind":"ultimate","effect":"champagneTower","modern071":true,"description":"1列目の1マスにATK300%、2列目の3マスにATK200%、3列目の5マスにATK100%。","centerRange":1,"lineRange":3,"fan":true,"hits":1},extension:{"id":"extension","archiveId":"SKL-00096","name":"ご延長","kind":"ultimate","effect":"extension","modern071":true,"description":"ATK200%で攻撃。次の自軍ターン開始時、対象が距離3以内に残っていれば再度ATK200%で自動攻撃。","range":3,"hits":1},champagneCall:{"id":"champagneCall","archiveId":"SKL-00097","name":"シャンパンコール","kind":"ultimate","effect":"champagneCall","modern071":true,description:"発動ターンを除く次の自軍3ターン、味方全員の支援倍率に一律＋50ポイント（200%・250%・300%…）。重複不可、再発動で期間更新。起点の通常攻撃は等倍、伝言ゲームは直後の支援1体にさらに＋50ポイント。","ownTurns":3},bill:{"id":"bill","archiveId":"SKL-00098","name":"お会計","kind":"ultimate","effect":"bill","modern071":true,"description":"ATK200%。盤上の敵全員の魅了を全消費し、1スタックにつき威力＋50%。最大ATK700%。《売れっ子》を含む消費前のATKで威力を計算してから魅了を消費。","range":3,"hits":1},thrownKiss:{"id":"thrownKiss","archiveId":"SKL-00073","name":"投げキッス","kind":"ultimate","effect":"thrownKiss","modern069":true,"description":"ATK150%。HPダメージを与えた場合、魅了＋3。","range":3,"hits":1},petalStorm:{"id":"petalStorm","archiveId":"SKL-00074","name":"花吹雪","kind":"ultimate","effect":"petalStorm","modern069":true,"description":"自身から斜め4方向の1・2マス目にいる敵全員に、ATK200%のダメージ。手前に駒がいても奥まで届く。","area":10,"hits":1},slipSlash:{"id":"slipSlash","archiveId":"SKL-00075","name":"すり抜け斬り","kind":"ultimate","effect":"slipSlash","modern069":true,"description":"ATK300%。敵の反対側の空きマスへ移動する。","range":1,"hits":1},threadShot:{"id":"threadShot","archiveId":"SKL-00076","name":"糸通し","kind":"ultimate","effect":"threadShot","modern069":true,"description":"ATK200%。途中にいる味方1体につき威力＋100%。","range":4,"hits":1},allTogether:{"id":"allTogether","archiveId":"SKL-00077","name":"せーのっ！","kind":"ultimate","effect":"allTogether","modern069":true,"description":"ATK150%。この攻撃に限り味方全員の支援射程＋1で支援攻撃が発生する。","range":3,"hits":1},shareGauge:{"id":"shareGauge","archiveId":"SKL-00078","name":"おすそわけ","kind":"ultimate","effect":"shareGauge","modern069":true,"description":"必殺ゲージ＋1。","area":1,"target":"ally"},protectiveCharm:{"id":"protectiveCharm","archiveId":"SKL-00079","name":"まもり札","kind":"ultimate","effect":"protectiveCharm","modern069":true,"description":"次に受ける攻撃ダメージを1HITだけ無効化する。重複不可。","range":3,"target":"ally","includeSelf":true},blind:{"id":"blind","archiveId":"SKL-00080","name":"目くらまし","kind":"ultimate","effect":"blind","modern069":true,"description":"敵軍3ターンの間、通常攻撃・支援攻撃のRNGを1にする。","range":3,"opposingTurns":3},fullCheer:{"id":"fullCheer","archiveId":"SKL-00081","name":"全力応援","kind":"ultimate","effect":"fullCheer","modern069":true,"description":"次に行う通常攻撃のダメージ＋100%。重複不可。","range":10,"target":"ally"},duel:{"id":"duel","archiveId":"SKL-00082","name":"一騎討ち","kind":"ultimate","effect":"duel","modern069":true,"description":"ATK200%。自分と対象の周囲8マスに両者以外の駒が存在しない場合、ATK500%。","range":1,"hits":1},flowerPath:{"id":"flowerPath","archiveId":"SKL-00083","name":"花道","kind":"ultimate","effect":"flowerPath","modern069":true,"description":"移動経路の左右に隣接する敵全員にATK150%。移動先を含み、出発地点を除く。","centerRange":3,"movePath":true,"hits":1},echoStrike:{"id":"echoStrike","archiveId":"SKL-00084","name":"残響","kind":"ultimate","effect":"echoStrike","modern069":true,"description":"各対象にATK250%。","area":3,"hits":1},fragranceSpread:{"id":"fragranceSpread","archiveId":"SKL-00085","name":"移り香","kind":"ultimate","effect":"fragranceSpread","modern069":true,"description":"対象が持つ毒・出血・魅了を、その敵の上下左右に隣接する敵全員に各最大3スタックずつ複製する。元の敵のスタックは維持。","range":3},madBloom:{"id":"madBloom","archiveId":"SKL-00086","name":"狂い咲き","kind":"ultimate","effect":"madBloom","modern069":true,"description":"ATK150%。対象の毒・出血・魅了の合計1スタックにつき威力＋50%。最大ATK500%。","range":3,"hits":1},switcheroo:{"id":"switcheroo","archiveId":"SKL-00087","name":"すり替え","kind":"ultimate","effect":"switcheroo","modern069":true,"description":"対象と自身の位置を交換する。","range":3,"targetNotKing":true},encirclement:{"id":"encirclement","archiveId":"SKL-00088","name":"包囲令","kind":"ultimate","effect":"encirclement","modern069":true,"description":"次の自軍3ターンの間、対象に対する味方全員の支援攻撃ダメージ＋50%。重複不可。","range":4,"ownTurns":3},cheers:{"id":"cheers","archiveId":"SKL-00089","name":"乾杯","kind":"ultimate","effect":"cheers","modern069":true,"description":"必殺ゲージを2にする。","area":10,"target":"ally"},flowerHaze:{"id":"flowerHaze","archiveId":"SKL-00090","name":"花霞","kind":"ultimate","effect":"flowerHaze","modern069":true,"description":"敵軍3ターンの間、回避率＋30%。重複不可。","area":2,"target":"ally","includeSelf":true,"opposingTurns":3},curtainCall:{"id":"curtainCall","archiveId":"SKL-00091","name":"幕引き","kind":"ultimate","effect":"curtainCall","modern069":true,"description":"ATK200%。対象が直前の敵軍ターンに行動した駒ならATK400%。","range":3,"hits":1},pincer:{"id":"pincer","archiveId":"SKL-00055","name":"挟撃","kind":"ultimate","effect":"pincer","modern068":true,"description":"ATK200%。対象を挟んで自分の反対側に味方がいればATK400%。","range":1,"hits":1},sweep:{"id":"sweep","archiveId":"SKL-00056","name":"薙ぎ払い","kind":"ultimate","effect":"sweep","modern068":true,"description":"正面1マスとその左右各1マスにいる敵へ各ATK150%。","centerRange":1,"lineRange":1,"sweep":true,"hits":1},flyingKick:{"id":"flyingKick","archiveId":"SKL-00057","name":"飛び蹴り","kind":"ultimate","effect":"flyingKick","modern068":true,"description":"間の空きマスへ移動してATK250%で攻撃。","range":2,"hits":1},ricochet:{"id":"ricochet","archiveId":"SKL-00058","name":"跳弾","kind":"ultimate","effect":"ricochet","modern068":true,"description":"1体目にATK200%。そこから距離2以内の別の敵へ150%、さらに距離2以内の別の敵へ100%。","range":3,"hits":1},pursuit:{"id":"pursuit","archiveId":"SKL-00059","name":"追い討ち","kind":"ultimate","effect":"pursuit","modern068":true,"description":"ATK150%。対象の残りHPが50%以下ならATK350%。","range":2,"hits":1},grandBloom:{"id":"grandBloom","archiveId":"SKL-00060","name":"大輪","kind":"ultimate","effect":"grandBloom","modern068":true,"description":"指定した中心を除く周囲8マスの敵へ各ATK200%。","centerRange":3,"square":true,"ring":true,"hits":1},recklessStrike:{"id":"recklessStrike","archiveId":"SKL-00061","name":"捨て身","kind":"ultimate","effect":"recklessStrike","modern068":true,"description":"ATK500%。発動後、自分の最大HPの20%を消費。消費によるHP低下は最低1まで。","range":1,"hits":1},pull:{"id":"pull","archiveId":"SKL-00062","name":"引き寄せ","kind":"ultimate","effect":"pull","modern068":true,"description":"ATK100%。自身の隣まで引き寄せる。王は移動対象外。","range":3,"hits":1},intimidate:{"id":"intimidate","archiveId":"SKL-00063","name":"威嚇","kind":"ultimate","effect":"intimidate","modern068":true,"description":"敵軍3ターンの間、ATKを50%低下させる。","range":3,"opposingTurns":3},seal:{"id":"seal","archiveId":"SKL-00064","name":"封印","kind":"ultimate","effect":"seal","modern068":true,"description":"敵軍3ターンの間、必殺技を使用禁止にする。","range":3,"opposingTurns":3},smokescreen:{"id":"smokescreen","archiveId":"SKL-00065","name":"煙幕","kind":"ultimate","effect":"smokescreen","modern068":true,"description":"敵軍3ターンの間、支援攻撃に参加できなくする。","area":2,"square":true,"opposingTurns":3},rescue:{"id":"rescue","archiveId":"SKL-00066","name":"救出","kind":"ultimate","effect":"rescue","modern068":true,"description":"自身に隣接する空きマスへ移動させる。","range":3,"target":"ally","rescue":true},refreshment:{"id":"refreshment","archiveId":"SKL-00067","name":"差し入れ","kind":"ultimate","effect":"refreshment","modern068":true,"description":"必殺ゲージを2増加させる。","range":10,"target":"ally"},purify:{"id":"purify","archiveId":"SKL-00068","name":"浄化","kind":"ultimate","effect":"purify","modern068":true,"description":"毒・出血・魅了・足止めを全解除する。","range":3,"target":"ally","includeSelf":true},tailwind:{"id":"tailwind","archiveId":"SKL-00069","name":"追い風","kind":"ultimate","effect":"tailwind","modern068":true,"description":"次の自軍3ターンの間、MOV＋1。","area":10,"target":"ally","allAllies":true,"includeSelf":true},doomsdaySelection:{"id":"doomsdaySelection","archiveId":"SKL-00070","name":"終末の選別","kind":"ultimate","effect":"doomsdaySelection","modern068":true,"description":"距離3以内の敵1体にATK300%のダメージ。HPダメージを与えた場合、被弾によるゲージ加算後に対象の必殺ゲージを0にする。終刻を適用。対象ゲージ0〜5の順に300／360／420／480／540／600%。","range":3,"hits":1},sandsOfStasis:{"id":"sandsOfStasis","archiveId":"SKL-00071","name":"砂の停滞","kind":"ultimate","effect":"sandsOfStasis","modern068":true,"description":"距離3以内の敵1体の時間を停止する。敵軍2ターンの間、移動・通常攻撃・必殺・支援・反撃・見切を封じる。王は対象外。","range":3,"opposingTurns":2,"targetNotKing":true},rewindTime:{"id":"rewindTime","archiveId":"SKL-00072","name":"時の巻き戻し","kind":"ultimate","effect":"rewindTime","modern068":true,"description":"距離を問わず自身を含む盤上の味方1体が、直前の敵軍ターン中に失ったHPを全て回復。毒・出血・魅了・足止めを解除する。撃破済みの味方は対象外。","range":10,"target":"ally","includeSelf":true},counterStart:{id:'counterStart',kind:'ultimate',archiveId:'SKL-00054',name:'反撃開始',effect:'counterStart',opposingTurns:3,description:'敵軍3完了ターン、自身距離3以内の攻撃者から他の味方へのダメージ50%を肩代わり（全量守護優先）。分配後に各自の回避・軽減。直接／肩代わりの実HP減少Hitごと、距離3以内の実攻撃者へ独立30%で実効ATK300%反撃。通常射程1とは別。ゲージ5・1行動。'},poisonSpores:{id:'poisonSpores',kind:'ultimate',archiveId:'SKL-00053',name:'毒胞子',effect:'globalStrike',area:2,square:true,hits:1,damageMultiplier:1,poisonStacks:1,description:'自分の周囲8マス（斜め含む）の全合法敵へ発動時ATK100%各1Hit。実HPが減った生存実受け手に毒＋1。通常射程2とは別。ゲージ5・1行動、支援・二刀追加なし。'},imperialOrder:{"id":"imperialOrder","kind":"ultimate","archiveId":"SKL-00046","name":"帝王の号令","effect":"imperialOrder","area":10,"allAllies":true,"target":"ally","description":"自身以外の盤上生存味方全員（王含む）へATK＋10%。戦闘中加算累積・無上限、後出撃には遡及しない。術者離脱でも維持、受け手の捕獲／所属変更／離脱／終戦で解除。ゲージ5・1行動。"},boardControl:{"id":"boardControl","kind":"ultimate","archiveId":"SKL-00047","name":"盤上掌握","effect":"boardControl","pairAllies":true,"target":"ally","description":"距離無制限の盤上生存味方2体（王・自身も可）の位置を同時交換。交換した2体は次の敵軍1完了ターン中、状態ダメージ・反射も含めHPダメージ無効。非攻撃、状態付与・期限進行は維持。足止め中の術者自身の交換のみ不可。2体選択後の発動確定でゲージ5・1行動。"},lightningFlash:{"id":"lightningFlash","kind":"ultimate","archiveId":"SKL-00048","name":"電光石火","effect":"damage","range":3,"hits":2,"damageMultiplier":1.5,"description":"距離3以内の合法敵単体へ発動時実効ATK150%×2Hit。支援・二刀追加なし。既存挑発／注目・守護・回避・軽減・反応・停止条件を共用。ゲージ5・1行動。"},charmSong:{"id":"charmSong","kind":"ultimate","archiveId":"SKL-00045","name":"魔性の歌姫","effect":"charmSong","area":3,"description":"距離3以内の生存敵盤上全員へ魅了＋2。非攻撃、上限10・期限更新。ゲージ5・1行動。"},ancestralRite:{"id":"ancestralRite","kind":"ultimate","archiveId":"SKL-00049","name":"始祖たる所以","effect":"ancestralRite","range":10,"hits":1,"randomDamage":true,"description":"ゲージ5・1行動。距離不問の盤上敵または味方1体（自身・自軍KING・駒台・控え不可、敵KING可）。発動時実効ATK100%で初撃、毎Hitと割込後に続行可能なら独立70%で同じ元対象へ追撃、上限なし。回避・0でも継続抽選。各命中Hitは敵味方に出血＋2。追加支援・二刀なし。この必殺そのものの直接撃破だけ、実受け手の最大HPの15%（個体ごと切捨て）を自身の最大HPと現在HPへ同量加算し、固定加算込みATKの50%（個体ごと切捨て）を吸収。最低保証・端数持越しなし（この戦闘限り）。直接倒した非王は捕獲・奪還・獲得候補不可、永久所有は今探索中だけ出撃不可・次探索で復帰。敵の直接撃破は専用吸血も発動、味方撃破は吸収のみ。後から出血死では吸収／専用吸血／復帰禁止なし。反撃等の別攻撃は能力吸収・必殺の復帰禁止のみ対象外、敵直接撃破の専用吸血は維持。ランダム連撃で撃破・吸収は保証されない。"},bloodBlossom:{"id":"bloodBlossom","kind":"ultimate","archiveId":"SKL-00050","name":"血華乱舞","effect":"damage","range":1,"hits":3,"damageMultiplier":1,"bleedStacks":2,"description":"射程1の合法敵単体へATK100%×3Hit。実HP減少Hitごと、生存実受け手へ技固有出血＋2。裂傷・吸血の追加なし。ゲージ5・1行動。 発動の全出血付与後に1回、生存盤上の敵味方出血合計Sのceil(S/20)だけ本人を回復（最大HPまで）。出血消費なし、反射・反撃で追加回復しない。"},crimsonMist:{"id":"crimsonMist","kind":"ultimate","archiveId":"SKL-00051","name":"紅霧","effect":"thunder","centerRange":4,"hits":1,"damageMultiplier":1.5,"bleedStacks":3,"description":"距離4以内の中心十字5マスの合法敵へ発動時ATK150%各1Hit。実HP減少した生存実受け手へ技固有出血＋3。裂傷・吸血の追加なし。ゲージ5・1行動。 発動の全出血付与後に1回、生存盤上の敵味方出血合計Sのceil(S/20)だけ本人を回復（最大HPまで）。出血消費なし、反射・反撃で追加回復しない。"},bloodMirror:{"id":"bloodMirror","kind":"ultimate","archiveId":"SKL-00052","name":"血漿の鏡","effect":"bloodMirror","allEnemies":true,"nonAttack":true,"opposingTurns":3,"description":"距離無制限の盤上生存敵全員（王を含む）へ出血＋2・付与分ごとに7回。敵軍3完了ターン、自身が攻撃でHP減少し生存したHitでfloor(実HP減少×実攻撃者の出血÷10)を反射。反射は防御・反応不可、通常反撃より先。ゲージ5・1行動。 発動の全出血付与後に1回、生存盤上の敵味方出血合計Sのceil(S/20)だけ本人を回復（最大HPまで）。出血消費なし、反射・反撃で追加回復しない。"},ironCleave:{"id":"ironCleave","kind":"ultimate","archiveId":"SKL-00039","name":"斬鉄剣","effect":"damage","range":1,"hits":1,"damageMultiplier":2.5,"instantKillChance":0.1,"description":"距離1の敵単体へ発動時ATK250%×1Hit。命中後に生存敵非王の実受け手へ独立10%即死。命中0ダメージ可、回避・王・通常撃破済み除外。"},psychokinesis:{"id":"psychokinesis","kind":"ultimate","archiveId":"SKL-00040","name":"サイコキネシス","effect":"push","range":3,"hits":1,"damageMultiplier":3,"pushToEdge":true,"description":"距離3の敵単体へ発動時ATK300%×1Hit。元対象に実HP減少があり生存敵対なら盤端／他駒手前まで押出。距離差の大きい軸、同距離は論理横軸。衝突ダメージなし。"},blessing:{"id":"blessing","kind":"ultimate","archiveId":"SKL-00041","name":"祝福","effect":"divineBlessing","range":10,"target":"ally","description":"自身以外の生存盤上味方1体、距離無制限。戦闘中ATK＋20%加算、重複可能（BUF-00007）。回復なし、撃破・捕獲・戦闘終了で解除。"},roaringRiff:{"id":"roaringRiff","kind":"ultimate","archiveId":"SKL-00042","name":"轟音リフ","effect":"thunder","centerRange":3,"hits":1,"damageMultiplier":2,"description":"距離3以内の指定中心（空きマス可）から十字5マスの合法敵へ発動時ATK200%×1Hitずつ。味方巻込なし。"},distortion:{"id":"distortion","kind":"ultimate","archiveId":"SKL-00043","name":"ディストーション","effect":"frost","area":4,"hits":1,"damageMultiplier":1,"description":"自身から距離4以内の合法敵全員へ発動時ATK100%×1Hit。実HP減少した生存実受け手を2被付与陣営完了ターン足止め。既存の長い期限は短縮しない。"},improvisation:{"id":"improvisation","kind":"ultimate","archiveId":"SKL-00044","name":"インプロヴィゼーション","effect":"globalStrike","area":10,"allEnemies":true,"hits":1,"randomDamage":true,"description":"距離無制限の合法敵全員へ各1Hit。対象ごと独立に整数0〜300%を均等抽選（1%刻み）。0%は0ダメージ、正倍率は通常の最低1。発動時ATK固定、安定ID順。発動まで各対象の倍率は未確定。"},nectarBlossom:{"archiveId":"SKL-00035","name":"百花毒蜜","effect":"damage","range":1,"hits":1,"damageMultiplier":3,"poisonStacks":3,"description":"射程1合法敵単体へ発動時実効ATK300%×1Hit＋実HP減少生存実受け手に毒3。ゲージ5／1行動、必殺に猛毒・二刀・支援追加なし。","id":"nectarBlossom","kind":"ultimate"},poisonedChalice:{"archiveId":"SKL-00036","name":"毒杯聖女","effect":"globalStrike","area":10,"allEnemies":true,"targetStatus":"poison","hits":1,"damageMultiplier":1.5,"poisonStacks":2,"description":"距離無制限の被毒状態の合法敵盤上全員へ発動時実効ATK150%各1Hit＋実HP減少生存実受け手に毒2。ゲージ5／1行動、再充填可・支援二刀なし。","id":"poisonedChalice","kind":"ultimate"},venomSerpent:{"archiveId":"SKL-00037","name":"毒蛇王","effect":"globalStrike","area":3,"hits":1,"damageMultiplier":1,"poisonStacks":2,"description":"自身からマンハッタン距離3の全合法敵盤上へ発動時実効ATK100%各1Hit＋実HP減少生存実受け手に毒2。ゲージ5／1行動・支援二刀なし。","id":"venomSerpent","kind":"ultimate"},soloStage:{"archiveId":"SKL-00038","name":"独擅場","effect":"globalStrike","area":10,"allEnemies":true,"targetStatus":"charm","hits":1,"damageMultiplier":2,"attentionPerKill":true,"description":"距離無制限の魅了状態の合法敵盤上全員へ発動時実効ATK200%固定各1Hit。魅了消費なし、全Hit後に生存同陣営かつ戦闘継続なら実撃破敵数だけ注目＋1。ゲージ5／1行動・支援二刀なし。","id":"soloStage","kind":"ultimate"},necromancy:{"archiveId":"SKL-00032","name":"高位死霊魔法","effect":"damage","range":5,"hits":1,"damageMultiplier":3.5,"description":"距離5の合法敵単体へ発動時実効ATK350%×1Hit。ゲージ5・1行動、再充填可。共通防護・回避・反応、支援・二刀追加なし。","id":"necromancy","kind":"ultimate"},absoluteZero:{"archiveId":"SKL-00033","name":"絶対零度","effect":"frost","area":3,"hits":1,"damageMultiplier":2,"description":"自身からマンハッタン距離3の全合法敵へ発動時実効ATK200%各1Hit。実HPが減った生存実受け手に足止め（相手完了2ターン）、既存の長い期限は維持。ゲージ5・1行動、支援・二刀追加なし。","id":"absoluteZero","kind":"ultimate"},magicCannon:{"archiveId":"SKL-00034","name":"魔導砲","effect":"lineStrike","centerRange":1,"lineRange":4,"hits":1,"damageMultiplier":2,"description":"上下左右の一方向を選択し、隣接マスから直線4マスの全合法敵へ発動時実効ATK200%各1Hit。駒を貫通・味方対象外、方向→範囲確認→確定。ゲージ5・1行動、支援・二刀追加なし。","id":"magicCannon","kind":"ultimate"},dragonFlame:{"archiveId": "SKL-00023", "name": "竜炎", "effect": "thunder", "centerRange": 3, "square": true, "hits": 1, "damageMultiplier": 2, "description": "距離3以内の指定中心3×3の合法敵へ200%各1Hit。空き中心可、盤外除外、最大到達5。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。", "id": "dragonFlame", "kind": "ultimate"},fireball:{"archiveId": "SKL-00024", "name": "火球", "effect": "damage", "range": 4, "hits": 1, "damageMultiplier": 3, "description": "距離4の合法敵単体へ300%×1Hit。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。", "id": "fireball", "kind": "ultimate"},snipe:{"archiveId": "SKL-00025", "name": "狙撃", "effect": "damage", "range": 5, "hits": 1, "damageMultiplier": 2.5, "description": "距離5の合法敵単体へ250%×1Hit。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。", "id": "snipe", "kind": "ultimate"},companionship:{"archiveId": "SKL-00026", "name": "仲良し", "effect": "damage", "range": 1, "hits": 2, "damageMultiplier": 4.3, "description": "距離1の合法敵単体へ430%×2Hit。各Hit切捨て、二刀の追加Hitなし。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。", "id": "companionship", "kind": "ultimate"},maternalBlessing:{"archiveId": "SKL-00029", "name": "母神の加護", "effect": "maternalBlessing", "counterAllies": true, "opposingTurns": 3, "description": "発動時の盤上生存同陣営反撃持ち全員（自身含む）へ反撃ダメージ200%。敵軍完了3ターン、後出撃対象外、再付与は期限更新。回復なし。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。", "id": "maternalBlessing", "kind": "ultimate"},earthShatter:{"archiveId": "SKL-00030", "name": "大地粉砕", "effect": "globalStrike", "area": 1, "square": true, "hits": 1, "damageMultiplier": 2, "description": "自身周囲8マスの合法敵へ200%各1Hit。斜め・王を含む、味方対象外。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。", "id": "earthShatter", "kind": "ultimate"},cherryBlossom:{"archiveId": "SKL-00031", "name": "桜花旋風", "effect": "damage", "range": 3, "hits": 2, "damageMultiplier": 2, "description": "距離3の合法敵単体へ200%×2Hit。 ゲージ5・1行動、再充填可。支援・二刀追加なし、通常の挑発・守護・回避・軽減・反応を共用。", "id": "cherryBlossom", "kind": "ultimate"},massVolley:{id:"massVolley",archiveId:"SKL-00027",name:"一世掃射",kind:"ultimate",effect:"globalStrike",area:10,allEnemies:true,hits:1,damageMultiplier:.5,description:"距離無制限、合法な敵盤上全体へ実効ATK50%各1Hit。挑発・守護・回避・軽減・反応有効、味方/駒台・支援・二刀なし。ゲージ5。"},mistDissolution:{id:"mistDissolution",archiveId:"SKL-00028",name:"雲散霧消",kind:"ultimate",effect:"mistStrike",range:5,hits:1,damageMultiplier:2.5,description:"距離5の合法敵単体へ250%×1Hit・暗殺適用。攻撃後も生存同陣営・戦闘継続なら次の相手1ターンだけ全Hit確定回避。明鏡消費なしで射程内見切、反応から見切連鎖なし。ゲージ5。"},thunderstrike:{id:'thunderstrike',archiveId:'SKL-00015',name:'雷撃',kind:'ultimate',effect:'thunder',centerRange:3,hits:1,damageMultiplier:2,description:'距離3以内の中心（空き可）と上下左右の十字5マス。合法敵のみ実効ATK200%×各1Hit、味方・支援・二刀なし。挑発制約・守護・回避・軽減・反撃は有効。合法敵を含む中心のみ選択、ゲージ5・1行動。'},shuriken:{id:'shuriken',archiveId:'SKL-00016',name:'手裏剣',kind:'ultimate',effect:'damage',range:4,hits:1,damageMultiplier:2.5,description:'距離4以内の合法敵単体へ実効ATK250%×1Hit。挑発・守護・回避・軽減・反撃は共通。味方・支援・二刀なし。ゲージ5・1行動、再充填で再使用可。'},fortress:{id:'fortress',archiveId:'SKL-00014',name:'堅牢',kind:'ultimate',effect:'fortress',opposingTurns:3,description:'敵軍3ターン（3回の行動完了）まで被ダメージ50%追加軽減。鉄壁と加算70%、軽減上限100%。重複は加算せず期限更新、撃破・捕獲・消滅・所属変更・戦闘終了で解除。ゲージ5・1行動、再充填で再使用可。'},"absoluteGuard":{"id":"absoluteGuard","name":"絶対守護","kind":"ultimate","effect":"absoluteGuard","opposingTurns":3,"description":"敵軍3ターン終了まで、距離不問で味方の攻撃ダメージを肩代わり。王も対象。自身への攻撃は対象外。 必殺ゲージ5を消費。再充填で再使用可。"},"mightyBlow":{"id":"mightyBlow","name":"豪腕","kind":"ultimate","range":1,"hits":1,"damageMultiplier":2,"effect":"push","description":"隣接敵に実効ATK200%の1Hit。元対象へ実ダメージを与え、生存時のみ攻撃方向へ最大2マス押出。支援・衝突ダメージなし。 必殺ゲージ5を消費。再充填で再使用可。"},"taunt":{"id":"taunt","archiveId":"SKL-00006","name":"挑発","kind":"ultimate","area":2,"effect":"taunt","opposingTurns":3,"description":"発動時に距離2以内の全敵を敵軍3完了ターン挑発。直接攻撃・攻撃必殺は挑発者のみ、他味方への支援Hitも肩代わり（絶対守護優先）。移動・非攻撃技・反撃は制限しない。ゲージ5・1行動、再充填で再使用可。"},"positionSwap":{"id":"positionSwap","name":"位置交換","kind":"ultimate","range":3,"target":"ally","effect":"swap","description":"距離3以内の味方1体と位置交換。王も可、経路無視。自身が足止め中は発動不可。対象の足止めは交換を妨げない。支援なし。 必殺ゲージ5を消費。再充填で再使用可。"},"immobilize":{"id":"immobilize","name":"足止め","kind":"ultimate","range":3,"effect":"immobilize","opposingTurns":3,"description":"距離3以内の敵1体を敵軍3ターン終了まで足止め。自力移動・自発的な位置交換だけ禁止。攻撃・技・支援・外部からの強制移動は可能。重複は時間更新。 必殺ゲージ5を消費。再充填で再使用可。"},"escort":{"id":"escort","name":"護衛","kind":"ultimate","range":1,"target":"ally","effect":"escort","opposingTurns":3,"description":"隣接味方1体への攻撃を敵軍3ターン終了まで肩代わり。離れると一時停止し、再隣接で再開。王も可。支援なし。 必殺ゲージ5を消費。再充填で再使用可。"},"unyieldingStance":{"id":"unyieldingStance","name":"仁王立ち","kind":"ultimate","effect":"unyieldingStance","opposingTurns":3,"description":"敵軍3ターン終了まで守護の石壁の範囲を距離1から2へ拡張。終了後は距離1。 必殺ゲージ5を消費。再充填で再使用可。"},"merge":{"id":"merge","name":"合体","kind":"unique","ct":0,"range":1,"effect":"merge","target":"ally","targetType":"slime","description":"隣接する味方スライムへ自身の最大HP・現在HP・外部強化を除くATKを加算し、使用者は戦闘中消滅。CTなし。次戦闘に本来のHP残量で復帰。","deprecated":true},"royalAspiration":{"id":"royalAspiration","name":"王への憧れ","kind":"ultimate","range":1,"effect":"merge","target":"ally","targetType":"king","description":"隣接する味方の王へ自身の最大HP・現在HP・外部強化を除くATKを加算し、使用者は戦闘中消滅。 必殺ゲージ5を消費。再充填で再使用可。"},"ironWall":{"id":"ironWall","name":"鉄壁","kind":"unique","ct":6,"duration":2,"damageReduction":0.5,"description":"被ダメージ50%軽減。発動を含む2自軍ターン、CT6。重装甲と加算し最大100%軽減。","deprecated":true},"indomitableStrike":{"id":"indomitableStrike","name":"不屈の一撃","kind":"ultimate","range":1,"hits":1,"effect":"missingHp","requiresMissingHp":true,"description":"最大HP－現在HPの1Hit、射程1、支援なし。負傷時のみ回避・軽減・身代わり可能。 必殺ゲージ5を消費。再充填で再使用可。"},"absoluteDomain":{"id":"absoluteDomain","name":"絶対領域展開","kind":"unique","ct":5,"duration":2,"hits":2,"attackHits":2,"description":"自己強化。発動ターンを含む2自軍ターン、通常攻撃・支援・カウンターが2Hit。CT5。","deprecated":true},"absoluteRelease":{"id":"absoluteRelease","name":"絶対領域解放","kind":"ultimate","effect":"release","area":2,"hits":1,"damageMultiplier":3,"description":"ゲージ5と明鏡の全量（0可）を消費。距離1〜2の合法な敵全員へ実効ATK300%×1Hit。挑発中は挑発者のみ。支援・二刀・直接Hitの明鏡蓄積なし。"},"heavyStrike":{"id":"heavyStrike","name":"強撃","kind":"ultimate","effect":"damage","rangeFromUnit":true,"hits":1,"damageMultiplier":2,"description":"自身のRNG以内の敵1体へ実効ATK200%×1Hit。ゲージ5、支援・二刀なし。"}}).map(([id,entry])=>[id,Object.freeze(entry)])));
const oldLoadouts = Object.freeze(Object.fromEntries(Object.entries({"minaria":"lifeTide","nereis":"deepPressure","luluka":"tritonJourney","waxSealGatekeeper":"gateRejection","chippedHornBrawler":"sweetDeal","cageJailer":"dreamInvitation","blackWingTaxCollector":"debtCollection","moltenSiegeDemon":"gateRejection","fallenStandardBearer":"demonDecree","copperDuelist":"sweetDeal","mirrorPrisonWarden":"debtCollection","ashWingExecutioner":"gateRejection","thronelessDemonKing":"demonDecree","maskedBroker":"soulExchange","coinEater":"debtCollection","hourglassScrivener":"demonDecree","roseContractDemon":"sweetDeal","equivalentArchduke":"soulExchange","candelabrumLilith":"soulExchange","twilightLilith":"dreamInvitation","waterMirrorLilith":"dreamWalk","frozenMoonLilith":"dreamEnd","eternalNightLilith":"nightCurtain","dreamPerfumer":"midnightKiss","moonWindowDiva":"nightCurtain","dreamInnServer":"dreamInvitation","scarletDancer":"dreamWalk","blackRoseMaid":"midnightKiss","pearlDiviner":"midnightKiss","thornRingmaster":"nightCurtain","dreamPathThief":"dreamWalk","amberPerfumer":"dreamEnd","nightmareBride":"dreamEnd","youngTatsuya":"youngTatsuya","luciana":"highLow","rose":"fateScale","milly":"jackpot","shellHatchling":"dive","copperScaleDrake":"ironTail","sailWingDragon":"wingBlessing","whistleDragon":"resonance","cliffClawDragon":"inhalation","dragonGatekeeper":"homing","thunderHornWyvern":"lightningChain","frostCrownDragon":"roar","meteoricIronDragon":"meteorSwarm","crimsonAncientDragon":"scorchingBreath","cloudWhelp":"wingBlessing","bellDragon":"resonance","waterfallAzureDragon":"dive","millstoneDragon":"ironTail","whirlpoolDragon":"inhalation","oniMaskDragon":"roar","goldenRingDragon":"homing","sakuraDragonPrincess":"meteorSwarm","sunWheelDragon":"scorchingBreath","heavenDrumThunderDragon":"lightningChain","glassWingDragon":"wingBlessing","magnetiteDragon":"inhalation","crystalTailDragon":"ironTail","starReadingDragonkin":"resonance","moltedDragon":"homing","boringDragon":"scorchingBreath","twinMirrorDragon":"lightningChain","eclipseDragon":"dive","deepSeaLanternDragon":"roar","starDevourerDragon":"meteorSwarm",lateGirl:"flyingKick",sleepyGirl:"batonPass",homeClubMember:"rescue",chatterGirl:"allTogether",umbrellaGirl:"protectiveCharm",failingStudent:"seatChange",afterSchoolGal:"groupPhoto",windowHonorStudent:"surpriseTest",sukeban:"collectiveResponsibility",classPresident:"belongingsCheck",tableTennisPlayer:"ricochet",sportsManager:"refreshment",rhythmicGymnast:"folkDance",volleyballPlayer:"mightyBlow",relayRunner:"batonPass",tennisPlayer:"snipe",cheerClubMember:"fullCheer",kendoClubMember:"duel",basketballAce:"threePointer",substituteKeeper:"springCleaning",gardeningClubMember:"immobilize",artClubMember:"blind",photoClubMember:"groupPhoto",broadcastCommittee:"schoolBroadcast",cleaningCommittee:"springCleaning",dramaClubMember:"hallwayDiscipline",disciplineCommittee:"belongingsCheck",quizClubMember:"surpriseTest",windBandMember:"schoolBroadcast",studentCouncilMember:"collectiveResponsibility",nephilia:"gatesOfYomi",meldy:"terminalPrescription",wraithSayo:"soulGuidance",abyssHimari:"cheers",abyssKoharu:"extension",abyssRino:"champagneTower",abyssYumi:"accompaniedArrival",abyssMiku:"seatChange",abyssMadoka:"champagneCall",abyssYui:"extension",abyssHina:"encirclement",abyssTsumugi:"accompaniedArrival",abyssKanon:"champagneCall",abyssRuka:"champagneTower",abyssAnna:"houseNomination",abyssRena:"accompaniedArrival",abyssEma:"seatChange",abyssBeni:"champagneTower",abyssNatsu:"accompaniedArrival",abyssJuri:"extension",abyssKaren:"extension",abyssSara:"houseNomination",abyssTsubaki:"champagneTower",abyssShizuku:"fragranceSpread",abyssMari:"thrownKiss",abyssIto:"seatChange",abyssHonoka:"bill",abyssRan:"houseNomination",abyssMio:"madBloom",abyssSae:"champagneCall",abyssKaguraShion:"fragranceSpread",abyssYukino:"bill",abyssReika:"bill",springFlowerSeller:"petalStorm",seamstress:"threadShot",clogCourier:"flyingKick",pastryGirl:"shareGauge",ferryGirl:"positionSwap",tavernGirl:"thrownKiss",bellGirl:"allTogether",glassGirl:"blind",flagGirl:"fullCheer",cauldronCook:"sweep",shieldPage:"protectiveCharm",starChartApprentice:"fullCheer",lanternScout:"blind",noviceSwordDancer:"slipSlash",treasureAppraiser:"seal",trumpetApprentice:"allTogether",meteorArcher:"threadShot",tinyHammerHero:"mightyBlow",balloonExplorer:"rescue",whiteWingWarder:"protectiveCharm",moonRabbitGirl:"slipSlash",cloudSheepGirl:"shareGauge",nutSquirrelGirl:"ricochet",pearlMermaid:"thrownKiss",windChimeFoxGirl:"protectiveCharm",hatterCatGirl:"blind",flowerCrownElf:"petalStorm",sandSeaWolfGirl:"allTogether",stardustDevil:"thrownKiss",amberHornDragonGirl:"slipSlash",courtMaid:"rescue",rosePerfumer:"fragranceSpread",winemaker:"cheers",femaleCaptain:"pull",whiteGloveButler:"curtainCall",tavernDiva:"fullCheer",silverKnight:"duel",redRoseLady:"madBloom",palaceMage:"echoStrike",maskedPhantomThief:"switcheroo",teahouseOwner:"cheers",scarletParasolArtist:"flowerHaze",biwaPlayer:"echoStrike",blackHairedSwordswoman:"duel",jadeApothecary:"fragranceSpread",foreignDancer:"flowerPath",snowCamelliaMaiden:"flowerHaze",hundredFlowerCourtesan:"fragranceSpread",goldenFanStrategist:"encirclement",crimsonWarlord:"duel",whiteSnakeBeauty:"madBloom",blackPantherWarrior:"flowerPath",butterflyFairy:"flowerHaze",coralMermaid:"pull",darkElfBeauty:"curtainCall",whiteWolfHunter:"encirclement",moonlightVampire:"madBloom",fallenAngelDiva:"echoStrike",nineTailedFox:"switcheroo",azureDragonPrincess:"flowerPath",sparrow:"positionSwap",tanuki:"taunt",flyingSquirrel:"flyingKick",firefly:"blessing",pillBug:"fortress",katydid:"immobilize",sikaDeer:"recklessStrike",kingfisher:"pursuit",rhinocerosBeetle:"mightyBlow",stagBeetle:"pincer",takoyakiVendor:"ricochet",goldfishGirl:"pull",ramuneVendor:"refreshment",maskVendor:"seal",cottonCandyVendor:"smokescreen",hyottoko:"taunt",fireworksMaker:"grandBloom",mikoshiBearer:"sweep",taikoDrummer:"thunderstrike",kaguraMaiden:"purify",lanternBoy:"fireball",ghostSandals:"pincer",karakasa:"escort",candyApple:"recklessStrike",pinwheelSpirit:"tailwind",origamiCrane:"rescue",daruma:"indomitableStrike",manekiNeko:"rescue",lionDancer:"intimidate",goldfishDragon:"dragonFlame",chronoa:"doomsdaySelection",bastet:"sandsOfStasis",estelle:"rewindTime",chick:"taunt",squirrel:"snipe",hedgehog:"fortress",mole:"positionSwap",duck:"immobilize",piglet:"heavyStrike",hen:"unyieldingStance",boar:"mightyBlow",alpaca:"snipe",kangaroo:"heavyStrike",bakersDaughter:"blessing",woodcutter:"mightyBlow",fisher:"immobilize",laundryGirl:"positionSwap",postman:"positionSwap",drunkard:"taunt",blacksmith:"mightyBlow",innkeeper:"blessing",bard:"blessing",dancer:"immobilize",candleBoy:"fireball",jarFrog:"fortress",cottonCloud:"thunderstrike",walkingCactus:"snipe",ghostBroom:"immobilize",pebble:"fortress",gemHermitCrab:"escort",balloonFish:"taunt",clockworkBeetle:"heavyStrike",spellbook:"fireball",celestia:"absoluteGuard",mireia:"fortress",lynette:"counterStart",calicoCat:"immobilize",shibaDog:"heavyStrike",whiteRabbit:"positionSwap",bat:"snipe",farmer:"mightyBlow",villageGirl:"blessing",merchant:"positionSwap",willOWisp:"fireball",ghost:"immobilize",poisonMushroom:"poisonSpores",ogre:"mightyBlow",teito:"imperialOrder",rihito:"boardControl",sho:"lightningFlash",shogiClubMember:"immobilize",libraryCommittee:"blessing",ordinaryStudent:"indomitableStrike",judoClubMember:"mightyBlow",soccerClubMember:"heavyStrike",baseballClubMember:"snipe",mika:"charmSong",archeterna:"ancestralRite",lucia:"bloodBlossom",mirua:"crimsonMist",valeria:"bloodMirror",kobold:'heavyStrike',mandragora:'immobilize',metalSpider:'fortress',apprenticeSwordsman:'heavyStrike',apprenticeMage:'fireball',foxCub:'immobilize',yuito:'ironCleave',iori:'psychokinesis',kyudoGirl:'snipe',trackGirl:'heavyStrike',delinquent:'mightyBlow',skeleton:'heavyStrike',lizardman:'heavyStrike',killerBee:'heavyStrike',mimic:'immobilize',thief:'heavyStrike',nun:'blessing',owl:'immobilize',highMage:'magicCannon',kotone:'roaringRiff',shion:'distortion',kanade:'improvisation',luna:"soloStage",meilin:"nectarBlossom",lucrezia:"poisonedChalice",melusine:"venomSerpent",lichLord:"necromancy",iceWitch:"absoluteZero",magicGolem:"magicCannon",dragon:"dragonFlame",mage:"fireball",knight:"heavyStrike",archer:"snipe",orc:"mightyBlow",goblin:"heavyStrike",hamster:"companionship",hathor:"maternalBlessing",baal:"earthShatter",nandi:"cherryBlossom",nagi:"massVolley",yuzu:"mistDissolution","kirin":"thunderstrike","fenrir":"mightyBlow","dullahan":"indomitableStrike","kunoichi":"shuriken","wyvern":"heavyStrike","bandit":"immobilize","wolf":"heavyStrike","king":"revelation", "golem": "unyieldingStance", "adamantiteGolem": "absoluteGuard", "goldenBehemoth": "mightyBlow", "ironGolem": "indomitableStrike", "stoneTurtle": "fortress", "shieldSoldier": "positionSwap", "gargoyle": "immobilize", "royalGuard": "escort", "mikoto": "absoluteRelease", "slime": "royalAspiration", "heavyKnight": "indomitableStrike"}).map(([type,id])=>[type,Object.freeze({ultimate:id})])));

/* VER.005 army scale. Character values and battle algorithms stay independent. */
const ARMY_RULES = Object.freeze({
  maxHandPieces: 11,
  initialChoiceCount: 2,
  playerSlots: Object.freeze([
    [2,0], [2,1], [2,2], [2,3], [2,4], [1,1], [1,3],
    [0,0], [0,1], [0,3], [0,4]
  ].map(([x,y]) => Object.freeze({x,y}))),
  enemySlots: Object.freeze([
    [4,0], [4,1], [4,2], [4,3], [4,4], [5,1], [5,3],
    [6,0], [6,1], [6,3], [6,4]
  ].map(([x,y]) => Object.freeze({x,y})))
});

/* VER.006 passive definitions and character loadouts share one extensible registry. */
const oldPassives = Object.freeze(Object.fromEntries(Object.entries({...{"wellspring":{"id":"wellspring","archiveId":"PAS-00126","name":"湧き水","description":"戦闘開始時／自力移動終了時。戦闘開始時と自身の自力移動終了時、自身のマスと上下左右の計5マスを自軍水域に変える。","icon":"≈"},"seaBlessing":{"id":"seaBlessing","archiveId":"PAS-00127","name":"海の祝福","description":"自身が盤上にいる間。自身が盤上にいる間、自軍水域上の味方全員の被攻撃ダメージを30%軽減。自身も対象。同名効果は重複しない。","icon":"≈"},"erosion":{"id":"erosion","archiveId":"PAS-00128","name":"浸食","description":"通常攻撃・支援攻撃で敵にダメージを与えるたび。通常攻撃・支援攻撃で敵にダメージを与えるたび、その敵の足元を自軍水域に変える。","icon":"≈"},"deepPrison":{"id":"deepPrison","archiveId":"PAS-00129","name":"深海の檻","description":"対象が自身から距離3以内かつ自軍水域上にいる間。自身から距離3以内かつ自軍水域上にいる敵は支援攻撃に参加できない。","icon":"≈"},"aquaStep":{"id":"aquaStep","archiveId":"PAS-00130","name":"アクアステップ","description":"自力移動終了時。自力移動終了時、移動元と移動先、さらに移動先の上下左右にある空きマスを自軍水域に変える。","icon":"≈"},"bubbleVeil":{"id":"bubbleVeil","archiveId":"PAS-00131","name":"泡のヴェール","description":"自身が自軍水域上にいる間。自身が自軍水域上にいる間、回避率＋40%。","icon":"≈"}},...{"luringScent":{"id":"luringScent","archiveId":"PAS-00116","name":"誘い香","icon":"✦","description":"自力移動を伴う行動を終えた時。移動先の上下左右にいる敵全員に魅了＋1。"},"returnKiss":{"id":"returnKiss","archiveId":"PAS-00117","name":"返礼のキス","icon":"✦","description":"敵の通常攻撃で自身のHPが減り、生き残った時。攻撃した敵に魅了＋2。"},"dreamEater":{"id":"dreamEater","archiveId":"PAS-00118","name":"夢喰い","icon":"✦","description":"敵が魅了で自傷した時。自分の必殺ゲージ＋2。"},"hotGaze":{"id":"hotGaze","archiveId":"PAS-00119","name":"熱視線","icon":"✦","description":"魅了された敵への支援攻撃に参加する時。対象の魅了2つにつき支援射程＋1。最大＋3。"},"jealousy":{"id":"jealousy","archiveId":"PAS-00120","name":"嫉妬","icon":"✦","description":"魅了中の敵が自分以外の味方へ通常攻撃した後。その敵が射程内なら、ATK150%で1回反撃。敵軍1ターンに1回。"},"advanceBorrowing":{"id":"advanceBorrowing","archiveId":"PAS-00121","name":"前借り","icon":"✦","description":"戦闘中、初めて自身の必殺技を使った時。技の解決後に自分の必殺ゲージ＋3。代わりに次の自軍ターン終了まで自力移動できない。この代償は通常の足止めと独立し、浄化・時の巻き戻しでも解除不可。同じ戦闘では捕獲・再出撃後も初回権を再発行しない。"},"magicSense":{"id":"magicSense","archiveId":"PAS-00122","name":"魔力感知","icon":"✦","description":"敵が必殺技を使い終えた時。自分の必殺ゲージ＋1。"},"tyrant":{"id":"tyrant","archiveId":"PAS-00123","name":"暴君","icon":"✦","description":"自分が通常攻撃する時。通常攻撃の与ダメージ＋100%。代わりにこの攻撃には味方が支援できない。"},"jointSurety":{"id":"jointSurety","archiveId":"PAS-00124","name":"連帯保証","icon":"✦","description":"上下左右の味方が敵の攻撃でHPを失った時。自分の必殺ゲージ＋1。敵軍1ターンに1回。"},"giantSlayer":{"id":"giantSlayer","archiveId":"PAS-00125","name":"大物喰い","icon":"✦","description":"盤上で現在HPが最も高い敵を通常攻撃する時。その通常攻撃の与ダメージ＋50%。"}},...{"hostessKiller":{"id":"hostessKiller","archiveId":"PAS-00109","name":"キャバ嬢キラー","icon":"✦","description":"キャバ嬢全員に与えるダメージが2倍。達也がキャバ嬢を1人倒すごとに、自身のHPを5%回復する。"},"luckyStart":{"id":"luckyStart","archiveId":"PAS-00110","name":"ラッキースタート","icon":"✦","description":"戦闘開始から自軍3ターン、クリティカル率が25ポイント上昇。"},"doubleDice":{"id":"doubleDice","archiveId":"PAS-00111","name":"ダブルダイス","icon":"✦","description":"クリティカルを2回抽選し、どちらかが成功すれば発動。"},"loadedHand":{"id":"loadedHand","archiveId":"PAS-00112","name":"イカサマの手","icon":"✦","description":"攻撃対象の必殺ゲージが偶数ならクリティカル率100%。"},"winningBet":{"id":"winningBet","archiveId":"PAS-00113","name":"必勝の賭け","icon":"✦","description":"自身のクリティカルダメージを200%から250%に変更。"},"lastChance":{"id":"lastChance","archiveId":"PAS-00114","name":"ラストチャンス","icon":"✦","description":"通常・支援のクリティカル抽選に失敗するごとにチップを1枚獲得。上限3枚。成功時は維持し、戦闘終了時にリセット。"},"windfall":{"id":"windfall","archiveId":"PAS-00115","name":"一攫千金","icon":"✦","description":"チップ1枚につきクリティカル率が20ポイント上昇。0〜3枚で順に25%、45%、65%、85%。"}},...{"reverseScale":{"id":"reverseScale","archiveId":"PAS-00099","name":"逆鱗","icon":"✦","description":"味方の王が敵の攻撃でHPを失った時。自身の次の通常攻撃ダメージ＋100%。重複不可。 肩代わりで王のHPが減らなければ発動しない。通常攻撃1回の全Hitが対象。支援・反撃・必殺では消費しない。捕獲・所属変更・戦闘終了で解除。"},"layeredScales":{"id":"layeredScales","archiveId":"PAS-00100","name":"重ね鱗","icon":"✦","description":"同じ1行動中、2Hit目以降の被弾。自分が受ける攻撃ダメージを50%軽減。 実際の受け手ごとに命中数を数える。支援・連撃を合算。回避は数えず、命中して0ダメージは数える。既存軽減と加算、最大100%。"},"heatStorage":{"id":"heatStorage","archiveId":"PAS-00101","name":"蓄熱","icon":"✦","description":"自分で待機した時。次の攻撃系必殺のダメージ＋50%。重複不可。 通常攻撃や補助必殺では消えない。攻撃系必殺1回の全対象・全Hitに適用。予告技は発動時に確定して消費。捕獲・所属変更・戦闘終了で解除。"},"gliding":{"id":"gliding","archiveId":"PAS-00102","name":"滑空","icon":"✦","description":"縦または横の一直線を自力移動する時。移動可能な距離が＋2。 通常移動と移動後の通常攻撃の移動部分が対象。直線の経路上に駒があれば通常の通行規則に従う。曲がる経路・必殺・強制移動には加算しない。"},"intimidation":{"id":"intimidation","archiveId":"PAS-00103","name":"威圧","icon":"✦","description":"自分の上下左右に隣接している敵。隣接中の敵は支援攻撃に参加できない。 敵の通常攻撃や反撃は変えない。支援参加直前に再判定し、離れれば解除。複数の所持者が隣接しても効果は同じ。"},"splashFire":{"id":"splashFire","archiveId":"PAS-00104","name":"飛び火","icon":"✦","description":"上下左右に隣接した敵への通常攻撃で、その敵のHPを減らした時。対象の真後ろの敵1体にもATK75%の追加攻撃。 通常攻撃1回につき1回。元対象への初回実ダメージで成立。背後の位置は攻撃開始時に固定。支援・飛び火を追加誘発しない。"},"huntingInstinct":{"id":"huntingInstinct","archiveId":"PAS-00105","name":"狩猟本能","icon":"✦","description":"攻撃対象の周囲8マスに対象側の味方がいない時。その敵への通常攻撃・支援攻撃ダメージ＋50%。 元対象と同じ陣営の王も仲間に数える。肩代わり判定前に確認。距離を問わず、孤立した相手を狙う。"},"shedding":{"id":"shedding","archiveId":"PAS-00106","name":"脱皮","icon":"✦","description":"自軍ターン開始時。自身の毒・出血・魅了を各1スタックずつ減らす。 盤上の生存者だけ。残り期間は延長しない。HP回復・既に発生したダメージの取消なし。"},"metamorphosis":{"id":"metamorphosis","archiveId":"PAS-00107","name":"変貌","icon":"✦","description":"戦闘中、自身が初めて必殺を発動した後。戦闘中、ATK＋30%・MOV＋1。1戦闘1回。 最初の必殺そのものには加算しない。捕獲・所属変更で補正を解除しても、同じ戦闘で発動権は復活しない。"},"nestGuard":{"id":"nestGuard","archiveId":"PAS-00108","name":"巣守り","icon":"✦","description":"味方の王に自分が上下左右で隣接中。自分と王の被ダメージを25%軽減。同名効果は重複しない。 実際の受け手で各Hitを判定。王の肩代わり時にも二重適用しない。他の軽減と加算、最大100%。"}},morningPractice:{"id":"morningPractice","archiveId":"PAS-00083","name":"朝練","icon":"✦","description":"MOV＋1・通常攻撃ダメージ＋50%。"},studyAhead:{"id":"studyAhead","archiveId":"PAS-00084","name":"予習","icon":"✦","description":"次の通常攻撃のRNG＋2。重複不可。"},cheating:{"id":"cheating","archiveId":"PAS-00085","name":"カンニング","icon":"✦","description":"上下左右に隣接する味方の中で最も高いATKを借りられる。自身のATKの200%が上限。自身より低い場合は変化なし。"},makeupExam:{"id":"makeupExam","archiveId":"PAS-00086","name":"追試","icon":"✦","description":"同じ敵にATK100%で再攻撃する。1行動につき1回。"},sharedUmbrella:{"id":"sharedUmbrella","archiveId":"PAS-00087","name":"相合傘","icon":"✦","description":"自身とその味方の被ダメージを20%軽減。同名効果は重複不可。"},block:{"id":"block","archiveId":"PAS-00088","name":"ブロック","icon":"✦","description":"敵の支援攻撃による被ダメージを50%軽減する。"},telephoneGame:{"id":"telephoneGame","archiveId":"PAS-00089","name":"伝言ゲーム","icon":"✦","description":"直後に支援する味方1体の支援倍率に50ポイント加算する。"},lateHabit:{"id":"lateHabit","archiveId":"PAS-00090","name":"遅刻常習犯","icon":"✦",description:"駒台から出撃した次の自軍ターンだけ、MOV＋2。"},homeClub:{"id":"homeClub","archiveId":"PAS-00091","name":"帰宅部","icon":"✦","description":"MOV＋2。"},afterSchool:{"id":"afterSchool","archiveId":"PAS-00092","name":"放課後","icon":"✦","description":"通常攻撃・支援攻撃ダメージ＋50%。"},soulEater:{"id":"soulEater","archiveId":"PAS-00093","name":"魂喰い","icon":"✦","description":"自身の必殺ゲージ＋1。"},deadQueen:{"id":"deadQueen","archiveId":"PAS-00094","name":"死者の女王","icon":"✦","description":"1体につき自身のATK＋20%。累積上限なし。再出撃で駒台を離れるとその分の強化を解除。"},deathDiagnosis:{"id":"deathDiagnosis","archiveId":"PAS-00095","name":"死の診断","icon":"✦","description":"自身の通常攻撃・支援攻撃のダメージ＋50%。"},resuscitation:{"id":"resuscitation","archiveId":"PAS-00096","name":"蘇生処置","icon":"✦","description":"再出撃した手駒の必殺ゲージ＋2。《終末の処方》による再出撃も対象。"},funeralBell:{"id":"funeralBell","archiveId":"PAS-00097","name":"弔いの鈴","icon":"✦","description":"自身の必殺ゲージ＋2。"},lingeringAttachment:{"id":"lingeringAttachment","archiveId":"PAS-00098","name":"未練","icon":"✦","description":"捕獲直後の敵軍1ターンに限り、対象の再出撃を禁止。"},businessCard:{"id":"businessCard","archiveId":"PAS-00076","name":"名刺交換","icon":"✦","description":"対象に魅了＋2。敵1体につき戦闘中1回。"},regularClient:{"id":"regularClient","archiveId":"PAS-00077","name":"本指名","icon":"✦","description":"距離無制限で支援攻撃に参加できる。"},helper:{"id":"helper","archiveId":"PAS-00078","name":"ヘルプ","icon":"✦","description":"支援に参加した《ヘルプ》所持者1人につき、通常攻撃を行った味方の必殺ゲージ＋1。3人なら＋3。多段でも同一参加者は1回。"},premiumClient:{"id":"premiumClient","archiveId":"PAS-00079","name":"太客","icon":"✦","description":"自身の支援ダメージ＋100%。"},brushOff:{"id":"brushOff","archiveId":"PAS-00080","name":"あしらい上手","icon":"✦","description":"攻撃者の魅了1スタックにつき被ダメージを10%軽減。最大50%。"},bottleKeep:{"id":"bottleKeep","archiveId":"PAS-00081","name":"ボトルキープ","icon":"✦","description":"獲得した余剰ゲージを最大3まで保管。必殺発動後に自身のゲージへ還元。"},popular:{"id":"popular","archiveId":"PAS-00082","name":"売れっ子","icon":"✦","description":"魅了状態の敵1体につき自身のATK＋20%。最大100%。"},devotion:{"id":"devotion","archiveId":"PAS-00057","name":"一途","icon":"✦","description":"前回の通常攻撃と同じ敵を通常攻撃する場合：与ダメージ＋100%。累積なし。"},shy:{"id":"shy","archiveId":"PAS-00058","name":"人見知り","icon":"✦","description":"自身の周囲8マスに敵がいない場合：回避率＋40%。"},tomboy:{"id":"tomboy","archiveId":"PAS-00059","name":"おてんば","icon":"✦","description":"自身が自力移動するたび：戦闘中ATK＋1。累積上限なし。"},showoff:{"id":"showoff","archiveId":"PAS-00060","name":"お調子者","icon":"✦","description":"自身が2体目以降の支援攻撃に参加する場合：与ダメージ＋50%。"},frugal:{"id":"frugal","archiveId":"PAS-00061","name":"倹約","icon":"✦","description":"自身が必殺技を発動した後：必殺ゲージ＋1。"},luckyCharm:{"id":"luckyCharm","archiveId":"PAS-00062","name":"お守り","icon":"✦","description":"戦闘中1回：自身に付与される最初のデバフを無効化する。"},guide:{"id":"guide","archiveId":"PAS-00063","name":"道案内","icon":"✦","description":"味方が移動する際：自身のいるマスを通過できる。"},competitive:{"id":"competitive","archiveId":"PAS-00064","name":"負けず嫌い","icon":"✦","description":"自身よりATKが高い敵を攻撃する場合：与ダメージ＋50%。"},brave:{"id":"brave","archiveId":"PAS-00065","name":"健気","icon":"✦","description":"自身と味方の王だけが盤上に残っている場合：自身のATK＋100%・MOV＋1。"},changeable:{"id":"changeable","archiveId":"PAS-00066","name":"移り気","icon":"✦","description":"前回の通常攻撃と異なる敵を通常攻撃する場合：与ダメージ＋50%。初回は対象外。"},elegance:{"id":"elegance","archiveId":"PAS-00067","name":"気品","icon":"✦","description":"自身のHPが満タンの間：通常攻撃のRNG＋1。"},sociable:{"id":"sociable","archiveId":"PAS-00068","name":"社交家","icon":"✦","description":"周囲8マスにいる味方の種族1種類につき：自身のATK＋20%。最大＋60%。"},grace:{"id":"grace","archiveId":"PAS-00069","name":"華麗","icon":"✦","description":"回避に成功するたび：自身の必殺ゲージ＋1。敵軍1ターンにつき1回まで。"},applause:{"id":"applause","archiveId":"PAS-00070","name":"喝采","icon":"✦","description":"自身の通常攻撃に味方が支援攻撃で参加するたび：自身の必殺ゲージ＋1。1行動につき最大＋2。"},composure:{"id":"composure","archiveId":"PAS-00071","name":"余裕","icon":"✦","description":"自身の必殺ゲージがMAXの間：通常攻撃・支援攻撃の与ダメージ＋50%。"},terrainAdvantage:{"id":"terrainAdvantage","archiveId":"PAS-00072","name":"地の利","icon":"✦","description":"盤面の外周にいる場合：被ダメージを20%軽減。四隅にいる場合は40%軽減。"},ambusher:{"id":"ambusher","archiveId":"PAS-00073","name":"待ち伏せ","icon":"✦","description":"敵が自力移動を伴う行動を終えた際、自身の上下左右に隣接している場合：ATK100%で自動攻撃。敵軍1ターンにつき1回。"},capricious:{"id":"capricious","archiveId":"PAS-00074","name":"気まぐれ","icon":"✦","description":"通常攻撃でHPダメージを与えた場合：毒・出血・魅了のいずれかを等確率で抽選して＋2。1攻撃につき1回。"},vengeance:{"id":"vengeance","archiveId":"PAS-00075","name":"仇討ち","icon":"✦","description":"自身以外の盤上の味方が敵に撃破されるたび：戦闘中の自身のATK＋1。累積上限なし。"},rankSlayer:{"id":"rankSlayer","archiveId":"PAS-00037","name":"下剋上","icon":"✦","description":"与える攻撃ダメージ＋50%。王は対象外。"},desperation:{"id":"desperation","archiveId":"PAS-00038","name":"背水","icon":"✦","description":"ATK＋100%。"},loneWolf:{"id":"loneWolf","archiveId":"PAS-00039","name":"孤高","icon":"✦","description":"ATK＋50%。"},flock:{"id":"flock","archiveId":"PAS-00040","name":"群れ","icon":"✦","description":"該当する味方1体につき自身のATK＋20%。"},firstStrike:{"id":"firstStrike","archiveId":"PAS-00041","name":"先制","icon":"✦","description":"その通常攻撃のダメージ＋100%。"},plunder:{"id":"plunder","archiveId":"PAS-00042","name":"略奪","icon":"✦","description":"自身のATKを戦闘中＋2。累積上限なし。"},guts:{"id":"guts","archiveId":"PAS-00043","name":"根性","icon":"✦","description":"HP1で耐える。"},acrobat:{"id":"acrobat","archiveId":"PAS-00044","name":"軽業","icon":"✦","description":"回避率＋40%。"},steadfast:{"id":"steadfast","archiveId":"PAS-00045","name":"踏ん張り","icon":"✦","description":"敵による押し出し・引き寄せを無効化する。"},carapace:{"id":"carapace","archiveId":"PAS-00046","name":"甲殻","icon":"✦","description":"1Hitごとの攻撃ダメージを固定値2軽減。ダンゴムシのみ軽減直前が正なら最低1、石臼龍は最低0。元の0・完全軽減・無効・回避は0。"},feignDeath:{"id":"feignDeath","archiveId":"PAS-00047","name":"擬死","icon":"✦","description":"次の敵軍ターン中、直接攻撃の対象から外れる。"},fleetfoot:{"id":"fleetfoot","archiveId":"PAS-00048","name":"健脚","icon":"✦","description":"MOV＋2。"},supportRange:{"id":"supportRange","archiveId":"PAS-00049","name":"援護","icon":"✦","description":"支援攻撃に参加する時だけRNG＋1。"},earlyBird:{"id":"earlyBird","archiveId":"PAS-00050","name":"早熟","icon":"✦","description":"自身の必殺ゲージ＋2。"},unity:{"id":"unity","archiveId":"PAS-00051","name":"結束","icon":"✦","description":"隣接する味方1体につき自身の被ダメージを10%軽減。"},foresight:{"id":"foresight","archiveId":"PAS-00052","name":"未来視","icon":"✦","description":"敵軍ターンごとに、自身が受ける最初の1HITの回避率＋70%。"},finalHour:{"id":"finalHour","archiveId":"PAS-00053","name":"終刻","icon":"✦","description":"攻撃対象の必殺ゲージ1につき与ダメージ＋20%。最大＋100%。《終末の選別》にも適用。"},afterimage:{"id":"afterimage","archiveId":"PAS-00054","name":"残像","icon":"✦","description":"自力移動後、次の自軍ターン終了まで移動元からも支援攻撃が可能。移動元と現在位置からの重複支援なし。"},timeSteal:{"id":"timeSteal","archiveId":"PAS-00055","name":"時盗","icon":"✦","description":"通常攻撃でHPダメージを与えた時、対象の必殺ゲージを1奪い、自身に加算する。1攻撃につき1回。"},recollection:{"id":"recollection","archiveId":"PAS-00056","name":"追憶","icon":"✦","description":"自身以外の味方が必殺技を発動するたび、自身の必殺ゲージ＋1。"},emperor:{"id":"emperor","archiveId":"PAS-00028","buffId":"BUF-00015","name":"帝王","description":"自軍各完了ターン、盤上生存中にそのフェーズで自発移動していなければ成長後ATK固定＋1。本人非行動も対象。強制移動は数えず、戦闘中累積・捕獲／所属変更／離脱／終戦で解除。"},strategist:{"id":"strategist","archiveId":"PAS-00029","buffId":"BUF-00016","name":"軍師","description":"同陣営の実行支援1参加の解決後、自身が盤上生存していれば成長後ATK固定＋1。自身の支援も対象、二刀／乱舞は参加1回。回避・0も対象、未実行不発。累積、次の攻撃から適用。"},quickness:{"id":"quickness","archiveId":"PAS-00030","name":"瞬発","description":"常時回避率50%。既存回避補正と加算・最大100%、被攻撃Hitごと共通判定。女王・奇跡とは別。毒・出血・反射・魅了自傷等の回避不可ダメージは対象外。"},enchantment:{"id":"enchantment","archiveId":"PAS-00027","name":"魔性","description":"通常（移動後の通常攻撃含む）・支援の実HP減少Hitごと、生存する敵実受け手へ魅了＋1（上限10・再付与で期限10完了ターン更新）。"},laceration:{"id":"laceration","archiveId":"PAS-00031","name":"裂傷","description":"通常（移動後の通常攻撃含む）・支援・反撃の実HP減少Hitごと、生存する敵実受け手へ出血＋1。必殺・見切は対象外。"},vampirism:{"id":"vampirism","archiveId":"PAS-00032","name":"吸血","description":"通常（移動後の通常攻撃含む）・支援・反撃の各発動の初撃が実HPを減らした場合だけ、裂傷／失血付与後の実受け手の出血数ぶん自己回復。初撃回避・0なら後続不発。撃破初撃は撃破前の出血数、最大HP上限。必殺・見切は対象外。"},progenitorVampirism:{"id":"progenitorVampirism","archiveId":"PAS-00132","name":"吸血","description":"No.00070本人専用。本人の直接攻撃（通常・支援・反撃・必殺の初撃と追撃）で敵を撃破したとき、撃破直前の敵出血数Nに対し本人の撃破直前最大HPのN%を回復（切捨て・満HP上限）。味方撃破・他者撃破・出血など状態ダメージ死は回復なし。共通PAS-00032とは別効果。"},progenitor:{"id":"progenitor","archiveId":"PAS-00033","name":"始祖","buffId":"BUF-00019","description":"敵フェーズ開始時、距離3以内の敵の攻撃先を本人へ固定（注目スタックなし）。自フェーズ開始時、距離3以内の盤上敵に出血＋1。各被攻撃Hit直前のHP減少割合を回避率とする（上限70%、満HP0%）。回避成功ごと戦闘中ATK固定＋1・盤上敵全体に出血＋1・必殺ゲージ＋1。回避時の反撃なし。実HP減少を受け生存し、射程内の敵実攻撃者へ80%でATK100%反撃1Hit、命中時出血＋1。通常・支援・反撃の追撃なし。"},flurry:{"id":"flurry","archiveId":"PAS-00034","name":"血気乱舞","description":"血気乱舞：通常（移動後の通常攻撃含む）・支援・反撃の各Hitと割込反応の解決後、続行可能なら本人から見た生存盤上敵の現存出血合計S%（最大80%）で同じ元対象へ1Hit追撃。各回独立抽選・回数上限なし。ATK100%基準、回避・0ダメージでも抽選可。見切・必殺は対象外。支援番号・倍率と既存のゲージ・被反撃抽選単位を維持。"},bloodLoss:{"id":"bloodLoss","archiveId":"PAS-00035","name":"失血","description":"裂傷の代わりに、生存する敵実受け手へ出血＋2。通常（移動後の通常攻撃含む）・支援・反撃の実HP減少Hitごと、必殺・見切は対象外。"},queen:{"id":"queen","archiveId":"PAS-00036","name":"女王","description":"被攻撃Hitごと独立10%でダメージ無効。回避とは別で、毒・出血・反射など状態ダメージは対象外。"},miracle:{"id":"miracle","archiveId":"PAS-00023","name":"奇跡","description":"実受け手の被攻撃Hitごと5%でダメージを0にする。回避ではなく毒・自傷は対象外。0ダメージHitのゲージ・注目は通常どおり。"},music:{"id":"music","archiveId":"PAS-00024","buffId":"BUF-00013","name":"音楽","description":"自軍4完了ターンごと、他の盤上生存同陣営の音楽持ちへ成長後ATK固定＋1。累積無上限、付与者離脱で消えない。受け手の捕獲・所属変更・消滅・戦闘終了で解除。"},lightMusic:{"id":"lightMusic","archiveId":"PAS-00025","buffId":"BUF-00014","name":"軽音","description":"他の盤上生存同陣営の軽音持ち1体ごと、自身の成長後通常最大HP＋5%（加算・最終切捨て）。人数変化時は基礎残HP比率維持・生存最低1。戦闘終了で解除。"},beat:{"id":"beat","archiveId":"PAS-00026","name":"拍動","description":"盤上生存中、自軍完了ターンごと本人の必殺ゲージ＋1、最大5。本人の行動回数によらない。"},venom:{"id":"venom","archiveId":"PAS-00020","name":"猛毒","description":"通常・支援・反応等の実HP減少Hitごと、生存する敵実受け手へ毒＋1。必殺には重ねない。"},attention:{"id":"attention","archiveId":"PAS-00021","name":"注目","description":"相手陣営のフェーズ開始時、距離3以内の敵の攻撃先を最寄り／ID順で自身へ固定。通常・攻撃必殺・支援はそのフェーズ中だけ固定先のみ、射程外でも他の味方へ攻撃不可。移動・待機・非攻撃技・自動反撃・見切は制限しない。実受け手Hitごと（回避・0含む）注目＋1、ATK＋10%加算／stack・無上限。毒・自傷は蓄積外。"},allure:{"id":"allure","archiveId":"PAS-00022","name":"幻惑","description":"常時回避率30%。回避ごと実攻撃者へ魅了＋1（上限10）。通常攻撃で1回、10%／stackの自傷抽選、二刀2Hit・支援なし。被付与陣営の付与ターンを除く10完了、再付与で更新。"},meditation:{id:'meditation',archiveId:'PAS-00019',name:'瞑想',description:'本人の合法な待機行動の確定時だけ必殺ゲージ＋1（最大5）。移動・他者待機・仮選択・再読込では増加しない。'},cowKin:{id:"cowKin",archiveId:"PAS-00018",name:"牛娘",description:"他の同陣営生存盤上BOV1体ごとに成長・覚醒後の通常最大HPを1.2倍（乗算・最終切捨て）。自身・駒台・控え・敵・消滅を除外、ATK不変。補正変化時だけ基礎残HP比率を維持、階層終了解除。"},intercept:{id:"intercept",archiveId:"PAS-00016",name:"迎撃",description:"移動してきた敵からそのまま通常攻撃を受け、HPが減ったとき、反撃できる状態なら必ず反撃する。支援・反撃・移動せずに行った攻撃には通常の反撃率を適用する。"},rage:{id:"rage",archiveId:"PAS-00017",buffId:"BUF-00011",name:"憤怒",description:"合法反撃1発動の解決完了後、生存同陣営なら成長後ATK固定+1。次攻撃から有効、Hit数非依存、戦闘中累積無上限。捕獲・所属変更・消滅・終了で解除。"},suppa:{id:"suppa",archiveId:"PAS-00013",name:"透波",description:"自身以外の盤上同陣営生存透波持ち1体ごと基礎HP+10／基礎ATK+3、Lv/★倍率前。HP比率維持、階層終了時に解除。"},command:{id:"command",archiveId:"PAS-00014",buffId:"BUF-00008",name:"指揮",description:"自軍完了5/10/15…ターンで自身以外の盤上味方全員へ成長後ATK+2。戦闘内累積、対象の捕獲・消滅・戦闘終了で解除。"},assassination:{id:"assassination",archiveId:"PAS-00015",name:"暗殺",description:"実命中Hitごと、通常ダメージで生存した敵非王の実受け手を独立2%で即死。回避・王には抽選なし、通常捕獲・EXP処理。"},flight:{id:'flight',archiveId:'PAS-00012',name:'飛行',description:"移動するとき、敵や味方の駒を飛び越えられる。着地できるのは空きマスだけ。足止め中は移動できない。"},"heavyArmor":{"id":"heavyArmor","name":"重装甲","minDistance":2,"damageReduction":0.5,"description":"実際の攻撃者から2マス以上離れた攻撃の被ダメージ50%軽減。鉄壁と加算し最大100%軽減、0ダメージを許容。"},"meikyoShisui":{"id":"meikyoShisui","archiveId":"PAS-00001","name":"明鏡","buffId":"meikyoShisui","description":"実HP減少を与えたHitごとに＋1、最大10・各回避10%。回避成功で現在スタックの半分（切上げ）を消費。絶対領域解放の直接Hitでは蓄積しない。"},"evasionCounter":{"id":"evasionCounter","name":"見切","trigger":"evadedHit","description":"回避消費後に明鏡が1以上残り、攻撃者が生存敵対・射程内なら追加1消費でATK100%の見切。二刀で2Hit。反撃・見切由来Hitから見切は連鎖しない。支援・ターン消費なし、発動でゲージ＋1。"},"supportAttack":{"id":"supportAttack","name":"支援","trigger":"allyNormalAttack","damageMultiplier":1.5,"comboStepPercent":50,description:"味方の通常攻撃対象が射程内なら、実行した支援個体のID順nに実効ATK×(100＋50×n)%/Hitで支援（150%・200%・250%…、切り捨て・最低1）。シャンパンコール中は一律＋50ポイント。二刀・乱舞の全Hitは同じ番号・倍率。行動ごとリセット、降臨王を除く全個体共通。支援からは連鎖しない。"},"inspiration":{"id":"inspiration","name":"鼓舞","trigger":"adjacentAllyAttack","bonusMultiplier":0.5,"description":"上下左右に隣接する味方のATKを基礎値の50%強化。複数の鼓舞の効果は加算し、最後に端数切り捨て。"},"stoneWall":{"id":"stoneWall","name":"守護","trigger":"adjacentAllyHit","damageShare":1,"description":"上下左右の生存味方へのダメージを全量肩代わり。仁王立ち中は距離2。絶対守護・挑発支援転送・護衛に次ぐ優先。現在HP最大→ID順、1Hit1回、連鎖・超過転送なし。"},"ironWall":{"id":"ironWall","name":"鉄壁","damageReduction":0.2,"description":"常時20%軽減。重装甲等と加算し最大100%。100%未満の正の攻撃は最低1ダメージ。"},"taunt":{"id":"taunt","name":"挑発","description":"周囲8マスの敵を常時挑発。直接攻撃・攻撃必殺は挑発者のみ。複数は現在HP最大→ID順。支援Hitも転送、範囲を離れると解除。"},"counter":{"id":"counter","name":"反撃","description":"実HP減少を受け生存し、攻撃者が生存敵対かつ射程内なら各Hit50%でATK100%反撃。二刀で2Hit・乱舞は10%威力で70%継続。乱舞1発動に対する反撃抽選は最初の成立機会1回。反撃への反撃も可能、支援・行動消費なし。"},"dualWield":{"id":"dualWield","name":"二刀","description":"通常・支援・反撃・見切を2Hitにする。必殺には適用しない。発動側ゲージ増加は各発動1回。"},"merge":{"id":"merge","name":"合体","description":"自力移動直後、上下左右の味方スライム全員を吸収。現在HP・最大HP・外部強化を除くATKを別々に加算。吸収側ゲージだけ維持、負傷分は回復しない。"},"ambush":{"id":"ambush","name":"奇襲",description:"廃止済みID。移動後の通常攻撃は全駒共通ルール（個別割当なし）。"}}).map(([id,entry])=>[id,Object.freeze(entry)])));
const oldTraits=Object.freeze({...{"minaria":["wellspring","seaBlessing","earlyBird","meditation"],"nereis":["erosion","deepPrison","supportRange"],"luluka":["aquaStep","bubbleVeil","earlyBird"]},...{"waxSealGatekeeper":["jointSurety","steadfast"],"chippedHornBrawler":["tyrant"],"cageJailer":["returnKiss","taunt"],"blackWingTaxCollector":["magicSense","flight"],"moltenSiegeDemon":["giantSlayer","heavyArmor"],"fallenStandardBearer":["jointSurety","inspiration"],"copperDuelist":["advanceBorrowing"],"mirrorPrisonWarden":["tyrant","ironWall","intimidation"],"ashWingExecutioner":["magicSense","flight"],"thronelessDemonKing":["tyrant","loneWolf","flight"],"maskedBroker":["jointSurety","earlyBird"],"coinEater":["giantSlayer","rankSlayer"],"hourglassScrivener":["advanceBorrowing","meditation"],"roseContractDemon":["magicSense","earlyBird"],"equivalentArchduke":["advanceBorrowing","earlyBird","block"],"candelabrumLilith":["dreamEater","enchantment"],"twilightLilith":["jealousy","allure"],"waterMirrorLilith":["luringScent","flight"],"frozenMoonLilith":["hotGaze","enchantment","elegance"],"eternalNightLilith":["dreamEater","enchantment","allure"],"dreamPerfumer":["luringScent"],"moonWindowDiva":["hotGaze","meditation"],"dreamInnServer":["dreamEater","earlyBird"],"scarletDancer":["returnKiss","enchantment"],"blackRoseMaid":["jealousy","enchantment"],"pearlDiviner":["hotGaze","enchantment"],"thornRingmaster":["returnKiss","taunt"],"dreamPathThief":["jealousy","enchantment","flight"],"amberPerfumer":["luringScent","enchantment"],"nightmareBride":["giantSlayer","enchantment","dualWield"]},...{"youngTatsuya":["dualWield","hostessKiller"],"luciana":["luckyStart","doubleDice","earlyBird","miracle"],"rose":["loadedHand","winningBet"],"milly":["lastChance","windfall","helper"]},...{"shellHatchling":["metamorphosis"],"copperScaleDrake":["layeredScales"],"sailWingDragon":["gliding","flight"],"whistleDragon":["splashFire","earlyBird"],"cliffClawDragon":["huntingInstinct","counter"],"dragonGatekeeper":["nestGuard","steadfast","earlyBird"],"thunderHornWyvern":["heatStorage","flight"],"frostCrownDragon":["shedding","flight","ironWall"],"meteoricIronDragon":["intimidation","ironWall","steadfast"],"crimsonAncientDragon":["reverseScale","flight","counter"],"cloudWhelp":["shedding"],"bellDragon":["reverseScale"],"waterfallAzureDragon":["gliding"],"millstoneDragon":["intimidation","carapace"],"whirlpoolDragon":["splashFire"],"oniMaskDragon":["huntingInstinct"],"goldenRingDragon":["layeredScales","counter"],"sakuraDragonPrincess":["metamorphosis","earlyBird","flight"],"sunWheelDragon":["heatStorage","meditation"],"heavenDrumThunderDragon":["nestGuard","inspiration","supportRange"],"glassWingDragon":["huntingInstinct","flight"],"magnetiteDragon":["intimidation","steadfast"],"crystalTailDragon":["splashFire"],"starReadingDragonkin":["nestGuard","meditation"],"moltedDragon":["shedding","guts"],"boringDragon":["layeredScales","steadfast"],"twinMirrorDragon":["metamorphosis","dualWield"],"eclipseDragon":["reverseScale","flight"],"deepSeaLanternDragon":["gliding","afterimage"],"starDevourerDragon":["heatStorage","recollection","guts"]},lateGirl:["lateHabit"],sleepyGirl:["meditation"],homeClubMember:["homeClub"],chatterGirl:["telephoneGame"],umbrellaGirl:["sharedUmbrella"],failingStudent:["cheating","makeupExam"],afterSchoolGal:["afterSchool"],windowHonorStudent:["studyAhead"],sukeban:["competitive"],classPresident:["earlyBird","inspiration"],tableTennisPlayer:["makeupExam"],sportsManager:["sharedUmbrella"],rhythmicGymnast:["acrobat"],volleyballPlayer:["block"],relayRunner:["morningPractice","earlyBird"],tennisPlayer:["morningPractice"],cheerClubMember:["inspiration","telephoneGame"],kendoClubMember:["firstStrike","counter"],basketballAce:["morningPractice","afterSchool"],substituteKeeper:["stoneWall","block","homeClub"],gardeningClubMember:["afterSchool"],artClubMember:["shy"],photoClubMember:["studyAhead"],broadcastCommittee:["telephoneGame"],cleaningCommittee:["steadfast"],dramaClubMember:["cheating"],disciplineCommittee:["taunt","ironWall"],quizClubMember:["earlyBird","makeupExam"],windBandMember:["music","supportRange","telephoneGame"],studentCouncilMember:["inspiration","sharedUmbrella","counter"],nephilia:["soulEater","deadQueen","flight","meditation"],meldy:["deathDiagnosis","resuscitation"],wraithSayo:["funeralBell","lingeringAttachment","earlyBird"],abyssHimari:["helper"],abyssKoharu:["regularClient"],abyssRino:["premiumClient"],abyssYumi:["bottleKeep"],abyssMiku:["businessCard","changeable"],abyssMadoka:["helper","supportRange"],abyssYui:["premiumClient","composure"],abyssHina:["regularClient","premiumClient","elegance"],abyssTsumugi:["bottleKeep","applause","inspiration"],abyssKanon:["regularClient","helper","bottleKeep","earlyBird"],abyssRuka:["businessCard"],abyssAnna:["brushOff"],abyssRena:["helper"],abyssEma:["regularClient"],abyssBeni:["popular","competitive"],abyssNatsu:["businessCard","tomboy"],abyssJuri:["bottleKeep","terrainAdvantage"],abyssKaren:["regularClient","devotion"],abyssSara:["brushOff","stoneWall","businessCard"],abyssTsubaki:["businessCard","popular","counter","ironWall"],abyssShizuku:["businessCard"],abyssMari:["popular"],abyssIto:["helper"],abyssHonoka:["premiumClient"],abyssRan:["regularClient","businessCard"],abyssMio:["popular","capricious"],abyssSae:["brushOff","acrobat"],abyssKaguraShion:["businessCard","enchantment","supportRange"],abyssYukino:["bottleKeep","composure","premiumClient"],abyssReika:["popular","enchantment","brushOff","bottleKeep"],springFlowerSeller:["shy"],seamstress:["devotion"],clogCourier:["tomboy"],pastryGirl:["frugal"],ferryGirl:["guide"],tavernGirl:["showoff"],bellGirl:["guide"],glassGirl:["competitive"],flagGirl:["inspiration"],cauldronCook:["luckyCharm"],shieldPage:["brave"],starChartApprentice:["shy"],lanternScout:["guide"],noviceSwordDancer:["competitive"],treasureAppraiser:["frugal"],trumpetApprentice:["luckyCharm"],meteorArcher:["showoff"],tinyHammerHero:["competitive"],balloonExplorer:["flight"],whiteWingWarder:["frugal"],moonRabbitGirl:["tomboy"],cloudSheepGirl:["guide"],nutSquirrelGirl:["showoff"],pearlMermaid:["shy"],windChimeFoxGirl:["devotion"],hatterCatGirl:["brave"],flowerCrownElf:["devotion"],sandSeaWolfGirl:["brave"],stardustDevil:["frugal"],amberHornDragonGirl:["luckyCharm"],courtMaid:["elegance","guide"],rosePerfumer:["capricious"],winemaker:["applause"],femaleCaptain:["terrainAdvantage","steadfast"],whiteGloveButler:["ambusher"],tavernDiva:["applause"],silverKnight:["loneWolf","ironWall"],redRoseLady:["elegance","composure"],palaceMage:["elegance","changeable"],maskedPhantomThief:["grace","acrobat"],teahouseOwner:["sociable"],scarletParasolArtist:["grace"],biwaPlayer:["composure"],blackHairedSwordswoman:["ambusher"],jadeApothecary:["venom"],foreignDancer:["changeable"],snowCamelliaMaiden:["elegance","grace"],hundredFlowerCourtesan:["allure","capricious"],goldenFanStrategist:["sociable","applause"],crimsonWarlord:["vengeance","desperation"],whiteSnakeBeauty:["venom"],blackPantherWarrior:["vengeance"],butterflyFairy:["flight","grace"],coralMermaid:["allure"],darkElfBeauty:["changeable"],whiteWolfHunter:["ambusher","supportRange"],moonlightVampire:["laceration","composure"],fallenAngelDiva:["flight","vengeance"],nineTailedFox:["allure","capricious"],azureDragonPrincess:["flight","ambusher"],sparrow:["flock"],tanuki:["feignDeath"],flyingSquirrel:["fleetfoot"],firefly:["supportRange"],pillBug:["carapace"],katydid:["firstStrike"],sikaDeer:["desperation"],kingfisher:["plunder"],rhinocerosBeetle:["steadfast"],stagBeetle:["rankSlayer"],takoyakiVendor:["supportRange"],goldfishGirl:["acrobat"],ramuneVendor:["earlyBird"],maskVendor:["allure"],cottonCandyVendor:["fleetfoot"],hyottoko:["acrobat"],fireworksMaker:[],mikoshiBearer:["unity"],taikoDrummer:["inspiration"],kaguraMaiden:[],lanternBoy:["loneWolf"],ghostSandals:["acrobat"],karakasa:["ironWall"],candyApple:["guts"],pinwheelSpirit:["earlyBird"],origamiCrane:["flight"],daruma:["guts"],manekiNeko:[],lionDancer:["unity"],goldfishDragon:["rankSlayer"],chronoa:["foresight","finalHour","flight","miracle"],bastet:["afterimage","timeSteal"],estelle:["recollection","meditation","supportRange"],chick:[],squirrel:[],hedgehog:[],mole:[],duck:[],piglet:[],hen:["stoneWall"],boar:[],alpaca:[],kangaroo:[],bakersDaughter:[],woodcutter:[],fisher:[],laundryGirl:[],postman:[],drunkard:["allure"],blacksmith:[],innkeeper:[],bard:[],dancer:[],candleBoy:[],jarFrog:[],cottonCloud:[],walkingCactus:[],ghostBroom:[],pebble:["ironWall","stoneWall"],gemHermitCrab:[],balloonFish:[],clockworkBeetle:[],spellbook:[],celestia:["stoneWall","ironWall","inspiration","miracle"],mireia:["counter","intercept","heavyArmor"],lynette:["stoneWall","inspiration","allure","ironWall"],calicoCat:[],shibaDog:[],whiteRabbit:[],bat:[],farmer:[],villageGirl:[],merchant:[],willOWisp:[],ghost:[],poisonMushroom:[],ogre:[],teito:["command","inspiration","counter","emperor"],rihito:["command","inspiration","strategist"],sho:["dualWield","quickness"],shogiClubMember:["inspiration"],libraryCommittee:["meditation"],ordinaryStudent:["counter"],judoClubMember:["taunt","counter","rage"],soccerClubMember:[],baseballClubMember:["counter"],mika:["allure","music","enchantment"],archeterna:["progenitorVampirism","progenitor","flight"],lucia:["laceration","flight","dualWield"],mirua:["laceration","flight","counter"],valeria:["bloodLoss","queen","taunt","counter","ironWall"],kobold:["counter"],mandragora:[],metalSpider:["ironWall"],apprenticeSwordsman:[],apprenticeMage:[],foxCub:[],yuito:["counter","intercept"],iori:["counter","intercept","rage","miracle"],kyudoGirl:[],trackGirl:[],delinquent:[],skeleton:["stoneWall"],lizardman:[],killerBee:["flight","venom"],mimic:["taunt"],thief:[],nun:["inspiration"],owl:["flight"],highMage:["meditation"],kotone:["attention","allure","music","lightMusic"],shion:["attention","counter","rage","music","lightMusic"],kanade:["command","beat","music","lightMusic"],luna:['attention','allure'],meilin:['venom','dualWield'],lucrezia:['venom','meditation'],melusine:['venom','counter'],lichLord:['meditation'],iceWitch:['meditation'],magicGolem:['ironWall'],dragon:["flight","ironWall"],orc:["counter"],hamster:["dualWield"],hathor:["counter","intercept","cowKin"],baal:["counter","intercept","rage","cowKin"],nandi:["counter","intercept","cowKin"],nagi:["meikyoShisui","evasionCounter","suppa","command"],yuzu:["meikyoShisui","evasionCounter","suppa","assassination","dualWield"],"kirin":["flight","inspiration"],"fenrir":["counter"],"dullahan":["ironWall"],"kunoichi":["dualWield"],"wyvern":["flight"],"bandit":[],"wolf":[],"mikoto": ["meikyoShisui", "evasionCounter", "dualWield", "suppa"], "adamantiteGolem": ["taunt", "ironWall", "stoneWall", "counter"], "goldenBehemoth": ["ironWall", "taunt", "counter"], "ironGolem": ["ironWall", "stoneWall"], "stoneTurtle": ["taunt", "ironWall"], "shieldSoldier": ["stoneWall"], "gargoyle": ["ironWall"], "royalGuard": ["ironWall"], "heavyKnight": ["heavyArmor", "ironWall"], "golem": ["stoneWall", "ironWall"], "knight": ["inspiration"], "slime": ["merge"]});
// Named assignments are explicit. A missing second entry means the rank's role ultimate.
// A composite passive exposes one slot and delegates its individual hooks exactly once.
const named096={
  grimReaper:['reaperXIII','soulHarvest'],
  goldfishGirl:['goldfishDance'],
  orphena:["wingShield","whiteWingOath"],
  lunel:["eternalLight","lamplightPrayer"],
  astrena:["pairedStars","starfallBow"],
  shiguremaru:["guardingUmbrella","umbrellaRain"],
  shirotae:["snowWatch","midnightBlizzard"],
  hayateba:["scytheWound","returningScythe"],
  rinkara:["pearlShell","mendShell"],
  popol:["sharingNut","specialNut"],
  gororo:["staticCharge","singleBolt"],
  lisette:["appraisal","callingCard"],
  orse:["manaAppraisal","drainMana"],
  nicola:["accomplice","splitLoot"],
  mahiruHoshino:["stagePosition","encore099"],
  knight:['inspiration'], archer:[null,'windArrow'], hamster:['dualWield','companionship'], pebble:['ironWall'],
  abyssAnna:['brushOff','houseNomination'], abyssHimari:['helper','cheers'], abyssRena:['helper'], abyssEma:['regularClient'],
  abyssShizuku:['businessCard','fragranceSpread'], abyssMari:['popular','thrownKiss'], abyssIto:['helper'], abyssHonoka:['premiumClient','bill'],
  abyssRino:['premiumClient','tower096'], abyssKoharu:['withhold'], abyssRuka:['businessCard','tower096'],
  abyssJuri:['terrainAdvantage'], abyssMiku:['businessCard'], abyssMadoka:['helper','champagneCall'], abyssYui:['premiumClient'],
  abyssRan:['regularClient','extension'], abyssMio:['businessCard','madBloom'], abyssBeni:['popular','tower096'], abyssNatsu:['tomboy'],
  lynette:['ironWall','counterStart'], abyssSara:['brushOff','houseNomination'], nandi:['cowKin','cherryBlossom'], iori:['intercept'],
  rihito:['strategist'], abyssKaguraShion:['enchantment','fragranceSpread'], milly:['windfall','jackpot'], abyssYukino:['bottleKeep','bill'],
  estelle:['recollection','rewindTime'], wraithSayo:['funeralBell','soulGuidance'], luluka:['bubbleVeil','mermaidHeal'],
  teito:['emperor','imperialOrder'], sho:['dualWield','lightningFlash'],
  shion:['counter','distortion'], mireia:['heavyArmor'], abyssTsubaki:['ironWall','tower096'], nagi:['meikyoShisui','massVolley'],
  mika:['enchantment','charmSong'], rose:['loadedHand','fateScale'], nereis:['deepPrison','deepPressure'], lucrezia:['venom','poisonedChalice'],
  kotone:['allure','roaringRiff'], kanade:['beat','improvisation'], mirua:['laceration','crimsonMist'], meldy:['resuscitation','terminalPrescription'],
  yuzu:['dualWield','mistDissolution'], baal:['rage','earthShatter'], meilin:['venom','nectarBlossom'], yuito:['intercept','ironCleave'],
  lucia:['laceration','bloodBlossom'], bastet:['timeSteal','sandsOfStasis'],
  mikoto:['mirror096','absoluteRelease'], archeterna:['progenitor','ancestralRite'], youngTatsuya:['hostessKiller','youngTatsuya'],
  hathor:['interception096','maternalBlessing'], luna:['spotlight','soloStage'], melusine:['venomScale','venomSerpent'],
  valeria:['bloodQueen','bloodMirror'], celestia:['sacredShield','absoluteGuard'], abyssReika:['star096','bill'],
  luciana:['doubleDice','highLow'], chronoa:['foresight','doomsdaySelection'], nephilia:['deadQueen','gatesOfYomi'],
  abyssKanon:['helper','champagneCall'], minaria:['seaBlessing','lifeTide']
};
const roleTrait096={attacker:'assault',tank:'stoneWall',shooter:'supportRange',magician:'mana',healer:'treatment'};
const passiveChanges096={
  assault:['強襲','隣接する敵への攻撃時、ATK＋50%。'],
  stoneWall:['守護','上下左右の味方をかばう。タンク同士も対象。1Hitに1回、連鎖なし。'],
  mana:['魔力蓄積','自軍ターンごとにATK＋30%（上限なし）。支援を含む攻撃後、回避・無効でも全解除。'],
  treatment:['治癒','上下左右の味方が被弾して生存するたび、次の一撃の前に自身のATK100%分回復。'],
  withhold:['おあずけ','本人の通常攻撃から連携終了まで、実際の被弾者への治癒を半減。'],
  ironWall:['鉄壁','被ダメージを20%軽減。他の軽減と乗算。'],
  heavyArmor:['重装甲','距離2以上からの被ダメージを50%軽減。他の軽減と乗算。'],
  counter:['反撃','ダメージを受けて生存したとき、射程内の攻撃者に50%でATK100%の反撃。'],
  rage:['憤怒','被ダメージ時に50%で反撃。反撃ごとにATK＋1、上限なし。',['counter']],
  dualWield:['二刀','通常攻撃と支援攻撃は2Hit。必殺には追加なし。'],
  regularClient:['本指名','最後に通常攻撃した敵への支援は距離無制限。'],
  tomboy:['おてんば','自力移動ごとに戦闘中ATK＋1、最大＋5。'],
  strategist:['軍師','自身を含む味方の支援1参加ごとに自身のATK＋1、最大＋5。'],
  emperor:['帝王','自身が移動しなかった自軍ターン終了時にATK＋1、最大＋5。'],
  windfall:['一攫千金','通常・支援の会心不発でチップ＋1（最大3枚）。会心率25%に1枚ごと＋20ポイント。',['lastChance']],
  loadedHand:['イカサマの手','相手のゲージが偶数なら通常・支援が確定会心。自身の会心倍率250%。',['winningBet']],
  funeralBell:['弔いの鈴','味方が敵に捕獲されると自身のゲージ＋2。捕獲された駒は敵軍1ターン再出撃不可。',['lingeringAttachment']],
  bubbleVeil:['泡のヴェール','自身の回避率40%。'],
  deepPrison:['深海の檻','通常・支援でダメージを与えた敵の支援を次の敵軍ターン終了まで封じる。'],
  seaBlessing:['海の祝福','上下左右の味方の被ダメージを30%軽減。'],
  venom:['猛毒','通常・支援でダメージを与えるたび毒＋1。'],
  laceration:['裂傷','通常・支援でダメージを与えるたび出血＋1。'],
  mirror096:['明鏡止水','通常・支援・反撃は2Hit。実ダメージごと明鏡＋1（最大10）。1つで回避＋10%。回避で半数消費（切上げ）、射程内なら残り1つを消費し見切反撃。必殺では蓄積しない。',['dualWield','meikyoShisui','evasionCounter']],
  progenitor:['始祖','飛行。味方ターンに距離3以内の敵へ出血＋1、敵ターンに自身を狙わせる。HP減少率で最大70%回避。回避でATK・ゲージ・敵全体の出血各＋1。被弾生存で80%反撃し命中で出血＋1。敵撃破で相手の出血数%分、自身の最大HP基準で回復。',['progenitorVampirism','flight']],
  hostessKiller:['キャバ嬢キラー','通常・支援・反撃は2Hit。存続25人へのダメージ2倍。本人が対象を倒すたび最大HPの5%回復。',['dualWield']],
  interception096:['迎撃','被ダメージ時、射程4以内なら50%でATK100%反撃。移動直後の直接通常攻撃には100%。',['intercept','counter']],
  spotlight:['スポットライト','敵ターン開始時に距離3以内の敵を引き付ける。30%回避で魅了＋1。攻撃を受けるたび回避時もATK＋10%（独擅場と計＋100%まで）。',['attention','allure']],
  venomScale:['毒鱗','通常・支援・反撃でダメージを与えると毒＋1。被ダメージ時は攻撃者に毒＋1、50%で反撃。',['venom','counter']],
  bloodQueen:['血の女王','通常・支援・反撃で実ダメージを与えると出血＋2。被ダメージ20%軽減、10%で無効化。',['bloodLoss','ironWall','queen']],
  sacredShield:['聖盾','被ダメージを20%軽減。かばった場合は合計40%軽減。'],
  star096:['売れっ子','通常・支援の実ダメージごと魅了＋1。魅了中の敵1体につきATK＋20%、最大＋100%。',['popular','enchantment']],
  doubleDice:['ダブルダイス','開幕ゲージ＋2。通常・支援の会心（2倍）とハイローは独立2回抽選。自軍3ターン目まで各50%、以後各25%。',['earlyBird','luckyStart']],
  foresight:['未来視','敵軍ターンごとの最初の1Hitは回避率＋70%。元対象のゲージ1につき与ダメージ＋20%、最大＋100%。',['finalHour']],
  deadQueen:['死者の女王','敵味方問わず捕獲ごとにゲージ＋1。自軍駒台の捕獲手駒1体につきATK＋20%、最大＋100%。',['soulEater']]
};
const support097=Object.freeze({...oldPassives.supportAttack,trigger:'allyNormalOrAttackUltimate',
  description:oldPassives.supportAttack.description.replace('味方の通常攻撃対象','味方の通常攻撃または敵単体への攻撃必殺（範囲・全体・複数対象を除く）の全段・固有追撃後、指定した敵')});
const personalPassives099={
  reaperXIII:{id:'reaperXIII',name:'死神のⅩⅢ',archiveId:'PAS-00147',hooks:Object.freeze(['flight']),description:'飛行。敵味方の駒を飛び越えて空きマスに移動できる。足止めは有効。回避率13%、被ダメージ13%カット。敵味方の駒が倒れるたび、戦闘中のATK・最大HPが育成後の値の13%ずつ上昇し、戦闘開始時の最大HPの13%を回復。盤上で自軍ターンを13回終えるごとに、KING以外の敵1体をランダムで即死させる。'},
  goldfishDance:{id:'goldfishDance',name:'金魚の舞',archiveId:'PAS-00146',description:'自身の回避率＋30%。'},
  wingShield:{"id":"wingShield","name":"翼の盾","archiveId":"PAS-00133","description":"《守護》でかばったとき、自身の被ダメージを20%軽減。"},
  eternalLight:{"id":"eternalLight","name":"消えぬ灯","archiveId":"PAS-00134","description":"被弾後のHPが半分以下の味方には、自身の《治癒》の回復量＋50%。"},
  pairedStars:{"id":"pairedStars","name":"並び星","archiveId":"PAS-00135","description":"隣接する味方の攻撃に支援する際、自身の支援ダメージ＋30%。"},
  guardingUmbrella:{"id":"guardingUmbrella","name":"守り傘","archiveId":"PAS-00136","description":"隣接する味方が、距離3以上の敵から受ける攻撃ダメージを20%軽減。"},
  snowWatch:{"id":"snowWatch","name":"雪待ち","archiveId":"PAS-00137","description":"自ら待機すると、魔力蓄積が追加で1回分たまる。"},
  scytheWound:{"id":"scytheWound","name":"鎌傷","archiveId":"PAS-00138","description":"通常攻撃でHPを削った敵は、次に受ける回復1回が半減。重複しない。"},
  pearlShell:{"id":"pearlShell","name":"真珠殻","archiveId":"PAS-00139","description":"自身のHPが満タンのとき、受ける攻撃ダメージを50%軽減。各Hit直前に判定。"},
  sharingNut:{"id":"sharingNut","name":"おすそわけ","archiveId":"PAS-00140","description":"支援に参加すると、攻撃を始めた味方を自身のATK50%分回復。1連携につき1回。"},
  staticCharge:{"id":"staticCharge","name":"静電気","archiveId":"PAS-00141","description":"攻撃でHPを削られて生き残ると、魔力蓄積＋1回分。多段も1攻撃につき1回。"},
  appraisal:{"id":"appraisal","name":"値踏み","archiveId":"PAS-00142","description":"HP満タンの敵に対する自身の攻撃ダメージ＋25%。各Hit直前に判定。"},
  manaAppraisal:{"id":"manaAppraisal","name":"魔力鑑定","archiveId":"PAS-00143","description":"必殺ゲージ4以上の敵に対する自身の攻撃ダメージ＋25%。"},
  accomplice:{"id":"accomplice","name":"共犯","archiveId":"PAS-00144","description":"別の味方が隣接する敵に通常攻撃を当てると、自身の必殺ゲージ＋1。1攻撃につき1回。"},
  stagePosition:{"id":"stagePosition","name":"立ち位置","archiveId":"PAS-00145","description":"味方が2体以上隣接している間、自身が与える回復量＋25%。"},
};
function passiveCopy105(source){
  // Short, single-effect entries can serve as their own brief.
  const defs=Object.fromEntries(Object.entries(source).map(([id,p])=>[id,[p.description]]));
  return {...defs,
    supportAttack:['味方の攻撃後に支援。連携でATK150%→200%→250%…','通常・敵単体への攻撃必殺の全段と追撃後、生存した元の敵が射程内ならID順に攻撃。','範囲・全体・複数対象・支援からは発生しない。降臨王を除く全駒共通。','実行順に＋50ポイント。多段も同倍率。各Hit切り捨て・最低1。行動ごとにリセット。《シャンパンコール》中はさらに＋50ポイント。'],
    seaBlessing:['隣接味方にダメージ軽減30%','自身を除く。同名効果は重複しない。'],
    deepPrison:['通常・支援で実HP減少時に《支援封じ》','次の敵軍ターン終了まで。'],
    hostessKiller:['通常・支援・反撃は2Hit。存続25人へのダメージ2倍','本人が対象の25人のいずれかを倒すたび、自身の最大HPの5%を回復。'],
    doubleDice:['開幕ゲージ＋2、会心と《ハイロー》は2回抽選','通常・支援の会心は200%。独立抽選で1回以上成功なら発動。自軍3ターン目まで各50%、以後各25%。'],
    loadedHand:['敵のゲージが偶数なら通常・支援が確定会心','自身の会心は250%。0も偶数に含む。'],
    windfall:['チップで通常・支援の会心率25～85%','会心不発で＋1枚（回避を除く）。最大3枚、各＋20ポイント。《ジャックポット》で全消費。'],
    deadQueen:['捕獲でゲージ＋1、捕獲手駒でATK最大＋100%','捕獲は敵味方を問わず加算。自軍駒台の捕獲手駒1体につきATK＋20%。'],
    resuscitation:['再出撃した手駒に必殺ゲージ＋2','《終末の処方》による再出撃も対象。'],
    funeralBell:['味方が捕獲されると自身のゲージ＋2','捕獲された駒は敵軍ターン1回、再出撃不可。'],
    businessCard:['敵ごとに通常・支援で初めてHPを減らすと魅了＋2','生存した受け手1体につき戦闘中1回。'],
    helper:['支援参加で起点の味方の必殺ゲージ＋1','通常攻撃からの支援に参加した所持者1人につき1回。多段でも同じ駒は1回。'],
    brushOff:['攻撃者の魅了1つにつきダメージ軽減10%','最大50%。'],
    bottleKeep:['余剰ゲージを最大3保管','必殺発動後に自身へ還元。'],
    popular:['魅了中の敵1体につきATK＋20%','最大＋100%。'],
    terrainAdvantage:['外周でダメージ軽減20%、四隅で40%'],
    foresight:['敵のゲージで与ダメージ最大＋100%、初撃の回避強化','元の対象の必殺ゲージ1につき＋20%。敵軍ターンごと最初の1Hitは回避率＋70ポイント。'],
    timeSteal:['通常攻撃で実HP減少時、必殺ゲージを1奪取','自身に加算。1攻撃につき1回。'],
    enchantment:['通常・支援で実HP減少ごとに魅了＋1','生存した受け手のみ。上限10。対象側10ターン、再付与で更新。'],
    laceration:['通常・支援で実HP減少ごとに出血＋1'],
    progenitor:['飛行し、敵を引き付けて出血を重ね、吸血で回復','自軍ターン開始時｜射程3の敵全員に出血＋1。敵軍ターン開始時｜射程3の敵に攻撃先固定。','被攻撃時｜HP減少率ぶん回避（最大70%）。回避でATK・必殺ゲージ・盤上の敵全員の出血が各＋1。','実HP減少後に生存｜射程内なら80%で反撃。命中時に出血＋1。','敵直接撃破時｜敵の出血数%ぶん自身の最大HPを基準に回復。'],
    beat:['盤上で自軍ターン終了ごとに必殺ゲージ＋1','本人の行動回数を問わず最大5。'],
    venom:['通常・支援で実HP減少ごとに毒＋1'],
    allure:['回避率30%。回避ごとに攻撃者へ魅了＋1','魅了は上限10。付与ターンを除き対象側10ターン、再付与で更新。通常攻撃ごとに1回、1つにつき10%で自傷を抽選。二刀は2Hit、支援なし。'],
    cowKin:['盤上の他の牛娘族1体ごとに最大HP×1.2','自軍の生存BOVのみ。自身・駒台・控えは対象外。育成後の最大HPに乗算し最後に切り捨て。ATK不変。','補正変化時だけ基礎残HP比率を維持。階層終了で解除。'],
    intercept:['移動直後の敵の通常攻撃に確定反撃','直接受けてHPが減り反撃できる時のみ。支援・反撃・移動なしの攻撃は通常の率。'],
    rage:['実HP減少時50%で反撃、反撃ごとにATK＋1','加算上限なし。'],
    heavyArmor:['距離2以上からのダメージ軽減50%','他の軽減と乗算。'],
    meikyoShisui:['実HP減少を与えるごとに明鏡＋1、回避率最大100%','最大10、各10ポイント。回避で半数消費（切り上げ）。《絶対領域解放》の直接Hitでは蓄積しない。'],
    inspiration:['隣接味方のATKを基礎値の50%強化','複数の鼓舞を加算し、最後に切り捨て。'],
    stoneWall:['隣接味方をかばう','タンク同士も対象。1Hitに1回、連鎖なし。肩代わり時も治癒の対象。'],
    ironWall:['ダメージ軽減20%','他の軽減と乗算。'],
    counter:['射程内の攻撃者に50%でATK100%の反撃','実HP減少後に生存した時。'],
    dualWield:['通常・支援は2Hit','必殺には追加しない。'],
    reaperXIII:['飛行し、戦闘不能ごとに成長。13ターンごとに即死判定','回避率13%、ダメージ軽減13%。足止めは有効。','敵味方の戦闘不能ごとに戦闘中のATK・最大HPが育成後の値の13%ずつ上昇。初期最大HPの13%を回復。','盤上で自軍ターンを13回終えるごとに非KINGの敵1体をランダムで即死させる。'],
    snowWatch:['自ら待機すると魔力蓄積＋1回分'],
    scytheWound:['通常攻撃で実HP減少時、次の回復1回を半減','対象に鎌傷を付与。重複なし。'],
    sharingNut:['支援で起点の味方を自身のATK50%分回復','1連携につき1回。'],
    staticCharge:['攻撃でHPが減り生存すると魔力蓄積＋1回分','多段も1攻撃につき1回。'],
    pearlShell:['満HPなら攻撃のダメージ軽減50%','各Hit直前に判定。'],
    accomplice:['味方が隣接敵に通常攻撃を当てると必殺ゲージ＋1','自身以外が命中させた時。1攻撃につき1回。'],
    mana:['自軍ターンごとにATK＋30%、上限なし','支援を含む攻撃後、回避・ダメージ無効でも全解除。'],
    treatment:['隣接味方の被弾時に自身のATK100%分回復','受け手が生存するたび、次の一撃の前に発動。かばう時も有効。'],
    mirror096:['通常・支援・反撃は2Hit。明鏡で回避・見切','実HP減少を与えるごとに明鏡＋1（最大10）。各回避率＋10ポイント。必殺は蓄積なし。','回避で半数消費（切り上げ）。射程内なら残り1つを消費し見切反撃。'],
    interception096:['射程4で50%反撃、移動直後の直接通常攻撃には100%','実HP減少時にATK100%で反撃。'],
    spotlight:['敵を引き付け、注目でATK最大＋100%','敵軍ターン開始時に射程3の敵が対象。回避率30%。回避で攻撃者に魅了＋1。','攻撃を受けるごとに回避時もATK＋10%。《独擅場》と合算。'],
    venomScale:['通常・支援・反撃の実HP減少ごとに毒＋1','被ダメージ時は攻撃者に毒＋1、50%で反撃。'],
    bloodQueen:['通常・支援・反撃の実HP減少ごとに出血＋2','ダメージ軽減20%、10%でダメージ無効。'],
    sacredShield:['ダメージ軽減20%、かばう時は合計40%'],
    star096:['通常・支援の実HP減少ごとに魅了＋1','魅了中の敵1体につきATK＋20%、最大＋100%。']
  };
}
const basePassives105=legacy095?oldPassives:Object.freeze({...oldPassives,supportAttack:support097,...Object.fromEntries(Object.entries(personalPassives099).map(([id,p])=>[id,Object.freeze(p)])),...Object.fromEntries(Object.entries(passiveChanges096).map(([id,[name,description,hooks]])=>[id,Object.freeze({...oldPassives[id],id,name,description,hooks})]))});
const PASSIVES=legacy095?basePassives105:describe105(basePassives105,passiveCopy105(basePassives105));
const TRAIT_LOADOUTS=legacy095?oldTraits:Object.freeze(Object.fromEntries(Object.entries(MASTER).map(([k,m])=>[k,Object.freeze([roleTrait096[m.role],named096[k]?.[0]].filter(Boolean))])));
const SKILL_LOADOUTS=legacy095?oldLoadouts:Object.freeze(Object.fromEntries(Object.entries(MASTER).map(([k,m])=>[k,k==='king'?oldLoadouts[k]:Object.freeze({ultimate:named096[k]?.[1]||m.role+m.rank})])));
const skillChanges096={
  soulHarvest:{id:'soulHarvest',kind:'ultimate',name:'魂の収穫',archiveId:'SKL-00152',description:'隣接する敵1体にATK（100%＋自身が撃破した敵の数×100%）のダメージ。この一撃で倒すと《死神のⅩⅢ》と合わせて戦闘開始時の最大HPの26%を回復。',range:1,hits:1,damageMultiplier:1,effect:'damage'},
  whiteWingOath:{"id":"whiteWingOath","kind":"ultimate","name":"白翼の誓い","archiveId":"SKL-00139","description":"射程2の自分以外の味方1体に《まもり札》。次に受ける攻撃1Hitを無効化。","effect":"whiteWingOath","target":"ally","range":2},
  lamplightPrayer:{"id":"lamplightPrayer","kind":"ultimate","name":"灯火の祈り","archiveId":"SKL-00140","description":"上下左右の味方全員を、それぞれ自身のATK300%分回復。","effect":"lamplightPrayer","target":"ally","area":1},
  starfallBow:{"id":"starfallBow","kind":"ultimate","name":"星降る弓","archiveId":"SKL-00141","description":"射程5。指定マスとその上下左右の敵に各ATK160%。","centerRange":5,"hits":1,"damageMultiplier":1.6,"effect":"thunder","shape096":"cross"},
  umbrellaRain:{"id":"umbrellaRain","kind":"ultimate","name":"傘しぐれ","archiveId":"SKL-00142","description":"射程4の敵1体にATK200%。命中で《煙幕》を付与し、対象側3ターン支援を封じる。","range":4,"hits":1,"damageMultiplier":2,"effect":"damage"},
  midnightBlizzard:{"id":"midnightBlizzard","kind":"ultimate","name":"白夜吹雪","archiveId":"SKL-00143","description":"射程3。指定マスとその上下左右の敵に各ATK150%。命中した敵を次の敵軍ターン終了まで足止め。","centerRange":3,"hits":1,"damageMultiplier":1.5,"effect":"thunder","shape096":"cross"},
  returningScythe:{"id":"returningScythe","kind":"ultimate","name":"返し鎌","archiveId":"SKL-00144","description":"隣接する敵1体にATK300%。発動時に対象に《鎌傷》が残っていれば400%。","range":1,"hits":1,"damageMultiplier":3,"effect":"damage"},
  mendShell:{"id":"mendShell","kind":"ultimate","name":"殻の繕い","archiveId":"SKL-00145","description":"自身のHPを最大HPの35%分回復。","effect":"mendShell"},
  specialNut:{"id":"specialNut","kind":"ultimate","name":"とっておきの一粒","archiveId":"SKL-00146","description":"射程4の敵1体にATK225%。発動時に対象のHPが半分以下なら325%。","range":4,"hits":1,"damageMultiplier":2.25,"effect":"damage"},
  singleBolt:{"id":"singleBolt","kind":"ultimate","name":"ひと粒落雷","archiveId":"SKL-00147","description":"射程3の敵1体にATK200%。","range":3,"hits":1,"damageMultiplier":2,"effect":"damage"},
  callingCard:{"id":"callingCard","kind":"ultimate","name":"予告状","archiveId":"SKL-00148","description":"射程5の敵1体にATK250%。この必殺に続く味方の支援ダメージ＋20%。","range":5,"hits":1,"damageMultiplier":2.5,"effect":"damage"},
  drainMana:{"id":"drainMana","kind":"ultimate","name":"魔力抜き","archiveId":"SKL-00149","description":"射程3の敵1体にATK190%。命中後、被弾によるゲージ加算を済ませてから最大2を奪い、同じ数を自身へ加算。","range":3,"hits":1,"damageMultiplier":1.9,"effect":"damage"},
  splitLoot:{"id":"splitLoot","kind":"ultimate","name":"山分け","archiveId":"SKL-00150","description":"隣接する敵1体にATK275%。この一撃で捕獲したら、上下左右の味方の必殺ゲージ＋1。","range":1,"hits":1,"damageMultiplier":2.75,"effect":"damage"},
  encore099:{"id":"encore099","kind":"ultimate","name":"アンコール","archiveId":"SKL-00151","description":"射程2の自分以外の味方1体を自身のATK350%分回復し、対象の必殺ゲージ＋1。","effect":"heal096","target":"ally","range":2,"healPercent":350},
  lightningFlash:{description:oldSkills.lightningFlash.description.replace('支援・二刀追加なし。','二刀は重ねず、2Hit後に対象が生き残れば支援判定。')},
  cherryBlossom:{description:oldSkills.cherryBlossom.description.replace('支援・二刀追加なし、','二刀は重ねず、2Hit後に対象が生き残れば支援判定。')},
  nectarBlossom:{description:oldSkills.nectarBlossom.description.replace('猛毒・二刀・支援追加なし。','猛毒・二刀は追加しない。対象が生き残れば支援判定。')},
  ancestralRite:{description:oldSkills.ancestralRite.description.replace('追加支援・二刀なし。','二刀は重ねない。敵を指定し、全段後にその敵が生き残れば支援判定。')},
  windArrow:{...oldSkills.snipe,archiveId:undefined,name:'風読みの一矢',damageMultiplier:2,description:'射程5、敵1体にATK200%。距離4以上なら250%。'},
  companionship:{damageMultiplier:1.5,description:'隣接する敵1体にATK150%×2Hit。二刀は重ねない。'},
  tower096:{...oldSkills.champagneTower,archiveId:undefined,description:'上下左右から1方向を指定。手前から1・3・5マスの敵にATK200%・100%・50%。'},
  mermaidHeal:{kind:'ultimate',name:'マーメイドヒール',effect:'mermaidHeal',target:'ally',area:10,description:'自身以外の味方（王含む）で残HP割合が最低の1体を自動選択し、ATK600%分回復。'},
  highLow:{description:'射程3。大当たりはATK600%、外れは100%。ダブルダイスで独立2回抽選し、どちらか成功なら大当たり。最初の自軍3ターンは実効75%、以後43.75%。会心は重複しない。'},
  doomsdaySelection:{description:'射程3。未来視により敵ゲージ0～5の順にATK300／360／420／480／540／600%。HPを減らした相手のゲージを被弾加算後に0にする。'},
  lifeTide:{centerRange:undefined,column088:false,modern088:false,description:'自身を含む味方全員の毒・出血・魅了を全解除し、自身のATK100%分回復。'},
  deepPressure:{description:'射程3、敵1体と上下左右の敵へ各ATK200%。次の敵軍ターン終了まで支援を封じる。'},
  youngTatsuya:{description:'隣接敵1体へATK150%×2。自身の最大HPの5%を消費（残HP最低1）。戦闘中ATK＋20%、重複可。'},
  absoluteRelease:{description:'明鏡を全消費（0可）。距離1～2の敵全員にATK（200＋30×消費数）%を各1Hit。再蓄積なし。'},
  maternalBlessing:{description:'敵軍3ターン、味方全員の反撃ダメージ2倍。通常の反撃を持たない味方にも反撃率50%を付与。'},
  counterStart:{description:'敵の3行動分、肩代わりを含む被弾時に距離3以内の攻撃者へ30%でATK300%反撃。'},
  imperialOrder:{description:'自身以外の盤上の味方全員に戦闘中ATK＋10%。最大3重。'},
  sandsOfStasis:{hits:1,description:'射程3の非KINGの敵1体にATK50%。敵軍2ターン、行動・支援・反撃・見切を封じる。'},
  mistDissolution:{description:'射程5の敵1体にATK250%。次の敵軍1ターン、回避可能な攻撃をすべて回避。'},
  gatesOfYomi:{description:'射程4の敵1体にATK200%。自軍の捕獲手駒1体につきATK50%で1回追撃。上限なし。'}
};
// First line is the curated brief. Subsequent lines describe triggers and exceptions.
function describe105(source,definitions){
  return Object.freeze(Object.fromEntries(Object.entries(source).map(([id,item])=>{
    const lines=definitions[id];
    return [id,lines?Object.freeze({...item,summary:lines[0],description:lines.join('\n')}):item];
  })));
}
function skillCopy105(source){
  const descent=['味方も再出撃できる手駒も尽きると自動降臨','盤上の自軍非王が0体で発動。手動不可。行動消費なし。','HP・位置・ゲージ・成長を維持。MOV4・RNG1。','以後、自軍ターン終了ごとに育成後ATK＋1（割合補正前）。次階層で石像に戻り、加算を解除。'];
  const royal=['射程無制限｜敵全員に各ATK25%','降臨後、全階層で使用可。盤上のみ各1Hit。挑発・かばう・回避・ダメージ軽減・反撃・見切・捕獲は有効。'];
  const inspire=['射程無制限｜味方単体のATK＋20%','自身を除く盤上の味方。戦闘中、上限なく加算。鼓舞と合算後に切り捨て。撃破・捕獲で解除。'];
  const blood='付与後に1回、盤上の敵味方の出血合計÷20（切り上げ）だけ自身のHPを回復。出血は残り、反射・反撃で追加回復なし。';
  const venom='実HP減少時、生存した受け手に毒＋2。支援・二刀なし。';
  const twice=amount=>['射程3｜敵単体にATK'+amount+'%×2Hit','二刀は重ねず、全段後に元の対象が生存していれば支援判定。'];
  const defs={
    lifeTide:['味方全員の弱体3種を解除し、各ATK100%分回復','射程無制限。自身を含む盤上の味方の毒・出血・魅了を全解除後、発動者のATKを参照。'],
    deepPressure:['射程3｜敵1体を中心に十字5マスの敵に各ATK200%','命中した受け手を次の敵軍ターン終了まで《支援封じ》。'],
    youngTatsuya:['射程1｜敵単体にATK150%×2Hit','自身の最大HPの5%を消費（最低1残す）。戦闘中ATK＋20%、加算可。'],
    highLow:['射程3｜敵単体に大当たりでATK600%、外れで100%','《ダブルダイス》で独立2回抽選。どちらか成功で大当たり。自軍3ターン目までは実効75%、以後43.75%。会心は重ねない。'],
    fateScale:['射程3｜敵単体への通常・支援を確定会心に','発動後、次の自軍1行動の支援終了まで。移動・待機も数える。再付与は期限更新のみ。','味方全員が対象。かばう時も元の敵で判定。ロゼ250%、他200%。自然会心と重複なし。必殺・反撃・他の敵は対象外。直接攻撃なし。'],
    jackpot:['射程3｜敵単体に最大ATK200%→300%→500%','確定時のチップ消費前の率で最大3回抽選。全消費、0枚でも可。','初回失敗はATK100%。以降の失敗は追加なし。失敗・撃破で終了。回避は別判定。チップ獲得なし。'],
    revelation:inspire,devilsWhisper:inspire,valkyrieDescent:descent,luciferDescent:descent,ragnarok:royal,catastrophe:royal,
    gatesOfYomi:['射程4｜敵単体にATK200%＋捕獲手駒ぶん追撃','自軍駒台の捕獲手駒1体につきATK50%で1回。上限なし。'],
    terminalPrescription:['射程3｜敵単体にATK300%＋捕獲時に再出撃','この一撃で撃破・捕獲し戦闘続行なら、そのマスに自軍として満HPで即再出撃。《蘇生処置》も有効。'],
    soulGuidance:['敵駒台から元の味方1体を自軍駒台へ奪還','射程無制限。再出撃済み・生贄・合体などで消滅した駒は対象外。'],
    houseNomination:['射程3｜敵単体に魅了＋3と挑発','敵軍ターン3回、発動者を狙わせる。'],
    extension:['射程3｜敵単体にATK200%＋条件付き再攻撃','次の自軍ターン開始時、同じ敵が射程3以内で攻撃可能なら自動でATK200%。'],
    champagneCall:['味方全員の支援倍率＋50ポイント','発動後の自軍ターン3回、射程無制限。連携順に200%・250%・300%…。起点の通常攻撃は等倍。重複せず再発動で更新。'],
    bill:['射程3｜敵単体にATK200～700%','盤上の敵全員の魅了を全消費。1つにつき＋50ポイント。《売れっ子》を含む消費前のATKを使う。'],
    thrownKiss:['射程3｜敵単体にATK150%＋魅了','実HP減少時、魅了＋3。'],
    fragranceSpread:['射程3｜敵単体の弱体3種を隣接敵全員に複製','毒・出血・魅了を各最大3。元の敵の蓄積は維持。複製した出血は新たに7回。'],
    madBloom:['射程3｜敵単体にATK150～500%','対象の毒・出血・魅了の合計1つにつき＋50ポイント。'],
    cheers:['射程無制限｜ゲージ0の味方全員を2に','自身を除く盤上の味方が対象。'],
    doomsdaySelection:['射程3｜敵単体にATK300～600%','《未来視》込みで元の敵のゲージ0～5に対し順に300・360・420・480・540・600%。','実HP減少時、被弾加算後に《必殺ゲージ消去》。'],
    sandsOfStasis:['射程3｜敵単体にATK50%＋時間停止','KING対象外。命中時、指定した敵が生存なら敵軍ターン2回、行動・支援・反撃・見切を封じる。'],
    rewindTime:['射程無制限｜味方単体の直前の被害を回復','自身を含む生存中の盤上の味方。直前の敵軍ターンに失ったHPを全回復し、毒・出血・魅了・足止めを解除。'],
    counterStart:['自身に射程3・ATK300%の反撃を付与','敵軍ターン3回、かばう時を含め実HP減少時に30%で発動。'],
    imperialOrder:['射程無制限｜他の味方全員のATK＋10%','盤上の味方のみ。戦闘中、加算は3回まで。'],
    lightningFlash:twice(150),cherryBlossom:twice(200),
    charmSong:['射程3｜範囲内の敵全員に魅了＋2','非攻撃。上限10、再付与で期限更新。'],
    ancestralRite:['射程無制限｜敵か味方1体にATK100%＋70%で連続追撃','自身・自軍KING・駒台・控えを除く。敵KING可。','発動時ATK固定。命中ごとに敵味方に出血＋2。二刀なし。回避・0ダメージでも割込後に続行可能なら同じ対象へ毎回独立抽選。上限なし。敵を指定し生存なら全段後に支援判定。','直接撃破時｜実際の受け手の最大HPの15%を自身の最大HPと現在HPへ、固定加算込みATKの50%を自身のATKへ加算。戦闘中のみ。個体ごとに切り捨て、最低保証なし。','直接倒した非王は捕獲・奪還・獲得不可。永久所有駒は次探索で復帰。敵直接撃破なら吸血も発動。味方は吸収のみ。','後の出血死では吸収・吸血・復帰禁止なし。反撃など別攻撃では敵直接撃破時の吸血のみ有効。'],
    bloodBlossom:['射程1｜敵単体にATK100%×3Hit＋出血','実HP減少ごとに生存した受け手に出血＋2。裂傷・吸血なし。',blood],
    crimsonMist:['射程4｜十字5マスの敵に各ATK150%＋出血','実HP減少時、生存した受け手に出血＋3。裂傷・吸血なし。',blood],
    bloodMirror:['射程無制限｜敵全員に出血＋2と自身に反射','KINGを含む盤上の敵に各7回。既存分は延長しない。','敵軍ターン3回、攻撃でHPが減り生存した1Hitごとに実HP減少×攻撃者の有効な出血数÷10を切り捨てて反射。通常反撃より先。反射は防御・反応不可。',blood],
    ironCleave:['射程1｜敵単体にATK250%＋即死判定','命中後、生存した受け手が非王なら10%で即死。0ダメージも可。回避・撃破済みは対象外。'],
    roaringRiff:['射程3｜十字5マスの敵に各ATK200%','空きマスも指定可。味方は対象外。'],
    distortion:['射程4｜範囲内の敵全員に各ATK100%＋足止め','実HP減少時、生存した受け手を対象側2ターン足止め。既存の長い期限は維持。'],
    improvisation:['射程無制限｜敵全員に各ATK0～300%','発動時ATK固定。対象ごとにID順で1%刻みの均等抽選。0%は0ダメージ、正倍率は最低1。'],
    nectarBlossom:['射程1｜敵単体にATK300%＋毒','実HP減少時、生存した受け手に毒＋3。猛毒・二刀なし。対象生存なら支援判定。'],
    poisonedChalice:['射程無制限｜毒状態の敵全員に各ATK150%',venom],
    venomSerpent:['射程3｜範囲内の敵全員に各ATK100%',venom],
    soloStage:['射程無制限｜魅了中の敵全員に各ATK200%','発動時ATK固定。魅了は消費せず、支援・二刀なし。全段後に生存・同陣営で戦闘続行なら、実際に倒した敵1体につき注目＋1。'],
    companionship:['射程1｜敵単体にATK150%×2Hit','二刀は重ねない。'],
    maternalBlessing:['射程無制限｜味方全員の反撃ダメージ2倍','敵軍ターン3回。通常の反撃を持たない味方にも反撃率50%を付与。'],
    earthShatter:['自身の周囲8マスの敵に各ATK200%','斜め・KINGを含む。味方・支援・二刀は対象外。'],
    massVolley:['射程無制限｜敵全員に各ATK50%','盤上のみ。挑発・かばう・回避・ダメージ軽減・反応は有効。支援・二刀なし。'],
    mistDissolution:['射程5｜敵単体にATK250%＋自身に回避','次の敵軍ターン終了まで、回避可能な攻撃をすべて回避。'],
    absoluteGuard:['射程無制限｜味方全員への攻撃をかばう','敵軍ターン3回。KINGも対象。自身への攻撃は対象外。再充填で再使用可。'],
    absoluteRelease:['射程2｜範囲内の敵全員に各ATK200～500%','明鏡を全消費（0可）。1つにつき＋30ポイント。直接Hitで再蓄積なし。'],
    soulHarvest:['射程1｜敵単体にATK100%＋本人の敵撃破ごとに100ポイント','この一撃で撃破すると《死神のⅩⅢ》と合わせて初期最大HPの26%を回復。'],
    whiteWingOath:['射程2｜味方単体に《まもり札》','自身を除く。次にダメージのある攻撃1Hitを無効化。回避・他のダメージ無効では消費せず、重複不可。'],
    lamplightPrayer:['隣接味方全員を各ATK300%分回復','発動者のATKを参照。'],
    starfallBow:['射程5｜十字5マスの敵に各ATK160%'],
    umbrellaRain:['射程4｜敵単体にATK200%＋《支援封じ》','命中時《煙幕》で対象側3ターン、支援を封じる。'],
    midnightBlizzard:['射程3｜十字5マスの敵に各ATK150%','命中時、次の敵軍ターン終了まで足止め。'],
    returningScythe:['射程1｜敵単体にATK300～400%','発動時に対象に《鎌傷》が残っていれば400%、なければ300%。'],
    mendShell:['自身の最大HPの35%分回復'],
    specialNut:['射程4｜敵単体にATK225～325%','発動時に対象のHPが半分以下なら325%、それ以外は225%。'],
    singleBolt:['射程3｜敵単体にATK200%'],
    callingCard:['射程5｜敵単体にATK250%＋支援強化','この必殺に続く味方の支援ダメージ＋20%。'],
    drainMana:['射程3｜敵単体にATK190%','命中時《必殺ゲージ奪取2》','被弾加算後、相手の残量と自身の空きの範囲で最大2を奪う。'],
    splitLoot:['射程1｜敵単体にATK275%＋捕獲時ゲージ増加','この一撃で捕獲すると隣接味方の必殺ゲージ＋1。'],
    encore099:['射程2｜味方単体をATK350%分回復','自身を除く。対象の必殺ゲージ＋1。'],
    windArrow:['射程5｜敵単体にATK200～250%','距離4以上なら250%、それ以外は200%。'],
    tower096:['射程5｜直線上の敵にATK200%・100%・50%','上下左右の1方向を指定。手前から1・3・5マス目の順に適用。'],
    mermaidHeal:['射程無制限｜味方単体をATK600%分回復','自身を除きKINGを含む。残HP割合が最も低い味方を自動選択。']
  };
  for(const rank of 'FEDCBAS'){
    for(const role of ['attacker','tank','shooter','magician','healer']){
      const id=role+rank,skill=source[id],amount=Math.round(skill.damageMultiplier*100);
      const shape='FE'.includes(rank)?'横3マス':'DC'.includes(rank)?'十字5マス':'BA'.includes(rank)?'正方形9マス':'ひし形13マス';
      defs[id]=role==='tank'?['自身にダメージ軽減'+skill.reduction+'%','敵軍ターン3回。']:
        role==='healer'?['射程2｜味方単体をATK'+skill.healPercent+'%分回復','自身を除く。発動者のATKを参照。']:
        role==='magician'?['射程3｜'+shape+'の敵に各ATK'+amount+'%','味方は対象外。']:
        ['射程'+skill.range+'｜敵単体にATK'+amount+'%'];
    }
  }
  return defs;
}
const baseSkills105=legacy095?oldSkills:Object.freeze({...oldSkills,...Object.fromEntries(Object.entries({...generic096,...skillChanges096}).map(([id,data])=>[id,Object.freeze({...oldSkills[id],...data,id})]))});
const SKILLS=legacy095?baseSkills105:describe105(baseSkills105,skillCopy105(baseSkills105));
const visualSources096={attacker:'heavyStrike',tank:'fortress',shooter:'snipe',magician:'roaringRiff',healer:'rewindTime'};
const SKILL_VISUALS=legacy095?oldVisuals:Object.freeze({...oldVisuals,
  whiteWingOath:oldVisuals.rewindTime,
  lamplightPrayer:oldVisuals.rewindTime,
  starfallBow:oldVisuals.roaringRiff,
  umbrellaRain:oldVisuals.snipe,
  midnightBlizzard:oldVisuals.roaringRiff,
  returningScythe:oldVisuals.heavyStrike,
  mendShell:oldVisuals.rewindTime,
  specialNut:oldVisuals.snipe,
  singleBolt:oldVisuals.snipe,
  callingCard:oldVisuals.snipe,
  drainMana:oldVisuals.snipe,
  soulHarvest:oldVisuals.heavyStrike,
  splitLoot:oldVisuals.heavyStrike,
  encore099:oldVisuals.rewindTime,
  windArrow:oldVisuals.snipe,tower096:oldVisuals.champagneTower,mermaidHeal:oldVisuals.rewindTime,...Object.fromEntries(Object.keys(generic096).map(id=>[id,oldVisuals[visualSources096[id.slice(0,-1)]]]))});

const PASSIVE_LOADOUTS=Object.freeze(Object.fromEntries(Object.keys(MASTER).map(type=>[type,Object.freeze(['supportAttack',...(TRAIT_LOADOUTS[type]||[])])])));

// Apply one cumulative multiplier to trained stats, before battle bonuses.
function reaperStat(piece, trained) {
  const count=piece.reaper103?.fallen;
  return count?Math.floor(trained*(100+13*count)/100):trained;
}

/* Individual growth is separate from the unchanged base character master. */
const BALANCE_RULES=Object.freeze({version:50,statVersion:56,suppaPerAlly:10,suppaAttackPerAlly:3,commandAttack:2,rageAttack:1,royalAttack:1,baseHpTarget:200});
const Growth = (() => {
  const coefficients = Object.freeze({ F:1, E:2, D:3, C:4, B:5, A:7, S:10 });
  const ranks = !legacy095?Object.freeze(Object.fromEntries(Object.entries(MASTER).map(([type,m])=>[type,m.rank||"F"]))):Object.freeze({...{"minaria":"S","nereis":"A","luluka":"B"},...{"waxSealGatekeeper":"D","chippedHornBrawler":"C","cageJailer":"C","blackWingTaxCollector":"C","moltenSiegeDemon":"B","fallenStandardBearer":"B","copperDuelist":"B","mirrorPrisonWarden":"A","ashWingExecutioner":"A","thronelessDemonKing":"S","maskedBroker":"D","coinEater":"C","hourglassScrivener":"C","roseContractDemon":"B","equivalentArchduke":"A","candelabrumLilith":"C","twilightLilith":"B","waterMirrorLilith":"B","frozenMoonLilith":"A","eternalNightLilith":"S","dreamPerfumer":"D","moonWindowDiva":"C","dreamInnServer":"C","scarletDancer":"C","blackRoseMaid":"B","pearlDiviner":"B","thornRingmaster":"B","dreamPathThief":"A","amberPerfumer":"A","nightmareBride":"S"},...{"youngTatsuya":"S","luciana":"S","rose":"A","milly":"B"},...{"shellHatchling":"F","copperScaleDrake":"E","sailWingDragon":"D","whistleDragon":"C","cliffClawDragon":"C","dragonGatekeeper":"B","thunderHornWyvern":"B","frostCrownDragon":"A","meteoricIronDragon":"A","crimsonAncientDragon":"S","cloudWhelp":"F","bellDragon":"E","waterfallAzureDragon":"D","millstoneDragon":"C","whirlpoolDragon":"C","oniMaskDragon":"B","goldenRingDragon":"B","sakuraDragonPrincess":"A","sunWheelDragon":"A","heavenDrumThunderDragon":"S","glassWingDragon":"E","magnetiteDragon":"D","crystalTailDragon":"D","starReadingDragonkin":"C","moltedDragon":"C","boringDragon":"B","twinMirrorDragon":"B","eclipseDragon":"B","deepSeaLanternDragon":"A","starDevourerDragon":"S"},lateGirl:"F",sleepyGirl:"F",homeClubMember:"F",chatterGirl:"F",umbrellaGirl:"E",failingStudent:"E",afterSchoolGal:"E",windowHonorStudent:"D",sukeban:"D",classPresident:"C",tableTennisPlayer:"F",sportsManager:"F",rhythmicGymnast:"E",volleyballPlayer:"E",relayRunner:"D",tennisPlayer:"D",cheerClubMember:"C",kendoClubMember:"C",basketballAce:"B",substituteKeeper:"B",gardeningClubMember:"F",artClubMember:"F",photoClubMember:"E",broadcastCommittee:"E",cleaningCommittee:"D",dramaClubMember:"D",disciplineCommittee:"C",quizClubMember:"C",windBandMember:"B",studentCouncilMember:"B",nephilia:"S",meldy:"A",wraithSayo:"B",abyssHimari:"D",abyssKoharu:"D",abyssRino:"D",abyssYumi:"D",abyssMiku:"C",abyssMadoka:"C",abyssYui:"C",abyssHina:"B",abyssTsumugi:"B",abyssKanon:"A",abyssRuka:"D",abyssAnna:"D",abyssRena:"D",abyssEma:"D",abyssBeni:"C",abyssNatsu:"C",abyssJuri:"C",abyssKaren:"B",abyssSara:"B",abyssTsubaki:"A",abyssShizuku:"D",abyssMari:"D",abyssIto:"D",abyssHonoka:"D",abyssRan:"C",abyssMio:"C",abyssSae:"C",abyssKaguraShion:"B",abyssYukino:"B",abyssReika:"S",springFlowerSeller:"F",seamstress:"F",clogCourier:"F",pastryGirl:"F",ferryGirl:"F",tavernGirl:"F",bellGirl:"E",glassGirl:"E",flagGirl:"E",cauldronCook:"E",shieldPage:"F",starChartApprentice:"F",lanternScout:"F",noviceSwordDancer:"F",treasureAppraiser:"F",trumpetApprentice:"F",meteorArcher:"E",tinyHammerHero:"E",balloonExplorer:"E",whiteWingWarder:"E",moonRabbitGirl:"F",cloudSheepGirl:"F",nutSquirrelGirl:"F",pearlMermaid:"F",windChimeFoxGirl:"F",hatterCatGirl:"F",flowerCrownElf:"E",sandSeaWolfGirl:"E",stardustDevil:"E",amberHornDragonGirl:"E",courtMaid:"D",rosePerfumer:"D",winemaker:"D",femaleCaptain:"D",whiteGloveButler:"D",tavernDiva:"D",silverKnight:"C",redRoseLady:"C",palaceMage:"C",maskedPhantomThief:"C",teahouseOwner:"D",scarletParasolArtist:"D",biwaPlayer:"D",blackHairedSwordswoman:"D",jadeApothecary:"D",foreignDancer:"D",snowCamelliaMaiden:"C",hundredFlowerCourtesan:"C",goldenFanStrategist:"C",crimsonWarlord:"C",whiteSnakeBeauty:"D",blackPantherWarrior:"D",butterflyFairy:"D",coralMermaid:"D",darkElfBeauty:"D",whiteWolfHunter:"D",moonlightVampire:"C",fallenAngelDiva:"C",nineTailedFox:"C",azureDragonPrincess:"C",sparrow:"F",tanuki:"F",flyingSquirrel:"F",firefly:"F",pillBug:"F",katydid:"F",sikaDeer:"E",kingfisher:"E",rhinocerosBeetle:"E",stagBeetle:"E",takoyakiVendor:"F",goldfishGirl:"F",ramuneVendor:"F",maskVendor:"F",cottonCandyVendor:"F",hyottoko:"F",fireworksMaker:"E",mikoshiBearer:"E",taikoDrummer:"E",kaguraMaiden:"E",lanternBoy:"F",ghostSandals:"F",karakasa:"F",candyApple:"F",pinwheelSpirit:"F",origamiCrane:"F",daruma:"E",manekiNeko:"E",lionDancer:"E",goldfishDragon:"E",chronoa:"S",bastet:"A",estelle:"B",chick:"F",squirrel:"F",hedgehog:"F",mole:"F",duck:"F",piglet:"F",hen:"E",boar:"E",alpaca:"E",kangaroo:"E",bakersDaughter:"F",woodcutter:"F",fisher:"F",laundryGirl:"F",postman:"F",drunkard:"F",blacksmith:"E",innkeeper:"E",bard:"E",dancer:"E",candleBoy:"F",jarFrog:"F",cottonCloud:"F",walkingCactus:"F",ghostBroom:"F",pebble:"F",gemHermitCrab:"E",balloonFish:"E",clockworkBeetle:"E",spellbook:"E",celestia:"S",mireia:"A",lynette:"B",calicoCat:"F",shibaDog:"F",whiteRabbit:"E",bat:"F",farmer:"F",villageGirl:"F",merchant:"E",willOWisp:"F",ghost:"E",poisonMushroom:"E",ogre:"D",teito:"B",rihito:"B",sho:"B",shogiClubMember:"C",libraryCommittee:"C",ordinaryStudent:"C",judoClubMember:"D",soccerClubMember:"D",baseballClubMember:"D",mika:"A",archeterna:"S",lucia:"A",mirua:"A",valeria:"S",kobold:'F',mandragora:'F',metalSpider:'F',apprenticeSwordsman:'F',apprenticeMage:'F',foxCub:'F',yuito:'A',iori:'B',kyudoGirl:'D',trackGirl:'C',delinquent:'D',skeleton:'E',lizardman:'E',killerBee:'E',mimic:'E',thief:'E',nun:'E',owl:'E',highMage:'B',kotone:'A',shion:'A',kanade:'A',luna:'S',meilin:'A',lucrezia:'A',melusine:'S',lichLord:'A',iceWitch:'A',magicGolem:'B',hathor:"S",baal:"A",nandi:"B",nagi:"A",yuzu:"A", kirin:'S',fenrir:'A',dullahan:'B',kunoichi:'C',wyvern:'D',bandit:'E',wolf:'F', king:'F', slime:'F', hamster:'F', goblin:'E', knight:'F', archer:'F', orc:'D', mage:'C', golem:'B', dragon:'S', mikoto:'S', heavyKnight:'B',adamantiteGolem:'S',goldenBehemoth:'A',ironGolem:'B',stoneTurtle:'C',shieldSoldier:'D',gargoyle:'E',royalGuard:'F' });
  const level = piece => Number.isSafeInteger(piece.level) && piece.level > 0 ? piece.level : 1;
  const rank = piece => ranks[typeof piece === 'string' ? piece : piece.kingType077||piece.type];
  const required = piece => level(piece) * 100 * coefficients[rank(piece)];
  const stars=piece=>piece.type==='king'?1:Number.isInteger(piece.awakening)&&piece.awakening>=1&&piece.awakening<=10?piece.awakening:1;
  const stats = piece => {
    const king=piece.type==='king',base=characterInfo(piece),star=stars(piece),g=king?0:Math.min(star-1,4),r=king?0:Math.max(star-5,0),lv=level(piece)-1;
    if(!legacy095&&base.role&&base.role!=='king'){
      const scale=(100+5*lv)*[0,100,105,110,115,120,130,140,150,160,180][star];
      const cows=piece.cowAllies||0;
      const hp=Math.floor(base.hp*scale/10000),atk=Math.floor(base.atk*scale/10000);
      return {hp:Math.floor(hp*(piece.kingType077?piece.kingHpMultiplier077:1)*6**cows/5**cows),atk:Math.floor(atk*(piece.kingType077?1.5:1))};
    }
    const normalHP=Math.floor(Math.floor((base.hp+(piece.suppaBonus||0))*(100+8*lv+10*g+20*r)/100)*(piece.kingType077?piece.kingHpMultiplier077:kingHpScale(piece))),cowCount=base.species==='BOV'?piece.cowAllies||0:0;
    return {hp:piece.lightMusicAllies?Math.floor(normalHP*6**cowCount/5**cowCount*(100+5*piece.lightMusicAllies)/100):Math.floor(normalHP*6**cowCount/5**cowCount),atk:Math.floor(Math.floor((base.atk+(piece.suppaBonus||0)/BALANCE_RULES.suppaPerAlly*BALANCE_RULES.suppaAttackPerAlly)*(100+10*lv+5*g+10*r)/100)*(piece.kingType077?1.5:1))};
  };
  function ensure(piece) {
    piece.level = level(piece);
    piece.awakening=stars(piece);piece.awakeningCarry=Number.isSafeInteger(piece.awakeningCarry)&&piece.awakeningCarry>=0&&piece.type!=='king'?piece.awakeningCarry:0;
    if (!Number.isSafeInteger(piece.exp) || piece.exp < 0) piece.exp = 0;
    return piece;
  }
  function addEXP(piece, amount) {
    ensure(piece);
    const from = piece.level, oldMax = stats(piece).hp, total = piece.exp + amount;
    const cost = 100 * coefficients[rank(piece)], base = 2 * from - 1;
    let count = Math.max(0, Math.floor((Math.sqrt(base * base + 8 * total / cost) - base) / 2));
    const consumed = n => cost * n * (2 * from + n - 1) / 2;
    while (count > 0 && consumed(count) > total) count--;
    while (consumed(count + 1) <= total) count++;
    piece.level += count; piece.exp = total - consumed(count);
    if (Object.hasOwn(piece,'maxHp')) {
      piece.maxHp = (reaperStat(piece,stats(piece).hp)+(piece.battleBonus?.hp||0)+(piece.progenitorHPBonus||0))*(piece.itemGiant089?2:1);
      if (piece.hp > 0) piece.hp += (stats(piece).hp-oldMax)*(piece.itemGiant089?2:1);
    }
    return { from, to:piece.level };
  }
  const totalEXP=piece=>100*coefficients[rank(piece)]*level(piece)*(level(piece)-1)/2+(piece.exp||0);
  return Object.freeze({ coefficients, ranks, level, rank, required, stats, ensure, addEXP,stars,totalEXP });
})();

const Awakening=Object.freeze({
  thresholds:Object.freeze([1,2,3,4,5,6,7,8,9,10]),
  legacyThresholds:Object.freeze([1,2,4,7,11,16,22,29,37,46]),
  value(piece){return Growth.stars(piece);},
  roll(depth){return Math.min(10,Math.max(1,Math.ceil(depth/10)));}
});

const RankFusion=Object.freeze({
  ranks:Object.freeze(['F','E','D','C','B','A','S']),required:10,
  next(rank){return this.ranks[this.ranks.indexOf(rank)+1]||null;},
  types(rank){return Object.keys(MASTER).filter(type=>type!=='king'&&MASTER[type].implemented!==false&&Growth.rank(type)===rank);}
});

/* Permanent species records; the key mapping is separate from unit IDs, growth and combat. */
const Discovery=(()=>{
  const typeKeys=Object.freeze(Object.fromEntries(Object.keys(MASTER).map(type=>[type,type])));
  const keyForType=value=>{const type=typeof value==='string'?value:value?.type;return Object.hasOwn(typeKeys,type)?typeKeys[type]:null;};
  const valid=list=>Array.isArray(list)?list.filter(key=>typeof key==='string'&&Object.hasOwn(typeKeys,key)):[];
  function merge(...records){
    const acquired=new Set(records.flatMap(r=>valid(r?.acquired))),encountered=new Set([...records.flatMap(r=>valid(r?.encountered)),...acquired]);
    const order=Object.values(typeKeys);return {version:1,encountered:order.filter(k=>encountered.has(k)),acquired:order.filter(k=>acquired.has(k))};
  }
  function encounter(source,...types){source.catalog=merge(source.catalog,{encountered:types.map(value=>keyForType(value?.kingType077||value)).filter(Boolean)});return source.catalog;}
  function acquire(source,...types){const before=merge(source.catalog).acquired;source.catalog=merge(source.catalog,{acquired:types.map(keyForType).filter(Boolean)});Library.onAcquire(source,source.catalog.acquired.filter(t=>!before.includes(t)));return source.catalog;}
  function migrate(source){
    const legacy=source.catalog?.version!==1;
    source.catalog=merge(source.catalog);
    // Currently owned individuals and explicit grants are authoritative evidence.
    acquire(source,...[source.king,...(source.roster||[])]);
    if(source.grants?.mikoto017===true&&![58,861].includes(source.initialChoice?.version))acquire(source,'mikoto');
    if(legacy){
      for(const reward of [...(source.lastRewardDetails||[]),...(source.player?.pendingRewards||[])])if(typeof reward.rosterId==='string'&&reward.rosterId)acquire(source,reward.type);
      for(const piece of source.expeditionResult?.acquired||[])if(typeof piece.id==='string'&&piece.id)acquire(source,piece.type);
      const q=source.acquisition;
      for(const result of q?.results||[])if(result.success===true&&typeof result.rosterId==='string'&&result.rosterId){const candidate=q.candidates?.find(p=>p.unitId===result.unitId&&p.acquiredId===result.rosterId);if(candidate)acquire(source,candidate.type);}
      const f=source.rankFusionResult;
      if(f&&typeof f.rosterId==='string'&&f.rosterId&&Array.isArray(f.materialIds)&&f.materialIds.length>0&&f.materialIds.every(id=>typeof id==='string'&&id)&&new Set(f.materialIds).size===f.materialIds.length&&Number.isSafeInteger(f.total)&&f.total>=RankFusion.required&&RankFusion.ranks.includes(f.rank)&&f.rank!=='S'&&keyForType(f.type)&&RankFusion.next(f.rank)===f.toRank&&Growth.rank(f.type)===f.toRank)acquire(source,f.type);
      if(source.phase&&source.phase!=='preparation'){
        const pieces=[...(source.units||[]),...(source.hands?.player||[]),...(source.hands?.enemy||[]),...(source.consumedUnits||[])];
        encounter(source,...pieces.filter(p=>p.originSide==='enemy'||p.originSide==null&&p.side==='enemy'));
      }
    }
    return source.catalog;
  }
  const status=(source,type)=>{const key=keyForType(type),record=merge(source.catalog);return record.acquired.includes(key)?'acquired':record.encountered.includes(key)?'encountered':'unseen';};
  return Object.freeze({typeKeys,keyForType,merge,migrate,encounter,acquire,status});
})();

/* Royal gallery flags are independent of ownership and the normal species catalog. */
const RoyalDiscovery=(()=>{
  const legacyKeys=Object.freeze(Object.keys(ROYAL_FORMS)),keys=Object.freeze(['king','valkyrie']);
  const merge=(...records)=>({version:1,unlocked:legacyKeys.filter(k=>records.some(r=>Array.isArray(r?.unlocked)&&r.unlocked.includes(k)))});
  function observe(source,...pieces){source.royalCatalog=merge(source.royalCatalog,{unlocked:pieces.filter(p=>p?.type==='king'&&p.side==='player'&&!p.kingType077).map(characterKey)});return source.royalCatalog;}
  function migrate(source){
    source.royalCatalog=merge(source.royalCatalog);
    if(source.king?.type==='king')observe(source,{type:'king',side:'player',divineForm:'statue'});
    if(['player','enemy','victory','defeat','clear','returned'].includes(source.phase))observe(source,...(source.units||[]),...(source.annihilatedUnits||[]));
    return source.royalCatalog;
  }
  return Object.freeze({keys,merge,observe,migrate});
})();

/* Permanent WD and lifetime clears are independent of crystals and exploration history. */
const Economy=(()=>{
  const number=n=>Number.isSafeInteger(n)&&n>=0?n:0;
  function ensure(source,fallback=null){
    if(source.economy?.version!==78)source.economy={version:78,wd:number(fallback?.wd),clearedFloors:number(fallback?.clearedFloors),freeRefreshes:number(fallback?.freeRefreshes)};
    return source.economy;
  }
  function run(state){
    ensure(state);
    // Old completed victories never enter award(); migration grants no historical rewards.
    if(state.wdRun078?.version!==78)state.wdRun078={version:78,cleared:0,earned:0,awardedFloors:[],last:null};
    return state.wdRun078;
  }
  function award(state){
    const balance=ensure(state),journey=run(state);
    if(journey.awardedFloors.includes(state.floor))return journey.last;
    const count=journey.cleared+1,base=state.floor%10===0?50:10;
    const bonus=count%10===0?(count===10?50:100):count%10===5?10:0;
    const before=balance.wd,totalBefore=balance.clearedFloors;
    balance.wd+=base+bonus;balance.clearedFloors++;
    const rights=Math.floor(balance.clearedFloors/10)-Math.floor(totalBefore/10);
    balance.freeRefreshes+=rights;journey.cleared=count;journey.earned+=base+bonus;journey.awardedFloors.push(state.floor);
    journey.last={floor:state.floor,count,base,bonus,amount:base+bonus,before,balance:balance.wd,total:journey.earned,rights};
    return journey.last;
  }
  return Object.freeze({ensure,run,award});
})();

/* Royal Archive: species-level records and manual WD claims, separate from runs. */
const Library=(()=>{
  const normalTypes=Object.freeze(Object.keys(MASTER).filter(t=>t!=='king'&&MASTER[t].implemented!==false)),normalSet=new Set(normalTypes);
  const types=()=>normalTypes.slice();
  const valid=a=>Array.isArray(a)?[...new Set(a.filter(t=>normalSet.has(t)))]:[];
  function merge(...records){
    const union=k=>valid(records.flatMap(r=>r?.[k]||[])),notified=union('notified'),achieved=union('achieved');
    return {version:79,claimedTypes:union('claimedTypes'),claimedMilestones:[...new Set(records.flatMap(r=>Array.isArray(r?.claimedMilestones)?r.claimedMilestones:[]).filter(n=>Number.isSafeInteger(n)&&n>0&&n<=Math.floor(types().length/10)))].sort((a,b)=>a-b),wanted:union('wanted').filter(t=>!achieved.includes(t)),achieved,notified};
  }
  function ensure(source){source.library079=merge(source.library079);return source.library079;}
  function onAcquire(source,added){
    const q=ensure(source);for(const t of valid(added))if(q.wanted.includes(t)&&!q.achieved.includes(t))q.achieved.push(t);
    q.wanted=q.wanted.filter(t=>!q.achieved.includes(t));
  }
  function reconcile(source){const q=ensure(source),c=Discovery.merge(source.catalog);onAcquire(source,c.acquired);source.library079.wanted=source.library079.wanted.filter(t=>c.encountered.includes(t)&&!c.acquired.includes(t));return source.library079;}
  function stats(source){
    const all=types(),c=Discovery.merge(source.catalog),royals=RoyalDiscovery.keys,unlocked=RoyalDiscovery.merge(source.royalCatalog).unlocked;
    const owned=all.filter(t=>c.acquired.includes(t)),met=all.filter(t=>c.encountered.includes(t)),forms=royals.filter(k=>unlocked.includes(k));
    return {normal:all.length,owned:owned.length,met:met.length,forms:forms.length,royals:royals.length,complete:owned.length+forms.length,total:all.length+royals.length,percent:((owned.length+forms.length)/(all.length+royals.length)*100).toFixed(1)};
  }
  function pending(source){
    const q=merge(source.library079),record=Discovery.merge(source.catalog),acquired=types().filter(t=>record.acquired.includes(t));
    const entries=acquired.filter(t=>!q.claimedTypes.includes(t)),milestones=Array.from({length:Math.floor(acquired.length/10)},(_,i)=>i+1).filter(n=>!q.claimedMilestones.includes(n));
    return {entries,milestones,individual:entries.length*20,bonus:milestones.length*100,total:entries.length*20+milestones.length*100};
  }
  function claim(source){
    const p=pending(source);if(!p.total)return {ok:false,error:'未受取の図鑑報酬はないよ。'};
    const q=ensure(source),e=Economy.ensure(source),before=e.wd;
    q.claimedTypes.push(...p.entries);q.claimedMilestones.push(...p.milestones);e.wd+=p.total;
    return {ok:true,...p,before,balance:e.wd};
  }
  function wanted(source,type,on){
    const q=ensure(source),c=Discovery.merge(source.catalog);if(!on){q.wanted=q.wanted.filter(t=>t!==type);return {ok:true};}
    if(!types().includes(type)||!c.encountered.includes(type)||c.acquired.includes(type))return {ok:false,error:'遭遇済みで永久未入手の通常種だけ登録できるよ。'};
    if(!q.wanted.includes(type))q.wanted.push(type);return {ok:true};
  }
  const isWanted=(source,p)=>merge(source.library079).wanted.includes(p?.kingType077||p?.type||p);
  const notifications=source=>{const q=merge(source.library079);return q.achieved.filter(t=>!q.notified.includes(t));};
  function acknowledge(source){const entries=notifications(source),q=ensure(source);q.notified.push(...entries);return {ok:true,entries};}
  return Object.freeze({types,merge,ensure,onAcquire,reconcile,stats,pending,claim,wanted,isWanted,notifications,acknowledge});
})();

/* Summons are committed before presentation and never join an active expedition. */
const Summoning=(()=>{
  const ranks=Object.freeze([['S',3],['A',7],['B',15],['C',25],['D',25],['E',15],['F',10]]);
  function ensure(source,fallback){if(source.summon080?.version!==80)source.summon080=fallback?.version===80?JSON.parse(JSON.stringify(fallback)):{version:80,sinceS:0,total:0,nextId:1,pending:null,last:null};return source.summon080;}
  function draw(source,count,random=Math.random){
    const q=ensure(source),e=Economy.ensure(source),cost=count*200;
    if(![1,10].includes(count)||q.pending||source.shop081?.pending)return {ok:false,error:'確定済みの召喚結果を先に確認してね。'};
    if(Engine.initialChoicePending(source))return {ok:false,error:'探索で最初の手駒を確定してから召喚できるよ。'};
    if(e.wd<cost)return {ok:false,error:'WDが足りないよ。'};
    const before=e.wd,items=[],acquiredBefore=Discovery.merge(source.catalog).acquired.filter(t=>t!=='king'&&MASTER[t].implemented!==false),wantedBefore=Library.merge(source.library079).wanted.slice();
    for(let i=0;i<count;i++){
      let rank='S';if(q.sinceS<29){let roll=random()*100;for(const[r,w]of ranks){if(roll<w){rank=r;break;}roll-=w;}}
      const pool=Library.types().filter(t=>Growth.rank(t)===rank),type=pool[Math.min(pool.length-1,Math.floor(random()*pool.length))],first=Discovery.status(source,type)!=='acquired';
      const acquired=Engine.acquireExternal(source,type);if(!acquired.ok)throw Error(acquired.error);
      let variant='normal',tease=null;if(rank==='S'){const v=random();variant=v<.5?'rainbow':v<.9?'promotion':'sisters';if(variant==='promotion')tease=['F','E','D','C','B','A'][Math.min(5,Math.floor(random()*6))];}
      q.sinceS=rank==='S'?0:q.sinceS+1;q.total++;items.push({type,ownedId:acquired.piece.id,first,wish:first&&wantedBefore.includes(type),rank,variant,tease});
    }
    e.wd-=cost;for(const item of items)item.ownedCount=source.roster.filter(p=>p.type===item.type).length;
    q.pending={id:'summon-'+q.nextId++,count,cost,before,balance:e.wd,acquiredBefore,wantedBefore,items};return {ok:true,transaction:JSON.parse(JSON.stringify(q.pending))};
  }
  function finish(source,id){const q=ensure(source);if(!q.pending||q.pending.id!==id)return {ok:false,error:'この召喚は確認済みだよ。'};q.last=q.pending;q.pending=null;return {ok:true};}
  return Object.freeze({ranks,ensure,draw,finish});
})();

/* Persistent shops own their offers, hold, stock and discount; views never reroll. */
const Shop=(()=>{
  const ranks=Object.freeze(['F','E','D','C','B','A','S']),prices=Object.freeze({F:50,E:100,D:200,C:400,B:800,A:1600,S:3200}),costs=Object.freeze([200,500,1000,2000,4000,8000]);
  const tables=Object.freeze({F:[70,30,0,0,0,0,0],E:[50,35,15,0,0,0,0],D:[35,30,25,10,0,0,0],C:[25,25,25,18,7,0,0],B:[20,20,23,20,12,5,0],A:[15,15,20,20,17,10,3]});
  function ensure(source,fallback){if(source.shop081?.version!==81)source.shop081=fallback?.version===81?JSON.parse(JSON.stringify(fallback)):{version:81,rank:'F',initialized:false,stock:[],hold:null,nextOffer:1,nextId:1,pending:null,last:null};return source.shop081;}
  const fail=error=>({ok:false,error});
  function stock(source,random=Math.random){
    const q=ensure(source);if(q.rank==='S'){q.stock=[];q.hold=null;return;}
    const held=q.stock.find(x=>x.id===q.hold&&!x.sold),rows=held?[{...held}]:[],used=new Set(rows.map(x=>x.type));if(!held)q.hold=null;
    const count=ranks.indexOf(q.rank)+3;
    while(rows.length<count){
      const candidates=ranks.map((r,i)=>({rank:r,weight:tables[q.rank][i],pool:Library.types().filter(t=>Growth.rank(t)===r&&!used.has(t))})).filter(x=>x.weight&&x.pool.length);let roll=random()*candidates.reduce((n,x)=>n+x.weight,0),chosen=candidates.at(-1);for(const x of candidates){if(roll<x.weight){chosen=x;break;}roll-=x.weight;}
      const type=chosen.pool[Math.min(chosen.pool.length-1,Math.floor(random()*chosen.pool.length))],base=prices[chosen.rank];used.add(type);rows.push({id:'offer-'+q.nextOffer++,type,base,price:base,discount:false,sold:false});
    }
    const fresh=rows.filter(x=>x.id!==q.hold),recommend=fresh[Math.min(fresh.length-1,Math.floor(random()*fresh.length))];recommend.discount=true;recommend.price=Math.floor(recommend.base*.8);q.stock=rows;
  }
  function open(source,random=Math.random){const q=ensure(source);if(!q.initialized){stock(source,random);q.initialized=true;}return {ok:true};}
  function ready(source){const q=ensure(source);return q.initialized&&!q.pending&&!source.summon080?.pending;}
  function offer(source,id){const q=ensure(source);if(q.rank==='S'){if(!Library.types().includes(id))return null;const base=prices[Growth.rank(id)];return {id,type:id,base,price:base,discount:false,sold:false};}const p=q.stock.find(p=>p.id===id);return p?{...p}:null;}
  function hold(source,id,on=true){const q=ensure(source),p=offer(source,id);if(!ready(source)||q.rank==='S'||!p||p.sold)return fail('今は取り置きを変更できないよ。');if(on&&q.hold&&q.hold!==id)return fail('取り置きは1点。先に現在の取り置きを解除してね。');q.hold=on?id:null;return {ok:true};}
  function receipt(source,kind,data){const q=ensure(source);q.pending={id:'shop-'+q.nextId++,kind,...data};return {ok:true,transaction:JSON.parse(JSON.stringify(q.pending))};}
  function buy(source,id){const q=ensure(source),p=offer(source,id),e=Economy.ensure(source);if(!ready(source)||!p||p.sold)return fail('この商品は今は購入できないよ。');if(Engine.initialChoicePending(source))return fail('最初の手駒を確定してから購入できるよ。');if(e.wd<p.price)return fail('WDが足りないよ。');const before=e.wd,rank=q.rank,result=Engine.acquireExternal(source,p.type);if(!result.ok)return result;e.wd-=p.price;if(rank!=='S')q.stock.find(x=>x.id===id).sold=true;if(q.hold===id)q.hold=null;return receipt(source,'buy',{before,balance:e.wd,cost:p.price,rank,offer:p,piece:result.piece,first:result.first,ownedCount:source.roster.filter(x=>x.type===p.type).length});}
  function refresh(source,mode,random=Math.random){const q=ensure(source),e=Economy.ensure(source);if(!ready(source)||q.rank==='S'||!['free','wd'].includes(mode))return fail('今は更新できないよ。');if(mode==='free'&&e.freeRefreshes<1)return fail('無料入れ替え権がないよ。');if(mode==='wd'&&e.wd<50)return fail('WDが足りないよ。');const before=e.wd,rightsBefore=e.freeRefreshes;if(mode==='free')e.freeRefreshes--;else e.wd-=50;stock(source,random);return receipt(source,'refresh',{before,balance:e.wd,cost:mode==='wd'?50:0,mode,rightsBefore,rights:e.freeRefreshes,rank:q.rank});}
  function invest(source,confirmS=false,random=Math.random){const q=ensure(source),i=ranks.indexOf(q.rank),e=Economy.ensure(source);if(!ready(source)||i>=6)return fail('今は投資できないよ。');if(q.rank==='A'&&!confirmS)return fail('取り置き・割引の終了と通常価格への復帰を確認してね。');const cost=costs[i];if(e.wd<cost)return fail('WDが足りないよ。');const before=e.wd,from=q.rank;e.wd-=cost;q.rank=ranks[i+1];stock(source,random);Items.restock(source,random);return receipt(source,'invest',{before,balance:e.wd,cost,from,rank:q.rank,slots:q.rank==='S'?Library.types().length:q.stock.length});}
  function finish(source,id){const q=ensure(source);if(!q.pending||q.pending.id!==id)return fail('確認済みの取引だよ。');q.last=q.pending;q.pending=null;return {ok:true};}
  return Object.freeze({ranks,prices,costs,tables,ensure,open,offer,hold,buy,refresh,invest,finish});
})();

/* Permanent individual metadata; never duplicated into character or skill definitions. */
const OwnedData = Object.freeze({
  ensureAll(pieces) {
    let order=pieces.reduce((max,p)=>Number.isSafeInteger(p.acquiredOrder)&&p.acquiredOrder>0?Math.max(max,p.acquiredOrder):max,0);
    for(const piece of pieces) {
      piece.favorite=piece.favorite===true;piece.locked=piece.locked===true;piece.isNew=piece.isNew===true;
      if(!Number.isSafeInteger(piece.acquiredOrder)||piece.acquiredOrder<1)piece.acquiredOrder=++order;
    }
  },
  species:type=>MASTER[type].species||'UNSET'
});

const EXPLORATION_RULES = Object.freeze({maxFloor:100,checkpointFloors:Object.freeze([10,20,30,40,50,60,70,80,90])});

const ENEMY_RANK_UNLOCKS=Object.freeze({F:1,E:11,D:21,C:31,B:41,A:51,S:61});
const ENCOUNTER_RULES = Object.freeze({stepFloors:10,maxSteps:9,ranks:Object.freeze([
  ['S',1,.5],['A',2,.5],['B',5,1],['C',10,1],['D',17,0],['E',25,-1],['F',40,-2]
].map(([rank,base,step])=>Object.freeze({rank,base,step})))});

/* Player progress is permanent and independent from individual character growth. */
const PlayerProgress = Object.freeze({
  fresh(maxClearedFloor=0) { return {rank:1,exp:0,rewardedRank:1,firstClearedFloors:Array.from({length:Math.min(100,Math.max(0,maxClearedFloor))},(_,i)=>i+1),pendingRewards:[]}; },
  ensure(source,maxClearedFloor=source.records?.maxClearedFloor||0) {
    source.player ||= this.fresh(maxClearedFloor);
    const p=source.player;p.rank=Number.isSafeInteger(p.rank)&&p.rank>0?p.rank:1;
    p.exp=Number.isSafeInteger(p.exp)&&p.exp>=0?p.exp:0;p.rewardedRank??=p.rank;
    p.firstClearedFloors ||= [];p.pendingRewards ||= [];return p;
  },
  capacity:rank=>Math.min(12,Math.max(legacy095?3:5,3+Math.floor(rank/5))),
  nextUnlock:rank=>rank>=45?null:Math.max(legacy095?5:15,(Math.floor(rank/5)+1)*5),
  required:rank=>rank*100,
  crystalReward:(floor,rank)=>floor*(rank+99)
});

/* Permanent recruitment is separate from the 100% in-battle capture rule. */
const Acquisition=Object.freeze({
  ranks:Object.freeze(['S','A','B','C','D','E','F']),
  rates:Object.freeze({S:Object.freeze([5,50]),A:Object.freeze([10,60]),B:Object.freeze([20,70]),C:Object.freeze([40,80]),D:Object.freeze([60,90]),E:Object.freeze([70,100]),F:Object.freeze([80,100])}),
  attempts:rank=>Math.min(5,1+Math.floor(rank/25)),
  nextUnlock:rank=>rank>=100?null:(Math.floor(rank/25)+1)*25,
  bonus:rank=>(rank-1)*.1,
  chance(piece,rank){const [base,cap]=this.rates[Growth.rank(piece)];return Math.min(cap,base+this.bonus(rank))/Awakening.value(piece)/100;}
});

/* Pure battle rules. UI and animation are deliberately outside this module. */
const ITEM_MASTER = Object.freeze({"water":{"id":"water","name":"天然水","rank":"F","price":110,"effect":"heal","amount":15,"description":"HP15回復","image":"assets/items/water.webp"},"potion":{"id":"potion","name":"回復薬","rank":"F","price":200,"effect":"heal","amount":30,"description":"HP30回復","image":"assets/items/potion.webp"},"remedy":{"id":"remedy","name":"万能薬","rank":"E","price":150,"effect":"cleanse","amount":0,"description":"付与デバフを全解除","image":"assets/items/remedy.webp"},"fire":{"id":"fire","name":"火炎瓶","rank":"E","price":150,"effect":"damage","amount":30,"description":"30固定ダメージ","image":"assets/items/fire.webp"},"greaterPotion":{"id":"greaterPotion","name":"上級薬","rank":"D","price":500,"effect":"heal","amount":80,"description":"HP80回復","image":"assets/items/greaterPotion.webp"},"bomb":{"id":"bomb","name":"爆発弾","rank":"D","price":300,"effect":"damage","amount":80,"description":"80固定ダメージ","image":"assets/items/bomb.webp"},"might":{"id":"might","name":"怪力薬","rank":"C","price":250,"effect":"might","amount":0,"description":"この階で実効ATK2倍","image":"assets/items/might.webp"},"giant":{"id":"giant","name":"巨人薬","rank":"C","price":250,"effect":"giant","amount":0,"description":"この階で現在・最大HP2倍","image":"assets/items/giant.webp"},"royalPotion":{"id":"royalPotion","name":"特級薬","rank":"B","price":800,"effect":"healPercent","amount":50,"description":"最大HPの50％回復（切り捨て）","image":"assets/items/royalPotion.webp"},"gravity":{"id":"gravity","name":"重力玉","rank":"B","price":500,"effect":"gravity","amount":40,"description":"残HPの40％ダメージ（最低1）","image":"assets/items/gravity.webp"},"elixir":{"id":"elixir","name":"エリクサー","rank":"A","price":1500,"effect":"healPercent","amount":100,"description":"HP全快","image":"assets/items/elixir.webp"},"charge":{"id":"charge","name":"興奮剤","rank":"A","price":150,"effect":"charge","amount":5,"description":"通常必殺ゲージを5にする","image":"assets/items/charge.webp"},"revive":{"id":"revive","name":"復活薬","rank":"S","price":2000,"effect":"revive","amount":0,"description":"前階までに失った所有手駒をHP全快で駒台へ","image":"assets/items/revive.webp"}});
const Items = (()=>{
 const clone=x=>JSON.parse(JSON.stringify(x)),fresh=()=>({version:89,starterGranted:true,counts:{potion:3}}),run=supply=>({version:89,supply,deferred:{},drops:{},losses:{}});
 function ensure(s){if(!s.items089)s.items089=fresh();return s.items089;}
 function migrate(c,s){let changed=false;if(!c.items089){c.items089=s.items089?clone(s.items089):fresh();changed=true;}if(!s.items089){s.items089=clone(c.items089);changed=true;}if(!s.itemsRun089){s.itemsRun089=run(0);changed=true;}return changed;}
 const active=s=>!!s.expeditionParty?.fixedIds&&!s.expeditionParty.ended;
 const count=(s,id)=>s.items089?.counts?.[id]||0;
 const available=(s,id)=>Math.max(0,count(s,id)-(active(s)?s.itemsRun089?.deferred?.[id]||0:0))+(id==='potion'?s.itemsRun089?.supply||0:0);
 const unlocked=(s,id)=>!!ITEM_MASTER[id]&&'FEDCBAS'.indexOf(ITEM_MASTER[id].rank)<='FEDCBAS'.indexOf(s.shop081?.rank||'F');
 // Stable slot IDs are independent of piece offers and of duplicate item types.
 function restock(s,draw=Math.random){
   const q=Shop.ensure(s),pool=Object.values(ITEM_MASTER).filter(m=>unlocked(s,m.id));
   const pick=rows=>rows[Math.min(rows.length-1,Math.floor(draw()*rows.length))];
   const newly=pool.filter(m=>m.rank===q.rank),items=q.rank==='F'?newly:[pick(newly)];
   while(items.length<Shop.ranks.indexOf(q.rank)+3)items.push(pick(pool));
   for(let i=items.length-1;i>0;i--){
     const j=Math.min(i,Math.floor(draw()*(i+1)));
     [items[i],items[j]]=[items[j],items[i]];
   }
   q.itemBatch100=(q.itemBatch100||0)+1;
   q.items100=items.map((m,i)=>({slot:'item-'+q.itemBatch100+'-'+i,id:m.id,sold:false}));
 }
 function validShelf(s){
   const q=s.shop081,rows=q?.items100;
   if(rows===undefined)return q?.itemBatch100===undefined;
   return Number.isSafeInteger(q.itemBatch100)&&q.itemBatch100>0&&Array.isArray(rows)&&rows.length===Shop.ranks.indexOf(q.rank)+3&&
     rows.every((p,i)=>p?.slot==='item-'+q.itemBatch100+'-'+i&&typeof p.sold==='boolean'&&Object.hasOwn(ITEM_MASTER,p.id)&&unlocked(s,p.id))&&
     (q.rank==='F'?['water','potion'].every(id=>rows.some(p=>p.id===id)):rows.some(p=>ITEM_MASTER[p.id].rank===q.rank));
 }
 function open(s,draw=Math.random){
   if(!Shop.ensure(s).items100)restock(s,draw);
   return {ok:true};
 }
 function buy(s,slot){
   const q=s.shop081,p=q?.items100?.find(x=>x.slot===slot),m=ITEM_MASTER[p?.id],e=Economy.ensure(s);
   if(!m||p.sold||q.pending||s.summon080?.pending||active(s)||!unlocked(s,p.id)||!Number.isSafeInteger(count(s,p.id)+1))
     return {ok:false,error:'この枠は購入できないよ。'};
   if(e.wd<m.price)return {ok:false,error:'WD不足'};
   ensure(s).counts[p.id]=count(s,p.id)+1;
   e.wd-=m.price;p.sold=true;
   return {ok:true,id:p.id,slot,cost:m.price,balance:e.wd};
 }
 function consume(s,id){if(id==='potion'&&s.itemsRun089.supply>0)s.itemsRun089.supply--;else s.items089.counts[id]--;}
 function settle(s,draw=Math.random){
   settleDrop(s,draw);
   if(s.itemsRun089?.restock100){restock(s,draw);delete s.itemsRun089.restock100;}
 }
 function settleDrop(s,draw){const q=s.itemsRun089,p=q?.pendingVictory;if(!p)return;delete q.pendingVictory;const key=String(p.floor);if(Object.hasOwn(q.drops,key))return;const roll=draw(),pool=Object.values(ITEM_MASTER).filter(m=>m.rank===p.rank);const item=roll<.03&&pool.length?pool[Math.min(pool.length-1,Math.floor(roll/.03*pool.length))]:null;q.drops[key]=item?.id||null;q.lastDrop={floor:p.floor,id:item?.id||null};if(item){ensure(s).counts[item.id]=count(s,item.id)+1;s.log.push('アイテム獲得：'+item.name+' ×1');}}
 return Object.freeze({master:ITEM_MASTER,fresh,run,ensure,migrate,active,count,available,unlocked,restock,open,validShelf,buy,consume,settle});
})();

const SPECIES_ORDER=Object.freeze(['HUM','GOL','BST','DEM','UND','DRG','DIV','BOV','IDL','PSN','INS','VAM','SHD','TIM','DMI','WRA','GAM','AQU','RPR']);
function speciesCompare(a,b){const index=p=>{const n=SPECIES_ORDER.indexOf(OwnedData.species(p.type));return n<0?SPECIES_ORDER.length:n;};return index(a)-index(b)||'FEDCBAS'.indexOf(Growth.rank(b))-'FEDCBAS'.indexOf(Growth.rank(a))||Number(characterInfo(a).number||0)-Number(characterInfo(b).number||0)||Growth.stars(b)-Growth.stars(a)||Growth.level(b)-Growth.level(a)||(a.acquiredOrder||0)-(b.acquiredOrder||0);}
const Engine = (() => {
  const WIDTH = 7, HEIGHT = 5;
  const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  const inside = (x, y) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT;
  const find = (state, id) => state.units.find(unit => unit.id === id);
  const active = state => state.phase === 'player' || state.phase === 'enemy';
  const append = (state, message) => {
    state.log.unshift(message);
    state.log.length = Math.min(state.log.length, 60);
  };
  const nextID = (state, prefix) => prefix + state.nextId++;
  const rosterPiece = (state, type, progress = {}) => Growth.ensure({ id: nextID(state, 'r'), type, rankRulesVersion:861, awakeningRulesVersion:83, level:progress.level, exp:progress.exp,awakening:progress.awakening,awakeningCarry:progress.awakeningCarry });
  const unit = (state, type, side, x, y, rosterId = null, progress = {}) => {
    const piece = Growth.ensure({ id: nextID(state, 'u'), type, side, currentSide: side, location: 'board', x, y, level:progress.level, exp:progress.exp,awakening:progress.awakening,awakeningCarry:progress.awakeningCarry });
    if(type==='king'&&progress.kingType077){piece.kingType077=progress.kingType077;piece.kingHpMultiplier077=progress.kingHpMultiplier077;}
    if(type==='king'){piece.royalGrowth=0;piece.royalGrowthClock=0;piece.divineForm='statue';piece.bossHpMultiplier=side==='enemy'&&state.floor%10===0?3:1;}
    piece.hp = piece.maxHp = Growth.stats(piece).hp;
    if(characterKey(piece)==='grimReaper')reaperRecord(piece);
    piece.ultimateGauge=rosterId?Math.max(0,Math.min(5,state.expeditionGauges?.[rosterId]||0)):0;
    if (side === 'player' && rosterId && state.expeditionVitals?.[rosterId]) {
      const status = state.expeditionVitals[rosterId];
      piece.hp = status.unavailable ? 0 : Math.min(piece.maxHp,status.hp);
    }
    // Battle-start provenance never changes when this individual changes sides.
    Object.defineProperties(piece, {
      originSide: { value: side, enumerable: true },
      rosterId: { value: rosterId, enumerable: true }
    });
    return piece;
  };
  const handFor = (state, side) => state.hands?.[side] || [];
  const allBattleUnits = state => [...state.units, ...handFor(state, 'player'), ...handFor(state, 'enemy'), ...(state.consumedUnits||[]),...(state.annihilatedUnits||[])];
  const buffStacks = (piece,id='meikyoShisui') => Math.max(0,Math.min(BUFFS[id].maxStacks,Math.floor(Number(piece?.buffs?.[id])||0)));
  const evasionChance = (piece,state=null) => hasPassive(piece,'progenitor')?Math.min(.7,Math.max(0,1-piece.hp/Math.max(1,piece.maxHp))):Math.min(1,buffStacks(piece)*BUFFS.meikyoShisui.evasionPerStack+(hasPassive(piece,'bubbleVeil')&&(!legacy095||state&&waterAt088(state,piece.x,piece.y)?.side===piece.side)?.4:0)+(hasPassive(piece,'reaperXIII')?.13:0)+(hasPassive(piece,'goldfishDance')?.3:0)+(hasPassive(piece,'allure')?.3:0)+(hasPassive(piece,'quickness')?.5:0));
  const brave069=(s,p)=>hasPassive(p,'brave')&&s.units.filter(q=>q.hp>0&&q.side===p.side).length===2&&s.units.some(q=>q.hp>0&&q.side===p.side&&q.type==='king');
  const normalRange069=(s,p)=>affected(s,p.id,'blind')?1:characterInfo(p).range+(p.studyAhead072?.side===p.side?2:0)+(hasPassive(p,'elegance')&&p.hp===p.maxHp?1:0);
  const passThrough069=(s,p,q)=>flies073(s,p)||q.side===p.side&&hasPassive(q,'guide');
  const mobile069=(s,p)=>!stopped068(s,p)&&!affected(s,p.id,'immobilize')&&movementRange(s,p)>0;
  const bleedTotal076=s=>Object.hasOwn(s,'bleedTotal076')?Math.max(0,Number(s.bleedTotal076)||0):(s.units||[]).filter(p=>p.hp>0).reduce((n,p)=>n+effectStacks(p,'bleed'),0);
  function ensureBleedTotal076(s){if(!Object.hasOwn(s,'bleedTotal076'))s.bleedTotal076=bleedTotal076(s);return s.bleedTotal076;}
  const enemyBleed069=(s,p)=>s.units.filter(q=>q.hp>0&&q.side!==p.side).reduce((n,q)=>n+effectStacks(q,'bleed'),0);
  function blockDebuff069(s,t,source,kind){
    if(!t||t.hp<=0||source.side===t.side||!hasPassive(t,'luckyCharm')||t.battleOnce068?.luckyCharm)return false;
    t.battleOnce068||={};t.battleOnce068.luckyCharm=true;append(s,characterInfo(t).name+'のお守りが'+kind+'を無効化。');return true;
  }
  function addEffect069(s,p,kind,t,turns=null,own=false){
    if(['blind','encirclement','roar'].includes(kind)&&blockDebuff069(s,t,p,TACTICAL_EFFECTS[kind].name))return;
    s.tacticalEffects=tacticalEffects(s).filter(e=>e.kind!==kind||e.targetId!==t.id);
    const expiresSide=own?p.side:opposite(p.side);
    s.tacticalEffects.push({kind,sourceId:p.id,sourceSide:p.side,targetId:t.id,expiresSide,expiresAt:turns==null?Number.MAX_SAFE_INTEGER:completedTurns(s,expiresSide)+turns+(own?1:0)});
  }
  function clearOnceEffect069(s,id,kind){s.tacticalEffects=(s.tacticalEffects||[]).filter(e=>e.kind!==kind||e.targetId!==id);}
  function flowerPath069(s,p,to){
    if(!mobile069(s,p)||!inside(to?.x,to?.y)||!(p.x===to.x||p.y===to.y)||distance(p,to)<1||distance(p,to)>3)return null;
    const dx=Math.sign(to.x-p.x),dy=Math.sign(to.y-p.y),path=[],cells=[];
    for(let n=1;n<=distance(p,to);n++){const c={x:p.x+dx*n,y:p.y+dy*n},q=s.units.find(q=>q.hp>0&&q.id!==p.id&&q.x===c.x&&q.y===c.y);if(q&&(n===distance(p,to)||!passThrough069(s,p,q)))return null;path.push(c);for(const sign of [-1,1]){const c2={x:c.x-dy*sign,y:c.y+dx*sign};if(inside(c2.x,c2.y))cells.push(c2);}}
    return {path,cells};
  }
  function areaTargets069(s,p,info,cells=null){
    const pool=s.units.filter(t=>t.hp>0&&t.side!==p.side&&(cells?cells.some(c=>c.x===t.x&&c.y===t.y):info.id==='petalStorm'?Math.abs(t.x-p.x)===Math.abs(t.y-p.y)&&Math.abs(t.x-p.x)>=1&&Math.abs(t.x-p.x)<=2:distance(p,t)===3));
    return pool.filter(t=>directTargetAllowed(s,p,t,pool)).sort(byId);
  }
  function targets069(s,p,info){
    if(!info.modern069)return null;
    if(info.movePath)return null;
    if(['petalStorm','echoStrike'].includes(info.id))return areaTargets069(s,p,info);
    let pool=s.units.filter(t=>t.hp>0&&(info.target==='ally'?t.side===p.side:t.side!==p.side)&&(info.includeSelf||t.id!==p.id)&&(!info.targetNotKing||t.type!=='king'));
    if(info.id==='shareGauge')return pool.filter(t=>distance(p,t)===1&&gauge(t)<5).sort(byId);
    if(info.id==='cheers')return pool.filter(t=>gauge(t)===0).sort(byId);
    if(info.id==='flowerHaze')return pool.filter(t=>inSquare(p,t)).sort(byId);
    if(info.id==='fullCheer')return pool.filter(t=>!affected(s,t.id,'fullCheer')).sort(byId);
    pool=pool.filter(t=>distance(p,t)<=info.range);
    if(info.id==='protectiveCharm')return pool.filter(t=>!affected(s,t.id,'protectiveCharm')).sort(byId);
    if(info.id==='slipSlash')pool=pool.filter(t=>{const x=2*t.x-p.x,y=2*t.y-p.y;return mobile069(s,p)&&inside(x,y)&&!s.units.some(q=>q.hp>0&&q.x===x&&q.y===y);});
    if(info.id==='threadShot')pool=pool.filter(t=>t.x===p.x||t.y===p.y);
    if(info.id==='switcheroo'&&!mobile069(s,p))return [];
    if(info.id==='fragranceSpread')pool=pool.filter(t=>['poison','bleed','charm'].some(k=>effectStacks(t,k)>0)&&s.units.some(q=>q.hp>0&&q.side===t.side&&q.id!==t.id&&distance(t,q)===1));
    return pool.filter(t=>!info.hits||directTargetAllowed(s,p,t)).sort(byId);
  }
  function executeSkill069(s,p,info,a,events,draw,evade){
    const side=p.side,atk=combatInfo(s,p.id).atk,live=()=>active(s)&&find(s,p.id)&&p.hp>0&&p.side===side;
    const hit=(t,m,opts={})=>resolveHits(s,p.id,t.id,false,events,draw,evade,1,null,atk*m||Number.MIN_VALUE,1,false,false,{skillId:info.id,...opts});
    if(info.id==='flowerPath'){
      const route=flowerPath069(s,p,a),ids=areaTargets069(s,p,info,route.cells).map(t=>t.id),from={x:p.x,y:p.y};p.x=a.x;p.y=a.y;moved068(s,p,from);if(hasPassive(p,'emperor'))p.emperorMovedTurn=s.turn;events.push({type:'move',unitId:p.id,from,to:{x:p.x,y:p.y},path:route.path});
      for(const id of ids){if(!live())break;const t=find(s,id);if(t&&areaTargets069(s,p,info,route.cells).some(q=>q.id===id))hit(t,1.5,{areaCells069:route.cells});}return;
    }
    const all=targets069(s,p,info),t=find(s,a.targetId);
    if(['petalStorm','echoStrike'].includes(info.id)){for(const id of all.map(t=>t.id)){if(!live())break;const q=find(s,id);if(q&&targets069(s,p,info).some(t=>t.id===id))hit(q,info.id==='petalStorm'?2:2.5);}return;}
    if(info.id==='shareGauge'){for(const q of all)addGauge(q);return;}
    if(info.id==='cheers'){for(const q of all)q.ultimateGauge=2;return;}
    if(['protectiveCharm','fullCheer','blind','encirclement','flowerHaze'].includes(info.id)){for(const q of info.id==='flowerHaze'?all:[t])addEffect069(s,p,info.id,q,info.opposingTurns||info.ownTurns||null,!!info.ownTurns);return;}
    if(info.id==='switcheroo'){const from={x:p.x,y:p.y},to={x:t.x,y:t.y};p.x=to.x;p.y=to.y;t.x=from.x;t.y=from.y;if(hasPassive(p,'emperor'))p.emperorMovedTurn=s.turn;events.push({type:'displace',moves:[{unitId:p.id,from,to},{unitId:t.id,from:to,to:from}]});return;}
    if(info.id==='fragranceSpread'){const counts=['poison','bleed','charm'].map(k=>Math.min(3,effectStacks(t,k))),ids=s.units.filter(q=>q.hp>0&&q.side===t.side&&q.id!==t.id&&distance(q,t)===1).sort(byId).map(q=>q.id);for(const id of ids){const q=find(s,id);if(!live()||!q||q.hp<=0||q.side===side)continue;addPoison(s,q,p,counts[0]);addBleed(s,q,p,counts[1]);if(counts[2])addCharm(s,q,p,counts[2]);}return;}
    const landing=info.id==='slipSlash'?{x:2*t.x-p.x,y:2*t.y-p.y}:null;
    const mult=info.id==='thrownKiss'?1.5:info.id==='slipSlash'?3:info.id==='threadShot'?2+s.units.filter(q=>q.hp>0&&q.side===side&&q.id!==p.id&&q.id!==t.id&&distance(p,q)+distance(q,t)===distance(p,t)).length:info.id==='allTogether'?1.5:info.id==='duel'?s.units.some(q=>q.hp>0&&q.id!==p.id&&q.id!==t.id&&(inSquare(q,p)||inSquare(q,t)))?2:5:info.id==='madBloom'?bloomMultiplier105(t):info.id==='curtainCall'?s.lastAction069?.side===t.side&&s.lastAction069?.unitId===t.id?4:2:1;
    hit(t,mult,info.id==='thrownKiss'?{charmStacks069:3}:{});
    if(landing&&live()&&mobile069(s,p)&&!s.units.some(q=>q.hp>0&&q.x===landing.x&&q.y===landing.y)){const from={x:p.x,y:p.y};p.x=landing.x;p.y=landing.y;moved068(s,p,from);if(hasPassive(p,'emperor'))p.emperorMovedTurn=s.turn;events.push({type:'move',unitId:p.id,from,to:landing,path:[landing]});}
    if(info.id==='allTogether'&&live())resolveSupport069(s,p.id,t.id,events,draw,evade,1,false);
  }
  const HOSTESSES075=new Set(Object.entries(MASTER).filter(([,m])=>Number(m.number)>=211&&Number(m.number)<=240&&['LILY','ROUGE','NOIR'].includes(m.club)).map(([key])=>key));
  const chips075=p=>Math.min(3,Math.max(0,Math.floor(Number(p?.chips075)||0)));
  function criticalChance075(s,p,t=null){
    if(t&&hasPassive(p,'loadedHand')&&gauge(t)%2===0)return 1;
    return Math.min(1,.25+(hasPassive(p,'luckyStart')&&completedTurns(s,p.side)<3?.25:0)+(hasPassive(p,'windfall')?chips075(p)*.2:0));
  }
  function roll075(p,chance,draw){const first=draw()<chance,second=hasPassive(p,'doubleDice')?draw()<chance:false;return first||second;}
  function executeSkill075(s,p,info,a,events,draw,evade){
    const side=p.side,atk=combatInfo(s,p.id).atk,t=find(s,a.targetId),live=()=>active(s)&&find(s,p.id)&&p.hp>0&&p.side===side;
    const hit=(percent,options={},count=1)=>resolveHits(s,p.id,t.id,false,events,draw,evade,count,null,atk*percent/100||Number.MIN_VALUE,1,false,false,{skillId:info.id,...options});
    if(info.id==='fateScale'){
      if(!blockDebuff069(s,t,p,info.name)){s.tacticalEffects=tacticalEffects(s).filter(e=>!(e.kind==='fateScale'&&e.targetId===t.id));s.tacticalEffects.push({kind:'fateScale',sourceId:p.id,sourceSide:side,targetId:t.id,expiresSide:side,expiresAt:completedTurns(s,side)+2});}return;
    }
    if(info.id==='youngTatsuya'){
      const pending={count:0};hit(legacy095?100:150,{tatsuyaHeal075:pending},2);
      if(live()){const hpBefore=p.hp;p.hp=Math.max(1,p.hp-Math.floor(p.maxHp*.05));if(p.hp<hpBefore){lostHP068(s,p,hpBefore);events.push({type:'statusDamage',kind:'skillCost',unitId:p.id,targetId:p.id,hpBefore,hpAfter:p.hp,maxHp:p.maxHp,damage:hpBefore-p.hp});}for(let i=0;i<pending.count;i++)heal(s,p,Math.floor(p.maxHp*.05),events,'hostessKiller');p.tatsuyaBoost075=(p.tatsuyaBoost075||0)+20;append(s,characterInfo(p).name+'のATK＋'+p.tatsuyaBoost075+'%。');}return;
    }
    const chance=criticalChance075(s,p,t);
    if(info.id==='highLow'){const success=roll075(p,chance,draw);events.push({type:'gamble',unitId:p.id,skillId:info.id,chance,success});hit(success?600:100);return;}
    p.chips075=0;
    for(let i=0;i<3&&live()&&find(s,t.id)&&t.hp>0&&t.side!==side;i++){const success=draw()<chance;events.push({type:'gamble',unitId:p.id,skillId:info.id,chance,success,stage:i+1});if(success)hit([200,300,500][i]);else{if(i===0)hit(100);break;}}
  }

  // VER.073 uses the existing target, Hit, reaction and completed-turn pipelines.
  const flies073=(s,p)=>hasPassive(p,'flight')||!!affected(s,p.id,'wingBlessing');
  const reactionSealed073=(s,p)=>stopped068(s,p)||!!affected(s,p.id,'roar');
  const isolated073=(s,p,t)=>hasPassive(p,'huntingInstinct')&&!s.units.some(q=>q.hp>0&&q.side===t.side&&q.id!==t.id&&inSquare(q,t));
  function nestGuard073(s,p){return hasPassive(p,'nestGuard')&&s.units.some(q=>q.hp>0&&q.side===p.side&&q.type==='king'&&distance(p,q)===1)||p.type==='king'&&s.units.some(q=>q.hp>0&&q.side===p.side&&hasPassive(q,'nestGuard')&&distance(p,q)===1);}
  function pruneBreaths073(s){s.breaths073=(s.breaths073||[]).filter(e=>{const p=find(s,e.sourceId);return active(s)&&p&&p.hp>0&&p.side===e.side&&p.x===e.from.x&&p.y===e.from.y&&!stopped068(s,p);});}
  function inhalationMoves073(s,p){const result=[];for(const [dx,dy]of[[1,0],[0,1],[-1,0],[0,-1]])for(let n=1;n<=3;n++){const q=s.units.find(q=>q.hp>0&&q.x===p.x+dx*n&&q.y===p.y+dy*n);if(q){if(n>1&&q.side!==p.side&&q.type!=='king'&&!hasPassive(q,'steadfast'))result.push({unitId:q.id,from:{x:q.x,y:q.y},to:{x:p.x+dx,y:p.y+dy}});break;}}return result;}
  function chainIds073(s,p,t){const pool=s.units.filter(q=>q.hp>0&&q.side!==p.side),found=[t.id];for(let i=0;i<found.length;i++){const q=pool.find(q=>q.id===found[i]);for(const n of pool.filter(n=>distance(q,n)===1).sort(byId))if(!found.includes(n.id))found.push(n.id);}return found;}
  function targets073(s,p,info){
    if(!info.modern073||info.centerRange)return null;
    if(info.id==='inhalation')return inhalationMoves073(s,p).map(m=>find(s,m.unitId));
    const pool=s.units.filter(t=>t.hp>0&&(info.target==='ally'?t.side===p.side:t.side!==p.side)&&(info.includeSelf||t.id!==p.id)&&(info.range?distance(p,t)<=info.range:info.area?distance(p,t)<=info.area:true));
    if(info.id==='resonance')return pool.filter(t=>pool.some(q=>characterInfo(q).species===characterInfo(t).species&&gauge(q)<5)).sort(byId);
    return pool.filter(t=>!info.hits||directTargetAllowed(s,p,t,info.area?pool:null)).sort(byId);
  }
  function centerTargets073(s,p,info,c){
    if(!inside(c.x,c.y)||s.units.some(q=>q.hp>0&&q.x===c.x&&q.y===c.y)||affected(s,p.id,'immobilize'))return [];
    if(info.id==='homing'){const king=s.units.find(q=>q.hp>0&&q.side===p.side&&q.type==='king');return king&&distance(c,king)===1?[king]:[];}
    if(distance(p,c)>3)return [];
    const actor={...p,x:c.x,y:c.y},copy={...s,units:s.units.map(q=>q.id===p.id?actor:q)},pool=s.units.filter(q=>q.hp>0&&q.side!==p.side&&inSquare(q,c));return pool.filter(q=>directTargetAllowed(copy,actor,q,pool)).sort(byId);
  }
  function executeSkill073(s,p,info,a,events,draw,evade){
    const side=p.side,atk=combatInfo(s,p.id).atk,live=()=>active(s)&&find(s,p.id)&&p.hp>0&&p.side===side;
    const hit=(t,m,options={})=>resolveHits(s,p.id,t.id,false,events,draw,evade,1,null,atk*m||Number.MIN_VALUE,1,false,false,{skillId:info.id,...options});
    const t=find(s,a.targetId);
    if(info.id==='scorchingBreath'){
      const cells=directionArea068(p,a,info);s.breaths073||=[];s.breaths073=s.breaths073.filter(e=>e.sourceId!==p.id);s.breaths073.push({sourceId:p.id,side,from:{x:p.x,y:p.y},cells,raw:atk*3.5*(s.skillHeat073?.actorId===p.id?1.5:1),readyAt:completedTurns(s,side)+1});
      events.push({type:'forecast',unitId:p.id,side,cells});append(s,characterInfo(p).name+'が灼熱の息吹を予告。次の自軍ターン開始時に発射。');return;
    }
    if(info.id==='dive'||info.id==='homing'){
      const from={x:p.x,y:p.y},ids=centerTargets073(s,p,info,a).map(q=>q.id);p.x=a.x;p.y=a.y;moved068(s,p,from);if(hasPassive(p,'emperor'))p.emperorMovedTurn=s.turn;events.push({type:'move',unitId:p.id,from,to:{x:p.x,y:p.y},path:[{x:p.x,y:p.y}]});
      if(info.id==='homing'){addTactical(s,p,'homing',find(s,ids[0]),2);return;}
      for(const id of ids){if(!live())break;const q=find(s,id);if(q&&q.hp>0&&q.side!==side&&inSquare(q,p))hit(q,1.5,{committedRange:2});}return;
    }
    if(info.id==='ironTail'){const rear={x:2*t.x-p.x,y:2*t.y-p.y},blocked=!inside(rear.x,rear.y)||s.units.some(q=>q.hp>0&&q.x===rear.x&&q.y===rear.y);hit(t,blocked?4.5:2.5);return;}
    if(info.id==='lightningChain'){const ids=chainIds073(s,p,t);for(let i=0;i<ids.length;i++){if(!live())break;const q=find(s,ids[i]);if(q&&q.hp>0&&q.side!==side)hit(q,i?1:2.5,{committedRange:10});}return;}
    if(info.id==='meteorSwarm'){for(let i=0;i<5&&live();i++){const pool=targets073(s,p,info);if(!pool.length)break;const q=pool[Math.min(pool.length-1,Math.floor(draw()*pool.length))];hit(q,.9);}return;}
    if(info.id==='inhalation'){const moves=inhalationMoves073(s,p);for(const m of moves){const q=find(s,m.unitId);q.x=m.to.x;q.y=m.to.y;}events.push({type:'displace',moves});return;}
    if(info.id==='roar'||info.id==='wingBlessing'){for(const q of targets073(s,p,info))addEffect069(s,p,info.id,q,3,true);return;}
    if(info.id==='resonance'){const species=characterInfo(t).species;for(const q of s.units.filter(q=>q.hp>0&&q.side===side&&q.id!==p.id&&characterInfo(q).species===species))q.ultimateGauge=Math.min(5,gauge(q)+2);return;}
  }
  function resolveBreaths073(s,side,events,draw,evade){
    pruneBreaths073(s);const due=(s.breaths073||[]).filter(e=>e.side===side&&e.readyAt<=completedTurns(s,side)).sort((a,b)=>a.sourceId.localeCompare(b.sourceId));const ids=new Set(due);s.breaths073=(s.breaths073||[]).filter(e=>!ids.has(e));
    for(const e of due){if(!active(s))break;const p=find(s,e.sourceId);if(!p||p.hp<=0||p.side!==e.side||stopped068(s,p))continue;const hits=events.hitCounts073;events.hitCounts073={};
      events.push({type:'skill',unitId:p.id,skillId:'scorchingBreath',name:'灼熱の息吹・発射'});append(s,characterInfo(p).name+'の灼熱の息吹が発射。');
      const targets=s.units.filter(q=>q.hp>0&&q.side!==side&&e.cells.some(c=>c.x===q.x&&c.y===q.y)).sort(byId).map(q=>q.id);
      for(const id of targets){if(!active(s)||!find(s,p.id)||p.hp<=0||p.side!==side)break;const q=find(s,id);if(q&&q.hp>0&&q.side!==side&&e.cells.some(c=>c.x===q.x&&c.y===q.y))resolveHits(s,p.id,id,false,events,draw,evade,1,null,e.raw||Number.MIN_VALUE,1,false,false,{skillId:'scorchingBreath',areaCells069:e.cells});}
      events.hitCounts073=hits;
    }
  }
  // Terrain belongs to a square and allegiance, independent of the caster.
  function waterAt088(s,x,y){if(!legacy095)return null;const w=s.terrain088?.[x+','+y];return w&&w.expiresAt>completedTurns(s,w.side)?w:null;}
  const waterCells088=s=>Object.values(s.terrain088||{}).filter(w=>waterAt088(s,w.x,w.y));
  const waterRemaining088=(s,w)=>Math.max(0,w.expiresAt-Math.max(w.startsAfter,completedTurns(s,w.side)));
  function putWater088(s,cells,side){if(!legacy095)return;s.terrain088||={};const startsAfter=completedTurns(s,side)+(s.phase===side?1:0);for(const c of cells)if(inside(c.x,c.y))s.terrain088[c.x+','+c.y]={x:c.x,y:c.y,side,startsAfter,expiresAt:startsAfter+3};}
  function startWater088(s){if(s.waterStarted088)return;s.waterStarted088=true;for(const p of s.units.filter(p=>p.hp>0&&hasPassive(p,'wellspring')).sort(byId))putWater088(s,crossArea(p),p.side);}
  function afterWaterMove088(s,p,from){if(hasPassive(p,'wellspring'))putWater088(s,crossArea(p),p.side);if(hasPassive(p,'aquaStep'))putWater088(s,[from,p,...crossArea(p).filter(c=>distance(c,p)===1&&!s.units.some(q=>q.hp>0&&q.x===c.x&&q.y===c.y))],p.side);}
  const seaGuard088=(s,p)=>!legacy095?s.units.some(q=>q.hp>0&&q.side===p.side&&distance(q,p)===1&&hasPassive(q,'seaBlessing')):waterAt088(s,p.x,p.y)?.side===p.side&&s.units.some(q=>q.hp>0&&q.side===p.side&&hasPassive(q,'seaBlessing'));
  const prison088=(s,p)=>!legacy095?p.prison096>completedTurns(s,p.side):s.units.some(q=>q.hp>0&&q.side!==p.side&&hasPassive(q,'deepPrison')&&distance(q,p)<=3&&waterAt088(s,p.x,p.y)?.side===q.side);
  const waterLandings088=(s,side)=>waterCells088(s).filter(w=>w.side===side&&!s.units.some(p=>p.hp>0&&p.x===w.x&&p.y===w.y)).map(w=>({x:w.x,y:w.y}));
  function targets088(s,p,info,center=null){if(!info.modern088)return null;if(info.column088)return s.units.filter(t=>t.hp>0&&t.side===p.side&&(!center||t.x===center.x)).sort(byId);if(info.waterRescue088)return waterLandings088(s,p.side).length?s.units.filter(t=>t.hp>0&&t.side===p.side&&t.id!==p.id&&t.type!=='king').sort(byId):[];return s.units.filter(t=>t.hp>0&&t.side!==p.side&&distance(p,t)<=3&&directTargetAllowed(s,p,t)).sort(byId);}
  function waterSkillPreview088(s,id,targetId){const p=find(s,id),t=find(s,targetId);if(!p||!t)return[];return areaTargets069(s,p,SKILLS.deepPressure,crossArea(t)).map(q=>({id:q.id,x:q.x,y:q.y,multiplier:!legacy095?2:waterAt088(s,q.x,q.y)?3:1.5,raw:combatInfo(s,p.id).atk*(!legacy095?2:waterAt088(s,q.x,q.y)?3:1.5)}));}
  function executeSkill088(s,p,info,a,events,draw,evade){
    if(info.column088){putWater088(s,Array.from({length:HEIGHT},(_,y)=>({x:a.x,y})),p.side);for(const q of s.units.filter(q=>q.hp>0&&q.side===p.side&&q.x===a.x)){delete q.poison;delete q.bleed;delete q.charm;}return;}
    const target=find(s,a.targetId);if(info.waterRescue088){const from={x:target.x,y:target.y};target.x=a.x;target.y=a.y;events.push({type:'displace',moves:[{unitId:target.id,from,to:{x:a.x,y:a.y}}]});return;}
    const side=p.side,cells=crossArea(target),snapshot=waterSkillPreview088(s,p.id,target.id);putWater088(s,cells,side);
    for(const item of snapshot){if(!active(s)||!find(s,p.id)||p.hp<=0||p.side!==side)break;const t=find(s,item.id);if(t&&t.hp>0&&t.side!==side)resolveHits(s,p.id,t.id,false,events,draw,evade,1,null,item.raw||Number.MIN_VALUE,1,false,false,{skillId:info.id,areaCells069:cells});}
  }

  // VER.087 uses the existing hit, charm, turn and gauge resolvers.
  const debt087=(s,p)=>!!p?.borrowDebt087&&p.borrowDebt087.side===p.side&&completedTurns(s,p.side)<p.borrowDebt087.until;
  const adjacentEmpty087=(s,p)=>[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:p.x+dx,y:p.y+dy})).filter(c=>inside(c.x,c.y)&&!s.units.some(q=>q.hp>0&&q.x===c.x&&q.y===c.y));
  const walkLandings087=(s,p,t)=>adjacentEmpty087(s,t).filter(c=>{const moved={...p,...c},copy={...s,units:s.units.map(q=>q.id===p.id?moved:q)};return directTargetAllowed(copy,moved,t);});
  function targets087(s,p,info){
    if(!info.modern087)return null;
    const all=s.units.filter(t=>t.hp>0&&t.id!==p.id),enemies=all.filter(t=>t.side!==p.side),range=info.range||10;
    if(info.gaugeSwap087){const pool=all.filter(t=>distance(p,t)<=3);return pool.filter(t=>pool.some(q=>q.side!==t.side&&gauge(q)!==gauge(t))).sort(byId);}
    if(info.column087)return enemies.sort(byId);
    return enemies.filter(t=>distance(p,t)<=range&&(!info.charmed087||effectStacks(t,'charm')>0)&&(!info.pull087||t.type!=='king'&&!hasPassive(t,'steadfast')&&adjacentEmpty087(s,p).length)&&(!info.walk087||mobile069(s,p)&&walkLandings087(s,p,t).length)&&(!info.hits||info.walk087||directTargetAllowed(s,p,t))).sort(byId);
  }
  function move087(s,p,to,events,selfMove=true){const from={x:p.x,y:p.y};p.x=to.x;p.y=to.y;if(selfMove)moved068(s,p,from);events.push({type:'displace',moves:[{unitId:p.id,from,to:{...to}}]});}
  function executeSkill087(s,p,info,a,events,draw,evade){
    const side=p.side,atk=combatInfo(s,p.id).atk,t=a.targetId&&find(s,a.targetId),live=()=>active(s)&&find(s,p.id)&&p.hp>0&&p.side===side;
    const hit=(target,multiplier,raw=atk*multiplier,count=1)=>resolveHits(s,p.id,target.id,false,events,draw,evade,count,null,raw||Number.MIN_VALUE,1,false,false,{skillId:info.id,committedRange:info.range||10});
    if(info.pull087){move087(s,t,{x:a.x,y:a.y},events,false);addCharm(s,t,p,2);}
    else if(info.effect==='midnightKiss'){
      addCharm(s,t,p,5);if(mobile069(s,p)){const dx=p.x-t.x,dy=p.y-t.y,to={x:p.x,y:p.y};for(let i=0;i<2;i++){const next={x:to.x+dx,y:to.y+dy};if(!inside(next.x,next.y)||s.units.some(q=>q.hp>0&&q.x===next.x&&q.y===next.y))break;Object.assign(to,next);}if(distance(p,to))move087(s,p,to,events);}
    }else if(info.column087){for(const target of s.units.filter(q=>q.hp>0&&q.side!==side&&q.x===a.x).sort(byId)){if(!live())break;addCharm(s,target,p,effectStacks(target,'charm')?4:2);}}
    else if(info.walk087){move087(s,p,{x:a.x,y:a.y},events);if(live()&&find(s,t.id)&&t.hp>0&&t.side!==side)hit(t,3);}
    else if(info.effect==='dreamEnd'){
      const count=Math.min(5,effectStacks(t,'charm')),raw=combatInfo(s,t.id).atk;
      t.charm.stacks-=count;if(!t.charm.stacks)delete t.charm;hit(t,1,raw,count);
    }else if(info.effect==='sweetDeal'){hit(t,5);if(live()&&find(s,t.id)&&t.hp>0&&t.side!==side)t.ultimateGauge=5;}
    else if(info.effect==='debtCollection'){
      let total=0;for(const q of s.units.filter(q=>q.hp>0&&q.side!==side&&(q.id===t.id||distance(q,t)===1)).sort(byId)){const n=Math.min(1,gauge(q));q.ultimateGauge=gauge(q)-n;total+=n;}addGauge(p,total);if(live()&&find(s,t.id)&&t.hp>0&&t.side!==side)hit(t,2);
    }else if(info.effect==='demonDecree'){const n=s.units.filter(q=>q.hp>0&&q.id!==t.id&&q.side===t.side&&distance(q,t)===1).length;hit(t,Math.min(6,2+n));}
    else if(info.effect==='gateRejection'){
      const start=events.length,dx=t.x-p.x,dy=t.y-p.y;hit(t,2.5);
      if(live()&&find(s,t.id)&&t.hp>0&&t.side!==side&&t.type!=='king'&&!hasPassive(t,'steadfast')&&events.slice(start).some(e=>e.type==='attack'&&e.targetId===t.id&&e.hpBefore>e.hpAfter)){
        const from={x:t.x,y:t.y},to={x:t.x+dx,y:t.y+dy};if(inside(to.x,to.y)&&!s.units.some(q=>q.hp>0&&q.x===to.x&&q.y===to.y)){move087(s,t,to,events,false);if(mobile069(s,p)&&distance(p,from)===1&&!s.units.some(q=>q.hp>0&&q.x===from.x&&q.y===from.y))move087(s,p,from,events);}
      }
    }else if(info.gaugeSwap087){const [ally,enemy]=a.targetIds.map(id=>find(s,id)),x=gauge(ally),y=gauge(enemy);ally.ultimateGauge=y;enemy.ultimateGauge=x;append(s,'魂の交換：'+x+' ↔ '+y+'。');}
  }
  function afterSkill087(s,p,side,firstBorrow){
    if(!active(s))return;
    if(firstBorrow&&find(s,p.id)&&p.hp>0&&p.side===side){addGauge(p,3);p.borrowDebt087={side,until:completedTurns(s,side)+2};append(s,characterInfo(p).name+'の前借り：ゲージ＋3、次の自軍終了まで自力移動不可（解除不可）。');}
    for(const q of s.units.filter(q=>q.hp>0&&q.side!==side&&hasPassive(q,'magicSense')).sort(byId))addGauge(q);
  }
  function afterNormal087(s,actor,side,originalId,targetSide,startCharmed,events,draw,evade,hitStart){
    if(!active(s)||!find(s,actor.id)||actor.hp<=0||actor.side!==side)return;
    const hitIds=new Set(events.slice(hitStart).filter(e=>e.type==='attack'&&e.unitId===actor.id&&!e.counter&&!e.followUp&&e.hpBefore>e.hpAfter).map(e=>e.targetId));
    for(const id of [...hitIds].sort()){const t=find(s,id);if(t&&t.hp>0&&t.side!==side&&hasPassive(t,'returnKiss'))addCharm(s,actor,t,2);}
    if(!startCharmed)return;
    for(const p of s.units.filter(p=>p.hp>0&&p.side===targetSide&&p.id!==originalId&&hasPassive(p,'jealousy')).sort(byId)){
      if(!active(s)||!find(s,actor.id)||actor.hp<=0||actor.side!==side)break;
      if(!find(s,p.id)||p.hp<=0||p.side!==targetSide||p.jealousyClock087===s.turn||reactionSealed073(s,p)||distance(p,actor)>normalRange069(s,p))continue;
      p.jealousyClock087=s.turn;addGauge(p);resolveHits(s,p.id,actor.id,false,events,draw,evade,1,'jealousy',combatInfo(s,p.id).atk*1.5||Number.MIN_VALUE,1,false,false,{reactionRange:normalRange069(s,p)});
    }
  }
  function afterMove087(s,p,side,from){
    if(!p||!find(s,p.id)||p.hp<=0||p.side!==side||p.selfMovedTurn069!==s.turn||p.selfMovedSide069!==side||!distance(p,from)||!hasPassive(p,'luringScent'))return;
    for(const q of s.units.filter(q=>q.hp>0&&q.side!==side&&distance(p,q)===1).sort(byId))addCharm(s,q,p,1);
  }

  function afterSkill073(s,p,side){if(hasPassive(p,'metamorphosis')&&!p.metamorphosisUsed073){p.metamorphosisUsed073=true;if(find(s,p.id)&&p.hp>0&&p.side===side){p.metamorphosis073={side};append(s,characterInfo(p).name+'が変貌。ATK＋30%・MOV＋1。');}}}

  // VER.072: shared clocks, captures and hit resolution; no separate combat loop.
  const ownTurn072=(s,side)=>completedTurns(s,side)+1;
  const lateActive072=(s,p)=>!!p?.late072&&p.late072.side===p.side&&s.phase===p.side&&completedTurns(s,p.side)>=p.late072.startsAt&&completedTurns(s,p.side)<p.late072.expiresAt;
  // Legacy API/action names remain compatible; moving then attacking is common to all mobile units.
  const canAmbush=(s,id)=>moves(s,id).length>0;
  const capturedHand072=(s,side)=>handFor(s,side).filter(p=>p.type!=='king'&&p.handKind!=='stock'&&p.location==='hand'&&p.side===side);
  function lingering072(s,id){return (s.lingering072||[]).filter(e=>{const p=find(s,e.sourceId),t=handFor(s,e.captorSide).find(q=>q.id===e.targetId);return p&&p.hp>0&&p.side===e.sourceSide&&t&&t.originSide===e.sourceSide&&t.side===e.captorSide&&completedTurns(s,e.captorSide)<e.expiresAt;}).filter(e=>!id||e.targetId===id);}
  function captured072(s,t,fromSide,captorSide){
    for(const p of s.units.filter(p=>p.hp>0).sort(byId)){
      if(hasPassive(p,'soulEater'))addGauge(p);
      if(p.side===fromSide&&hasPassive(p,'funeralBell'))addGauge(p,2);
      if(p.side===fromSide&&t.originSide===p.side&&hasPassive(p,'lingeringAttachment')){s.lingering072||=[];s.lingering072.push({sourceId:p.id,sourceSide:p.side,targetId:t.id,captorSide,expiresAt:completedTurns(s,captorSide)+1+(s.phase===captorSide?1:0)});}
    }
  }
  function deployed072(s,p,canResuscitate){
    if(hasPassive(p,'lateHabit')){const n=completedTurns(s,p.side);p.late072={side:p.side,startsAt:n+1,expiresAt:n+2};}
    if(p.handKind!=='stock'&&canResuscitate&&(!legacy095||!(s.resuscitated072||[]).includes(p.id))){s.resuscitated072||=[];if(legacy095)s.resuscitated072.push(p.id);addGauge(p,2);}
  }
  function deployCaptured072(s,p,side,to,events){
    if(!active(s)||!redeployableHand(s,p,side)||!inside(to.x,to.y)||s.units.some(q=>q.hp>0&&q.x===to.x&&q.y===to.y))return false;
    const nurses=s.units.some(q=>q.hp>0&&q.side===side&&hasPassive(q,'resuscitation'));
    s.hands[side]=handFor(s,side).filter(q=>q.id!==p.id);delete p.plunderCredited068;p.side=side;p.currentSide=side;p.location='board';p.x=to.x;p.y=to.y;p.hp=p.maxHp;s.units.push(p);syncBattle(s,events);deployed072(s,p,nurses);
    events.push({type:'deploy',unitId:p.id,unitType:p.type,side,to,hpAfter:p.hp});return true;
  }
  function umbrella072(s,p){const friends=q=>s.units.filter(t=>t.hp>0&&t.side===q.side&&t.id!==q.id&&distance(q,t)===1);return hasPassive(p,'sharedUmbrella')&&friends(p).length===1||friends(p).some(q=>hasPassive(q,'sharedUmbrella')&&friends(q).length===1);}
  function borrowedATK072(s,p){const own=combatInfo(s,p.id).atk;if(!hasPassive(p,'cheating'))return null;return Math.min(own*2,Math.max(own,...s.units.filter(q=>q.hp>0&&q.side===p.side&&q.id!==p.id&&distance(p,q)===1).map(q=>combatInfo(s,q.id).atk)));}
  function targets072(s,p,info){
    if(!info.modern072||info.centerRange)return null;
    if(info.handRecall)return capturedHand072(s,opposite(p.side)).filter(q=>q.originSide===p.side).sort(byId);
    if(info.rotation){if(p.x===0||p.x===WIDTH-1||p.y===0||p.y===HEIGHT-1)return [];const pool=s.units.filter(q=>q.hp>0&&distance(p,q)===1);return pool.some(q=>q.type==='king')?[]:pool.sort(byId);}
    const pool=s.units.filter(t=>t.hp>0&&(info.includeSelf||t.id!==p.id)&&(info.target==='ally'?t.side===p.side:t.side!==p.side)&&(!info.targetNotKing||t.type!=='king')&&(info.exactRange?distance(p,t)===info.exactRange:distance(p,t)<=(info.range||info.area)));
    return pool.filter(t=>info.id==='belongingsCheck'?gauge(t)>0:info.id==='batonPass'?gauge(t)<5:info.hallway?skillLandings(s,p.id,t.id).length:!info.hits||directTargetAllowed(s,p,t,info.area?pool:null)).sort(byId);
  }
  function executeSkill072(s,p,info,a,events,draw,evade){
    const side=p.side,atk=combatInfo(s,p.id).atk,live=()=>active(s)&&find(s,p.id)&&p.hp>0&&p.side===side;
    const hit=(t,m,count=1,opts={})=>resolveHits(s,p.id,t.id,false,events,draw,evade,count,null,atk*m||Number.MIN_VALUE,1,false,false,{skillId:info.id,...opts});
    const t=find(s,a.targetId);
    if(info.handRecall){const q=targets072(s,p,info).find(q=>q.id===a.targetId),old=opposite(side);s.hands[old]=handFor(s,old).filter(t=>t.id!==q.id);q.side=side;q.currentSide=side;s.hands[side].push(q);s.lingering072=(s.lingering072||[]).filter(e=>e.targetId!==q.id);events.push({type:'reclaim',unitId:q.id,side});append(s,characterInfo(q).name+'を自軍の駒台へ取り戻した。');syncBattle(s,events);return;}
    if(info.id==='belongingsCheck'){for(const q of targets072(s,p,info))q.ultimateGauge=Math.max(0,gauge(q)-2);return;}
    if(info.id==='batonPass'){t.ultimateGauge=5;return;}
    if(info.id==='schoolBroadcast'){for(const q of targets072(s,p,info))addEffect069(s,p,'schoolBroadcast',q,3,true);return;}
    if(info.hallway){const from={x:t.x,y:t.y};t.x=a.x;t.y=a.y;addTactical(s,p,'immobilize',t,1,true);events.push({type:'displace',moves:[{unitId:t.id,from,to:{x:t.x,y:t.y}}]});return;}
    if(info.rotation){const pool=targets072(s,p,info),moves=pool.map(q=>({unitId:q.id,from:{x:q.x,y:q.y},to:{x:p.x-(q.y-p.y),y:p.y+(q.x-p.x)}}));for(const m of moves){const q=find(s,m.unitId);q.x=m.to.x;q.y=m.to.y;}events.push({type:'displace',moves});return;}
    if(info.id==='groupPhoto'){const center={x:a.x,y:a.y},count=s.units.filter(q=>q.hp>0&&q.side===side&&inSquare(q,center)).length,m=Math.min(4,1+.5*count),ids=centerTargets(s,p,info,center).map(q=>q.id);for(const id of ids){if(!live())break;const q=find(s,id);if(q&&centerTargets(s,p,info,center).some(t=>t.id===id))hit(q,m,1,{center});}return;}
    if(info.id==='springCleaning'){for(const id of targets072(s,p,info).map(q=>q.id)){if(!live())break;const q=find(s,id);if(!q||!targets072(s,p,info).some(t=>t.id===id))continue;const from={x:q.x,y:q.y},dx=q.x-p.x,dy=q.y-p.y,start=events.length;hit(q,1.5);if(q.type==='king'||hasPassive(q,'steadfast')||!live()||!find(s,id)||q.hp<=0||q.side===side||!events.slice(start).some(e=>e.type==='attack'&&e.targetId===id&&e.originalTargetId===id&&e.hpBefore>e.hpAfter))continue;for(let n=0;n<2;n++){const x=q.x+dx,y=q.y+dy;if(!inside(x,y)||s.units.some(t=>t.hp>0&&t.id!==id&&t.x===x&&t.y===y))break;q.x=x;q.y=y;}if(distance(from,q))events.push({type:'displace',moves:[{unitId:id,from,to:{x:q.x,y:q.y}}]});}return;}
    if(info.id==='collectiveResponsibility'){const species=characterInfo(t).species,ids=s.units.filter(q=>q.hp>0&&q.side!==side&&q.id!==t.id&&characterInfo(q).species===species).sort(byId).map(q=>q.id);hit(t,2.5);for(const id of ids){if(!live())break;const q=find(s,id);if(q&&q.hp>0&&q.side!==side&&characterInfo(q).species===species)hit(q,1,1,{committedRange:10});}return;}
    if(info.id==='gatesOfYomi'){const n=capturedHand072(s,side).length;hit(t,2,n+1,{nextHitRaw072:atk*.5||Number.MIN_VALUE});return;}
    if(info.id==='terminalPrescription'){const from={x:t.x,y:t.y},start=events.length;hit(t,3);if(live()&&events.slice(start).some(e=>e.type==='capture'&&e.unitId===a.targetId&&e.side===side)){const q=handFor(s,side).find(q=>q.id===a.targetId);if(q)deployCaptured072(s,q,side,from,events);}return;}
    hit(t,info.id==='surpriseTest'?(gauge(t)===0?4.5:2):1.5,info.id==='threePointer'?3:1);
  }

  // VER.071: use the shared legality, hit resolution and completed-turn clocks.
  function targets071(s,p,info){
    if(!info.modern071||info.centerRange)return null;
    if(info.id==='champagneCall')return [];
    const pool=s.units.filter(t=>t.hp>0&&t.id!==p.id&&(info.target==='ally'?t.side===p.side:t.side!==p.side)&&(!info.targetNotKing||t.type!=='king')&&distance(p,t)<=info.range);
    if(info.companionMove)return pool.filter(t=>skillLandings(s,p.id,t.id).length).sort(byId);
    return pool.filter(t=>!info.hits||directTargetAllowed(s,p,t)).sort(byId);
  }
  function executeSkill071(s,p,info,a,events,draw,evade){
    const side=p.side,atk=combatInfo(s,p.id).atk,live=()=>active(s)&&find(s,p.id)&&p.hp>0&&p.side===side;
    const hit=(t,m,options={})=>resolveHits(s,p.id,t.id,false,events,draw,evade,1,null,atk*m||Number.MIN_VALUE,1,false,false,{skillId:info.id,...options});
    if(info.id==='houseNomination'){const t=find(s,a.targetId);addCharm(s,t,p,3);addTactical(s,p,'taunt',t,3);return;}
    if(info.companionMove){
      const t=find(s,a.targetId),from={x:p.x,y:p.y},old={x:t.x,y:t.y},to={x:a.x,y:a.y};p.x=to.x;p.y=to.y;t.x=from.x;t.y=from.y;moved068(s,p,from);if(hasPassive(p,'emperor'))p.emperorMovedTurn=s.turn;
      events.push({type:'move',unitId:p.id,from,to,path:[to]},{type:'displace',moves:[{unitId:t.id,from:old,to:from}]});return;
    }
    if(info.pairEnemies){const [x,y]=a.targetIds.map(id=>find(s,id)),from={x:x.x,y:x.y},to={x:y.x,y:y.y};x.x=to.x;x.y=to.y;y.x=from.x;y.y=from.y;events.push({type:'displace',moves:[{unitId:x.id,from,to},{unitId:y.id,from:to,to:from}]});return;}
    if(info.id==='champagneCall'){
      s.tacticalEffects=tacticalEffects(s).filter(e=>e.kind!=='champagneCall'||e.sourceSide!==side);
      s.tacticalEffects.push({kind:'champagneCall',sourceId:p.id,sourceSide:side,expiresSide:side,expiresAt:completedTurns(s,side)+4});return;
    }
    if(info.fan){const center={x:a.x,y:a.y},dx=a.x-p.x,dy=a.y-p.y,ids=centerTargets(s,p,info,center).map(t=>t.id);for(const id of ids){if(!live())break;const t=find(s,id);if(t&&centerTargets(s,p,info,center).some(q=>q.id===id)){const row=(t.x-p.x)*dx+(t.y-p.y)*dy;hit(t,info.id==='tower096'?[0,2,1,.5][row]:4-row,{center});}}return;}
    const t=find(s,a.targetId);
    if(info.id==='extension'){
      s.extensions071||=[];s.extensions071.push({sourceId:p.id,sourceSide:side,targetId:t.id,targetSide:t.side,readyAt:completedTurns(s,side)+1});hit(t,2);return;
    }
    if(info.id==='bill'){
      const enemies=s.units.filter(q=>q.hp>0&&q.side!==side),stacks=enemies.reduce((n,q)=>n+effectStacks(q,'charm'),0),mult=billMultiplier105(stacks);
      for(const q of enemies)delete q.charm;hit(t,mult);return;
    }
  }
  function resolveExtensions071(s,side,events,draw,evade){
    const due=(s.extensions071||[]).filter(e=>e.sourceSide===side&&e.readyAt<=completedTurns(s,side)).sort((a,b)=>a.sourceId.localeCompare(b.sourceId)||a.targetId.localeCompare(b.targetId));
    const pending=new Set(due);s.extensions071=(s.extensions071||[]).filter(e=>!pending.has(e));
    for(const e of due){if(!active(s))break;const p=find(s,e.sourceId),t=find(s,e.targetId);if(!p||!t||p.hp<=0||t.hp<=0||p.side!==e.sourceSide||t.side!==e.targetSide||p.side===t.side||distance(p,t)>3||!legalSkillTargets(s,p,SKILLS.extension).some(q=>q.id===t.id))continue;
      delete events.hitCounts073;events.push({type:'skill',unitId:p.id,skillId:'extension',name:'ご延長・再攻撃'});append(s,characterInfo(p).name+'の《ご延長》再攻撃。');
      resolveHits(s,p.id,t.id,false,events,draw,evade,1,null,combatInfo(s,p.id).atk*2||Number.MIN_VALUE,1,false,false,{skillId:'extension'});
    }
  }

  function outgoing069(s,p,t,follow,reaction,opts){
    let n=opts.normalBonus069||1;
    if(hasPassive(p,'hostessKiller')&&HOSTESSES075.has(characterKey(t)))n*=2;
    if(opts.reverseScale073)n*=2;if(opts.hunting073)n*=1.5;if(opts.skillId&&s.skillHeat073?.actorId===p.id)n*=1.5;
    if(hasPassive(p,'competitive')&&combatInfo(s,p.id).atk<combatInfo(s,t.id).atk)n*=1.5;
    if(follow&&hasPassive(p,'showoff')&&opts.supportNumber>=2)n*=1.5;
    if(opts.composure069)n*=1.5;
    if(opts.normalAttack&&hasPassive(p,'morningPractice')&&ownTurn072(s,p.side)<=3)n*=1.5;
    if((opts.normalAttack||follow)&&hasPassive(p,'afterSchool')&&ownTurn072(s,p.side)>=6)n*=1.5;
    if(opts.diagnosis072)n*=1.5;
    if(follow&&opts.patron071&&hasPassive(p,'premiumClient'))n*=2;
    if(follow&&tacticalEffects(s).some(e=>e.kind==='encirclement'&&e.targetId===t.id&&e.sourceSide===p.side))n*=1.5;
    return n;
  }
  function resolveSupport069(s,actorId,targetId,events,draw,evade,extraRange=0,applause=false,originalSide=null,mainWasMax071=false,openingSkill=null){
    const actor=find(s,actorId),side=originalSide||actor?.side,combo={count:0,bonus:tacticalEffects(s).some(e=>e.kind==='champagneCall'&&e.sourceSide===side)?50:0},ids=s.units.filter(p=>p.hp>0&&p.side===side&&p.id!==actorId&&hasPassive(p,'supportAttack')).sort(byId).map(p=>p.id);let rewarded=0;
    for(const id of ids){const p=find(s,id),t=find(s,targetId);if(!active(s)||!t||t.hp<=0||t.side===side)break;if(!p||p.hp<=0||p.side!==side||!supportReach068(s,p,t,extraRange))continue;const recipient=attentionFor(s,p)||t;if(!supportReach068(s,p,recipient,extraRange,t))continue;
      const sharingPower099=hasPassive(p,'sharingNut')?combatInfo(s,id).atk:0;
      const composure069=hasPassive(p,'composure')&&gauge(p)===5,start=events.length;addGauge(p);resolveHits(s,id,recipient.id,true,events,draw,evade,normalHitCount(s,id),null,null,1,false,false,{withhold096:applause&&actor&&hasPassive(actor,'withhold'),supportCombo:combo,
        supportPower099:(openingSkill==='callingCard'?1.2:1)*(actor&&distance(actor,p)===1&&hasPassive(p,'pairedStars')?1.3:1),
        composure069,patron071:applause&&mainWasMax071,hunting073:isolated073(s,p,recipient),diagnosis072:hasPassive(p,'deathDiagnosis')&&t.hp*2<=t.maxHp});
      if(hasPassive(p,'sharingNut')&&actor?.hp>0&&find(s,actorId)&&actor.side===side&&events.slice(start).some(e=>e.type==='attack'&&e.unitId===id&&e.followUp))
        heal(s,actor,sharingPower099/2,events,'sharingNut',p);
      if(applause&&hasPassive(p,'helper')&&actor&&actor.hp>0&&actor.side===side&&find(s,actorId)&&events.slice(start).some(e=>e.type==='attack'&&e.unitId===id&&e.followUp))addGauge(actor);
      if(applause&&rewarded<2&&actor&&hasPassive(actor,'applause')&&actor.hp>0&&actor.side===side&&find(s,actorId)&&events.slice(start).some(e=>e.type==='attack'&&e.unitId===id&&e.followUp)){addGauge(actor);rewarded++;}
    }
  }
  function ambushers069(s,p,side,events,draw,evade){
    if(!p||p.selfMovedTurn069!==s.turn||p.selfMovedSide069!==side)return;
    const ids=s.units.filter(q=>q.hp>0&&q.side!==side&&hasPassive(q,'ambusher')).sort(byId).map(q=>q.id);
    for(const id of ids){const q=find(s,id);if(!active(s)||!find(s,p.id)||p.hp<=0||p.side!==side)break;if(!q||q.hp<=0||q.side===side||reactionSealed073(s,q)||q.ambusherClock069===s.turn||distance(p,q)!==1)continue;q.ambusherClock069=s.turn;addGauge(q);resolveHits(s,q.id,p.id,false,events,draw,evade,1,'ambusher',null,1,false,false,{reactionRange:1});}
  }
  function migrateVampire069(s){
    if(s.vampireRulesVersion>=69)return s;
    const old={archeterna:200,lucia:112,mirua:88,valeria:136};
    const oldHP=p=>{const star=Growth.stars(p),g=Math.min(star-1,4),r=Math.max(star-5,0),hp=Math.floor((old[p.type]+(p.suppaBonus||0))*(100+8*(Growth.level(p)-1)+10*g+20*r)/100);return p.lightMusicAllies?Math.floor(hp*(100+5*p.lightMusicAllies)/100):hp;};
    const seen=new Set(),migrate=p=>{if(!p||!old[p.type]||seen.has(p))return;seen.add(p);if(!Number.isFinite(p.hp)){if(Number.isFinite(p.maxHp))p.maxHp=Growth.stats(p).hp;return;}const bonus=p.progenitorHPBonus||0,extraMax=p.battleBonus?.hp||0,extraHP=Math.min(Math.max(0,p.hp),p.battleBonus?.currentHp||0),before=Math.max(1,(p.maxHp>0?p.maxHp:oldHP(p)+bonus+extraMax)-extraMax),next=Growth.stats(p).hp+bonus,remaining=Math.max(0,p.hp-extraHP);p.maxHp=next+extraMax;p.hp=p.hp<=0?0:Math.min(p.maxHp,(remaining>0?Math.max(1,Math.floor(remaining*next/before)):0)+extraHP);};
    for(const p of [s.king,...(s.roster||[])].filter(Boolean)){const v=s.expeditionVitals?.[p.id];if(old[p.type]&&v&&Number.isFinite(v.hp)){const max=Growth.stats(p).hp,before=v.maxHp>0?v.maxHp:oldHP(p);v.hp=v.hp<=0?0:Math.min(max,Math.max(1,Math.floor(v.hp*max/before)));if(Object.hasOwn(v,'maxHp'))v.maxHp=max;}migrate(p);}
    for(const p of [...(s.units||[]),...(s.hands?.player||[]),...(s.hands?.enemy||[]),...(s.consumedUnits||[]),...(s.annihilatedUnits||[]),...(s.candidates||[]),...(s.acquisition?.candidates||[]),...(s.lastRewardDetails||[]),...(s.player?.pendingRewards||[]),...(s.expeditionResult?.acquired||[])])migrate(p);
    s.vampireRulesVersion=69;return s;
  }
  function finishBloodHeal069(s,events){
    const cast=s.bloodHeal069;if(!cast||cast.done)return;cast.done=true;
    const p=find(s,cast.unitId);if(!p||p.hp<=0||p.side!==cast.side)return;
    const stacks=s.units.filter(q=>q.hp>0).reduce((n,q)=>n+effectStacks(q,'bleed'),0);heal(s,p,Math.ceil(stacks/20),events,cast.skillId);
  }

  // VER.068 additions share the existing action, damage and completed-turn clocks.
  const stopped068=(s,p)=>!!p&&!!affected(s,p.id,'timeStop');
  const feigning068=(s,p)=>!!p?.feign068&&p.feign068.side===p.side&&s.phase===opposite(p.side)&&completedTurns(s,s.phase)>=p.feign068.startsAt&&completedTurns(s,s.phase)<p.feign068.expiresAt;
  const baseMovementRange088=(s,p)=>debt087(s,p)?0:p.type==='king'&&characterInfo(p).move===0?0:characterInfo(p).move+(p.metamorphosis073?.side===p.side?1:0)+(hasPassive(p,'fleetfoot')&&p.hp===p.maxHp?2:0)+(affected(s,p.id,'tailwind')?1:0)+(brave069(s,p)?1:0)+(hasPassive(p,'morningPractice')&&ownTurn072(s,p.side)<=3?1:0)+(lateActive072(s,p)?2:0);
  const movementRange=(s,p)=>{const n=baseMovementRange088(s,p),w=waterAt088(s,p.x,p.y);return n===0?0:!w?n:w.side!==p.side?Math.max(1,n-1):n+(characterInfo(p).species==='AQU'?1:0);};
  function supportReach068(s,p,t,extra=0,original=t){if(prison088(s,p)||stopped068(s,p)||affected(s,p.id,'smokescreen')||s.units.some(q=>q.hp>0&&q.side!==p.side&&distance(p,q)===1&&hasPassive(q,'intimidation')))return false;const blind=affected(s,p.id,'blind'),history=p.normalTarget069,regular=!blind&&hasPassive(p,'regularClient')&&history?.side===p.side&&history.targetId===original.id,range=blind?1:characterInfo(p).range+(hasPassive(p,'supportRange')?1:0)+(affected(s,p.id,'schoolBroadcast')?1:0)+extra+(hasPassive(p,'hotGaze')?Math.min(3,Math.floor(effectStacks(original,'charm')/2)):0),ghost=p.afterimage068;return regular||distance(p,t)<=range||ghost&&ghost.side===p.side&&ghost.expiresAt>completedTurns(s,p.side)&&distance(ghost,t)<=range;}
  function moved068(s,p,from){if(distance(p,from)){afterWaterMove088(s,p,from);p.selfMovedTurn069=s.turn;p.selfMovedSide069=p.side;if(hasPassive(p,'tomboy'))p.tomboyAttack069=Math.min(legacy095?Infinity:5,(p.tomboyAttack069||0)+1);}if(hasPassive(p,'afterimage'))p.afterimage068={...from,side:p.side,expiresAt:completedTurns(s,p.side)+2};}
  function guts068(p,damage){const next=Math.max(0,p.hp-damage);if(damage>0&&next===0&&p.hp>0&&hasPassive(p,'guts')&&!p.battleOnce068?.guts){p.battleOnce068||={};p.battleOnce068.guts=true;return 1;}return next;}
  function lostHP068(s,p,before){const loss=Math.max(0,before-p.hp);if(!loss)return;if(s.hpLoss068?.turn!==s.turn)s.hpLoss068={turn:s.turn,side:s.phase,losses:{}};const old=s.hpLoss068.losses[p.id];s.hpLoss068.losses[p.id]={side:p.side,amount:(old?.side===p.side?old.amount:0)+loss};if(p.hp>0&&hasPassive(p,'feignDeath')&&!p.battleOnce068?.feign&&p.hp*5<=p.maxHp){p.battleOnce068||={};p.battleOnce068.feign=true;const side=opposite(p.side),start=completedTurns(s,side)+(s.phase===side?1:0);p.feign068={side:p.side,startsAt:start,expiresAt:start+1};}}
  function previousLoss068(s,side,p){const q=s.lastLoss068,v=q?.losses?.[p.id];return q?.side===opposite(side)&&v?.side===p.side?v.amount:0;}
  function cleanable068(s,p){return !!(effectStacks(p,'poison')||effectStacks(p,'bleed')||effectStacks(p,'charm')||affected(s,p.id,'immobilize'));}
  function cleanse068(s,p){delete p.poison;delete p.bleed;delete p.charm;s.tacticalEffects=(s.tacticalEffects||[]).filter(e=>e.kind!=='immobilize'||e.targetId!==p.id);}
  function skillLandings(s,id,targetId){const actor=find(s,id),target=find(s,targetId),info=actor&&SKILLS[SKILL_LOADOUTS[characterKey(actor)]?.ultimate];if(info?.waterRescue088)return target&&targets088(s,actor,info).some(t=>t.id===targetId)?waterLandings088(s,actor.side):[];if(info?.modern087)return target&&targets087(s,actor,info).some(t=>t.id===targetId)?(info.walk087?walkLandings087(s,actor,target):adjacentEmpty087(s,actor)):[];const p=find(s,id),t=find(s,targetId),hallway=p&&SKILL_LOADOUTS[characterKey(p)]?.ultimate==='hallwayDiscipline',companion=p&&SKILL_LOADOUTS[characterKey(p)]?.ultimate==='accompaniedArrival';if(hallway)return !t||t.hp<=0||t.side===p.side||t.type==='king'||distance(p,t)>3?[]:[{x:0,y:t.y},{x:WIDTH-1,y:t.y}].filter(c=>!s.units.some(q=>q.hp>0&&q.x===c.x&&q.y===c.y));if(!p||!t||t.id===p.id||t.side!==p.side||t.hp<=0||distance(p,t)>(companion?1:3)||companion&&(t.type==='king'||!mobile069(s,p)))return [];const cells=companion?Array.from({length:WIDTH*HEIGHT},(_,i)=>({x:i%WIDTH,y:Math.floor(i/WIDTH)})).filter(c=>distance(p,c)<=3):crossArea(p).filter(c=>distance(p,c)===1);return cells.filter(c=>!s.units.some(q=>q.hp>0&&q.x===c.x&&q.y===c.y));}
  function directionArea068(p,c,info){if(info.fan){if(distance(p,c)!==1)return [];const dx=c.x-p.x,dy=c.y-p.y,cells=[];for(let row=1;row<=3;row++)for(let n=1-row;n<row;n++){const q={x:p.x+dx*row-dy*n,y:p.y+dy*row+dx*n};if(inside(q.x,q.y))cells.push(q);}return cells;}if(!info.sweep)return lineArea(p,c,info.lineRange);if(distance(p,c)!==1)return [];const dx=c.x-p.x,dy=c.y-p.y;return [-1,0,1].map(n=>({x:c.x-dy*n,y:c.y+dx*n})).filter(c=>inside(c.x,c.y));}
  function extraTargets068(s,p,info){if(!info.modern068||info.centerRange)return null;let pool=s.units.filter(t=>t.hp>0&&(info.target==='ally'?t.side===p.side:t.side!==p.side)&&(info.includeSelf||t.id!==p.id)&&(!info.targetNotKing||t.type!=='king'));
    if(info.id==='rescue')return pool.filter(t=>distance(p,t)<=3&&skillLandings(s,p.id,t.id).length).sort(byId);
    if(info.id==='refreshment')return pool.filter(t=>gauge(t)<5).sort(byId);
    if(info.id==='rewindTime')return pool.filter(t=>previousLoss068(s,p.side,t)>0||cleanable068(s,t)).sort(byId);
    if(info.id==='purify')return pool.filter(t=>distance(p,t)<=3&&cleanable068(s,t)).sort(byId);
    if(info.id==='tailwind')return pool.sort(byId);
    if(info.id==='flyingKick')return pool.filter(t=>distance(p,t)===2&&(p.x===t.x||p.y===t.y)&&moves(s,p.id).some(c=>c.x===(p.x+t.x)/2&&c.y===(p.y+t.y)/2)&&directTargetAllowed({...s,units:s.units.map(q=>q.id===p.id?{...q,x:(p.x+t.x)/2,y:(p.y+t.y)/2}:q)},{...p,x:(p.x+t.x)/2,y:(p.y+t.y)/2},t)).sort(byId);
    pool=pool.filter(t=>(info.square?inSquare(p,t):distance(p,t)<=(info.range||info.area))&&(info.id!=='pull'||p.x===t.x||p.y===t.y));return pool.filter(t=>!info.hits||directTargetAllowed(s,p,t)).sort(byId);
  }
  function strikeAllowed068(s,p,t,opts){if(opts.areaCells069)return areaTargets069(s,p,SKILLS[opts.skillId],opts.areaCells069).some(q=>q.id===t.id);if(opts.committedRange||opts.chainOrigin)return directTargetAllowed(s,p,t)&&distance(opts.chainOrigin||p,t)<=(opts.chainRange||opts.committedRange);return legalSkillTargets(s,p,SKILLS[opts.skillId],opts.center).some(q=>q.id===t.id);}
  function newEffects068(s,id){const p=find(s,id);if(!p)return [];const out=[];if(p.plunderAttack068)out.push({id:'BUF-00023',kind:'plunder',name:'略奪 ATK＋'+p.plunderAttack068,icon:'✦',remaining:null});if(p.afterimage068?.expiresAt>completedTurns(s,p.side))out.push({id:'BUF-00025',kind:'afterimage',name:'残像',icon:'✦',remaining:p.afterimage068.expiresAt-completedTurns(s,p.side),detail:'移動元からも支援可能（重複なし）'});if(p.feign068&&p.feign068.expiresAt>completedTurns(s,opposite(p.side)))out.push({id:'BUF-00024',kind:'feignDeath',name:feigning068(s,p)?'擬死':'擬死：次の敵ターン',icon:'✦',remaining:1});return out;}
  function executeSkill068(s,p,info,a,events,draw,evade){const side=p.side,atk=combatInfo(s,p.id).atk,live=()=>active(s)&&find(s,p.id)&&p.hp>0&&p.side===side,hit=(t,m,options={})=>resolveHits(s,p.id,t.id,false,events,draw,evade,1,null,atk*m||Number.MIN_VALUE,1,false,false,{skillId:info.id,...options});
    if(info.id==='rescue'){const t=find(s,a.targetId),from={x:t.x,y:t.y};t.x=a.x;t.y=a.y;events.push({type:'displace',moves:[{unitId:t.id,from,to:{x:a.x,y:a.y}}]});return;}
    if(info.id==='refreshment'){addGauge(find(s,a.targetId),2);return;}
    if(info.id==='purify'||info.id==='rewindTime'){const t=find(s,a.targetId);if(info.id==='rewindTime')heal(s,t,previousLoss068(s,side,t),events,info.id);cleanse068(s,t);return;}
    if(info.id==='tailwind'){for(const t of extraTargets068(s,p,info)){addTactical(s,p,'tailwind',t,3);const e=(s.tacticalEffects||[]).find(e=>e.kind==='tailwind'&&e.targetId===t.id);if(e){e.expiresSide=side;e.expiresAt=completedTurns(s,side)+4;}}return;}
    if(!legacy095&&info.id==='sandsOfStasis'){
      const t=find(s,a.targetId),start=events.length;
      hit(t,.5);
      if(live()&&t.hp>0&&t.side!==side&&events.slice(start).some(e=>e.type==='attack'&&e.unitId===p.id&&!e.dodged))addTactical(s,p,'timeStop',t,2);
      return;
    }
    if(['intimidate','seal','smokescreen','sandsOfStasis'].includes(info.id)){const targets=info.area?extraTargets068(s,p,info):[find(s,a.targetId)];for(const t of targets)addTactical(s,p,info.id==='sandsOfStasis'?'timeStop':info.id,t,info.opposingTurns);return;}
    if(info.centerRange){const center={x:a.x,y:a.y},ids=centerTargets(s,p,info,center).map(t=>t.id);for(const id of ids){if(!live())break;const t=find(s,id);if(t&&centerTargets(s,p,info,center).some(q=>q.id===id))hit(t,info.id==='sweep'?1.5:2,{center});}return;}
    const t=find(s,a.targetId);
    if(info.id==='ricochet'){let next=t,origin=null;const chosen=new Set();for(const [i,m] of [2,1.5,1].entries()){if(!live()||!next)break;const point={x:next.x,y:next.y};chosen.add(next.id);hit(next,m,origin?{chainOrigin:origin,chainRange:2}:{});origin=point;if(!live())break;next=s.units.filter(q=>q.hp>0&&q.side!==side&&!chosen.has(q.id)&&distance(point,q)<=2&&directTargetAllowed(s,p,q)).sort((a,b)=>distance(a,point)-distance(b,point)||byId(a,b))[0];}return;}
    if(info.id==='flyingKick'){const from={x:p.x,y:p.y},to={x:(p.x+t.x)/2,y:(p.y+t.y)/2};p.x=to.x;p.y=to.y;moved068(s,p,from);if(hasPassive(p,'emperor'))p.emperorMovedTurn=s.turn;events.push({type:'move',unitId:p.id,from,to,path:[to]});hit(t,2.5,{committedRange:1});return;}
    const oppositeSquare={x:t.x+(t.x-p.x),y:t.y+(t.y-p.y)},flanked=s.units.some(q=>q.hp>0&&q.side===side&&q.id!==p.id&&q.x===oppositeSquare.x&&q.y===oppositeSquare.y),mult=info.id==='pincer'?(flanked?4:2):info.id==='pursuit'?(t.hp*2<=t.maxHp?3.5:1.5):info.id==='recklessStrike'?5:info.id==='doomsdaySelection'?3:1;
    const start=events.length;hit(t,mult,{...(info.id==='doomsdaySelection'?{eraseGauge:true}:{})});
    if(info.id==='pull'&&live()&&find(s,t.id)&&t.hp>0&&t.side!==side&&t.type!=='king'&&!hasPassive(t,'steadfast')&&events.slice(start).some(e=>e.type==='attack'&&e.targetId===t.id&&e.hpBefore>e.hpAfter)){const from={x:t.x,y:t.y},dx=Math.sign(p.x-t.x),dy=Math.sign(p.y-t.y);while(distance(p,t)>1){const x=t.x+dx,y=t.y+dy;if(s.units.some(q=>q.hp>0&&q.x===x&&q.y===y))break;t.x=x;t.y=y;}if(distance(from,t))events.push({type:'displace',moves:[{unitId:t.id,from,to:{x:t.x,y:t.y}}]});}
    if(info.id==='recklessStrike'&&live()){const before=p.hp;p.hp=Math.max(1,p.hp-Math.floor(p.maxHp*.2));if(p.battleBonus)p.battleBonus.currentHp=Math.max(0,p.battleBonus.currentHp-(before-p.hp));lostHP068(s,p,before);events.push({type:'statusDamage',kind:'recklessCost',side,unitId:p.id,targetId:p.id,damage:before-p.hp,hpBefore:before,hpAfter:p.hp,maxHp:p.maxHp});}
  }

  const clearBuffs = piece => {delete piece.mana096;delete piece.prison096;delete piece.scytheWound099;removeItemBoosts089(piece);delete piece.borrowDebt087;delete piece.tatsuyaBoost075;delete piece.chips075;delete piece.reverseScale073;delete piece.heatStorage073;delete piece.metamorphosis073;delete piece.late072;delete piece.studyAhead072;delete piece.bottleGauge071;delete piece.tomboyAttack069;delete piece.vengeanceAttack069;delete piece.normalTarget069;if(piece.buffs)piece.buffs={};delete piece.plunderAttack068;delete piece.afterimage068;delete piece.feign068;delete piece.foresightClock068;delete piece.divineBlessingStacks;delete piece.imperialOrderStacks;delete piece.emperorAttackBonus;delete piece.strategistAttackBonus;delete piece.emperorMovedTurn;delete piece.emperorClock;delete piece.boardControlWard;delete piece.commandBonus;delete piece.rageBonus;delete piece.commandAttackBonus;delete piece.rageAttackBonus;delete piece.musicAttackBonus;delete piece.mistVeil;delete piece.poison;delete piece.charm;delete piece.attention;delete piece.bleed;if(piece.progenitorHPBonus||piece.progenitorAttackBonus){delete piece.progenitorHPBonus;delete piece.progenitorAttackBonus;piece.maxHp=Growth.stats(piece).hp+(piece.battleBonus?.hp||0);piece.hp=Math.min(piece.hp,piece.maxHp);}};
  const clearSkills = piece => {if(piece.skills)piece.skills={};};
  const elapsedTurns = (state,side) => state.sideTurns?.[side] ?? Math.max(0,Math.floor((state.turn-(side==='player'?1:2))/2));
  const fixedAttack=(piece,kind)=>piece[kind+'AttackBonus']??(piece[kind==='royal'?'royalGrowth':kind+'Bonus']||0)*BALANCE_RULES[kind+'Attack'];
  const battleStats = piece => ({hp:(reaperStat(piece,Growth.stats(piece).hp)+(piece.battleBonus?.hp||0)+(piece.progenitorHPBonus||0))*(piece.itemGiant089?2:1),atk:reaperStat(piece,Growth.stats(piece).atk)+(piece.battleBonus?.atk||0)+(piece.progenitorAttackBonus||0)+fixedAttack(piece,'command')+fixedAttack(piece,'rage')+(piece.musicAttackBonus||0)+(piece.emperorAttackBonus||0)+(piece.strategistAttackBonus||0)+(piece.plunderAttack068||0)+(piece.tomboyAttack069||0)+(piece.vengeanceAttack069||0)+(piece.type==='king'&&!piece.kingType077&&piece.divineForm==='ascended'?fixedAttack(piece,'royal'):0)});
  function syncBattle(state,events=[],allowDescent=true,enableSuppa=true) {
    pruneBreaths073(state);
    const board=state.units.filter(p=>p.hp>0);
    for(const p of allBattleUnits(state)){
      if(p.boardControlWard&&(!board.includes(p)||p.boardControlWard.side!==p.side||p.boardControlWard.expiresAt<=completedTurns(state,p.boardControlWard.expiresSide)))delete p.boardControlWard;
      for(const kind of ['poison','charm','attention','bleed'])if(p[kind]&&(!board.includes(p)||p[kind].side!==p.side||!Number.isFinite(p[kind].stacks)||p[kind].stacks<=0||kind==='charm'&&p[kind].expiresAt<=completedTurns(state,p.side)||kind==='bleed'&&!(p[kind].remaining>0)))delete p[kind];
      const onBoard=enableSuppa&&board.includes(p),bonus=onBoard&&hasPassive(p,'suppa')?BALANCE_RULES.suppaPerAlly*board.filter(q=>q.id!==p.id&&q.side===p.side&&hasPassive(q,'suppa')).length:0;
      const cows=onBoard&&hasPassive(p,'cowKin')?board.filter(q=>q.id!==p.id&&q.side===p.side&&characterInfo(q).species==='BOV').length:0;
      const musicians=onBoard&&hasPassive(p,'lightMusic')?board.filter(q=>q.id!==p.id&&q.side===p.side&&hasPassive(q,'lightMusic')).length:0;
      if((p.suppaBonus||0)!==bonus||(p.cowAllies||0)!==cows||(p.lightMusicAllies||0)!==musicians){
        const extraMax=(p.battleBonus?.hp||0)*(p.itemGiant089?2:1),extraHP=Math.min(Math.max(0,p.hp),p.battleBonus?.currentHp||0),oldMax=Math.max(1,(p.maxHp||battleStats(p).hp)-extraMax),oldHP=Math.max(0,p.hp-extraHP);
        p.suppaBonus=bonus;p.cowAllies=cows;p.lightMusicAllies=musicians;p.maxHp=battleStats(p).hp;
        const nextBase=p.maxHp-extraMax;
        p.hp=p.hp<=0?0:Math.min(p.maxHp,(oldHP>0?Math.max(1,Math.floor(oldHP*nextBase/oldMax)):0)+extraHP);
      }
    }
    // Only committed battles transform; intrinsic hand readiness ignores turn and board occupancy.
    if(allowDescent&&active(state))for(const p of board.filter(p=>p.type==='king'&&!p.kingType077&&p.hp>0&&p.divineForm!=='ascended'&&!board.some(q=>q.id!==p.id&&q.side===p.side&&q.type!=='king')&&!handFor(state,p.side).some(q=>redeployableHand(state,q,p.side,true)))){
      const before={...p};p.divineForm='ascended';p.royalGrowth=0;p.royalAttackBonus=0;p.royalGrowthClock=completedTurns(state,p.side);
      RoyalDiscovery.observe(state,p);
      events.push({type:'transform',unitId:p.id,form:characterKey(p),skillId:p.side==='enemy'?'luciferDescent':'valkyrieDescent',before,automatic:true});
      append(state,characterInfo(p).name+'が自動降臨。HP・ゲージ維持。');
    }
    return events;
  }
  const damageImmune=(state,p)=>!!p?.boardControlWard&&p.boardControlWard.side===p.side&&state.phase===p.boardControlWard.expiresSide&&completedTurns(state,p.boardControlWard.expiresSide)<p.boardControlWard.expiresAt;
  const certainEvasion=(state,p)=>!!p?.mistVeil&&p.mistVeil.side===p.side&&state.phase===p.mistVeil.expiresSide&&completedTurns(state,p.mistVeil.expiresSide)<p.mistVeil.expiresAt;
  function completedBattleTurn(state,side,events){
    if(!active(state))return;
    const clock=completedTurns(state,side);
    for(const piece of state.units.filter(p=>p.hp>0&&p.side===side&&hasPassive(p,'emperor'))){
      if(clock>(piece.emperorClock||0)&&piece.emperorMovedTurn!==state.turn){piece.emperorAttackBonus=Math.min(legacy095?Infinity:5,(piece.emperorAttackBonus||0)+1);events.push({type:'emperor',unitId:piece.id,bonus:piece.emperorAttackBonus});}
      piece.emperorClock=clock;
    }
    for(const piece of allBattleUnits(state))if(piece.boardControlWard?.expiresSide===side&&piece.boardControlWard.expiresAt<=clock)delete piece.boardControlWard;
    state.commandClocks ||= {player:0,enemy:0};
    if(clock%5===0&&clock>0&&clock>(state.commandClocks[side]||0))for(const commander of state.units.filter(p=>p.side===side&&p.hp>0&&hasPassive(p,'command')).sort(byId)){
      for(const target of state.units.filter(p=>p.side===side&&p.hp>0&&p.id!==commander.id)){target.commandAttackBonus=fixedAttack(target,'command')+BALANCE_RULES.commandAttack;target.commandBonus=(target.commandBonus||0)+1;}
      events.push({type:'command',unitId:commander.id,clock});append(state,characterInfo(commander).name+'の指揮：盤上の他味方ATK＋2。');
    }
    state.commandClocks[side]=clock;
    state.musicClocks ||= {player:0,enemy:0};state.beatClocks ||= {player:0,enemy:0};
    if(clock>0&&clock%4===0&&clock>(state.musicClocks[side]||0)){
      const musicians=state.units.filter(p=>p.side===side&&p.hp>0&&hasPassive(p,'music')).sort(byId);
      for(const source of musicians){
        for(const target of musicians)if(target.id!==source.id)target.musicAttackBonus=(target.musicAttackBonus||0)+1;
        events.push({type:'music',unitId:source.id,clock});append(state,characterInfo(source).name+'の音楽：他の盤上音楽持ちATK＋1。');
      }
    }
    if(clock>(state.beatClocks[side]||0))for(const piece of state.units.filter(p=>p.side===side&&p.hp>0&&hasPassive(p,'beat')))addGauge(piece);
    state.musicClocks[side]=clock;state.beatClocks[side]=clock;
    for(const king of state.units.filter(p=>p.type==='king'&&!p.kingType077&&p.side===side&&p.hp>0&&p.divineForm==='ascended')){
      const previous=king.royalGrowthClock??clock;king.royalAttackBonus=fixedAttack(king,'royal')+Math.max(0,clock-previous)*BALANCE_RULES.royalAttack;king.royalGrowth=(king.royalGrowth||0)+Math.max(0,clock-previous);king.royalGrowthClock=clock;
    }
    for(const p of allBattleUnits(state))if(p.mistVeil?.expiresSide===side&&p.mistVeil.expiresAt<=clock)delete p.mistVeil;
  }
  function developmentUnit(state,id){
    const waiting=stockWaiting(state,id);if(waiting)return waiting;
    return (fixedOwned(state,id)||stockOwned(state,id)&&!state.expeditionParty?.ended)&&!state.sacrificedOwned069?.includes(id)&&!state.expeditionVitals?.[id]?.unavailable?state.units.find(p=>playerOwnedId(state,p)===id&&p.side==='player'&&p.currentSide==='player'&&p.hp>0&&p.location==='board')||null:null;
  }

  function clearBattleBonus(piece) {
    removeItemBoosts089(piece);
    if(!piece.battleBonus)return;
    piece.hp=Math.max(0,piece.hp-(piece.battleBonus.currentHp||0));
    piece.maxHp=Growth.stats(piece).hp;delete piece.battleBonus;
  }
  function clearFinishedBattleBonuses(piece) {
    clearBattleBonus(piece);
    if(piece.reaper103){
      delete piece.reaper103;
      piece.maxHp=battleStats(piece).hp;
      piece.hp=Math.min(piece.hp,piece.maxHp);
    }
  }
  const opposite=side=>side==='player'?'enemy':'player';
  const completedTurns=(state,side)=>state.completedTurns?.[side]??Math.max(0,Math.floor((state.turn-(side==='player'?0:1))/2));
  function tacticalEffects(state) {
    const live=id=>state.units.find(p=>p.id===id&&p.hp>0);
    return (state.tacticalEffects||[]).filter(e=>{
      const source=live(e.sourceId),target=e.targetId?live(e.targetId):null;
      return (e.kind!=='taunt'||e.rulesVersion===67)&&TACTICAL_EFFECTS[e.kind]&&source&&source.side===e.sourceSide&&
        (!e.targetId||target&&target.side===(['taunt','immobilize','intimidate','seal','smokescreen','timeStop','blind','encirclement','roar','fateScale'].includes(e.kind)?opposite(e.sourceSide):e.sourceSide))&&
        e.expiresSide===(['tailwind','encirclement','champagneCall','schoolBroadcast','roar','wingBlessing','fateScale'].includes(e.kind)?e.sourceSide:opposite(e.sourceSide))&&e.expiresAt>completedTurns(state,e.expiresSide);
    });
  }
  const affected=(state,id,kind)=>tacticalEffects(state).find(e=>e.kind===kind&&(e.targetId||e.sourceId)===id);
  function clearTactical(state,id) {state.breaths073=(state.breaths073||[]).filter(e=>e.sourceId!==id);state.lingering072=(state.lingering072||[]).filter(e=>e.sourceId!==id&&e.targetId!==id);state.extensions071=(state.extensions071||[]).filter(e=>e.sourceId!==id&&e.targetId!==id);if(state.lastAction069?.unitId===id)state.lastAction069=null;if(state.hpLoss068?.losses)delete state.hpLoss068.losses[id];if(state.lastLoss068?.losses)delete state.lastLoss068.losses[id];clearAttentionLocks(state,id);state.tacticalEffects=(state.tacticalEffects||[]).filter(e=>e.sourceId!==id&&e.targetId!==id);}
  function addTactical(state,actor,kind,target,turns=3,preserveLonger=false) {
    if(kind==='maternalBlessing'){actor=target;target=null;}
    const effects=tacticalEffects(state),targetId=target?.id;
    const expiresAt=completedTurns(state,opposite(actor.side))+turns;
    if(preserveLonger&&effects.some(e=>e.kind===kind&&e.targetId===targetId&&e.expiresAt>=expiresAt))return;
    if(target&&target.side!==actor.side&&blockDebuff069(state,target,actor,TACTICAL_EFFECTS[kind]?.name||kind))return;
    state.tacticalEffects=effects.filter(e=>!(e.kind===kind&&(targetId?e.targetId===targetId:e.sourceId===actor.id)));
    state.tacticalEffects.push({kind,...(kind==='taunt'?{rulesVersion:67}:{}),sourceId:actor.id,sourceSide:actor.side,...(targetId?{targetId}:{}),expiresSide:opposite(actor.side),expiresAt});
  }
  function statusEffects(state,id) {
    const result=tacticalEffects(state).filter(e=>e.sourceId===id||e.targetId===id).map(e=>({
      ...TACTICAL_EFFECTS[e.kind],kind:e.kind,sourceId:e.sourceId,targetId:e.targetId,expiresSide:e.expiresSide,
      role:e.targetId===id?'target':'source',remaining:['protectiveCharm','fullCheer'].includes(e.kind)&&e.expiresAt===Number.MAX_SAFE_INTEGER?null:e.expiresAt-completedTurns(state,e.expiresSide),...(['protectiveCharm','fullCheer'].includes(e.kind)?{detail:(e.kind==='protectiveCharm'?'次の対象1Hitのダメージを0にする':'次の通常攻撃ダメージ＋100%')+'／付与元：'+characterInfo(find(state,e.sourceId)).name}:{})
    }));
    const piece=find(state,id);
    if(piece?.itemMight089)result.push({id:'itemMight089',name:'ATK×2',icon:'↑',remaining:null});
    if(piece?.itemGiant089)result.push({id:'itemGiant089',name:'最大HP×2',icon:'↑',remaining:null});
    if(piece?.scytheWound099)result.push({id:'scytheWound099',name:'鎌傷',icon:'傷',remaining:null});
    if(piece?.mana096)result.push({id:'mana096',stacks:piece.mana096,name:'魔力蓄積 ATK＋'+piece.mana096*30+'%',icon:'✦',remaining:null});
    if(piece&&!legacy095&&prison088(state,piece))result.push({id:'prison096',name:'支援封じ',icon:'×',remaining:piece.prison096-completedTurns(state,piece.side)});
    if(piece&&!legacy095)for(const e of result)if(e.kind==='fortress')e.name=SKILLS[SKILL_LOADOUTS[characterKey(piece)].ultimate].name;
    if(piece){if(characterInfo(piece).species==='GAM')result.push({id:'critical075',name:'クリティカル',icon:'✦',remaining:null,detail:'通常・支援の基本率 '+Math.round(criticalChance075(state,piece)*100)+'%'+(hasPassive(piece,'doubleDice')?'を独立2回抽選':'')+'／倍率 '+(hasPassive(piece,'winningBet')?'250':'200')+'%'});if(hasPassive(piece,'luckyStart')&&completedTurns(state,piece.side)<3)result.push({id:'luckyStart075',name:'ラッキースタート',icon:'✦',remaining:3-completedTurns(state,piece.side),detail:'自軍第3ターン終了まで＋25ポイント'});if(hasPassive(piece,'lastChance'))result.push({id:'chips075',name:'チップ '+chips075(piece)+'/3',icon:'✦',remaining:null,detail:'通常・支援の抽選失敗で＋1（回避除外）。必殺で全消費'});if(piece.tatsuyaBoost075)result.push({id:'tatsuyaBoost075',name:'あの頃の達也',icon:'✦',remaining:null,detail:'戦闘中 ATK＋'+piece.tatsuyaBoost075+'%'});}const taunter=piece&&taunterFor(state,piece);
    for(const [key,name,detail]of[["reverseScale073","逆鱗","次の通常攻撃＋100%"],["heatStorage073","蓄熱","次の攻撃系必殺＋50%"],["metamorphosis073","変貌","ATK＋30%・MOV＋1"]])if(piece&&piece[key]?.side===piece.side)result.push({id:key,kind:key,name,icon:"✦",remaining:null,detail});
    const breath=(state.breaths073||[]).find(e=>e.sourceId===id);if(breath)result.push({id:"scorchingBreath",kind:"scorchingBreath",name:"灼熱の息吹・予告",icon:"✦",remaining:1,detail:"次の自軍ターン開始時に予告マスへ発射。移動・捕獲・時間停止で中止"});
    if(piece&&hasPassive(piece,'morningPractice')&&ownTurn072(state,piece.side)<=3)result.push({id:'morningPractice',kind:'morningPractice',name:'朝練',icon:'✦',remaining:4-ownTurn072(state,piece.side),detail:'MOV＋1・通常ダメージ＋50%'});
    if(piece?.studyAhead072&&piece.studyAhead072.side===piece.side)result.push({id:'studyAhead',kind:'studyAhead',name:'予習',icon:'✦',remaining:null,detail:'次の通常攻撃RNG＋2'});
    if(lateActive072(state,piece))result.push({id:'lateHabit',kind:'lateHabit',name:'遅刻常習犯',icon:'✦',remaining:1,detail:'この自軍ターンだけMOV＋2'});
    if(piece?.bottleGauge071)result.push({id:'bottleKeep',kind:'bottleKeep',name:'ボトルキープ',icon:'✦',stacks:piece.bottleGauge071,remaining:null,detail:'保管'+piece.bottleGauge071+'/3・必殺発動直後に還元'});
    if(piece?.imperialOrderStacks)result.push({id:'BUF-00017',kind:'imperialOrder',name:'帝王の号令 ATK＋'+piece.imperialOrderStacks*10+'%',icon:'♛',remaining:null});
    if(debt087(state,piece))result.push({id:'borrowDebt087',name:'前借り代償：自力移動不可',icon:'✦',remaining:piece.borrowDebt087.until-completedTurns(state,piece.side),detail:'解除不可。次の自軍ターン終了まで。強制移動・攻撃・支援は可能。'});
    if(piece?.emperorAttackBonus)result.push({id:'BUF-00015',kind:'emperor',name:'帝王 ATK＋'+piece.emperorAttackBonus,icon:'♛',remaining:null});
    if(piece?.strategistAttackBonus)result.push({id:'BUF-00016',kind:'strategist',name:'軍師 ATK＋'+piece.strategistAttackBonus,icon:'♟',remaining:null});
    if(piece?.boardControlWard)result.push({id:'BUF-00018',kind:'boardControl',name:'盤上掌握 '+(damageImmune(state,piece)?'ダメージ無効':'次の敵ターン無効'),icon:'◇',remaining:1});
    if(piece?.divineBlessingStacks)result.push({id:'BUF-00007',kind:'divineBlessing',name:'天啓／悪魔の囁き',icon:'✧',remaining:null,detail:`ATK＋${piece.divineBlessingStacks*20}%（戦闘中）`});
    if(piece?.rageBonus)result.push({id:'BUF-00011',kind:'rage',name:'憤怒 ATK＋'+fixedAttack(piece,'rage'),icon:'✹',remaining:null});
    if(piece?.commandBonus)result.push({id:'command',name:'指揮 ATK＋'+fixedAttack(piece,'command'),icon:'⚑',remaining:null});
    if(piece?.mistVeil)result.push({id:'mistVeil',name:'雲散霧消',icon:'◇',remaining:Math.max(0,piece.mistVeil.expiresAt-completedTurns(state,piece.mistVeil.expiresSide)),detail:'次の相手ターン中だけ確定回避・明鏡無消費'});
    if(piece?.musicAttackBonus)result.push({id:'BUF-00013',kind:'music',name:'音楽 ATK＋'+piece.musicAttackBonus,icon:'♫',remaining:null});
    if(piece?.lightMusicAllies)result.push({id:'BUF-00014',kind:'lightMusic',name:'軽音 HP＋'+piece.lightMusicAllies*5+'%',icon:'♪',remaining:null});
    if(piece?.cowAllies)result.push({id:'cowKin',name:'牛娘 HP×'+(6**piece.cowAllies/5**piece.cowAllies).toFixed(2),icon:'🐄',remaining:null});
    if(piece?.type==='king'&&!piece.kingType077&&piece.divineForm==='ascended')result.push({id:'royalGrowth',name:'降臨成長 ATK固定＋'+fixedAttack(piece,'royal'),icon:'♛',remaining:null});
    const water088=piece&&waterAt088(state,piece.x,piece.y);if(water088)result.push({id:'water088',kind:'terrain',icon:'≈',name:(water088.side===piece.side?'自軍':'敵軍')+'水域',remaining:null,detail:'所有：'+(water088.side==='player'?'味方':'敵')+'・残り'+waterRemaining088(state,water088)+'所有側ターン。自軍水棲族はMOV＋1／ATK＋30%、敵はMOV－1（最低1）。'});
    if(piece?.reaper103){
      const r=piece.reaper103;
      result.push({id:'reaperXIII',kind:'reaperXIII',name:'死神のⅩⅢ '+r.turns%13+'/13',icon:'◷',remaining:null,detail:`全撃破 ${r.fallen}体（ATK・最大HP＋${r.fallen*13}%）／本人撃破 ${r.kills}体（魂の収穫 ${(r.kills+1)*100}%）／即死判定まで自軍${13-r.turns%13}ターン`});
    }
    if(piece&&hasPassive(piece,'progenitor'))result.push({id:'progenitor0842',kind:'progenitor',name:'始祖 回避'+Math.round(evasionChance(piece)*100)+'%',icon:'✦',remaining:null,detail:'被攻撃Hit直前のHP減少割合で回避（上限70%）。回避でATK＋1・盤上敵全体に出血＋1・ゲージ＋1。実被ダメージ生存時は射程内の敵に80%反撃1Hit。自軍開始に距離3の敵へ出血＋1、敵軍開始に距離3の敵の攻撃先固定。'});
    if(piece?.progenitorHPBonus||piece?.progenitorAttackBonus)result.push({id:'BUF-00019',kind:'progenitor',name:'始祖 HP＋'+(piece.progenitorHPBonus||0)+'／ATK＋'+(piece.progenitorAttackBonus||0),icon:'🦇',remaining:null});
    if(effectStacks(piece,'bleed'))result.push({id:'DEB-00005',kind:'bleed',name:'出血 '+effectStacks(piece,'bleed'),icon:'🩸',stacks:effectStacks(piece,'bleed'),remaining:piece.bleed.remaining,expiresSide:piece.side,detail:'対象側のターン終了時に固定'+effectStacks(piece,'bleed')+'ダメージ。付与分ごとに7回で消える。'});
    if(effectStacks(piece,'poison'))result.push({id:'DEB-00003',kind:'poison',name:'毒 '+effectStacks(piece,'poison'),icon:'☠',stacks:effectStacks(piece,'poison'),damage:poisonDamage(piece),remaining:null,detail:'自軍行動と全反応後に最大HP×毒×1%・最低1。次回 '+poisonDamage(piece)+'ダメージ'});
    if(effectStacks(piece,'attention'))result.push({id:'BUF-00012',kind:'attention',name:'注目 '+effectStacks(piece,'attention'),icon:'★',stacks:effectStacks(piece,'attention'),remaining:null,detail:'ATK＋'+effectStacks(piece,'attention')*10+'%（他割合強化と加算）'});
    if(effectStacks(piece,'charm'))result.push({id:'DEB-00004',kind:'charm',name:'魅了 '+effectStacks(piece,'charm'),icon:'♡',stacks:effectStacks(piece,'charm'),remaining:null,detail:'通常攻撃で自傷 '+effectStacks(piece,'charm')*10+'%・残り'+Math.max(0,piece.charm.expiresAt-completedTurns(state,piece.side)-Math.max(0,(piece.charm.startsAfter||0)-completedTurns(state,piece.side)))+'自軍完了ターン'});
    const locked=piece&&attentionFor(state,piece);if(locked)result.push({id:'attentionLock',kind:'attentionLock',name:hasPassive(locked,'progenitor')?'始祖：攻撃先固定':'注目：攻撃先固定',icon:'★',sourceId:locked.id,remaining:1,detail:characterInfo(locked).name+'だけを攻撃可能。このフェーズ中は距離3外へ移動しても継続、射程外なら他の敵への攻撃不可。'});
    if(taunter&&!result.some(e=>e.kind==='taunt'&&e.sourceId===taunter.id&&e.role==='target'))result.push({id:'taunt',kind:'taunt',name:'挑発',icon:'◉',sourceId:taunter.id,role:'target',remaining:null});
    if(piece?.tomboyAttack069)result.push({id:'BUF-00028',kind:'tomboy',name:'おてんば ATK＋'+piece.tomboyAttack069,icon:'✦',remaining:null});
    if(piece?.vengeanceAttack069)result.push({id:'BUF-00030',kind:'vengeance',name:'仇討ち ATK＋'+piece.vengeanceAttack069,icon:'✦',remaining:null});
    if(piece)for(const ext of state.extensions071||[]){
      if(ext.sourceId===id||ext.targetId===id)result.push({id:'extension',kind:'extension',name:'ご延長',role:ext.sourceId===id?'source':'target',sourceId:ext.sourceId,targetId:ext.targetId,icon:'◷',remaining:1,expiresSide:ext.sourceSide});
    }
    return result.concat(newEffects068(state,id));
  }
  const effectStacks=(piece,kind)=>Math.max(0,Math.floor(Number(piece?.[kind]?.stacks)||0));
  const poisonDamage=piece=>effectStacks(piece,'poison')?Math.max(1,Math.floor(piece.maxHp*effectStacks(piece,'poison')/100)):0;
  // A committed phase snapshot, including an empty map, never follows later movement.
  function beginAttentionPhase(state,side=state.phase,turn=state.turn) {
    const locks={};
    for(const actor of state.units.filter(p=>p.hp>0&&p.side===side)){
      const target=state.units.filter(p=>p.hp>0&&p.side!==side&&(hasPassive(p,'progenitor')||hasPassive(p,'attention'))&&distance(actor,p)<=3).sort((a,b)=>Number(hasPassive(b,'progenitor'))-Number(hasPassive(a,'progenitor'))||distance(actor,a)-distance(actor,b)||byId(a,b))[0];
      if(target)locks[actor.id]={side:actor.side,targetId:target.id,targetSide:target.side,...(hasPassive(target,'progenitor')?{kind:'progenitor'}:{})};
    }
    state.attentionPhase={version:1,side,turn,locks};return state.attentionPhase;
  }
  function clearAttentionLocks(state,id){
    const locks=state.attentionPhase?.locks;if(!locks)return;
    for(const [actorId,lock]of Object.entries(locks))if(actorId===id||lock.targetId===id)delete locks[actorId];
  }
  function attentionFor(state,actor){
    const phase=state.attentionPhase,lock=phase?.locks?.[actor.id];
    if(!active(state)||phase?.version!==1||phase.side!==state.phase||phase.turn!==state.turn||!lock||actor.hp<=0||actor.side!==phase.side||actor.side!==lock.side)return null;
    const target=find(state,lock.targetId);
    return target&&target.hp>0&&target.side===lock.targetSide&&target.side!==actor.side&&!feigning068(state,target)?target:null;
  }
  const directTargetAllowed=(state,actor,target,candidates=null)=>{const priority=attentionFor(state,actor)||taunterFor(state,actor);return (candidates||!feigning068(state,target))&&(!priority||priority.id===target.id);};
  function addAttention(piece,count=1){piece.attention={side:piece.side,stacks:Math.min(legacy095?Infinity:10,effectStacks(piece,'attention')+count)};}
  function addPoison(state,target,source,count){if(!count||target.hp<=0||target.side===source.side||blockDebuff069(state,target,source,'毒'))return;target.poison={side:target.side,stacks:effectStacks(target,'poison')+count,sourceId:source.id};}
  function addCharm(state,target,source,count=1){
    if(!count||!target||target.hp<=0||target.side===source.side||blockDebuff069(state,target,source,'魅了'))return;
    target.charm={side:target.side,stacks:Math.min(10,effectStacks(target,'charm')+count),sourceId:source.id,startsAfter:completedTurns(state,target.side)+(state.phase===target.side?1:0),expiresAt:completedTurns(state,target.side)+10+(state.phase===target.side?1:0)};
  }
  // Keep up to seven expiry buckets. Combat, capture and EXP still see one total
  // and the last source, independent of the battle's lifetime application count.
  function bleedGroups(bleed){
    if(!bleed?.stacks)return [];
    return (bleed.groups||[bleed]).map(({remaining,stacks})=>({remaining,stacks}));
  }
  function setBleed(piece,groups,sourceId){
    const live=groups.filter(g=>g.remaining>0&&g.stacks>0);
    if(!live.length){delete piece.bleed;return;}
    piece.bleed={side:piece.side,sourceId,groups:live,stacks:live.reduce((sum,g)=>sum+g.stacks,0),remaining:live.at(-1).remaining};
  }
  function addBleed(state,target,source,count,allowAlly=false){
    if(!count||target.hp<=0||!allowAlly&&target.side===source.side||blockDebuff069(state,target,source,'出血'))return;
    ensureBleedTotal076(state);
    const groups=bleedGroups(target.bleed);
    if(groups.at(-1)?.remaining===7)groups.at(-1).stacks+=count;
    else groups.push({remaining:7,stacks:count});
    setBleed(target,groups,source.id);
    state.bleedTotal076+=count;
  }
  function bleedSchedule(piece){
    const groups=bleedGroups(piece.bleed);
    const amounts=Array.from({length:groups.at(-1)?.remaining||0},(_,i)=>
      groups.reduce((sum,g)=>sum+(g.remaining>i?g.stacks:0),0));
    return {groups,amounts};
  }

  const adjacentAllies099=(s,p)=>s.units.filter(q=>q.hp>0&&q.side===p.side&&distance(p,q)===1);
  function heal(state,piece,amount,events,kind,source=null){
    if(source&&hasPassive(source,'stagePosition')&&adjacentAllies099(state,source).length>=2)amount*=1.25;
    if(piece.scytheWound099&&amount>0&&piece.hp<piece.maxHp){
      amount/=2;delete piece.scytheWound099;
    }
    const hpBefore=piece.hp;piece.hp=Math.min(piece.maxHp,piece.hp+Math.max(0,Math.floor(amount)));
    if(piece.hp>hpBefore){events.push({type:'heal',kind,unitId:piece.id,targetId:piece.id,amount:piece.hp-hpBefore,hpBefore,hpAfter:piece.hp,maxHp:piece.maxHp});append(state,characterInfo(piece).name+'がHP '+(piece.hp-hpBefore)+'回復。');}
  }
  function statusDamage(state,target,damage,kind,sourceId,events,draw,preview=false){
    if(!active(state)||target.hp<=0)return;
    const hpBefore=target.hp,captorSide=opposite(target.side),source=allBattleUnits(state).find(p=>p.id===sourceId),valid=source&&source.side===captorSide&&!['consumed','annihilated'].includes(source.location);
    if(damageImmune(state,target))damage=0;
    target.hp=guts068(target,damage);lostHP068(state,target,hpBefore);
    if(target.battleBonus)target.battleBonus.currentHp=Math.max(0,target.battleBonus.currentHp-(hpBefore-target.hp));
    if(sourceId&&hpBefore>target.hp){state.damageContributors ||= {};const contributors=state.damageContributors[target.id] ||= [];if(!contributors.includes(sourceId))contributors.push(sourceId);}
    events.push({type:'statusDamage',kind,side:target.side,unitId:sourceId,targetId:target.id,originalTargetId:target.id,damage,hpBefore,hpAfter:target.hp,maxHp:target.maxHp});
    append(state,characterInfo(target).name+'に'+({poison:'毒',charm:'魅了による自傷',bleed:'出血',reflection:'血漿の鏡の反射'}[kind]||kind)+' '+damage+'ダメージ。');
    if(preview&&target.hp===0&&target.type==='king'){state.phase=target.side==='player'?'defeat':'victory';return;}
    if(target.hp===0){awardDefeatEXP(state,target,valid?source:{id:'status-no-recipient',side:captorSide},events,draw);defeated(state,target,events,captorSide,draw,{defeatCause:kind,sourceId});}
    if(active(state))syncBattle(state,events);
  }
  function endStatusTurn(state,side,events,draw,preview=false){
    for(const id of state.units.filter(p=>p.hp>0&&p.side===side&&effectStacks(p,'poison')>0).sort(byId).map(p=>p.id)){
      if(!active(state))break;const target=find(state,id);if(target&&target.hp>0&&target.side===side&&target.poison?.side===side)statusDamage(state,target,poisonDamage(target),'poison',target.poison.sourceId,events,draw,preview);
    }
    for(const id of state.units.filter(p=>p.hp>0&&p.side===side&&effectStacks(p,'bleed')>0).sort(byId).map(p=>p.id)){
      if(!active(state))break;const target=find(state,id),bleed=target?.bleed;
      if(target&&target.hp>0&&target.side===side&&bleed?.side===side){
        statusDamage(state,target,bleed.stacks,'bleed',bleed.sourceId,events,draw,preview);
        if(target.bleed===bleed)setBleed(target,bleedGroups(bleed).map(g=>({...g,remaining:g.remaining-1})),bleed.sourceId);
      }
    }
  }
  // Resolve only this side's end-of-turn statuses on an isolated snapshot.
  // This preserves poison/bleed ordering, Guts, and HP changes from other deaths.
  function endStatusPreview(state,id){
    const p=find(state,id);
    if(!p||p.hp<=0||!active(state))return null;
    const s=JSON.parse(JSON.stringify(state)),target=find(s,id),events=[];
    s.phase=p.side;
    const immune=damageImmune(s,target);
    endStatusTurn(s,p.side,events,()=>1,true);
    const hit=kind=>events.find(e=>e.type==='statusDamage'&&e.targetId===id&&e.kind===kind);
    const poison=hit('poison')?.damage||0,bleed=hit('bleed')?.damage||0;
    return {poison,bleed,total:poison+bleed,before:p.hp,after:target.hp,lethal:target.hp===0,
      guts:!!target.battleOnce068?.guts&&!p.battleOnce068?.guts,immune,
      stopped:s.phase!==p.side,skippedBleed:!!p.bleed&&!hit('bleed')};
  }

  const gauge=piece=>Math.max(0,Math.min(5,Math.floor(Number(piece?.ultimateGauge)||0)));
  const addGauge=(piece,n=1)=>{const total=gauge(piece)+n;if(hasPassive(piece,'bottleKeep'))piece.bottleGauge071=Math.min(3,Math.max(0,Math.floor(piece.bottleGauge071||0))+Math.max(0,total-5));piece.ultimateGauge=Math.min(5,total);};
  function rememberGauges(state) {
    state.expeditionGauges ||= {};
    for(const piece of allBattleUnits(state)){const id=playerOwnedId(state,piece);if(id)state.expeditionGauges[id]=gauge(piece);}
  }
  function taunterFor(state,piece) {
    const timed=affected(state,piece.id,'taunt');
    return state.units.filter(p=>p.hp>0&&p.side!==piece.side&&!feigning068(state,p)&&(p.id===timed?.sourceId||hasPassive(p,'taunt')&&Math.abs(p.x-piece.x)<=1&&Math.abs(p.y-piece.y)<=1)).sort((a,b)=>b.hp-a.hp||byId(a,b))[0]||null;
  }
  function crossArea(center) {
    return [[0,0],[0,-1],[1,0],[0,1],[-1,0]].map(([dx,dy])=>({x:center.x+dx,y:center.y+dy})).filter(p=>inside(p.x,p.y));
  }
  const inSquare=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y))<=1;
  const squareArea=center=>Array.from({length:9},(_,i)=>({x:center.x+i%3-1,y:center.y+Math.floor(i/3)-1})).filter(p=>inside(p.x,p.y));
  function lineArea(piece,center,length) {
    if(!Number.isInteger(center?.x)||!Number.isInteger(center?.y)||distance(piece,center)!==1)return [];
    const dx=center.x-piece.x,dy=center.y-piece.y;
    return Array.from({length},(_,i)=>({x:piece.x+dx*(i+1),y:piece.y+dy*(i+1)})).filter(p=>inside(p.x,p.y));
  }
  // The portrait board's horizontal axis is logical y.
  function spellArea096(center,shape){
    const cells=[];
    for(let x=0;x<WIDTH;x++)for(let y=0;y<HEIGHT;y++){
      const dx=Math.abs(x-center.x),dy=Math.abs(y-center.y);
      if(shape==='row'?dx===0&&dy<=1:shape==='square'?Math.max(dx,dy)<=1:dx+dy<=(shape==='diamond'?2:1))cells.push({x,y});
    }
    return cells;
  }
  function centerTargets(state,piece,info,center) {
    if(info.landing073)return centerTargets073(state,piece,info,center);
    if(info.movePath){const route=flowerPath069(state,piece,center);return route?areaTargets069(state,piece,info,route.cells):[];}
    if(!Number.isInteger(center?.x)||!Number.isInteger(center?.y)||!inside(center.x,center.y)||distance(piece,center)>info.centerRange)return [];
    if(info.shape096)return areaTargets069(state,piece,info,spellArea096(center,info.shape096));
    const line=info.lineRange?directionArea068(piece,center,info):null;
    const pool=state.units.filter(p=>p.hp>0&&p.side!==piece.side&&(line?line.some(c=>c.x===p.x&&c.y===p.y):info.square?inSquare(p,center):distance(p,center)<=1));
    return pool.filter(p=>(!info.ring||p.x!==center.x||p.y!==center.y)&&directTargetAllowed(state,piece,p,pool)).sort(byId);
  }
  function legalSkillCenters(state,piece,info) {
    if(info?.column088)return Array.from({length:WIDTH*HEIGHT},(_,i)=>({x:i%WIDTH,y:Math.floor(i/WIDTH)}));
    if(info?.column087)return Array.from({length:WIDTH*HEIGHT},(_,i)=>({x:i%WIDTH,y:Math.floor(i/WIDTH)})).filter(c=>state.units.some(t=>t.hp>0&&t.side!==piece.side&&t.x===c.x));
    const result=[];if(!info?.centerRange)return result;
    for(let y=0;y<5;y++)for(let x=0;x<7;x++)if(centerTargets(state,piece,info,{x,y}).length)result.push({x,y});
    return result;
  }
  function legalSkillTargets(state,piece,info,center=null) {
    if(info.effect==='whiteWingOath')return state.units.filter(q=>q.hp>0&&q.side===piece.side&&q.id!==piece.id&&distance(piece,q)<=info.range&&!affected(state,q.id,'protectiveCharm')).sort(byId);
    if(info.effect==='mermaidHeal')return state.units.filter(p=>p.hp>0&&p.side===piece.side&&p.id!==piece.id)
      .sort((a,b)=>a.hp*b.maxHp-b.hp*a.maxHp||byId(a,b)).slice(0,1);
    const water=targets088(state,piece,info,center);if(water!==null)return water;
    const demon=targets087(state,piece,info);if(demon!==null)return info.column087&&center?demon.filter(t=>t.x===center.x):demon;
    const dragon=targets073(state,piece,info);if(dragon!==null)return dragon;
    const adopted=targets072(state,piece,info);if(adopted!==null)return adopted;
    const latest=targets071(state,piece,info);if(latest!==null)return latest;
    const modern=targets069(state,piece,info);if(modern!==null)return modern;
    const extra=extraTargets068(state,piece,info);if(extra!==null)return extra;
    if(info.pairAllies)return state.units.filter(p=>p.hp>0&&p.side===piece.side&&(p.id!==piece.id||!affected(state,piece.id,'immobilize')&&!debt087(state,piece))).sort(byId);
    if(info.allAllies)return state.units.filter(p=>p.hp>0&&p.side===piece.side&&p.id!==piece.id).sort(byId);
    if(info.counterAllies)return state.units.filter(p=>p.hp>0&&p.side===piece.side&&(!legacy095||hasPassive(p,'counter')||hasPassive(p,'progenitor'))).sort(byId);
    if(info.centerRange){if(center)return centerTargets(state,piece,info,center);const ids=new Set(legalSkillCenters(state,piece,info).flatMap(c=>centerTargets(state,piece,info,c).map(p=>p.id)));return state.units.filter(p=>ids.has(p.id)).sort(byId);}
    const range=info.rangeFromUnit?characterInfo(piece).range:info.range||info.area;
    if(info.effect==='ancestralRite')return state.units.filter(p=>p.hp>0&&p.id!==piece.id&&!(p.type==='king'&&p.side===piece.side)&&directTargetAllowed(state,piece,p)).sort(byId);
    if(info.allEnemies){const pool=state.units.filter(p=>p.hp>0&&p.side!==piece.side&&(!info.targetStatus||effectStacks(p,info.targetStatus)>0));return pool.filter(p=>info.nonAttack||directTargetAllowed(state,piece,p,pool)).sort(byId);}
    if(info.allBoard)return state.units.filter(p=>p.id!==piece.id&&p.hp>0).sort(byId);
    if(!range)return [];
    const pool=state.units.filter(target=>target.id!==piece.id&&target.hp>0&&
      (info.target==='ally'?target.side===piece.side:target.side!==piece.side)&&
      (!info.targetType||target.type===info.targetType)&&(info.square?inSquare(piece,target):distance(piece,target)<=range));
    return pool.filter(target=>!info.hits||directTargetAllowed(state,piece,target,info.area?pool:null)).sort(byId);
  }
  function effectRemaining(state,piece,id) {
    const info=SKILLS[id],saved=piece.skills?.[id]||{};
    if(!info?.duration)return 0;
    return Math.max(0,Math.min(saved.effectUntil||0,(saved.cooldownUntil||0)-(info.ct||0)+info.duration)-elapsedTurns(state,piece.side));
  }
  function normalHitCount(state,id,reaction=null) {const piece=find(state,id)||{};return !reaction&&hasPassive(piece,'flurry')?1:hasPassive(piece,'dualWield')&&(!reaction||legacy095||hasPassive(piece,'mirror096')||hasPassive(piece,'hostessKiller'))?2:1;}
  function aimedMultiplier105(info,actor,target){
    return info.id==='returningScythe'&&target.scytheWound099?4:
      info.id==='specialNut'&&target.hp*2<=target.maxHp?3.25:
      info.id==='windArrow'&&distance(actor,target)>=4?2.5:info.damageMultiplier||1;
  }
  const bloomStacks105=t=>['poison','bleed','charm'].reduce((n,k)=>n+effectStacks(t,k),0);
  const bloomMultiplier105=t=>Math.min(5,1.5+.5*bloomStacks105(t));
  const billMultiplier105=n=>Math.min(7,2+n*.5);
  // No simulated actions, RNG or saved UI state. A target is a read-only inspection choice.
  function abilityValues(state,p,id){
    if(!state.units.includes(p)||p.hp<=0||!active(state)||legacy095)return null;
    const skill=SKILLS[id],r=p.reaper103,stack=k=>effectStacks(p,k),turns=completedTurns(state,p.side);
    const enemies=state.units.filter(t=>t.hp>0&&t.side!==p.side),adj=adjacentAllies099(state,p).length;
    const captured=capturedHand072(state,p.side).length,rate=criticalChance075(state,p);
    const pct=x=>Math.round(x*10000)/100+'%',atk=n=>'ATK'+pct(n),bonus=n=>'ATK＋'+(n||0);
    let value='',measure;
    switch(id){
      case 'soulHarvest':value='本人撃破 '+(r?.kills||0)+'体 · '+atk(skillInfo(state,p.id).ultimate.damageMultiplier);break;
      case 'reaperXIII':value='全撃破 '+(r?.fallen||0)+'体 · ATK・最大HP＋'+(r?.fallen||0)*13+'% ／ 初期最大HP '+(r?.startHP??Growth.stats(p).hp)+' ／ 即死判定まで盤上で自軍ターンあと'+(13-(r?.turns||0)%13)+'回';break;
      case 'returningScythe':case 'specialNut':case 'windArrow':
        measure=t=>(id==='returningScythe'?('鎌傷'+(t.scytheWound099?'あり':'なし')):id==='windArrow'?'距離'+distance(p,t):'HP '+t.hp+' / '+t.maxHp)+' · '+atk(aimedMultiplier105(skill,p,t));break;
      case 'doomsdaySelection':measure=t=>'ゲージ'+gauge(t)+' · ATK'+(300+60*gauge(t))+'%';break;
      case 'madBloom':measure=t=>'蓄積合計 '+bloomStacks105(t)+' · '+atk(bloomMultiplier105(t));break;
      case 'imperialOrder':measure=t=>'付与済み '+(t.imperialOrderStacks||0)+'/3 · ATK＋'+(t.imperialOrderStacks||0)*10+'%';break;
      case 'revelation':case 'devilsWhisper':measure=t=>'付与済み ATK＋'+(t.divineBlessingStacks||0)*20+'%';break;
      case 'rewindTime':measure=t=>'直前の損失HP '+previousLoss068(state,p.side,t);break;
      case 'fragranceSpread':measure=t=>['毒','出血','魅了'].map((s,i)=>s+' '+Math.min(3,effectStacks(t,['poison','bleed','charm'][i]))).join(' · ');break;
      case 'bill':{const n=enemies.reduce((sum,t)=>sum+effectStacks(t,'charm'),0);value='敵の魅了 '+n+' · '+atk(billMultiplier105(n));break;}
      case 'gatesOfYomi':value='捕獲手駒 '+captured+'体 · ATK50%の追撃 '+captured+'回';break;
      case 'deadQueen':value='捕獲手駒 '+captured+'体 · '+bonus(Math.min(100,20*captured))+'%';break;
      case 'absoluteRelease':value='明鏡 '+buffStacks(p)+' · ATK'+(200+30*buffStacks(p))+'%';break;
      case 'mirror096':case 'meikyoShisui':value='明鏡 '+buffStacks(p)+'/10 · 回避 '+pct(evasionChance(p,state));break;
      case 'highLow':case 'doubleDice':value='独立2回 · 実効 '+pct(1-(1-rate)**2)+(turns<3?' ／ 序盤補正あと'+(3-turns)+'ターン':'');break;
      case 'jackpot':case 'windfall':value='チップ '+chips075(p)+'/3 · 1回の確率 '+pct(rate);break;
      case 'progenitor':value='回避 '+pct(evasionChance(p,state))+' · '+bonus(p.progenitorAttackBonus)+' · 最大HP＋'+(p.progenitorHPBonus||0);break;
      case 'bloodMirror':case 'crimsonMist':case 'bloodBlossom':value='付与前の盤上出血合計 '+state.units.reduce((n,t)=>n+(t.hp>0?effectStacks(t,'bleed'):0),0);break;
      case 'stagePosition':case 'encore099':value='隣接味方 '+adj+'体 · 回復量＋'+(adj>=2?25:0)+'%';break;
      case 'popular':case 'star096':{const n=enemies.filter(t=>effectStacks(t,'charm')).length;value='魅了中 '+n+'体 · '+bonus(Math.min(100,n*20))+'%';break;}
      case 'foresight':value=state.phase===p.side?'次の敵軍ターンに初撃補正':p.foresightClock068===state.turn?'初撃補正 使用済み':'初撃補正 残り1Hit';break;
      case 'regularClient':{const t=find(state,p.normalTarget069?.targetId);value=t&&t.side!==p.side?'射程無制限の対象 '+characterInfo(t).name+' #'+t.id:'射程無制限の対象なし';break;}
      case 'inspiration':case 'seaBlessing':case 'treatment':case 'stoneWall':case 'pairedStars':case 'guardingUmbrella':value='隣接味方 '+adj+'体';break;
      case 'terrainAdvantage':value='ダメージ軽減 '+20*(Number(p.x===0||p.x===WIDTH-1)+Number(p.y===0||p.y===HEIGHT-1))+'%';break;
      case 'pearlShell':value='ダメージ軽減 '+(p.hp===p.maxHp?50:0)+'%';break;
      case 'spotlight':case 'soloStage':value='注目 '+stack('attention')+'/10 · '+bonus(10*stack('attention'))+'%';break;
      case 'bottleKeep':value='保管 '+(p.bottleGauge071||0)+'/3';break;
      case 'cowKin':value='他の牛娘族 '+(p.cowAllies||0)+'体 · 最大HP '+p.maxHp;break;
      case 'emperor':value=bonus(p.emperorAttackBonus)+'/5';break;
      case 'strategist':value=bonus(p.strategistAttackBonus)+'/5';break;
      case 'tomboy':value=bonus(p.tomboyAttack069)+'/5';break;
      case 'rage':value=bonus(fixedAttack(p,'rage'));break;
      case 'youngTatsuya':value=bonus(p.tatsuyaBoost075)+'%';break;
      case 'mana':case 'staticCharge':case 'snowWatch':value='蓄積 '+(p.mana096||0)+'回 · '+bonus(30*(p.mana096||0))+'%';break;
      case 'supportRange':value='支援時RNG '+(normalRange069(state,p)+1);break;
      case 'mendShell':value='現在の最大HP '+p.maxHp;break;
      case 'supportAttack':case 'champagneCall':value='支援開始 '+(tacticalEffects(state).some(e=>e.kind==='champagneCall'&&e.sourceSide===p.side)?200:150)+'%';break;
    }
    const compare=['appraisal','manaAppraisal','brushOff','loadedHand','foresight','businessCard','hostessKiller'];
    let pool=measure?legalSkillTargets(state,p,skill):[];
    if(compare.includes(id)){
      pool=enemies;
      measure=t=>{
        switch(id){
          case 'appraisal':return '満HP補正 ＋'+(t.hp===t.maxHp?25:0)+'%';
          case 'manaAppraisal':return 'ゲージ'+gauge(t)+' · 補正 ＋'+(gauge(t)>=4?25:0)+'%';
          case 'brushOff':return 'この敵からのダメージ軽減 '+Math.min(50,effectStacks(t,'charm')*10)+'%';
          case 'loadedHand':return 'ゲージ'+gauge(t)+' · '+(gauge(t)%2?'確定条件外':'確定会心');
          case 'foresight':return 'ゲージ'+gauge(t)+' · 与ダメージ＋'+gauge(t)*20+'%';
          case 'businessCard':return p.businessCards071?.includes(t.id)?'発動済み':'未発動';
          case 'hostessKiller':return HOSTESSES075.has(characterKey(t))?'対象 · 2倍':'対象外';
        }
      };
    }
    const targets=pool.map(t=>({id:t.id,name:characterInfo(t).name,x:t.x,y:t.y,value:measure(t)}));
    return {value,targets};
  }

  function skillInfo(state,unitId) {
    const piece=find(state,unitId);let id=piece&&SKILL_LOADOUTS[characterKey(piece)]?.ultimate,royalReason='';
    if(legacy095&&piece?.kingType077==='slime')id='heavyStrike';
    if(piece?.type==='king'&&!piece.kingType077){
      const enemy=piece.side==='enemy',allies=state.units.some(p=>p.hp>0&&p.side===piece.side&&p.id!==piece.id);
      if(piece.divineForm==='ascended')id=enemy?'catastrophe':'ragnarok';
      else {id=enemy?'devilsWhisper':'revelation';if(!allies)royalReason='盤上の他味方が必要（盤上非王・再出撃可能な駒台が共に0体なら自動降臨）';}
    }
    if(!id)return {};
    const info=SKILLS[id],range=info.rangeFromUnit?characterInfo(piece).range:info.range;
    let reason=stopped068(state,piece)?'時間停止中':affected(state,piece.id,'seal')?'封印中':!active(state)||piece.side!==state.phase?'自軍のターンに使用':gauge(piece)<5?`必殺ゲージ ${gauge(piece)}/5`:royalReason|| (info.effect==='swap'&&(affected(state,piece.id,'immobilize')||debt087(state,piece))?'足止め中は位置交換不可':info.requiresMissingHp&&piece.hp>=piece.maxHp?'負傷時のみ使用':'');
    if(!reason&&info.walk087&&!mobile069(state,piece))reason='自力移動不可';
    if(!reason&&(info.pairAllies||info.pairEnemies)&&legalSkillTargets(state,piece,info).length<2)reason=info.gaugeSwap087?'距離3以内のゲージが異なる味方と敵が必要':info.pairEnemies?'交換可能な敵2体が必要':'交換可能な味方2体が必要';
    if(!reason&&(range||info.area||info.centerRange||info.counterAllies||info.allEnemies)&&!legalSkillTargets(state,piece,info).length)reason='合法な対象なし';
    const scaling=id==='soulHarvest'?{damageMultiplier:1+(piece.reaper103?.kills||0)}:{};
    return {ultimate:{...info,...scaling,range,gauge:gauge(piece),usable:!reason,reason}};
  }
  function skillTargets(state,unitId,kind='ultimate',center=null) {
    const piece=find(state,unitId),info=skillInfo(state,unitId)[kind];
    return piece&&info?.usable?legalSkillTargets(state,piece,info,center):[];
  }
  function skillPairs(state,unitId){
    const piece=find(state,unitId),info=skillInfo(state,unitId).ultimate;if(!piece||!info?.usable||!(info.pairAllies||info.pairEnemies))return [];
    const pool=legalSkillTargets(state,piece,info),pairs=[];if(info.gaugeSwap087)return pool.filter(p=>p.side===piece.side).flatMap(a=>pool.filter(b=>b.side!==piece.side&&gauge(a)!==gauge(b)).map(b=>[a,b]));for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)pairs.push([pool[i],pool[j]]);return pairs;
  }
  function skillCenters(state,unitId) {
    const piece=find(state,unitId),info=skillInfo(state,unitId).ultimate;
    return piece&&info?.usable?legalSkillCenters(state,piece,info):[];
  }
  function skillArea(state,unitId,center) {
    const info=skillInfo(state,unitId).ultimate,piece=find(state,unitId);
    return skillCenters(state,unitId).some(p=>p.x===center?.x&&p.y===center?.y)?(info.shape096?spellArea096(center,info.shape096):info.column087||info.column088?Array.from({length:HEIGHT},(_,y)=>({x:center.x,y})):info.id==='homing'?[center]:info.movePath?flowerPath069(state,piece,center)?.cells||[]:info.lineRange?directionArea068(piece,center,info):info.square?squareArea(center).filter(c=>!info.ring||c.x!==center.x||c.y!==center.y):crossArea(center)):[];
  }
  function ambushTargets(state,unitId,x,y) {
    const actor=find(state,unitId);
    if(!actor||!moves(state,unitId).some(m=>m.x===x&&m.y===y))return [];
    return targetsAfterLegalMove(state,unitId,x,y);
  }
  function targetsAfterLegalMove(state,unitId,x,y) {
    const simulated=JSON.parse(JSON.stringify(state)),piece=find(simulated,unitId);piece.x=x;piece.y=y;
    return targets(simulated,unitId);
  }
  function mergeInto(state,actor,target,events) {
    if(!actor||!target||actor.type==='king')return; // A KING may receive a slime, but must never be consumed.
    const added={hp:actor.maxHp,currentHp:actor.hp,atk:battleStats(actor).atk};
    target.battleBonus ||= {hp:0,currentHp:0,atk:0};
    for(const key of Object.keys(added))target.battleBonus[key]+=added[key];
    if(target.itemGiant089)target.battleBonus.currentHp+=added.currentHp;target.maxHp+=added.hp*(target.itemGiant089?2:1);target.hp+=added.currentHp*(target.itemGiant089?2:1);
    clearTactical(state,actor.id);clearBattleBonus(actor);clearBuffs(actor);clearSkills(actor);
    state.units=state.units.filter(p=>p.id!==actor.id);
    actor.location='consumed';actor.x=null;actor.y=null;
    state.consumedUnits ||= [];state.consumedUnits.push(actor);
    syncBattle(state,events);
    events.push({type:'consume',unitId:actor.id,targetId:target.id,added});
    append(state,`${characterInfo(actor).name}が${characterInfo(target).name}へ合体。HP ${added.currentHp}/${added.hp}・ATK ${added.atk}を戦闘中加算。`);
  }
  function beginSideTurn(state,side,phaseTurn=state.turn,events=[],draw=Math.random) {
    ensureBleedTotal076(state);
    state.sideTurns ||= {player:elapsedTurns(state,'player'),enemy:elapsedTurns(state,'enemy')};
    state.sideStarted ||= {player:true,enemy:state.turn>=2};
    if(state.sideStarted[side])state.sideTurns[side]++;else state.sideStarted[side]=true;
    for(const piece of allBattleUnits(state).filter(p=>p.side===side))for(const effect of Object.values(piece.skills||{})) {
      if(effect.effectUntil<=state.sideTurns[side])delete effect.effectUntil;
    }
    charge096(state,side);
    beginAttentionPhase(state,side,phaseTurn);
    for(const p of state.units.filter(p=>p.hp>0&&p.side===side&&hasPassive(p,"shedding")))for(const kind of ["poison","bleed","charm"]){if(kind==='bleed'&&p.bleed){
        const groups=bleedGroups(p.bleed);
        groups[0].stacks--;
        setBleed(p,groups,p.bleed.sourceId);
      }else if(p[kind]&&--p[kind].stacks<=0)delete p[kind];}
    beginProgenitorPhase0842(state,side,phaseTurn,events);
  }

  function beginProgenitorPhase0842(state,side,turn,events) {
    const stamp=state.floor+':'+side+':'+turn;if(state.progenitorPhase0842===stamp)return;
    state.progenitorPhase0842=stamp;
    for(const p of state.units.filter(p=>p.hp>0&&p.side===side&&hasPassive(p,'progenitor')).sort(byId))progenitorBleed0842(state,p,events,3);
  }
  function progenitorBleed0842(state,piece,events,range=10) {
    let applied=0;
    for(const target of state.units.filter(p=>p.hp>0&&p.side!==piece.side&&distance(piece,p)<=range).sort(byId)){
      const before=effectStacks(target,'bleed');addBleed(state,target,piece,1);
      if(effectStacks(target,'bleed')>before){applied++;events.push({type:'bleedApplied',unitId:piece.id,targetId:target.id,stacks:1});}
    }
    if(applied)append(state,characterInfo(piece).name+'の始祖：'+(range===3?'距離3以内の敵':'盤上の敵全体')+'に出血＋1。');
  }

  function availableStarts(source) {
    const cleared=source.records?.maxClearedFloor||0;
    return [1,...EXPLORATION_RULES.checkpointFloors.filter(f=>f<=cleared).map(f=>f+1)];
  }
  // Exploration membership is independent of ownership and each battle's allegiance.
  function ensureExpedition(state) {
    state.expeditionParty ||= {version:1,fixedIds:state.phase==='preparation'?null:[state.kingId,...state.formation],stockIds:[],reserveIds:[],ended:false};
    const p=state.expeditionParty;p.stockIds ||= [];p.reserveIds ||= [];
    state.debugSettings={allCharacters:state.debugSettings?.allCharacters===true};
    return p;
  }
  const stockOwned=(state,id)=>!!state.expeditionParty?.stockIds?.includes(id);
  const fixedOwned=(state,id)=>!state.expeditionParty?.ended&&!!state.expeditionParty?.fixedIds?.includes(id);
  function stockWaiting(state,id) {
    if(state.sacrificedOwned069?.includes(id)||!stockOwned(state,id)||state.expeditionParty?.ended||['victory','clear'].includes(state.phase)&&state.lastReturns?.some(p=>p.rosterId===id&&p.fromSide==='enemy'))return null;
    return handFor(state,'player').find(p=>playerOwnedId(state,p)===id&&p.currentSide==='player'&&p.location==='hand'&&(p.handKind!=='stock'||p.hp>0))||null;
  }
  function canDevelop(state,id) {
    if(acquisitionPending(state)||state.rankFusionResult?.pending)return false;
    if(state.phase==='player')return !!developmentUnit(state,id);
    if(!['preparation','victory','defeat','clear'].includes(state.phase)&&!(state.phase==='returned'&&state.expeditionParty?.ended&&state.expeditionResult?.acknowledged))return false;
    return !stockOwned(state,id)||!!stockWaiting(state,id)||!!state.expeditionParty?.ended;
  }
  function settleStock(state) {
    for(const id of state.expeditionParty?.stockIds||[]){
      if(expeditionStatus(state,id).unavailable)continue;
      const p=allBattleUnits(state).find(p=>playerOwnedId(state,p)===id&&p.currentSide==='player'&&p.location!=='annihilated');
      if(!p)continue;
      const v=state.expeditionVitals[id];
      state.units=state.units.filter(u=>u.id!==p.id);state.consumedUnits=state.consumedUnits.filter(u=>u.id!==p.id);
      state.hands.player=state.hands.player.filter(u=>u.id!==p.id);
      p.location='hand';p.handKind='stock';p.x=p.y=null;p.hp=v.hp;p.maxHp=Growth.stats(p).hp;state.hands.player.push(p);
    }
  }
  function chooseAcquisitionDestination(state,destination) {
    const q=state.acquisition,choice=q?.destination;
    if(!choice||!['stock','reserve'].includes(destination)||!['victory','clear'].includes(state.phase))return {ok:false,error:'獲得先を選んでね。'};
    const party=ensureExpedition(state),id=choice.rosterId,p=allBattleUnits(state).find(p=>p.id===choice.unitId);
    if(!state.roster.some(p=>p.id===id))return {ok:false,error:'獲得済みの個体を確認してね。'};
    const list=destination==='stock'?party.stockIds:party.reserveIds;if(!list.includes(id))list.push(id);
    if(p){state.units=state.units.filter(u=>u.id!==p.id);for(const side of ['player','enemy'])state.hands[side]=handFor(state,side).filter(u=>u.id!==p.id);
      if(destination==='stock'){p.side=p.currentSide='player';p.location='hand';p.handKind='stock';p.x=p.y=null;p.hp=expeditionStatus(state,id).hp;p.maxHp=Growth.stats(p).hp;state.hands.player.push(p);}}
    q.results[q.pendingResult].destination=destination;q.destination=null;
    return {ok:true,rosterId:id,destination};
  }
  function markFloorResult(state,management=false) {
    if(state.phase!=='victory'||acquisitionPending(state))return {ok:false,error:'獲得結果を確認してね。'};
    state.floorFlow={floor:state.floor,stage:management?'management':'result'};return {ok:true};
  }
  function setDebugRandom(state,value){ensureExpedition(state);state.debugSettings.allCharacters=value===true;return {ok:true};}

  function ensureJourney(state) {
    state.startFloor ||= 1;
    state.records ||= {maxDepth:0,maxClearedFloor:0};
    state.journey ||= {startFloor:state.startFloor,maxDepth:state.phase==='preparation'?0:state.floor,
      clearedFloors:state.phase==='preparation'?0:Math.max(0,state.floor-(['victory','clear','returned'].includes(state.phase)?0:1)-state.startFloor+1),
      newOwnedIds:[...new Set((state.lastRewardDetails||[]).map(p=>p.rosterId))],
      crystalsEarned:0,enemyKills:0,levelUps:0};
    state.journey.startFloor ??= state.startFloor;
    state.journey.maxClearedFloor ??= state.journey.clearedFloors?state.journey.startFloor+state.journey.clearedFloors-1:0;
    state.records.maxDepth=Math.max(state.records.maxDepth||0,state.journey.maxDepth);
    state.records.maxClearedFloor=Math.max(state.records.maxClearedFloor||0,state.journey.maxClearedFloor);
    state.unlockedStarts=availableStarts(state);
    return state.journey;
  }
  function setStartFloor(state,floor) {
    if(state.phase!=='preparation'||!availableStarts(state).includes(floor))return {ok:false,error:'新しい探索は解放済みの開始地点から選んでね。'};
    state.floor=state.startFloor=floor;
    state.journey.startFloor=floor;
    return {ok:true};
  }

  function finishExpedition(state, reason) {
    if (state.expeditionResult) return;
    const progress=ensureJourney(state);
    if(state.itemsRun089){
      state.itemsRun089.supply=0;
      // Draw only on commit, never inside a forecast or during result rendering.
      if(progress.clearedFloors>0)state.itemsRun089.restock100=true;
    }
    const party=ensureExpedition(state);party.ended=true;party.stockIds=[];party.reserveIds=[];state.floorFlow=null;
    state.expeditionResult={...JSON.parse(JSON.stringify(progress)),reason,wd:JSON.parse(JSON.stringify(Economy.run(state))),
      acquired:progress.newOwnedIds.map(id=>state.roster.find(p=>p.id===id)).filter(Boolean).map(p=>({...p}))};
  }

  // Acknowledging results never starts a new run or heals the expedition.
  function acknowledgeExpeditionResult(state) {
    if(!['clear','defeat','returned'].includes(state.phase)||!state.expeditionResult||acquisitionPending(state))return {ok:false,error:'探索結果の確認後にHOMEへ戻れるよ。'};
    state.expeditionResult.acknowledged=true;
    return {ok:true};
  }

  function returnHome(state) {
    if (state.phase!=='victory' || !state.battleFinalized || acquisitionPending(state)) return {ok:false,error:'帰還は階層勝利後にできるよ。'};
    finishExpedition(state,'return');state.phase='returned';
    append(state,'成果を持ち帰って帰還。所有駒・経験値・経験の結晶を保持。');
    return {ok:true};
  }

  const formationLimit=state=>state.formationLimit??12;
  // New expeditions count the KING within the total on each floor.
  // Runs begun before VER.104 retain the original curve until the next expedition.
  const enemyFormationSize=(floor,earlyRelief=true)=>{
    if(floor>=10)return Math.min(12,5+Math.floor(floor/10));
    if(!earlyRelief)return floor===1?2:floor<5?3:floor<8?4:5;
    return floor<=5?2:floor<=7?3:floor===8?4:5;
  };
  const legacyEnemyCount=rank=>rank>=50?12:Math.min(11,2+Math.floor(rank/5));
  function namedFormationError(state,ids=state.formation,confirming=false) {
    const seen=new Set();
    // Only grandfather a placement if every selected Konatsu is already on the board.
    const placed=confirming&&state.namedFormationVersion===1&&ids.every(id=>
      state.roster.find(p=>p.id===id)?.type!=='goldfishGirl'||
      state.units.some(u=>u.side==='player'&&u.type==='goldfishGirl'&&u.rosterId===id));
    for(const id of ids){const piece=state.roster.find(p=>p.id===id);if(!MASTER[piece?.type]?.named)continue;
      if(placed&&piece.type==='goldfishGirl')continue;
      if(seen.has(piece.type)&&piece.type==='goldfishGirl')return '小夏が複数編成されています。出撃する1体を残して、ほかの小夏を控えに戻してください。';
      if(seen.has(piece.type))return `NAMED：${characterInfo(piece).name}は同じ陣営に1体まで。編成を調整してね。`;
      seen.add(piece.type);
    }
    return '';
  }
  function namedDeploymentError(state,piece) {
    return piece&&characterInfo(piece).named&&state.units.some(p=>p.side===piece.side&&characterKey(p)===characterKey(piece)&&p.hp>0)
      ?`NAMED：${piece.side==='player'?'味方':'敵'}陣営に同じ${characterInfo(piece).name}が盤上にいるため再出撃できない。`:'';
  }
  function formationError(state, ids,adjusting=false,confirming=false) {
    const maximum=formationLimit(state)-1;
    if (!Array.isArray(ids) || (ids.length>maximum&&!(adjusting&&ids.length<state.formation.length&&ids.every(id=>state.formation.includes(id))))) return `手駒は最大${maximum}体まで編成できるよ。`;
    if (new Set(ids).size !== ids.length) return '同じ個体は2回選べないよ。';
    const pieces = ids.map(id => state.roster.find(piece => piece.id === id));
    if (pieces.some(piece => !piece || !characterInfo(piece) || piece.type === 'king')) return '持っている手駒を選んでね。';
    const allowLegacyNamed=confirming&&state.namedFormationVersion==null;
    const namedError=namedFormationError(state,ids,confirming);
    if(namedError&&!allowLegacyNamed&&!(adjusting&&ids.length<state.formation.length&&ids.every(id=>state.formation.includes(id))))return namedError;
    if (expeditionStatus(state,state.kingId).unavailable || ids.some(id=>expeditionStatus(state,id).unavailable)) return 'この探索で出撃できる個体を選んでね。';
    return null;
  }

  function encounterWeights(depth,playerRank=1) {
    const n=Math.min(ENCOUNTER_RULES.maxSteps,Math.max(0,Math.floor((depth-1)/ENCOUNTER_RULES.stepFloors))),b=Math.min(100,Math.max(0,playerRank-1));
    return ENCOUNTER_RULES.ranks.map(({rank,base,step})=>({rank,weight:base+n*step+(rank==='S'?.01*b:rank==='A'?.02*b:rank==='F'?-.03*b:0),
      types:Object.keys(MASTER).filter(type=>type!=='king'&&MASTER[type].implemented!==false&&Growth.rank(type)===rank)
    })).filter(entry=>entry.types.length>0&&entry.weight>0&&depth>=ENEMY_RANK_UNLOCKS[entry.rank]);
  }
  function drawCharacter(entries,draw=Math.random) {
    let roll=draw()*entries.reduce((sum,e)=>sum+e.weight,0),chosen=entries[entries.length-1];
    for(const entry of entries){roll-=entry.weight;if(roll<0){chosen=entry;break;}}
    return chosen.types[Math.floor(draw()*chosen.types.length)];
  }
  function weightedEnemy(floor,rank,selectedNamed,debug=false) {
    if(debug){const types=Object.keys(MASTER).filter(t=>t!=='king'&&MASTER[t].implemented!==false&&!selectedNamed.has(t));return types[Math.min(types.length-1,Math.floor(Math.random()*types.length))];}
    const entries=encounterWeights(floor,rank).map(entry=>({...entry,types:entry.types.filter(type=>!selectedNamed.has(type))})).filter(entry=>entry.types.length);
    return drawCharacter(entries);
  }

  function enemyKing077(state) {
    state.enemyKingFloors077 ||= {};
    state.sBossHistory077 ||= [];
    if(state.enemyKingFloors077[state.floor])return state.enemyKingFloors077[state.floor];
    const boss=state.floor%10===0;
    const ranks=boss?'S':state.floor<=3?'F':state.floor<=6?'FE':state.floor<=9?'FED':state.floor<=19?'FEDC':state.floor<=29?'FEDCB':'FEDCBA';
    const pool=Object.keys(MASTER).filter(type=>type!=='king'&&MASTER[type].implemented!==false&&ranks.includes(Growth.rank(type))&&(!boss||!state.sBossHistory077.includes(type)));
    const type=pool[Math.min(pool.length-1,Math.floor(Math.random()*pool.length))];
    const result={kingType077:type,kingHpMultiplier077:boss?2:1.5};
    state.enemyKingFloors077[state.floor]=result;
    if(boss)state.sBossHistory077.push(type);
    return result;
  }

  function awardPlayerEXP(state,amount,draw) {
    const player=PlayerProgress.ensure(state);player.exp+=amount;
    while(player.exp>=PlayerProgress.required(player.rank)) {
      player.exp-=PlayerProgress.required(player.rank);player.rank++;
      if(player.rank<=player.rewardedRank)continue;
      const crystals=player.rank*100;
      state.crystals=(state.crystals||0)+crystals;
      ensureJourney(state).crystalsEarned+=crystals;
      player.pendingRewards.push({rank:player.rank,crystals});
      player.rewardedRank=player.rank;
    }
  }

  function startBattle(state,recordRoyal=true) {
    if(initialChoicePending(state))return {ok:false,error:'最初の手駒と開始方法を確定してね。',events:[]};
    const error = formationError(state, state.formation);
    if (error) return { ok: false, error, events: [] };
    if(!legacy099&&state.phase==='preparation'&&!state.expeditionParty?.fixedIds)state.enemyRules104=104;
    const party=ensureExpedition(state);if(recordRoyal&&party.fixedIds==null)party.fixedIds=[state.kingId,...state.formation];
    delete state.progenitorPhase0842;state.defeatCauses0842={};
    allBattleUnits(state).forEach(removeItemBoosts089);
    rememberGauges(state);
    Discovery.migrate(state);
    state.namedFormationVersion=legacy095?1:2;
    state.terrain088={};state.waterStarted088=false;state.bleedTotal076=0;state.floorFlow=null;state.hands = { player: [], enemy: [] };state.consumedUnits=[];state.annihilatedUnits=[];state.kingRulesVersion=46;state.hpRulesVersion=48;state.balanceRulesVersion=50;state.royalHpRulesVersion=52;state.statRulesVersion=56;state.vampireRulesVersion=69;state.extensions071=[];state.breaths073=[];state.lingering072=[];state.resuscitated072=[];state.lastAction069=null;state.hpLoss068=null;state.lastLoss068=null;state.tacticalEffects=[];state.completedTurns={player:0,enemy:0};state.commandClocks={player:0,enemy:0};state.musicClocks={player:0,enemy:0};state.beatClocks={player:0,enemy:0};
    state.battleFinalized = false;
    state.lastRewardDetails = [];
    state.lastReturns = [];
    state.defeatedForEXP = []; state.damageContributors = {}; state.lastCrystalReward = 0;
    state.captureResults = {}; state.ownershipByUnit = {};
    state.playerCapturedIds=[];state.captureEXPGranted=[];state.acquisition=null;
    state.sideTurns={player:0,enemy:0};state.sideStarted={player:true,enemy:false};
    state.units = [unit(state, 'king', 'player', 0, 2, state.kingId || null, state.king || {})];
    state.formation.forEach((id, index) => {
      const piece = state.roster.find(item => item.id === id);
      const {x,y} = ARMY_RULES.playerSlots[index];
      state.units.push(unit(state, piece.type, 'player', x, y, piece.id, piece));
    });
    for(const id of party.stockIds){const owned=state.roster.find(p=>p.id===id);if(!owned||expeditionStatus(state,id).unavailable)continue;const p=unit(state,owned.type,'player',null,null,id,owned);p.location='hand';p.handKind='stock';state.hands.player.push(p);}
    const enemyProgress = { level: Math.floor((state.floor - 1) / 3) + 1, exp: 0 };
    const royal=enemyKing077(state),source=royal.kingType077;
    state.units.push(unit(state, 'king', 'enemy', 6, 2, null, {...enemyProgress,...royal}));
    const rank=PlayerProgress.ensure(state).rank,selectedNamed=new Set(MASTER[source].named?[source]:[]);
    const escort=state.floor%10===0?encounterWeights(state.floor,rank).flatMap(e=>e.types).filter(t=>MASTER[t].species===MASTER[source].species&&!selectedNamed.has(t)):[];
    const total=legacy099?(state.enemyFormationTotal0841??formationLimit(state)):enemyFormationSize(state.floor,state.enemyRules104===104);
    const enemies=Array.from({length:total-1},(_,i)=>{
      const type=i===0&&escort.length?escort[Math.min(escort.length-1,Math.floor(Math.random()*escort.length))]:weightedEnemy(state.floor,rank,selectedNamed,state.debugSettings.allCharacters);if(MASTER[type].named)selectedNamed.add(type);return type;
    });
    enemies.forEach((type, index) => {
      const {x,y} = ARMY_RULES.enemySlots[index];
      state.units.push(unit(state, type, 'enemy', x, y, null,{...enemyProgress,awakening:Awakening.roll(state.floor)}));
    });
    applyDeploymentLayout(state);
    for (const piece of [...state.units,...state.hands.player].filter(p=>p.side==='player')) state.ownershipByUnit[piece.id] = piece.rosterId;
    Discovery.encounter(state,...state.units.filter(piece=>piece.originSide==='enemy'));
    state.earlyBirdApplied068 ||= {};for(const p of state.units.filter(p=>p.hp>0)){const key=state.floor+':'+(p.rosterId||p.id);if(hasPassive(p,'earlyBird')&&!state.earlyBirdApplied068[key]){addGauge(p,2);state.earlyBirdApplied068[key]=true;}}
    state.phase = 'player';
    const openingEvents=[];syncBattle(state,openingEvents,recordRoyal);
    if(recordRoyal)RoyalDiscovery.observe(state,...state.units);
    const progress=ensureJourney(state);progress.maxDepth=Math.max(progress.maxDepth,state.floor);ensureJourney(state);
    state.turn = 1;
    beginAttentionPhase(state);
    if(recordRoyal){charge096(state,'player');startWater088(state);beginProgenitorPhase0842(state,'player',1,openingEvents);}
    state.candidates = [];
    state.lastRewards = [];
    state.history = {};
    append(state, `${state.floor}Fの戦闘開始。味方のHPと出撃可否を引き継ぐ。`);
    return { ok: true, events: [{ type: 'start', floor: state.floor },...openingEvents] };
  }

  function acquireExternal(state,type){
    if(type==='king'||!MASTER[type]||MASTER[type].implemented===false)return {ok:false,error:'入手対象外だよ。'};
    const first=Discovery.status(state,type)!=='acquired',piece=rosterPiece(state,type);Growth.ensure(piece);OwnedData.ensureAll([state.king,...state.roster,piece]);piece.isNew=first;state.roster.push(piece);Discovery.acquire(state,type);
    const ongoing=state.phase!=='preparation';state.expeditionVitals||={};state.expeditionVitals[piece.id]={hp:ongoing?0:Growth.stats(piece).hp,unavailable:ongoing};
    if(ongoing){const party=ensureExpedition(state);if(!party.reserveIds.includes(piece.id))party.reserveIds.push(piece.id);}
    return {ok:true,piece:{...piece},first};
  }


  // Item previews never mutate state or consume RNG. The UI commits effects and quantities together.
  const itemDebuffs089=(s,p)=>[
    ...['poison','bleed','charm','attention'].filter(k=>p[k]).map(k=>({key:k,name:({poison:'毒',bleed:'出血',charm:'魅了',attention:'注目'})[k]})),
    ...(s.tacticalEffects||[]).filter(e=>TACTICAL_EFFECTS[e.kind]?.id?.startsWith('DEB-')&&(e.targetId||e.sourceId)===p.id).map(e=>({effect:e,name:TACTICAL_EFFECTS[e.kind].name}))
  ];
  function itemTargets089(s,id,selected){
    const m=ITEM_MASTER[id];if(!m||s.phase!=='player'||s.battleFinalized||Items.available(s,id)<1)return [];
    if(m.effect==='revive')return s.roster.filter(p=>{const l=s.itemsRun089?.losses?.[p.id];return l&&l.floor<s.floor&&!['annihilate','ancestralRite','sacrifice'].includes(l.reason)&&s.expeditionVitals?.[p.id]?.unavailable&&!s.sacrificedOwned069?.includes(p.id);}).map(p=>({id:p.id,type:p.type,owned:true}));
    if(['damage','gravity'].includes(m.effect))return s.units.filter(p=>p.side==='enemy'&&p.hp>0);
    const p=find(s,selected);return p&&p.side==='player'&&p.hp>0&&p.location==='board'?[p]:[];
  }
  function itemPreview089(s,id,targetId,selected=targetId){
    const m=ITEM_MASTER[id],p=itemTargets089(s,id,selected).find(p=>p.id===targetId),fail=error=>({ok:false,error});
    if(!m||!p)return fail('今はこの対象に使えないよ。');
    if(m.effect==='revive')return {ok:true,targetId,hpAfter:Growth.stats(s.roster.find(q=>q.id===targetId)).hp,text:'HP全快で自軍駒台に復帰（出撃は1行動）'};
    let hpAfter=p.hp,text='';
    if(['heal','healPercent'].includes(m.effect)){const amount=m.effect==='heal'?m.amount:Math.floor(p.maxHp*m.amount/100);hpAfter=Math.min(p.maxHp,p.hp+amount);if(hpAfter<=p.hp)return fail('HPが満タン、または回復効果がないよ。');text=`HP ${p.hp} → ${hpAfter} / ${p.maxHp}`;}
    if(m.effect==='cleanse'){const debuffs=itemDebuffs089(s,p);if(!debuffs.length)return fail('解除できるデバフなし');text='解除：'+[...new Set(debuffs.map(d=>d.name))].join('・');}
    if(m.effect==='might'){if(p.itemMight089)return fail('この階では強化済み');text=`ATK ${combatInfo(s,p.id).atk} → ${combatInfo(s,p.id).atk*2}（この階）`;}
    if(m.effect==='giant'){if(p.itemGiant089)return fail('この階では強化済み');hpAfter=p.hp*2;text=`HP ${p.hp}/${p.maxHp} → ${hpAfter}/${p.maxHp*2}（この階）`;}
    if(m.effect==='charge'){if(gauge(p)>=5)return fail('通常ゲージは満タン');text=`通常ゲージ ${gauge(p)} → 5（保管分は維持）`;}
    if(['damage','gravity'].includes(m.effect)){const damage=damageImmune(s,p)?0:m.effect==='damage'?m.amount:Math.max(1,Math.floor(p.hp*.4));hpAfter=Math.max(0,p.hp-damage);if(hpAfter===0&&damage>0&&hasPassive(p,'guts')&&!p.battleOnce068?.guts)hpAfter=1;text=`HP ${p.hp} → ${hpAfter} / ${p.maxHp}（回避・軽減・肩代わり無視）`;}
    return {ok:true,targetId,hpAfter,text};
  }
  function removeItemBoosts089(p){delete p.itemMight089;if(!p.itemGiant089)return;const old=p.maxHp;delete p.itemGiant089;p.maxHp=battleStats(p).hp;p.hp=p.hp<=0?0:Math.max(1,Math.floor(p.hp*p.maxHp/old));if(p.battleBonus)p.battleBonus.currentHp=Math.min(p.hp,Math.floor(p.battleBonus.currentHp/2));}
  function useItem089(s,id,targetId,selected=targetId,draw=Math.random){
    const preview=itemPreview089(s,id,targetId,selected);if(!preview.ok)return preview;const m=ITEM_MASTER[id],events=[];
    Items.ensure(s);s.itemsRun089 ||=Items.run(0);Items.consume(s,id);
    if(m.effect==='revive'){
      const owned=s.roster.find(p=>p.id===targetId),party=ensureExpedition(s);s.expeditionVitals[targetId]={hp:Growth.stats(owned).hp,unavailable:false};
      for(const side of ['player','enemy'])s.hands[side]=handFor(s,side).filter(p=>playerOwnedId(s,p)!==targetId);s.units=s.units.filter(p=>playerOwnedId(s,p)!==targetId);s.consumedUnits=(s.consumedUnits||[]).filter(p=>playerOwnedId(s,p)!==targetId);
      const p=unit(s,owned.type,'player',null,null,targetId,owned);p.location='hand';p.handKind='stock';s.hands.player.push(p);if(!party.fixedIds?.includes(targetId)&&!party.stockIds.includes(targetId))party.stockIds.push(targetId);party.reserveIds=party.reserveIds.filter(id=>id!==targetId);delete s.itemsRun089.losses[targetId];
      events.push({type:'heal',unitId:p.id,amount:p.hp,hpBefore:0,hpAfter:p.hp,maxHp:p.maxHp});
    }else{
      const p=find(s,targetId),before=p.hp;
      if(['heal','healPercent'].includes(m.effect))heal(s,p,preview.hpAfter-p.hp,events,'item');
      if(m.effect==='cleanse'){const debuffs=itemDebuffs089(s,p);for(const d of debuffs)if(d.key)delete p[d.key];s.tacticalEffects=(s.tacticalEffects||[]).filter(e=>!debuffs.some(d=>d.effect===e));}
      if(m.effect==='might')p.itemMight089=true;
      if(m.effect==='giant'){p.itemGiant089=true;p.hp*=2;p.maxHp=battleStats(p).hp;if(p.battleBonus)p.battleBonus.currentHp*=2;}
      if(m.effect==='charge')p.ultimateGauge=5;
      if(['damage','gravity'].includes(m.effect)){
        const damage=damageImmune(s,p)?0:m.effect==='damage'?m.amount:Math.max(1,Math.floor(p.hp*.4));p.hp=guts068(p,damage);lostHP068(s,p,before);if(p.battleBonus)p.battleBonus.currentHp=Math.max(0,p.battleBonus.currentHp-(before-p.hp));events.push({type:'statusDamage',kind:'item',unitId:p.id,targetId:p.id,damage:before-p.hp,hpBefore:before,hpAfter:p.hp,maxHp:p.maxHp});
        if(p.hp<=0){awardDefeatEXP(s,p,{id:'item089',side:'player',item089:true},events,draw);defeated(s,p,events,'player',draw,{defeatCause:'item'});}
      }
    }
    append(s,m.name+'を使用。'+preview.text);return {ok:true,events,preview};
  }

  function createCollection() {
    const ids = { nextId: 1 };
    const king = rosterPiece(ids, 'king');
    const roster = [];
    OwnedData.ensureAll([king,...roster]);
    const collection = { economy:{version:78,wd:0,clearedFloors:0,freeRefreshes:0},kingRulesVersion:46,hpRulesVersion:48,balanceRulesVersion:50,royalHpRulesVersion:52,statRulesVersion:56,vampireRulesVersion:69,starterRankRulesVersion:861, king, roster, formation:roster.slice(0,2).map(piece=>piece.id),player:PlayerProgress.fresh(), nextId: ids.nextId, crystals: 0, deploymentLayout: {}, records:{maxDepth:0,maxClearedFloor:0},unlockedStarts:[1],startFloor:1, grants:{mikoto017:true},initialChoice:{version:861,complete:false} };
    Items.ensure(collection);Discovery.migrate(collection);RoyalDiscovery.migrate(collection);return collection;
  }

  const initialChoicePending=state=>[58,861].includes(state.initialChoice?.version)&&state.initialChoice.complete===false;
  const initialCandidates=()=>Object.keys(MASTER).filter(type=>type!=='king'&&MASTER[type].implemented!==false).sort((a,b)=>Number(MASTER[a].number)-Number(MASTER[b].number));
  function completeInitialChoice(state,types,mode='test') {
    const fail=error=>({ok:false,error});
    if(!initialChoicePending(state)||state.phase!=='preparation'||state.roster.length||state.units.length)return fail('初期選択は新規データの開始時だけだよ。');
    if(!['normal','test'].includes(mode))return fail('開始方法を選んでね。');
    if(mode==='normal')types=['knight','archer','hamster','pebble'];
    const candidates=initialCandidates();if(mode==='test'&&(!Array.isArray(types)||types.length!==ARMY_RULES.initialChoiceCount||types.some(t=>!candidates.includes(t))))return fail('実装済みの手駒をちょうど2体選んでね。');
    if(types[0]===types[1]&&MASTER[types[0]].named)return fail('同じNAMEDは1体まで。別の手駒を選んでね。');
    state.roster=types.map(type=>rosterPiece(state,type));OwnedData.ensureAll(state.roster);state.formation=state.roster.map(p=>p.id);
    state.expeditionVitals ||= {};for(const p of state.roster){state.expeditionVitals[p.id]={hp:Growth.stats(p).hp,unavailable:false};Discovery.acquire(state,p.type);}
    state.initialChoice={version:861,complete:true,mode,types:types.slice()};return {ok:true,ids:state.formation.slice()};
  }

  function createRun(collection = createCollection(), preparation = false) {
    migrateStarterRanks0861(collection);Items.ensure(collection);
    Economy.ensure(collection);Library.reconcile(collection);Summoning.ensure(collection);Shop.ensure(collection);
    Discovery.migrate(collection);RoyalDiscovery.migrate(collection);
    const player=JSON.parse(JSON.stringify(PlayerProgress.ensure(collection)));
    const unlockedStarts=availableStarts(collection),startFloor=unlockedStarts.includes(collection.startFloor)?collection.startFloor:1;
    const state = {
      items089:JSON.parse(JSON.stringify(collection.items089)),itemsRun089:Items.run(1),
      shop081:JSON.parse(JSON.stringify(collection.shop081)),summon080:JSON.parse(JSON.stringify(collection.summon080)),library079:Library.merge(collection.library079),economy:JSON.parse(JSON.stringify(collection.economy)),wdRun078:{version:78,cleared:0,earned:0,awardedFloors:[],last:null},
      starterRankRulesVersion:collection.starterRankRulesVersion,
      ...(collection.initialChoice?{initialChoice:JSON.parse(JSON.stringify(collection.initialChoice))}:{}),
      kingRulesVersion:46,hpRulesVersion:48,balanceRulesVersion:50,royalHpRulesVersion:52,statRulesVersion:56,vampireRulesVersion:69,bleedTotal076:0,sacrificedOwned069:[],annihilatedUnits:[],expeditionGauges:{},catalog:Discovery.merge(collection.catalog),royalCatalog:RoyalDiscovery.merge(collection.royalCatalog),
      enemyKingFloors077:{},sBossHistory077:[],expeditionParty:{version:1,fixedIds:null,stockIds:[],reserveIds:[],ended:false},floorFlow:null,debugSettings:{allCharacters:collection.debugSettings?.allCharacters===true},
      floor:startFloor,startFloor,unlockedStarts,player,retiredOwnedIds:[...(collection.retiredOwnedIds||[])],formationLimit:PlayerProgress.capacity(player.rank),...(legacy099?{enemyFormationTotal0841:legacyEnemyCount(player.rank)}:{rules100:100,enemyRules104:104}),turn:1,totalActions:0,phase:'player',units:[],
      roster: [], formation: [], candidates: [], lastRewards: [], log: [],
      history: {}, nextId: collection.nextId, kingId: collection.king.id,
      hands: { player: [], enemy: [] }, battleFinalized: false,
      lastRewardDetails: [], lastReturns: [], king: Growth.ensure({ ...collection.king }),
      crystals: collection.crystals || 0, defeatedForEXP: [], damageContributors: {}, lastCrystalReward: 0,
      deploymentLayout: JSON.parse(JSON.stringify(collection.deploymentLayout || {})),
      captureResults: {}, ownershipByUnit: {},
      records:{...(collection.records||{maxDepth:0,maxClearedFloor:0})},
      journey:{startFloor,maxDepth:0,maxClearedFloor:0,clearedFloors:0,newOwnedIds:[],crystalsEarned:0,enemyKills:0,levelUps:0},expeditionResult:null,
      expeditionVitals: Object.fromEntries([collection.king,...collection.roster].map(p=>[p.id,{hp:Growth.stats(p).hp,unavailable:false}]))
    };
    state.roster = collection.roster.map(piece => Growth.ensure({ ...piece }));
    OwnedData.ensureAll([state.king,...state.roster]);
    state.formation = collection.formation.slice();
    if (preparation||initialChoicePending(state)) state.phase = 'preparation';
    else startBattle(state);
    return state;
  }

  // One idempotent migration from each save's original rules. Temporary merge numbers
  // and already-earned fixed ATK amounts survive this battle without serial rounding.
  function migrateBalance(state) {
    if(state.statRulesVersion>=56)return migrateVampire069(state);
    const legacyHP={"hathor":33,"baal":38,"nandi":27,"nagi":17,"yuzu":10,"king":10,"knight":8,"archer":5,"mage":4,"slime":4,"goblin":5,"orc":9,"golem":14,"hamster":3,"dragon":12,"heavyKnight":22,"mikoto":15,"adamantiteGolem":40,"goldenBehemoth":30,"ironGolem":27,"stoneTurtle":25,"shieldSoldier":22,"gargoyle":18,"royalGuard":12,"kirin":15,"fenrir":12,"dullahan":10,"kunoichi":8,"wyvern":6,"bandit":5,"wolf":3},previousHP={"luna":75,"meilin":38,"lucrezia":42,"melusine":60,"lichLord":29,"iceWitch":46,"magicGolem":38,"hathor":59,"baal":50,"nandi":55,"nagi":39,"yuzu":38,"knight":46,"archer":32,"mage":38,"slime":25,"goblin":33,"orc":45,"golem":45,"hamster":30,"dragon":70,"heavyKnight":51,"mikoto":45,"adamantiteGolem":94,"goldenBehemoth":51,"ironGolem":50,"stoneTurtle":50,"shieldSoldier":48,"gargoyle":41,"royalGuard":38,"kirin":81,"fenrir":48,"dullahan":34,"kunoichi":40,"wyvern":47,"bandit":34,"wolf":32};
    const modern=(state.balanceRulesVersion||0)>=50,oldKingRules=state.kingRulesVersion||0,oldHpRules=state.hpRulesVersion||0,coefficient=modern?5:1;
    const legacyMax=p=>{
      let base=p.type==='king'?(modern?((state.royalHpRulesVersion||0)>=52?50:100):oldKingRules>=46?10:oldKingRules>=42?5:12):modern?previousHP[p.type]:oldHpRules<48?({adamantiteGolem:80,goldenBehemoth:60,ironGolem:45,stoneTurtle:35,shieldSoldier:25}[p.type]||legacyHP[p.type]):legacyHP[p.type];
      const king=p.type==='king',star=Growth.stars(p),hp=modern?Math.floor((base+(p.suppaBonus||0))*(Growth.level(p)+4)*(king?1:star+5)/(king?5:25)):Math.floor((base+(p.suppaBonus||0))*Growth.level(p)*(9+star)/10);
      return Math.floor(hp*kingHpScale(p)*6**(p.cowAllies||0)/5**(p.cowAllies||0));
    };
    const seen=new Set(),migrate=p=>{
      if(!p||!MASTER[p.type]||seen.has(p))return;seen.add(p);
      for(const kind of ['command','rage','royal']){const count=p[kind==='royal'?'royalGrowth':kind+'Bonus'];if(count!=null)p[kind+'AttackBonus']??=count*coefficient;}
      if(!Number.isFinite(p.hp))return;
      if(p.type==='king'){p.divineForm=p.divineForm==='ascended'?'ascended':'statue';p.bossHpMultiplier=p.bossHpMultiplier===3?3:1;p.royalGrowth??=0;p.royalGrowthClock??=completedTurns(state,p.side);}
      const extraMax=p.battleBonus?.hp||0,extraHP=Math.min(Math.max(0,p.hp),p.battleBonus?.currentHp||0),max=Number.isFinite(p.maxHp)&&p.maxHp>0?p.maxHp:legacyMax(p)+extraMax,oldBase=Math.max(1,max-extraMax),next=Growth.stats(p).hp,remaining=Math.max(0,p.hp-extraHP);
      p.maxHp=next+extraMax;p.hp=p.hp<=0?0:Math.min(p.maxHp,(remaining>0?Math.max(1,Math.floor(remaining*next/oldBase)):0)+extraHP);
      if(p.battleBonus&&(extraMax||p.battleBonus.atk))state.balanceMigrationNotice='旧戦闘の合体補正は旧数値を維持。次の戦闘から新基準になるよ。';
    };
    for(const p of [state.king,...(state.roster||[])].filter(Boolean)){
      const v=state.expeditionVitals?.[p.id];if(v&&Number.isFinite(v.hp)){const copy={...p,suppaBonus:0,cowAllies:0,bossHpMultiplier:1},old=Number.isFinite(v.maxHp)&&v.maxHp>0?v.maxHp:legacyMax(copy),next=Growth.stats(copy).hp;v.hp=v.hp<=0?0:Math.min(next,Math.max(1,Math.floor(v.hp*next/Math.max(1,old))));if(Object.hasOwn(v,'maxHp'))v.maxHp=next;}
      migrate(p);
    }
    for(const p of Array.isArray(state.units)?allBattleUnits(state):[])migrate(p);
    for(const p of [...(state.candidates||[]),...(state.acquisition?.candidates||[]),...(state.lastRewardDetails||[]),...(state.player?.pendingRewards||[]),...(state.expeditionResult?.acquired||[])])migrate(p);
    if(state.acquisition)for(const p of state.acquisition.candidates||[])if(!p.acquiredId)p.chance=Acquisition.chance(p,state.acquisition.referenceRank);
    if(Array.isArray(state.units))state.commandClocks??={player:completedTurns(state,'player'),enemy:completedTurns(state,'enemy')};
    state.kingRulesVersion=46;state.hpRulesVersion=48;state.balanceRulesVersion=50;state.royalHpRulesVersion=52;state.statRulesVersion=56;return migrateVampire069(state);
  }
  const migrateRoyalHP=migrateBalance;
  const migrateKings=migrateBalance,migrateDurableHP=migrateBalance;

  // Owned IDs alone receive the one-time relief; unowned enemies/candidates keep their stars.
  // Read legacy carry before normalization, then persist the new stars and marker atomically.
  function migrateAwakening083(state) {
    const migrated=new Map();
    for(const owned of state.roster||[]) {
      if(owned.type==='king'||owned.awakeningRulesVersion>=83)continue;
      const before=Growth.stats(owned).hp,carry=Number.isSafeInteger(owned.awakeningCarry)&&owned.awakeningCarry>0?owned.awakeningCarry:0;
      owned.awakening=Math.min(10,Awakening.legacyThresholds[Growth.stars(owned)-1]+carry);
      owned.awakeningCarry=0;owned.awakeningRulesVersion=83;
      const maximum=Growth.stats(owned).hp,delta=maximum-before;
      if(Number.isFinite(owned.maxHp))owned.maxHp+=delta;
      if(owned.hp>0)owned.hp+=delta;
      const vital=state.expeditionVitals?.[owned.id];
      if(vital&&vital.hp>0&&!vital.unavailable)vital.hp=Math.min(maximum,vital.hp+delta);
      migrated.set(owned.id,owned);
    }
    const assign=(piece,owned)=>{
      const oldMax=Number.isFinite(piece.maxHp)?piece.maxHp:battleStats(piece).hp;
      Object.assign(piece,{awakening:owned.awakening,awakeningCarry:0});
      if(Number.isFinite(piece.maxHp))piece.maxHp=battleStats(piece).hp;
      if(piece.hp>0)piece.hp=Math.min(piece.maxHp??Growth.stats(piece).hp,piece.hp+(piece.maxHp??Growth.stats(piece).hp)-oldMax);
    };
    for(const piece of Array.isArray(state.units)?allBattleUnits(state):[]) {
      const owned=migrated.get(playerOwnedId(state,piece));if(owned)assign(piece,owned);
    }
    for(const piece of [...(state.expeditionResult?.acquired||[]),...(state.lastRewardDetails||[]),...(state.acquisition?.candidates||[])]) {
      const owned=migrated.get(piece.acquiredId||piece.rosterId||piece.id);
      if(owned&&piece.type===owned.type&&Object.hasOwn(piece,'awakening'))assign(piece,owned);
    }
    return migrated.size;
  }

  // Convert permanent progress once; generated opponents and KING levels are not owned EXP.
  function migrateStarterRanks0861(state) {
    if(state.starterRankRulesVersion>=861)return false;
    const converted=new Map(),assign=(p,owned)=>{
      if(p.rankRulesVersion>=861)return;
      const before=Growth.stats(p).hp;
      p.level=owned.level;p.exp=owned.exp;p.rankRulesVersion=861;
      const after=Growth.stats(p).hp,delta=after-before;
      if(Number.isFinite(p.maxHp))p.maxHp+=delta;
      if(p.hp>0)p.hp=Math.min(p.maxHp||after,p.hp+delta);
    };
    for(const p of state.roster||[]){
      if(!['knight','archer'].includes(p.type)||p.rankRulesVersion>=861)continue;
      const before=Growth.stats(p).hp,total=300*Growth.level(p)*(Growth.level(p)-1)/2+(p.exp||0),next={...p,level:1,exp:0};
      Growth.addEXP(next,total);assign(p,next);converted.set(p.id,p);
      const v=state.expeditionVitals?.[p.id],delta=Growth.stats(p).hp-before;
      if(v){if(v.hp>0&&!v.unavailable)v.hp+=delta;if(Number.isFinite(v.maxHp))v.maxHp+=delta;}
    }
    const copies=[...(state.units||[]),...(state.hands?.player||[]),...(state.hands?.enemy||[]),...(state.consumedUnits||[]),...(state.annihilatedUnits||[]),...(state.lastRewardDetails||[]),...(state.expeditionResult?.acquired||[]),...(state.acquisition?.candidates||[])];
    for(const p of copies){const id=state.ownershipByUnit?.[p.id]||p.rosterId||p.acquiredId||p.id,owned=converted.get(id);if(owned&&p.type===owned.type&&Number.isFinite(p.level))assign(p,owned);}
    state.starterRankRulesVersion=861;return true;
  }

  function restoreRun(snapshot) {
    const state = JSON.parse(JSON.stringify(snapshot));Items.ensure(state);state.itemsRun089 ||=Items.run(0);
    Economy.ensure(state);Economy.run(state);
    ensureBleedTotal076(state);
    for(const p of state.units||[])if(p.bleed?.side===p.side&&p.bleed&&!p.bleed.groups)setBleed(p,bleedGroups(p.bleed),p.bleed.sourceId);
    migrateBalance(state);migrateRoyalHP(state);migrateStarterRanks0861(state);state.annihilatedUnits ||= [];
    const player=PlayerProgress.ensure(state);
    ensureExpedition(state);
    if(state.phase==='preparation'&&!state.expeditionParty.fixedIds){
      // Reopen the available slots, never change the player's selected formation.
      state.formationLimit=PlayerProgress.capacity(player.rank);
      if(legacy099)state.enemyFormationTotal0841=legacyEnemyCount(player.rank);
    }else{
      state.formationLimit??=12;
      if(legacy099)state.enemyFormationTotal0841??=state.formationLimit;
    }
    state.sideTurns ||= {player:elapsedTurns(state,'player'),enemy:elapsedTurns(state,'enemy')};
    state.sideStarted ||= {player:true,enemy:state.turn>=2};
    if (!state.journey) {
      const progress=ensureJourney(state),cleared=progress.clearedFloors;
      progress.crystalsEarned=cleared*(2*progress.startFloor+cleared-1)*50;
    }
    state.expeditionGauges ||= {};
    for(const p of allBattleUnits(state)){p.ultimateGauge=gauge(p);if(p.skills){delete p.skills.absoluteDomain;delete p.skills.ironWall;}}
    state.completedTurns ||= {player:completedTurns(state,'player'),enemy:completedTurns(state,'enemy')};
    state.tacticalEffects=active(state)?tacticalEffects(state):[];
    const legacyCaptures = !state.captureResults;
    state.captureResults ||= {}; state.ownershipByUnit ||= {};
    for (const piece of allBattleUnits(state)) if (piece.rosterId) state.ownershipByUnit[piece.id] = piece.rosterId;
    for (const acquired of state.lastRewardDetails || []) state.ownershipByUnit[acquired.unitId] = acquired.rosterId;
    if (legacyCaptures) for (const piece of allBattleUnits(state).filter(p=>p.type!=='king')) {
      if (piece.location==='hand' || piece.side!==piece.originSide || state.defeatedForEXP?.includes(piece.id)
        || state.ownershipByUnit[piece.id] && piece.originSide==='enemy') piece.capturedOnce = true;
    }
    const missingVitals = !state.expeditionVitals;
    state.expeditionVitals ||= {};
    if (missingVitals) {
      const ended = ['victory','defeat','clear'].includes(state.phase);
      captureExpeditionVitals(state,ended);
      if (ended) {
        // Older saves returned enemy-held originals to a player hand. Preserve their original status.
        for (const returned of state.lastReturns || []) if (returned.fromSide === 'enemy') {
          state.expeditionVitals[returned.rosterId] = {hp:0,unavailable:true};
        }
        for (const reward of state.lastRewardDetails || []) {
          const piece = allBattleUnits(state).find(p=>p.id===reward.unitId);
          if (piece) state.expeditionVitals[reward.rosterId] = carriedStatus(piece);
        }
        state.formation = state.formation.filter(id=>!expeditionStatus(state,id).unavailable);
      }
    }
    for(const returned of state.lastReturns||[])if(returned.fromSide==='enemy'&&returned.fromLocation!=='annihilated'&&state.expeditionVitals[returned.rosterId]?.unavailable)state.expeditionVitals[returned.rosterId].enemyHeld=true;
    // Old confirmed ownership is authoritative; never reroll or confiscate it.
    state.playerCapturedIds ||= allBattleUnits(state).filter(p=>p.originSide==='enemy'&&(p.capturedOnce||p.currentSide==='player'||playerOwnedId(state,p))).map(p=>p.id);
    state.captureEXPGranted ||= allBattleUnits(state).filter(p=>p.originSide==='enemy'&&playerOwnedId(state,p)).map(p=>p.id);
    if(!Object.hasOwn(state,'acquisition'))state.acquisition=null; // Ended legacy battles never gain a retrospective draw.
    // Refresh only future draws; saved results and already acquired candidates stay final.
    for(const candidate of state.acquisition?.candidates||[])if(!candidate.acquiredId)candidate.chance=Acquisition.chance(candidate,state.acquisition.referenceRank);
    for (const piece of allBattleUnits(state)) Object.defineProperties(piece, {
      originSide: { value: piece.originSide, enumerable: true, writable: false, configurable: false },
      rosterId: { value: piece.rosterId, enumerable: true, writable: false, configurable: false }
    });
    for(const piece of allBattleUnits(state)) {
      if(!active(state)){clearFinishedBattleBonuses(piece);clearBuffs(piece);clearSkills(piece);}
      else if(piece.buffs)piece.buffs={meikyoShisui:buffStacks(piece)};
    }
    ensureJourney(state);
    if(state.phase==='preparation'&&!availableStarts(state).includes(state.startFloor)){state.floor=state.startFloor=state.journey.startFloor=1;}
    Discovery.migrate(state);RoyalDiscovery.migrate(state);
    syncBattle(state,[],active(state),active(state)||state.phase==='placement');
    if(active(state)&&(state.attentionPhase?.version!==1||state.attentionPhase.side!==state.phase||state.attentionPhase.turn!==state.turn||!state.attentionPhase.locks))beginAttentionPhase(state);
    if (['defeat','clear'].includes(state.phase)&&!acquisitionPending(state)) finishExpedition(state,state.phase);
    return state;
  }

  function expeditionStatus(state, ownedId) {
    const owned = ownedId === state.kingId ? state.king : state.roster.find(p=>p.id===ownedId);
    const maxHp = owned ? Growth.stats(owned).hp : 0;
    const waiting=stockWaiting(state,ownedId);
    const saved=waiting?carriedStatus(waiting):state.expeditionVitals?.[ownedId];
    const hp = saved ? Math.max(0,Math.min(maxHp,saved.hp)) : maxHp;
    const unavailable = !!saved?.unavailable || hp === 0 || !!state.sacrificedOwned069?.includes(ownedId);
    return {hp:unavailable?0:hp,maxHp,unavailable};
  }

  function carriedStatus(piece) {
    if(piece.sacrificed069)return {hp:0,unavailable:true,sacrificed:true};
    if(piece.location==='annihilated')return {hp:0,unavailable:true};
    if (piece.currentSide !== 'player') return {hp:0,unavailable:true,enemyHeld:true};
    if (piece.location === 'hand') return {hp:piece.handKind==='stock'?Math.min(Growth.stats(piece).hp,piece.hp):Growth.stats(piece).hp,unavailable:piece.handKind==='stock'&&piece.hp<=0};
    if(piece.progenitorHPBonus||piece.reaper103){const copy={...piece,reaper103:null,progenitorHPBonus:0,progenitorAttackBonus:0};copy.maxHp=battleStats(copy).hp;copy.hp=Math.min(piece.hp,copy.maxHp);return carriedStatus(copy);}
    const extraMax=piece.battleBonus?.hp||0,extraHP=Math.min(Math.max(0,piece.hp),piece.battleBonus?.currentHp||0),oldMax=Math.max(1,piece.maxHp-extraMax),baseHP=Math.max(0,piece.hp-extraHP),copy={...piece,suppaBonus:0,cowAllies:0,lightMusicAllies:0};
    const hp=(piece.suppaBonus||piece.cowAllies||piece.lightMusicAllies)&&baseHP>0?Math.min(Growth.stats(copy).hp,Math.max(1,Math.floor(baseHP*Growth.stats(copy).hp/oldMax))):baseHP;
    return {hp,unavailable:hp<=0};
  }

  function captureExpeditionVitals(state, ended = true) {
    state.expeditionVitals ||= {};
    for (const piece of allBattleUnits(state)) {
      const id = playerOwnedId(state,piece);
      if (!id) continue;
      if (ended || (piece.currentSide==='player'&&piece.location==='board')) {
        state.expeditionVitals[id] = carriedStatus(piece);
      }
    }
    if (ended && state.phase==='defeat' && !state.units.some(p=>p.type==='king'&&p.originSide==='player')) {
      state.expeditionVitals[state.kingId] = {hp:0,unavailable:true};
    }
  }

  function playerOwnedId(state, piece) {
    if (piece.type==='king') return piece.originSide==='player' ? state.kingId : null;
    const id = piece.rosterId || state.ownershipByUnit?.[piece.id];
    return id && state.roster.some(p=>p.id===id&&p.type===piece.type) ? id : null;
  }

  function captureChance(state, piece, captorSide = 'player') {
    return piece&&piece.type!=='king'?1:0;
  }

  function registerCaptureOwnership(state, piece) {
    Discovery.acquire(state,piece.type);
    const existing = playerOwnedId(state,piece);
    if (existing) return {id:existing,added:false};
    const owned = rosterPiece(state,piece.type,piece);
    OwnedData.ensureAll([state.king,...state.roster,owned]);owned.isNew=true;
    state.roster.push(owned); state.ownershipByUnit ||= {}; state.ownershipByUnit[piece.id] = owned.id;
    const progress=ensureJourney(state);if(!progress.newOwnedIds.includes(owned.id))progress.newOwnedIds.push(owned.id);
    state.lastRewards ||= []; state.lastRewardDetails ||= [];
    state.lastRewards.push(piece.type); state.lastRewardDetails.push({unitId:piece.id,type:piece.type,rosterId:owned.id});
    state.expeditionVitals ||= {}; state.expeditionVitals[owned.id] = carriedStatus(piece);
    state.expeditionGauges ||= {};state.expeditionGauges[owned.id]=gauge(piece);
    return {id:owned.id,added:true};
  }

  function begin(state,recordRoyal=true) {
    if (state.phase !== 'preparation') return { ok: false, error: '探索前の編成画面から出撃してね。', events: [] };
    return startBattle(state,recordRoyal);
  }

  const inPlayerCamp = (x,y) => inside(x,y) && x < 3;

  function deploymentPlan(state, automatic = false) {
    const ids = [state.kingId, ...state.formation];
    const defaults = [{x:0,y:2}, ...ARMY_RULES.playerSlots];
    const saved = automatic ? {} : state.deploymentLayout || {}, plan = {}, used = new Set();
    // Reserve all continuing individuals first; newly selected members cannot displace them.
    for (const id of ids) {
      const point = saved[id];
      if (point && inPlayerCamp(point.x,point.y) && !used.has(`${point.x},${point.y}`)) {
        plan[id] = {x:point.x,y:point.y}; used.add(`${point.x},${point.y}`);
      }
    }
    const free = [];
    for(let y=0;y<HEIGHT;y++) for(let x=0;x<3;x++) free.push({x,y});
    ids.forEach((id,index) => {
      if (plan[id]) return;
      const preferred = defaults[index];
      const point = !used.has(`${preferred.x},${preferred.y}`) ? preferred : free.find(p => !used.has(`${p.x},${p.y}`));
      plan[id] = {...point}; used.add(`${point.x},${point.y}`);
    });
    return plan;
  }

  function applyDeploymentLayout(state, automatic = false) {
    state.deploymentLayout = {...state.deploymentLayout,...deploymentPlan(state,automatic)};
    for (const piece of state.units.filter(p => p.side === 'player')) {
      const point = state.deploymentLayout[piece.type === 'king' ? state.kingId : piece.rosterId];
      if (point) { piece.x = point.x; piece.y = point.y; }
    }
  }

  function preparePlacement(state) {
    const result = state.phase === 'preparation' ? begin(state,false) : advance(state,false);
    if (result.ok) state.phase = 'placement';
    return result;
  }

  function placementSquares(state, unitId) {
    const piece = find(state,unitId);
    if (state.phase !== 'placement' || !piece || piece.side !== 'player') return [];
    const result = [];
    for(let y=0;y<HEIGHT;y++) for(let x=0;x<3;x++) if(x!==piece.x||y!==piece.y) result.push({x,y});
    return result;
  }

  function placeUnit(state, unitId, x, y) {
    if (!placementSquares(state,unitId).some(p=>p.x===x&&p.y===y)) return {ok:false,error:'初期配置は味方の自陣15マスへ置けるよ。'};
    const piece = find(state,unitId), other = state.units.find(p=>p.x===x&&p.y===y);
    if (other && other.side !== 'player') return {ok:false,error:'敵の駒とは交換できないよ。'};
    if (other) {
      other.x = piece.x; other.y = piece.y;
      state.deploymentLayout[other.type==='king'?state.kingId:other.rosterId] = {x:other.x,y:other.y};
    }
    piece.x = x; piece.y = y;
    state.deploymentLayout[piece.type==='king'?state.kingId:piece.rosterId] = {x,y};
    return {ok:true};
  }

  function autoPlacement(state) {
    if (state.phase !== 'placement') return {ok:false,error:'配置中に自動配置できるよ。'};
    applyDeploymentLayout(state,true);
    return {ok:true};
  }

  function confirmPlacement(state) {
    if (state.phase !== 'placement') return {ok:false,error:'配置を終えてから戦闘を始めてね。'};
    const error = formationError(state,state.formation,false,true);
    if (error) return {ok:false,error};
    const selected = [state.king || {id:state.kingId,type:'king'}, ...state.formation.map(id=>state.roster.find(p=>p.id===id))];
    for (const owned of selected) {
      if (!state.units.some(p=>p.side==='player'&&(owned.type==='king'?p.type==='king':p.rosterId===owned.id))) {
        state.units.push(unit(state,owned.type,'player',0,0,owned.id,owned));
      }
    }
    applyDeploymentLayout(state); // Complete any missing positions using the empty home squares.
    ensureExpedition(state).fixedIds ||= [state.kingId,...state.formation];
    // Placement may have been reloaded or the owner trained before confirming.
    for(const p of allBattleUnits(state))if(characterKey(p)==='grimReaper')reaperRecord(p).startHP=Growth.stats(p).hp;
    state.phase = 'player';const events=[];syncBattle(state,events);RoyalDiscovery.observe(state,...state.units);charge096(state,'player');startWater088(state);beginAttentionPhase(state);beginProgenitorPhase0842(state,'player',state.turn,events);
    return {ok:true,events};
  }

  function moves(state, unitId) {
    const actor = find(state, unitId);
    if (!actor || actor.hp <= 0 || debt087(state,actor)||stopped068(state,actor)||affected(state,actor.id,'immobilize')) return [];
    const baseMax072=movementRange(state,actor),king072=hasPassive(actor,'homeClub')&&state.units.find(p=>p.hp>0&&p.side===actor.side&&p.type==='king'),max=waterAt088(state,actor.x,actor.y)?(()=>{const n=baseMovementRange088(state,actor)+(king072?2:0),w=waterAt088(state,actor.x,actor.y);return n===0?0:w.side!==actor.side?Math.max(1,n-1):n+(characterInfo(actor).species==='AQU'?1:0);})():baseMax072+(king072?2:0),flight=flies073(state,actor),passable=new Set(state.units.filter(p=>p.hp>0&&p.side===actor.side&&hasPassive(p,'guide')).map(p=>`${p.x},${p.y}`));
    const occupied = new Set(state.units.filter(piece => piece.id !== actor.id && piece.hp > 0).map(piece => `${piece.x},${piece.y}`));
    const visited = new Set([`${actor.x},${actor.y}`]);
    const queue = [{ x: actor.x, y: actor.y, path: [] }];
    const result = [];
    for (let index = 0; index < queue.length; index++) {
      const current = queue[index];
      if (current.path.length >= max) continue;
      for (const [dx, dy] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) {
        const x = current.x + dx, y = current.y + dy, key = `${x},${y}`;
        if (!inside(x, y) || (!flight&&occupied.has(key)&&!passable.has(key)) || visited.has(key)) continue;
        visited.add(key);
        const move = { x, y, path: current.path.concat([{ x, y }]) };
        queue.push(move);
        if(!occupied.has(key)&&(move.path.length<=baseMax072||king072&&distance(move,king072)<distance(actor,king072)))result.push(move);
      }
    }
    if(hasPassive(actor,'gliding'))for(const [dx,dy]of[[1,0],[0,1],[-1,0],[0,-1]]){const path=[];for(let n=1;n<=baseMax072+2+(king072?2:0);n++){const x=actor.x+dx*n,y=actor.y+dy*n,key=`${x},${y}`;if(!inside(x,y)||!flight&&occupied.has(key)&&!passable.has(key))break;path.push({x,y});if(!occupied.has(key)&&(n<=baseMax072+2||king072&&distance({x,y},king072)<distance(actor,king072))&&!result.some(m=>m.x===x&&m.y===y))result.push({x,y,path:path.slice()});}}
    return result;
  }

  function targets(state, unitId) {
    const actor = find(state, unitId);
    if (!actor || actor.hp <= 0||stopped068(state,actor)) return [];
    return state.units.filter(target => target.hp > 0 && target.side !== actor.side && directTargetAllowed(state,actor,target) && distance(actor, target) <= normalRange069(state,actor));
  }

  const compareIds = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const byId = (a, b) => compareIds(a.id, b.id);
  const hasPassive = (piece, passiveId) => passivesFor(piece).some(p=>p.id===passiveId||p.hooks?.includes(passiveId));

  function passivesFor(value) {
    const type=typeof value==='string'?value:value?.kingType077||value?.type;
    if(type==='king'&&value?.divineForm==='ascended')return [];
    return (PASSIVE_LOADOUTS[type]||[]).map(id=>PASSIVES[id]);
  }

  function guardChoices(state,target,attacker=null,support=false) {
    const effects=tacticalEffects(state),choices=[];
    for(const piece of state.units.filter(p=>p.hp>0&&p.side===target.side&&p.id!==target.id)) {
      let kind=null,priority=9;
      if(effects.some(e=>e.kind==='absoluteGuard'&&e.sourceId===piece.id)){kind='absoluteGuard';priority=0;}
      else if(support&&attacker&&!attentionFor(state,attacker)&&taunterFor(state,attacker)?.id===piece.id){kind='taunt';priority=1;}
      else if(distance(piece,target)===1&&effects.some(e=>['escort','homing'].includes(e.kind)&&e.sourceId===piece.id&&e.targetId===target.id)){kind='escort';priority=2;}
      else if(hasPassive(piece,'stoneWall')&&distance(piece,target)<=(affected(state,piece.id,'unyieldingStance')?2:1)){kind='stoneWall';priority=3;}
      if(kind)choices.push({piece,kind,priority});
    }
    return choices.sort((a,b)=>a.priority-b.priority||b.piece.hp-a.piece.hp||byId(a.piece,b.piece));
  }
  const guardsFor=(state,target)=>guardChoices(state,target).map(c=>c.piece);

  function combatInfo(state, unitId) {
    const actor = find(state, unitId);
    if (!actor || actor.hp <= 0) return null;
    const knights = state.units.filter(piece => piece.hp > 0 && piece.side === actor.side
      && hasPassive(piece, 'inspiration') && distance(piece, actor) === 1).sort(byId);
    const baseAtk = battleStats(actor).atk;
    const allies=state.units.filter(p=>p.hp>0&&p.side===actor.side&&p.id!==actor.id),extraPercent=30*(actor.mana096||0)+(characterInfo(actor).species==='AQU'&&waterAt088(state,actor.x,actor.y)?.side===actor.side?30:0)+(actor.tatsuyaBoost075||0)+(actor.metamorphosis073?.side===actor.side?30:0)+(hasPassive(actor,'deadQueen')?Math.min(legacy095?Infinity:100,20*capturedHand072(state,actor.side).length):0)+(hasPassive(actor,'popular')?Math.min(100,state.units.filter(p=>p.hp>0&&p.side!==actor.side&&effectStacks(p,'charm')>0).length*20):0)+(hasPassive(actor,'desperation')&&actor.hp*10<=actor.maxHp*3?100:0)+(brave069(state,actor)?100:0)+(hasPassive(actor,'sociable')?Math.min(60,20*new Set(allies.filter(p=>inSquare(p,actor)).map(p=>characterInfo(p).species).filter(Boolean)).size):0)+(hasPassive(actor,'loneWolf')&&!allies.some(p=>inSquare(p,actor))?50:0)+(hasPassive(actor,'flock')?20*allies.filter(p=>inSquare(p,actor)&&characterInfo(p).species===characterInfo(actor).species).length:0);
    const atk = Math.floor(Math.floor(baseAtk * (100 + knights.length * 50 + (actor.divineBlessingStacks||0)*20+(actor.imperialOrderStacks||0)*10+effectStacks(actor,'attention')*10+extraPercent)/100)*(affected(state,actor.id,'intimidate')?.5:1))*(actor.itemMight089?2:1);
    const guards = guardsFor(state, actor);
    return {
      baseAtk, atk, bonusAtk: atk - baseAtk, knightIds: knights.map(piece => piece.id),
      passives: passivesFor(actor), guardId: guards[0]?.id || null, guardIds: guards.map(piece => piece.id)
    };
  }

  function rewardPreview(state) {
    return allBattleUnits(state).filter(piece=>piece.type!=='king'&&piece.originSide==='enemy'
      &&piece.currentSide==='player'&&['board','hand'].includes(piece.location)
      &&state.playerCapturedIds?.includes(piece.id)&&!playerOwnedId(state,piece)).sort(byId).map(piece=>({
        unitId:piece.id,type:piece.type,currentSide:piece.currentSide,originSide:piece.originSide,location:piece.location,rosterId:piece.rosterId
      }));
  }
  function acquisitionPending(state){const q=state.acquisition;return !!q&&(!q.done||q.pendingResult!=null||q.destination!=null);}
  function completeAcquisition(state) {
    const q=state.acquisition;if(!q)return;
    q.done=true;
    // Only confirmed individuals survive settlement; snapshots retain the lottery's result display.
    const discard=p=>p.originSide==='enemy'&&state.playerCapturedIds?.includes(p.id)&&!playerOwnedId(state,p);
    state.units=state.units.filter(p=>!discard(p));
    for(const side of ['player','enemy'])state.hands[side]=handFor(state,side).filter(p=>!discard(p));
    state.consumedUnits=(state.consumedUnits||[]).filter(p=>!discard(p));
    if(state.phase==='clear'&&state.acquisition?.done&&state.lastCrystalReward>0)finishExpedition(state,'clear');
  }
  function acquire(state,unitId,draw=Math.random) {
    const q=state.acquisition,candidate=q?.candidates.find(p=>p.unitId===unitId);
    if(!['victory','clear'].includes(state.phase)||!q||q.done||q.pendingResult!=null||q.remaining<1||!candidate||candidate.acquiredId)return {ok:false,error:'抽選できる個体を選んでね。'};
    const success=candidate.chance>=1||draw()<candidate.chance;
    q.remaining--;
    let rosterId=null;
    if(success){const owned=registerCaptureOwnership(state,{...candidate,id:candidate.unitId,currentSide:'player'});candidate.acquiredId=rosterId=owned.id;}
    const result={unitId,success,chance:candidate.chance,rosterId};
    q.results.push(result);q.pendingResult=q.results.length-1;
    if(success&&state.phase!=='clear'&&state.floor<100)q.destination={rosterId,unitId};
    append(state,`${MASTER[candidate.type].name}の永久獲得抽選：${success?'成功！':'失敗。再挑戦できる。'} 残り${q.remaining}回。`);
    if(!q.remaining||q.candidates.every(p=>p.acquiredId))completeAcquisition(state);
    return {ok:true,result};
  }
  function acknowledgeAcquisition(state) {
    const q=state.acquisition;if(!q||q.pendingResult==null||q.destination)return {ok:false};
    q.pendingResult=null;return {ok:true};
  }
  function abandonAcquisition(state) {
    const q=state.acquisition;if(!q||q.done||q.pendingResult!=null)return {ok:false,error:'今は抽選を終了できないよ。'};
    q.abandoned=q.remaining;q.remaining=0;completeAcquisition(state);return {ok:true};
  }

  function refreshProspects(state) {
    // Compatibility snapshot only: no accumulated kill/drop list remains.
    state.candidates = active(state) ? rewardPreview(state).map(piece => piece.type) : [];
  }

  function finalizeBattle(state, events,draw) {
    if (state.battleFinalized) return;
    rememberGauges(state);
    state.terrain088={};state.battleFinalized = true;state.lingering072=[];state.resuscitated072=[];state.extensions071=[];state.breaths073=[];state.tacticalEffects=[];delete state.attentionPhase;
    const won = state.phase === 'victory' || state.phase === 'clear';
    syncBattle(state,[],false,false); // Strip dynamic base HP before settlement and bonus cleanup.
    // Freeze allegiance, growth and base HP before returns and temporary-bonus cleanup.
    const prospects=won?rewardPreview(state).map(r=>{
      const p=allBattleUnits(state).find(p=>p.id===r.unitId),v=carriedStatus(p);
      return {unitId:p.id,type:p.type,level:Growth.level(p),exp:p.exp||0,awakening:Growth.stars(p),awakeningCarry:p.awakeningCarry||0,
        location:p.location,ultimateGauge:gauge(p),hp:Math.min(Growth.stats(p).hp,v.hp),maxHp:Growth.stats(p).hp,acquiredId:null};
    }):[];
    allBattleUnits(state).forEach(clearFinishedBattleBonuses);
    for(const p of state.units.filter(p=>p.hp<=0)){state.units=state.units.filter(u=>u.id!==p.id);p.location='consumed';p.x=null;p.y=null;state.consumedUnits ||= [];state.consumedUnits.push(p);}
    allBattleUnits(state).forEach(clearBuffs);
    allBattleUnits(state).forEach(clearSkills);
    const rewards = state.lastRewardDetails || [],previousStarts=new Set(availableStarts(state));
    captureExpeditionVitals(state); // Snapshot allegiance before ownership-only returns change the containers.
    const originals = allBattleUnits(state).filter(piece => piece.type !== 'king' && playerOwnedId(state,piece)).sort(byId);
    state.lastReturns = originals.map(piece => ({
      unitId: piece.id, type: piece.type, rosterId: playerOwnedId(state,piece),
      fromSide: piece.currentSide, fromLocation: piece.location
    }));
    for (const piece of originals) {
      if (!piece.sacrificed069&&piece.currentSide !== 'player'&&piece.location!=='annihilated') {
        state.units = state.units.filter(other => other.id !== piece.id);
        for (const side of ['player', 'enemy']) state.hands[side] = handFor(state, side).filter(other => other.id !== piece.id);
        state.consumedUnits=(state.consumedUnits||[]).filter(p=>p.id!==piece.id);
        piece.side = 'player'; piece.currentSide = 'player'; piece.location = 'hand'; piece.x = null; piece.y = null;
        state.hands.player.push(piece);
      }
    }
    for (const returned of state.lastReturns) events.push({ type: 'return', unitId: returned.unitId,
      unitType: returned.type, rosterId: returned.rosterId, side: 'player',
      fromSide: returned.fromSide, fromLocation: returned.fromLocation });
    if (originals.length) append(state, `元の所有手駒${originals.length}体を、元の個体IDで返還。`);
    state.formation = state.formation.filter(id=>!expeditionStatus(state,id).unavailable);
    settleStock(state);
    if(won&&state.phase==='victory')state.floorFlow={floor:state.floor,stage:'rewards'};
    state.candidates = [];
    if (won) {
      if(state.itemsRun089&&!Object.hasOwn(state.itemsRun089.drops,String(state.floor)))state.itemsRun089.pendingVictory={floor:state.floor,rank:state.itemKingRank089||'F'};
      const player=PlayerProgress.ensure(state),first=!player.firstClearedFloors.includes(state.floor);
      if(first)player.firstClearedFloors.push(state.floor);
      awardPlayerEXP(state,state.floor*100*(first?2:1),draw);
      const referenceRank=player.rank,total=Acquisition.attempts(referenceRank);
      state.acquisition={version:1,referenceRank,total,remaining:total,candidates:prospects.map(p=>({...p,chance:Acquisition.chance(p,referenceRank)})),results:[],pendingResult:null,done:!prospects.length,abandoned:0};
      if(!prospects.length)completeAcquisition(state);
      state.lastCrystalReward = PlayerProgress.crystalReward(state.floor,player.rank);
      state.crystals = (state.crystals || 0) + state.lastCrystalReward;
      const progress=ensureJourney(state);progress.crystalsEarned+=state.lastCrystalReward;progress.clearedFloors++;progress.maxClearedFloor=Math.max(progress.maxClearedFloor,state.floor);ensureJourney(state);
      const wd=Economy.award(state);append(state,`WD ＋${wd.amount}（階層${wd.base}＋連続${wd.bonus}）。探索累計${wd.total} WD。`);
      for(const floor of state.unlockedStarts)if(!previousStarts.has(floor))append(state,`チェックポイント ${floor}F 解放。新しい探索で開始可能。`);
      append(state, `経験の結晶 ${state.lastCrystalReward} EXPを獲得。`);
      append(state, state.phase === 'clear' ? `${state.floor}F踏破！ 探索クリア！ 手駒${rewards.length}体を正式獲得。`
        : `${state.floor}Fクリア！ 手駒${rewards.length}体を正式獲得。`);
      events.push({ type: state.phase, rewards: state.lastRewards.slice(),
        acquired: state.lastRewardDetails.map(piece => ({ ...piece })), returned: state.lastReturns.map(piece => ({ ...piece })) });
    } else {
      state.acquisition={version:1,referenceRank:PlayerProgress.ensure(state).rank,total:0,remaining:0,candidates:[],results:[],pendingResult:null,done:true,abandoned:0};completeAcquisition(state);
      append(state, '味方の王が倒れた。抽選は行わず、過去に確定済みの所有駒は保持する。');
      events.push({ type: 'defeat', rewards: state.lastRewards.slice(), acquired: state.lastRewardDetails.map(p=>({...p})), returned: state.lastReturns.map(piece => ({ ...piece })) });
    }
    if (['defeat','clear'].includes(state.phase)&&!acquisitionPending(state)) finishExpedition(state,state.phase);
  }

  function updateOwnedGrowth(state, piece) {
    const id = playerOwnedId(state,piece); if (!id) return;
    const owned = piece.type === 'king' ? state.king : state.roster.find(p => p.id === id);
    if (owned) { owned.level = Growth.level(piece); owned.exp = piece.exp || 0; }
  }

  function awardDefeatEXP(state, target, killer, events,draw) {
    if(!killer.item089&&killer.side!==target.side)for(const p of state.units.filter(p=>p.hp>0&&p.id!==target.id&&p.side===target.side&&hasPassive(p,'vengeance'))){p.vengeanceVictims069||=[];if(!p.vengeanceVictims069.includes(target.id)){p.vengeanceVictims069.push(target.id);p.vengeanceAttack069=(p.vengeanceAttack069||0)+1;}}
    if(!killer.item089&&!target.plunderCredited068){target.plunderCredited068=true;const p=find(state,killer.id);if(p&&p.hp>0&&p.side!==target.side&&hasPassive(p,'plunder'))p.plunderAttack068=(p.plunderAttack068||0)+2;}
    state.defeatedForEXP ||= [];
    if (state.defeatedForEXP.includes(target.id)) return;
    state.defeatedForEXP.push(target.id);
    if(target.side==='enemy'&&killer.side==='player')awardPlayerEXP(state,Growth.level(target)*10,draw);
    const participants = new Set(state.damageContributors?.[target.id] || []);
    if(!killer.item089)participants.add(killer.id);
    const base = Growth.level(target) * 50;
    for (const piece of allBattleUnits(state).filter(p => !['consumed','annihilated'].includes(p.location) && p.side === killer.side && participants.has(p.id)).sort(byId)) {
      const amount = piece.id === killer.id ? base : base / 2;
      const change = Growth.addEXP(piece, amount);
      if (piece.side==='player' || playerOwnedId(state,piece)) ensureJourney(state).levelUps+=change.to-change.from;
      updateOwnedGrowth(state, piece);
      if (change.to > change.from) {
        append(state, `${piece.side === 'player' ? '味方' : '敵'}の${characterInfo(piece).name} Lv.${change.from} → Lv.${change.to}！`);
        events.push({ type:'levelUp', unitId:piece.id, from:change.from, to:change.to });
      }
    }
  }

  function train(state, ownedId, amount) {
    if (!canDevelop(state,ownedId)) return { ok:false, error:'育成できる味方個体を選んでね。' };
    const piece = ownedId === state.kingId ? state.king : state.roster.find(p => p.id === ownedId);
    if (!piece || !Number.isSafeInteger(amount) || amount <= 0 || amount > (state.crystals || 0)) return { ok:false, error:'結晶残高以内の整数を入力してね。' };
    const previous = expeditionStatus(state,ownedId);
    const change = Growth.addEXP(piece, amount);
    if(state.phase==='victory')ensureJourney(state).levelUps+=change.to-change.from;
    state.expeditionVitals ||= {};
    state.expeditionVitals[ownedId] = previous.unavailable ? {...state.expeditionVitals[ownedId],hp:0,unavailable:true}
      : {hp:previous.hp+Growth.stats(piece).hp-previous.maxHp,unavailable:false};
    state.crystals -= amount;
    for (const current of allBattleUnits(state).filter(p => playerOwnedId(state,p) === ownedId)) {
      const oldMax = current.maxHp; current.level = piece.level; current.exp = piece.exp;
      current.maxHp = battleStats(current).hp;
      if(current.location==='hand'&&current.handKind!=='stock')current.hp=current.maxHp;
      else if (current.hp > 0) current.hp += current.maxHp - oldMax;
    }
    const events=[];syncBattle(state,events);const live=developmentUnit(state,ownedId);if(live)state.expeditionVitals[ownedId]=carriedStatus(live);
    return { ok:true, ...change,events };
  }

  function developmentAvailable(state) {
    return (['preparation','victory'].includes(state.phase)||['defeat','clear','returned'].includes(state.phase)&&state.expeditionParty?.ended&&state.expeditionResult?.acknowledged)&&!acquisitionPending(state)&&!state.rankFusionResult?.pending;
  }
  function materialError(state,id,purpose='fusion') {
    if(!developmentAvailable(state)&&!(purpose==='awakening'&&state.phase==='player'&&!acquisitionPending(state)))return '探索前か獲得抽選後の階層間で利用できるよ。';
    if(fixedOwned(state,id))return '今回探索の初期固定編成は素材にできないよ。';
    if(stockOwned(state,id)&&(purpose!=='awakening'||!stockWaiting(state,id)))return '探索ストックは味方駒台の待機中だけ覚醒素材にできるよ。合成素材にはできない。';
    const piece=state.roster.find(p=>p.id===id);
    if(!piece||piece.type==='king')return '永久所有している王以外の個体を選んでね。';
    if(piece.favorite||piece.locked||state.formation.includes(id))return 'お気に入り・ロック・編成中の個体は素材にできないよ。';
    const hostile=!state.expeditionParty?.ended&&(state.expeditionVitals?.[id]?.enemyHeld||allBattleUnits(state).some(p=>playerOwnedId(state,p)===id&&p.currentSide==='enemy')
      ||state.phase==='victory'&&state.lastReturns?.some(p=>p.rosterId===id&&p.fromSide==='enemy'));
    return hostile?'この探索で敵に奪われた所有個体は素材にできないよ。':'';
  }
  function retireMaterials(state,ids) {
    const consumed=new Set(ids),battleIds=new Set(allBattleUnits(state).filter(p=>consumed.has(playerOwnedId(state,p))).map(p=>p.id));
    state.roster=state.roster.filter(p=>!consumed.has(p.id));
    state.retiredOwnedIds=[...new Set([...(state.retiredOwnedIds||[]),...ids])];
    state.formation=state.formation.filter(id=>!consumed.has(id));
    if(state.expeditionParty)for(const key of ['stockIds','reserveIds'])state.expeditionParty[key]=state.expeditionParty[key].filter(id=>!consumed.has(id));
    state.units=state.units.filter(p=>!battleIds.has(p.id));
    for(const side of ['player','enemy'])state.hands[side]=handFor(state,side).filter(p=>!battleIds.has(p.id));
    state.consumedUnits=(state.consumedUnits||[]).filter(p=>!battleIds.has(p.id));
    for(const [unitId,ownedId]of Object.entries(state.ownershipByUnit||{}))if(consumed.has(ownedId))delete state.ownershipByUnit[unitId];
    for(const id of ids){delete state.expeditionVitals?.[id];delete state.deploymentLayout?.[id];delete state.expeditionGauges?.[id];}
    state.lastRewardDetails=(state.lastRewardDetails||[]).filter(p=>!consumed.has(p.rosterId));state.lastRewards=state.lastRewardDetails.map(p=>p.type);
    state.lastReturns=(state.lastReturns||[]).filter(p=>!consumed.has(p.rosterId));
    if(state.journey)state.journey.newOwnedIds=state.journey.newOwnedIds.filter(id=>!consumed.has(id));
    if(state.acquisition){state.acquisition.candidates=state.acquisition.candidates.filter(p=>!consumed.has(p.acquiredId)&&!battleIds.has(p.unitId));state.acquisition.results=state.acquisition.results.filter(p=>!consumed.has(p.rosterId)&&!battleIds.has(p.unitId));}
  }
  function fusionPreview(state,rank,materialIds=[]) {
    const fail=error=>({ok:false,error});
    if(!developmentAvailable(state))return fail('探索前か獲得抽選後の階層間で合成できるよ。');
    if(!RankFusion.ranks.includes(rank)||rank==='S')return fail('素材ランクはF～Aを選んでね。');
    if(!Array.isArray(materialIds)||new Set(materialIds).size!==materialIds.length)return fail('同じ個体は2回選べないよ。');
    for(const id of materialIds){const error=materialError(state,id);if(error)return fail(error);if(Growth.rank(state.roster.find(p=>p.id===id))!==rank)return fail('同じランクの個体だけを選んでね。');}
    const total=materialIds.reduce((n,id)=>n+Awakening.value(state.roster.find(p=>p.id===id)),0),toRank=RankFusion.next(rank),types=RankFusion.types(toRank);
    return {ok:true,rank,toRank,materialIds:materialIds.slice(),total,discarded:Math.max(0,total-RankFusion.required),types,ready:total>=RankFusion.required&&types.length>0};
  }
  function fusionAutoSelect(state,rank) {
    const eligible=state.roster.map((p,index)=>({p,index})).filter(({p})=>Growth.rank(p)===rank&&!materialError(state,p.id));
    eligible.sort((a,b)=>Growth.level(a.p)-Growth.level(b.p)||Growth.stars(a.p)-Growth.stars(b.p)||(a.p.exp||0)-(b.p.exp||0)||a.index-b.index);
    const ids=[];let total=0;for(const {p}of eligible){if(total>=RankFusion.required)break;ids.push(p.id);total+=Awakening.value(p);}return ids;
  }
  function fuseRank(state,rank,materialIds,confirmOverflow=false,draw=Math.random) {
    const result=fusionPreview(state,rank,materialIds);if(!result.ok)return result;
    if(!result.types.length)return {ok:false,error:'次のランクに実装済みキャラクターがいないため合成できないよ。'};
    if(!result.ready)return {ok:false,error:'素材は合計10体分以上必要だよ。'};
    if(result.discarded&&!confirmOverflow)return {ok:false,error:`超過${result.discarded}体分は消滅するよ。確認してから合成してね。`};
    const type=result.types[Math.min(result.types.length-1,Math.floor(draw()*result.types.length))],owned=rosterPiece(state,type);
    // The UI saves this whole synchronous transaction before showing any presentation.
    Discovery.migrate(state);retireMaterials(state,materialIds);OwnedData.ensureAll([state.king,...state.roster,owned]);owned.isNew=true;state.roster.push(owned);Discovery.acquire(state,type);
    state.expeditionVitals ||= {};state.expeditionVitals[owned.id]={hp:Growth.stats(owned).hp,unavailable:false};
    if(state.phase==='victory')ensureJourney(state).newOwnedIds.push(owned.id);
    state.rankFusionResult={rank,toRank:result.toRank,materialIds:materialIds.slice(),total:result.total,discarded:result.discarded,rosterId:owned.id,type,pending:true};
    return {ok:true,...state.rankFusionResult};
  }
  function awakeningPreview(state,baseId,materialIds=[]) {
    const fail=error=>({ok:false,error}),base=state.roster.find(p=>p.id===baseId);
    if(!canDevelop(state,baseId)||!developmentAvailable(state)&&state.phase!=='player')return fail('味方操作中の生存固定軍団・出撃済み／待機ストックか探索前・階層間の個体を選んでね。');
    if(!base||base.type==='king')return fail('王以外の所有個体をベースに選んでね。');
    if(!Array.isArray(materialIds)||new Set(materialIds).size!==materialIds.length||materialIds.includes(baseId))return fail('同じ素材やベース自身は選べないよ。');
    const materials=materialIds.map(id=>state.roster.find(p=>p.id===id));
    if(materials.some(p=>!p||p.type!==base.type||materialError(state,p.id,'awakening')))return fail('同種の、保護されていない味方の控え個体を選んでね。');
    const total=Awakening.value(base)+materials.reduce((sum,p)=>sum+Awakening.value(p),0);
    const star=Awakening.thresholds.reduce((value,n,i)=>total>=n?i+1:value,1),future={...base,awakening:star,awakeningCarry:star===10?0:total-Awakening.thresholds[star-1]};
    const inheritedEXP=materials.reduce((sum,p)=>sum+Growth.totalEXP(p),0);Growth.addEXP(future,inheritedEXP);
    return {ok:true,baseId,materialIds:materialIds.slice(),total,from:Growth.stars(base),to:star,carry:future.awakeningCarry,discarded:Math.max(0,total-Awakening.thresholds.at(-1)),inheritedEXP,future,before:Growth.stats(base),after:Growth.stats(future)};
  }
  function awakeningAutoSelect(state,baseId,chosen=[]) {
    const preview=awakeningPreview(state,baseId,chosen);if(!preview.ok)return chosen.slice();
    const capacity=Math.max(0,10-preview.total);if(!capacity)return chosen.slice();
    const base=state.roster.find(p=>p.id===baseId),candidates=state.roster.filter(p=>p.id!==baseId&&!chosen.includes(p.id)&&p.type===base.type&&!materialError(state,p.id,'awakening')).sort((a,b)=>Growth.level(a)-Growth.level(b)||Growth.stars(a)-Growth.stars(b)||(a.acquiredOrder||0)-(b.acquiredOrder||0));
    const order=new Map(candidates.map((p,i)=>[p.id,i])),better=(a,b)=>{if(b===null)return true;for(let i=0;i<Math.min(a.length,b.length);i++){const d=order.get(a[i])-order.get(b[i]);if(d)return d<0;}return a.length<b.length;};
    const sums=Array(capacity+1).fill(null);sums[0]=[];
    for(const p of candidates){const value=Awakening.value(p);for(let n=capacity;n>=value;n--)if(sums[n-value]!==null){const next=[...sums[n-value],p.id];if(better(next,sums[n]))sums[n]=next;}}
    for(let n=capacity;n>=0;n--)if(sums[n])return [...chosen,...sums[n]];return chosen.slice();
  }
  function awaken(state,baseId,materialIds,confirmOverflow=false) {
    const result=awakeningPreview(state,baseId,materialIds);
    if(!result.ok)return result;
    if(!materialIds.length)return {ok:false,error:'素材を1体以上選んでね。'};
    if(result.discarded&&!confirmOverflow)return {ok:false,error:'★10を超える素材は失われるよ。確認してから消費してね。'};
    const base=state.roster.find(p=>p.id===baseId),previous=expeditionStatus(state,baseId),oldLevel=Growth.level(base);
    Discovery.migrate(state);Object.assign(base,result.future);retireMaterials(state,materialIds);
    const maximum=Growth.stats(base).hp;state.expeditionVitals ||= {};
    state.expeditionVitals[baseId]=previous.unavailable?{...state.expeditionVitals[baseId],hp:0,unavailable:true}
      :{hp:Math.min(maximum,previous.hp+maximum-previous.maxHp),unavailable:false};
    for(const current of allBattleUnits(state).filter(p=>playerOwnedId(state,p)===baseId)){
      const oldMax=current.maxHp;Object.assign(current,{level:base.level,exp:base.exp,awakening:base.awakening,awakeningCarry:base.awakeningCarry});current.maxHp=battleStats(current).hp;
      if(current.location==='hand'&&current.handKind!=='stock')current.hp=current.maxHp;
      else if(current.hp>0)current.hp=Math.min(current.maxHp,current.hp+current.maxHp-oldMax);
    }
    if(state.phase==='victory')ensureJourney(state).levelUps+=Growth.level(base)-oldLevel;
    const events=[];syncBattle(state,events);const live=developmentUnit(state,baseId);if(live)state.expeditionVitals[baseId]=carriedStatus(live);
    return {...result,events};
  }

  function reaperRecord(piece) {
    return piece.reaper103 ||= {startHP:Growth.stats(piece).hp,fallen:0,kills:0,turns:0};
  }

  // Only surviving figures on the board witness a defeat. The actual source
  // (including a guard's attacker or a supporting unit) gets personal credit.
  function reaperDefeat(state,target,events,options) {
    for(const p of state.units){
      if(p.hp<=0||p===target||characterKey(p)!=='grimReaper')continue;
      const record=reaperRecord(p);
      const own=p.id===options.sourceId&&target.side!==p.side;
      record.fallen++;
      if(own)record.kills++;
      p.maxHp=battleStats(p).hp;
      const percent=own&&options.skillId==='soulHarvest'?26:13;
      heal(state,p,Math.floor(record.startHP*percent/100),events,'reaperXIII');
    }
  }

  function reaperTurnEnd(state,side,events,draw,preview) {
    const reaper=state.units.find(p=>p.side===side&&p.hp>0&&characterKey(p)==='grimReaper');
    if(!reaper)return;
    const record=reaperRecord(reaper);
    record.turns++;
    if(record.turns%13!==0)return;
    const pool=state.units.filter(p=>p.side!==side&&p.hp>0&&p.type!=='king');
    // Don't forecast a specific casualty for a random choice.
    if(!pool.length||(preview&&pool.length>1))return;
    const target=pool.length===1?pool[0]:pool[Math.min(pool.length-1,Math.floor(draw()*pool.length))];
    events.push({type:'reaperXIII',unitId:reaper.id,targetId:target.id,x:target.x,y:target.y});
    append(state,`死神のⅩⅢ 発動。${characterInfo(target).name}を即死させた。`);
    target.hp=0;
    awardDefeatEXP(state,target,reaper,events,draw);
    defeated(state,target,events,side,draw,{sourceId:reaper.id,defeatCause:'reaperXIII'});
  }

  function defeated(state, target, events, captorSide, draw, options={}) {
    reaperDefeat(state,target,events,options);
    state.itemsRun089 ||=Items.run(0);const lostId089=playerOwnedId(state,target);if(lostId089&&target.type!=='king')state.itemsRun089.losses[lostId089]={floor:state.floor,reason:options.annihilate?(options.ancestralRite0842?'ancestralRite':'annihilate'):'defeat'};if(target.type==='king'&&target.side==='enemy')state.itemKingRank089=Growth.rank(target.kingType077||'king');
    state.defeatCauses0842 ||= {};state.defeatCauses0842[target.id]={kind:options.ancestralRite0842?'ancestralRite':options.defeatCause||'attack',sourceId:options.sourceId||null};
    if(target.side==='enemy'&&captorSide==='player')ensureJourney(state).enemyKills++;
    clearTactical(state,target.id);
    const from = { x: target.x, y: target.y }, fromSide = target.side;
    events.push({ type: 'death', unitId: target.id, unitType: target.type, side: fromSide });
    state.units = state.units.filter(piece => piece.id !== target.id);
    clearBattleBonus(target);
    append(state, `${fromSide === 'player' ? '味方' : '敵'}の${characterInfo(target).name}を撃破。`);
    if (target.type !== 'king') {
      if(options.annihilate){
        clearBuffs(target);clearSkills(target);target.location='annihilated';target.x=null;target.y=null;
        state.annihilatedUnits ||= [];state.annihilatedUnits.push(target);
        const id=playerOwnedId(state,target);if(id){state.expeditionVitals ||= {};state.expeditionVitals[id]={hp:0,unavailable:true};}
        events.push({type:'annihilate',unitId:target.id,unitType:target.type,side:fromSide,reason:options.ancestralRite0842?'ancestralRite':'annihilate'});
        append(state,`${characterInfo(target).name}は${options.ancestralRite0842?'《始祖たる所以》の直接撃破':'終焉技'}で消滅。捕獲・獲得抽選の対象外。`);return;
      }
      const chance = captureChance(state,target,captorSide), success = chance===1 || draw() < chance;
      state.captureResults ||= {};
      state.captureResults[target.id] ||= {success,chance,side:captorSide};
      if (!success) {
        const ownedId = playerOwnedId(state,target);
        if (ownedId) { state.expeditionVitals ||= {}; state.expeditionVitals[ownedId] = {hp:0,unavailable:true}; }
        events.push({type:'captureFailed',unitId:target.id,unitType:target.type,side:captorSide,rank:Growth.rank(target),chance});
        append(state, `${captorSide==='player'?'味方':'敵'}の捕獲失敗（${Growth.rank(target)}・${Math.round(chance*100)}%）。${characterInfo(target).name}は戦闘から消失。`);
        return;
      }
      if(options.skillId==='splitLoot'){
        const source=find(state,options.sourceId);
        if(source?.hp>0&&source.side===captorSide)for(const ally of adjacentAllies099(state,source))addGauge(ally);
      }
      delete target.handKind;target.capturedOnce = true;
      state.hands ||= { player: [], enemy: [] };
      state.hands[captorSide] ||= [];
      target.side = captorSide; target.currentSide = captorSide; target.location = 'hand'; target.x = null; target.y = null;
      clearBuffs(target);
      clearSkills(target);
      state.hands[captorSide].push(target);captured072(state,target,fromSide,captorSide);
      if(captorSide==='player'&&target.originSide==='enemy') {
        state.playerCapturedIds ||= [];if(!state.playerCapturedIds.includes(target.id))state.playerCapturedIds.push(target.id);
        state.captureEXPGranted ||= [];
        if(!state.captureEXPGranted.includes(target.id)){
          state.captureEXPGranted.push(target.id);
          if(!playerOwnedId(state,target))awardPlayerEXP(state,10,draw);
        }
      }
      syncBattle(state,events);
      const ownership=null;
      events.push({ type: 'capture', unitId: target.id, unitType: target.type, side: captorSide,
        fromSide, originSide: target.originSide, rosterId: target.rosterId, from, rank:Growth.rank(target), chance, newlyOwned:!!ownership?.added });
      append(state, `${captorSide === 'player' ? '味方' : '敵'}が${Growth.rank(target)}ランク ${characterInfo(target).name}を捕獲（${Math.round(chance*100)}%）${ownership?.added?'、永続所有が確定':''}。`);
      return;
    }
    if(options.deferKing)return;
    finishBloodHeal069(state,events);
    state.phase = target.side === 'enemy' ? (state.floor === EXPLORATION_RULES.maxFloor ? 'clear' : 'victory') : 'defeat';
    finalizeBattle(state, events,draw);
  }

  function redeployableHand(state,piece,side,ignoreLingering=false) {
    return !!piece&&!piece.sacrificed069&&!state.sacrificedOwned069?.includes(playerOwnedId(state,piece))&&piece.type!=='king'&&piece.location==='hand'&&piece.side===side&&piece.currentSide===side
      &&(ignoreLingering||!lingering072(state,piece.id).length)&&!namedDeploymentError(state,piece)&&!(piece.handKind==='stock'&&piece.hp<=0);
  }
  function deploymentBlockReason(state,piece){return namedDeploymentError(state,piece)||(piece&&lingering072(state,piece.id).length?'《未練》により次の自軍ターン終了まで再出撃不可':'');}
  function deploymentSquares(state, unitId) {
    if (!active(state)) return [];
    const piece = handFor(state, state.phase).find(other => other.id === unitId);
    if (!redeployableHand(state,piece,state.phase)) return [];
    const occupied = new Set(state.units.map(other => `${other.x},${other.y}`));
    const squares = [];
    for (let y = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++) {
      if (!occupied.has(`${x},${y}`)) squares.push({ x, y });
    }
    return squares;
  }

  // A Hit assigns raw damage once; each actual recipient then uses the common defenses.
  const allowedRecipient0842=(actor,target,options,intercepted=false)=>actor.id!==target.id&&actor.side!==target.side||options.ancestralRite0842&&(intercepted||actor.id!==target.id&&target.type!=='king');
  function charge096(state,side){
    if(legacy095)return;
    for(const p of state.units)if(p.hp>0&&p.side===side&&hasPassive(p,'mana'))p.mana096=(p.mana096||0)+1;
  }
  function matchup096(a,b){
    if(!a||!b||a==='king'||b==='king'||a===b)return 100;
    const edges={attacker:'magician',magician:'tank',tank:'shooter',shooter:'attacker'};
    return b==='healer'||edges[a]===b?150:a==='healer'||edges[b]===a?50:100;
  }
  // Only the opening strike is shown. Reuse the actual interception order.
  function attackMatchup(state,actor,target,skill){
    if(legacy095||!actor||!target||target.side===actor.side)return null;
    if(skill&&(!skill.hits||!skill.range||skill.centerRange||skill.waterCross088||skill.area||skill.pairEnemies||skill.allEnemies))return null;
    const recipient=guardChoices(state,target,actor)[0]?.piece||target;
    return {guarded:recipient!==target,percent:matchup096(characterInfo(actor).role,characterInfo(recipient).role)};
  }
  // Redirect exactly once before applying the matchup. Each independent reduction
  // scales the remaining damage. Keep fractional damage through the last factor.
  function damage096(state,actor,original,target,choice,raw){
    if(raw<=0)return 0;
    const adjacent=distance(actor,original)===1&&actor.side!==original.side;
    let amount=raw*matchup096(characterInfo(actor).role,characterInfo(target).role)/100;
    if(adjacent&&hasPassive(actor,'assault'))amount*=1.5;
    if(target.hp===target.maxHp&&hasPassive(actor,'appraisal'))amount*=1.25;
    if(gauge(target)>=4&&hasPassive(actor,'manaAppraisal'))amount*=1.25;
    const edge=Number(target.x===0||target.x===WIDTH-1)+Number(target.y===0||target.y===HEIGHT-1);
    const reductions=[
      choice?.kind==='stoneWall'&&hasPassive(target,'wingShield')?20:0,
      target.hp===target.maxHp&&hasPassive(target,'pearlShell')?50:0,
      distance(actor,target)>=3&&adjacentAllies099(state,target).some(p=>hasPassive(p,'guardingUmbrella'))?20:0,
      seaGuard088(state,target)?30:0,
      hasPassive(target,'reaperXIII')?13:0,
      hasPassive(target,'ironWall')?20:0,
      hasPassive(target,'sacredShield')?(choice?40:20):0,
      hasPassive(target,'heavyArmor')&&distance(actor,target)>=2?50:0,
      hasPassive(target,'brushOff')?Math.min(50,effectStacks(actor,'charm')*10):0,
      hasPassive(target,'terrainAdvantage')?edge*20:0,
      affected(state,target.id,'fortress')?SKILLS[SKILL_LOADOUTS[characterKey(target)].ultimate].reduction||0:0
    ];
    for(const pct of reductions)amount=amount*(100-pct)/100;
    return Math.max(1,Math.floor(amount+1e-9));
  }
  function resolveStrike(state,actorId,originalTargetId,followUp,events,draw,evadeDraw,reaction=null,rawDamage=null,damageMultiplier=1,suppressMirror=false,options={}) {
    const actor=find(state,actorId),original=find(state,originalTargetId);
    if(!active(state)||!actor||actor.hp<=0||!original||original.hp<=0||(!options.annihilate&&!allowedRecipient0842(actor,original,options)))return null;
    const effectiveATK=combatInfo(state,actor.id).atk;
    const normal075=!reaction&&!options.skillId&&(options.normalAttack||followUp),forced075=normal075&&tacticalEffects(state).some(e=>e.kind==='fateScale'&&e.sourceSide===actor.side&&e.targetId===original.id),eligible075=normal075&&(forced075||characterInfo(actor).species==='GAM'),chance075=forced075?1:eligible075?criticalChance075(state,actor,original):0,critical075=eligible075&&(forced075||chance075===1||roll075(actor,chance075,draw)),start075=events.length;
    if(eligible075)options={...options,critical075,criticalChance075:hasPassive(actor,'doubleDice')?1-(1-chance075)**2:chance075};
    if(reaction==='counter'&&affected(state,actor.id,'maternalBlessing'))damageMultiplier*=2;
    const rankBonus=hasPassive(actor,'rankSlayer')&&original.type!=='king'&&Growth.coefficients[Growth.rank(original)]>Growth.coefficients[Growth.rank(actor)]?1.5:1,finalBonus=hasPassive(actor,'finalHour')?1+gauge(original)*.2:1;
    const baseDamage=rawDamage??(followUp?effectiveATK*options.supportPercent/100*(options.supportPower099||1):effectiveATK*damageMultiplier);
    const scaled=baseDamage*rankBonus*finalBonus*(critical075?(hasPassive(actor,'winningBet')?2.5:2):1)*(options.firstStrike?2:1)*outgoing069(state,actor,original,followUp,reaction,options);
    const damage=legacy095?(baseDamage>0||rawDamage==null?Math.max(1,Math.floor(scaled)):0):scaled;
    const choice=options.annihilate?null:guardChoices(state,original,actor,followUp)[0];
    const sharing=legacy095&&!choice&&!options.annihilate?state.units.filter(p=>p.hp>0&&p.side===original.side&&p.id!==original.id&&affected(state,p.id,'counterStart')&&distance(p,actor)<=3).sort((a,b)=>b.hp-a.hp||byId(a,b))[0]:null;
    const share=sharing?Math.floor(damage/2):0,parts=sharing?[{target:original,damage:damage-share},{target:sharing,damage:share,choice:{piece:sharing,kind:'counterStart'}}]:[{target:choice?.piece||original,damage,choice}];
    const replies=[],vampirismGate={used:false},actorSide=actor.side;
    for(const part of parts){
      if(!active(state)||!find(state,actorId)||actor.hp<=0||actor.side!==actorSide)break;
      if(!find(state,part.target.id)||part.target.hp<=0||!options.annihilate&&!allowedRecipient0842(actor,part.target,options,true))continue;
      const reply=receiveStrike(state,actor,original,part.target,part.damage,part.choice,followUp,events,draw,evadeDraw,reaction,suppressMirror,{...options,vampirismGate,supportFirstHit:options.supportFirstHit&&part===parts[0]});
      if(reply)replies.push(reply);
    }
    if(active(state)&&eligible075&&!critical075&&hasPassive(actor,'lastChance')&&find(state,actor.id)&&actor.hp>0&&actor.side===actorSide&&events.slice(start075).some(e=>e.type==='attack'&&e.unitId===actor.id&&!e.dodged))actor.chips075=Math.min(3,chips075(actor)+1);
    return replies;
  }
  function addProgenitorAttack0842(state,piece,events){piece.progenitorAttackBonus=(piece.progenitorAttackBonus||0)+1;events.push({type:'progenitorAttack',unitId:piece.id,trigger:'evasion',bonus:piece.progenitorAttackBonus});append(state,characterInfo(piece).name+'の始祖：ATK＋1。');}
  function absorbAncestral0842(state,actor,target,events) {
    const hp=Math.floor(target.maxHp*15/100),atk=Math.floor(battleStats(target).atk*50/100),hpBefore=actor.hp;
    actor.battleBonus ||= {hp:0,currentHp:0,atk:0};actor.battleBonus.hp+=hp;actor.battleBonus.currentHp+=hp*(actor.itemGiant089?2:1);actor.battleBonus.atk+=atk;actor.maxHp+=hp*(actor.itemGiant089?2:1);actor.hp+=hp*(actor.itemGiant089?2:1);
    events.push({type:'ancestralAbsorb',unitId:actor.id,targetId:target.id,hp,atk,hpBefore,hpAfter:actor.hp,maxHp:actor.maxHp});
    append(state,characterInfo(actor).name+'の《始祖たる所以》：最大HP・現在HP＋'+hp+'／ATK＋'+atk+'（この戦闘限り）。');
  }
  function receiveStrike(state,actor,original,target,damage,choice,followUp,events,draw,evadeDraw,reaction,suppressMirror,options) {
    const criticalEvent=options.criticalChance075!=null?{critical:options.critical075,criticalChance075:options.criticalChance075}:{},guard=choice?.piece,supportEvent=followUp?{supportNumber:options.supportNumber,supportPercent:options.supportPercent,supportFirstHit:options.supportFirstHit}:{};
    const reduction=legacy095?Math.min(1,(seaGuard088(state,target)?.3:0)+(nestGuard073(state,target)?.25:0)+(hasPassive(target,'layeredScales')&&events.hitCounts073?.[target.id]>0?.5:0)+(umbrella072(state,target)?.2:0)+(followUp&&hasPassive(target,'block')?.5:0)+(hasPassive(target,'brushOff')?Math.min(.5,effectStacks(actor,'charm')*.1):0)+(hasPassive(target,'terrainAdvantage')&&(target.x===0||target.x===WIDTH-1||target.y===0||target.y===HEIGHT-1)?(target.x===0||target.x===WIDTH-1)&&(target.y===0||target.y===HEIGHT-1)?.4:.2:0)+(affected(state,target.id,'fortress')?TACTICAL_EFFECTS.fortress.damageReduction:0)+(hasPassive(target,'unity')?.1*state.units.filter(p=>p.hp>0&&p.side===target.side&&p.id!==target.id&&distance(p,target)===1).length:0)+passivesFor(target).reduce((n,p)=>n+((p.minDistance==null||distance(actor,target)>=p.minDistance)?p.damageReduction||0:0),0)):0;
    if(!legacy095)damage=damage096(state,actor,original,target,choice,damage);
    damage=damage>0&&reduction<1?Math.max(1,Math.floor(damage*(1-reduction))):0;
    if(hasPassive(target,'carapace'))damage=Math.max(characterKey(target)==='pillBug'&&damage>0?1:0,damage-2);
    if(guard){events.push({type:'guard',unitId:guard.id,protectedId:original.id,attackerId:actor.id,damage,...(choice.kind==='stoneWall'?{}:{skillId:choice.kind,name:TACTICAL_EFFECTS[choice.kind].name})});append(state,`${characterInfo(guard).name}が${characterInfo(original).name}を守護。${damage}ダメージを肩代わり。`);}
    if(hasPassive(target,'attention'))addAttention(target);
    const foresight=hasPassive(target,'foresight')&&state.phase!==target.side&&target.foresightClock068!==state.turn;if(foresight)target.foresightClock068=state.turn;
    const immune=damageImmune(state,target),forced=certainEvasion(state,target),hpBefore=target.hp,bleedBefore=effectStacks(target,'bleed'),chance=immune?0:forced?1:hasPassive(target,'progenitor')?evasionChance(target,state):Math.min(1,evasionChance(target,state)+(hasPassive(target,'acrobat')&&distance(actor,target)===1?.4:0)+(foresight?.7:0)+(hasPassive(target,'shy')&&!state.units.some(p=>p.hp>0&&p.side!==target.side&&inSquare(p,target))?.4:0)+(affected(state,target.id,'flowerHaze')?.3:0)),dodged=chance>0&&(chance>=1||evadeDraw()<chance);
    const canReact=(range=characterInfo(target).range)=>!options.annihilate&&!reactionSealed073(state,target)&&active(state)&&find(state,target.id)&&target.hp>0&&find(state,actor.id)&&actor.hp>0&&actor.side!==target.side&&distance(target,actor)<=range;
    if(dodged){
      if(hasPassive(target,'grace')&&state.phase!==target.side&&target.graceClock069!==state.turn){target.graceClock069=state.turn;addGauge(target);}
      if(!forced&&hasPassive(target,'meikyoShisui')){target.buffs ||= {};target.buffs.meikyoShisui=Math.floor(buffStacks(target)/2);}
      if(hasPassive(target,'allure'))addCharm(state,actor,target);
      events.push({type:'attack',unitId:actor.id,targetId:target.id,originalTargetId:original.id,damage:0,followUp,...supportEvent,...criticalEvent,...(options.flurry?{flurry:true,firstHit:options.firstHit}:{}),...(reaction?{counter:true,reaction}:{}),hpBefore,hpAfter:hpBefore,maxHp:target.maxHp,dodged:true});
      append(state,characterInfo(target).name+(hasPassive(target,'progenitor')?'は攻撃を回避！':hasPassive(target,'allure')?'は幻惑で回避！':'は明鏡で回避！ 🪞'+buffStacks(target)));
      if(hasPassive(target,'progenitor')){addProgenitorAttack0842(state,target,events);progenitorBleed0842(state,target,events);addGauge(target);}
      if(!reaction&&hasPassive(target,'evasionCounter')&&(forced||buffStacks(target)>=1)&&canReact()){
        if(!forced)target.buffs.meikyoShisui--;addGauge(target);append(state,`${characterInfo(target).name}の見切！`);
        return {actorId:target.id,targetId:actor.id,reaction:'mikiri'};
      }
      return null;
    }
    events.hitCounts073||={};events.hitCounts073[target.id]=(events.hitCounts073[target.id]||0)+1;
    if(immune)damage=0;
    const miracle=!immune&&hasPassive(target,'miracle')&&draw()<.05,queen=!immune&&hasPassive(target,'queen')&&draw()<.1;
    if(queen){damage=0;append(state,characterInfo(target).name+'の女王！ ダメージ無効。');}
    if(miracle){damage=0;append(state,characterInfo(target).name+'の奇跡！ ダメージ無効。');}
    if(damage>0&&affected(state,target.id,'protectiveCharm')){clearOnceEffect069(state,target.id,'protectiveCharm');damage=0;}
    addGauge(target); // Hit, including zero HP loss, before capture/allegiance changes.
    if(options.skillId==='drainMana'){
      const stolen=Math.min(2,gauge(target),5-gauge(actor));
      target.ultimateGauge=gauge(target)-stolen;addGauge(actor,stolen);
    }
    if(options.normalAttack&&!reaction&&!followUp){
      for(const q of state.units.filter(p=>p.hp>0&&p.id!==actor.id&&p.side===actor.side&&distance(p,target)===1&&hasPassive(p,'accomplice'))){
        if(options.rewarded099.has(q.id))continue;
        options.rewarded099.add(q.id);addGauge(q);
      }
    }
    if(damage>0){state.damageContributors ||= {};const ids=state.damageContributors[target.id] ||= [];if(!ids.includes(actor.id))ids.push(actor.id);}
    target.hp=guts068(target,damage);
    const instantKillChance=options.instantKillChance??(hasPassive(actor,'assassination')?.02:0);
    const assassinated=!immune&&target.hp>0&&target.type!=='king'&&target.side!==actor.side&&instantKillChance>0&&draw()<instantKillChance;
    if(assassinated){target.hp=0;damage=hpBefore;append(state,characterInfo(actor).name+(options.instantKillChance?'の斬鉄剣・即死！':'の暗殺！'));}
    lostHP068(state,target,hpBefore);
    if(target.hp>0&&target.side!==actor.side){
      if(options.skillId==='umbrellaRain')addTactical(state,actor,'smokescreen',target,3,true);
      if(options.skillId==='midnightBlizzard')addTactical(state,actor,'immobilize',target,1,true);
      if(hpBefore>target.hp){
        if(options.normalAttack&&!reaction&&!followUp&&hasPassive(actor,'scytheWound'))target.scytheWound099=true;
        if(hasPassive(target,'staticCharge')&&!options.rewarded099.has(target.id)){
          options.rewarded099.add(target.id);target.mana096=(target.mana096||0)+1;
        }
      }
    }
    if(hpBefore>target.hp&&actor.side!==target.side&&state.phase!==target.side)for(const q of state.units.filter(q=>q.hp>0&&q.side===target.side&&distance(q,target)===1&&hasPassive(q,'jointSurety')).sort(byId))if(q.jointSuretyClock087!==state.turn){q.jointSuretyClock087=state.turn;addGauge(q);}
    if(hpBefore>target.hp&&target.type==='king'&&actor.side!==target.side)for(const q of state.units.filter(q=>q.hp>0&&q.side===target.side&&hasPassive(q,'reverseScale')))q.reverseScale073={side:q.side};
    if(hpBefore>target.hp&&options.eraseGauge)target.ultimateGauge=0;
    if(hpBefore>target.hp&&options.normalAttack&&options.timeStealGate&&!options.timeStealGate.used&&hasPassive(actor,'timeSteal')){options.timeStealGate.used=true;const n=Math.min(1,gauge(target));target.ultimateGauge=gauge(target)-n;addGauge(actor,n);}
    if(target.battleBonus)target.battleBonus.currentHp=Math.max(0,target.battleBonus.currentHp-(hpBefore-target.hp));
    if(hpBefore>target.hp&&!suppressMirror&&hasPassive(actor,'meikyoShisui')){actor.buffs ||= {};actor.buffs.meikyoShisui=Math.min(10,buffStacks(actor)+1);}
    events.push({type:'attack',unitId:actor.id,targetId:target.id,originalTargetId:original.id,damage,followUp,...supportEvent,...criticalEvent,...(options.flurry?{flurry:true,firstHit:options.firstHit}:{}),...(reaction?{counter:true,reaction}:{}),hpBefore,hpAfter:target.hp,maxHp:target.maxHp,assassinated,...(miracle?{miracle:true}:{}),...(queen?{queen:true}:{})});
    append(state,`${options.critical075?'クリティカル！ ':''}${characterInfo(actor).name}${reaction==='mikiri'?'の見切':reaction?'の反撃':followUp?'の支援':''} → ${characterInfo(target).name}に${damage}ダメージ。`);
    if(options.ancestralRite0842&&target.hp>0)addBleed(state,target,actor,2,true);
    else if(options.progenitorCounter0842&&target.hp>0)addBleed(state,target,actor,1);
    if(hpBefore>target.hp&&target.side!==actor.side){
      if(!reaction&&(options.normalAttack||followUp)&&hasPassive(actor,'erosion'))putWater088(state,[target],actor.side);
      if(!reaction&&(options.normalAttack||followUp)&&hasPassive(actor,'businessCard')){actor.businessCards071||=[];if(!actor.businessCards071.includes(target.id)){actor.businessCards071.push(target.id);if(target.hp>0)addCharm(state,target,actor,2);}}
      const passiveHit=!options.skillId&&reaction!=='mikiri'&&(legacy095||!reaction||hasPassive(actor,'bloodQueen'));
      if(target.hp>0){
        addBleed(state,target,actor,options.bleedStacks||(passiveHit?(hasPassive(actor,'bloodLoss')?2:hasPassive(actor,'laceration')?1:0):0));
        if(!options.skillId&&!reaction&&hasPassive(actor,'enchantment'))addCharm(state,target,actor);
        if(options.charmStacks069)addCharm(state,target,actor,options.charmStacks069);
        if(options.normalAttack&&hasPassive(actor,'capricious')&&options.capriciousGate069&&!options.capriciousGate069.used){options.capriciousGate069.used=true;const kind=['poison','bleed','charm'][Math.min(2,Math.floor(draw()*3))];if(kind==='poison')addPoison(state,target,actor,2);else if(kind==='bleed')addBleed(state,target,actor,2);else addCharm(state,target,actor,2);}
      }
      if(passiveHit&&options.firstHit&&!options.vampirismGate.used&&hasPassive(actor,'vampirism')){options.vampirismGate.used=true;heal(state,actor,target.hp>0?effectStacks(target,'bleed'):bleedBefore,events,'vampirism');}
    }
    if(target.hp===0&&target.side!==actor.side&&hasPassive(actor,'progenitorVampirism'))heal(state,actor,Math.floor(actor.maxHp*bleedBefore/100),events,'progenitorVampirism');
    if(target.hp===0&&options.ancestralRite0842&&actor.hp>0&&target.id!==actor.id&&!(target.type==='king'&&target.side===actor.side))absorbAncestral0842(state,actor,target,events);
    if(!legacy095&&hpBefore>target.hp&&hasPassive(target,'venomScale')&&actor.side!==target.side)addPoison(state,actor,target,1);
    if(target.hp===0){if(target.side!==actor.side&&(!legacy095||!reaction&&(options.normalAttack||followUp||options.skillId))&&hasPassive(actor,'hostessKiller')&&HOSTESSES075.has(characterKey(target))){if(options.tatsuyaHeal075)options.tatsuyaHeal075.count++;else if(actor.hp>0&&find(state,actor.id))heal(state,actor,Math.floor(actor.maxHp*.05),events,'hostessKiller');}if(target.side!==actor.side)awardDefeatEXP(state,target,actor,events,draw);defeated(state,target,events,actor.side,draw,{...options,sourceId:actor.id,...(options.ancestralRite0842?{annihilate:true}:{})});return null;}
    if(hpBefore>target.hp)addPoison(state,target,actor,options.poisonStacks||(!options.skillId&&hasPassive(actor,'venom')&&(legacy095||!reaction||hasPassive(actor,'venomScale'))?1:0));
    if(hpBefore>target.hp&&options.immobilizeTurns&&target.side!==actor.side){addTactical(state,actor,'immobilize',target,options.immobilizeTurns,true);append(state,characterInfo(target).name+'に足止め（相手完了2ターン・長い期限は維持）。');}
    syncBattle(state,events);
    if(hpBefore>target.hp&&affected(state,target.id,'bloodMirror')&&actor.side!==target.side&&actor.hp>0){const reflected=Math.floor((hpBefore-target.hp)*effectStacks(actor,'bleed')/10);if(reflected>0)statusDamage(state,actor,reflected,'reflection',target.id,events,draw);}
    if(!legacy095){
      if(actor.side!==target.side&&((hpBefore>target.hp&&!reaction&&(options.normalAttack||followUp)&&hasPassive(actor,'deepPrison'))||options.skillId==='deepPressure'))
        target.prison096=completedTurns(state,target.side)+(state.phase===target.side?2:1);
      if(target.hp>0){
        const low=target.hp*2<=target.maxHp;
        for(const q of adjacentAllies099(state,target).filter(q=>hasPassive(q,'treatment')).sort(byId)){
          const boost=low&&hasPassive(q,'eternalLight')?1.5:1;
          heal(state,target,combatInfo(state,q.id).atk*boost/(options.withhold096?2:1),events,'treatment',q);
        }
      }
    }
    const counterWindow076=!options.flurryCounterGate||!options.flurryCounterGate.used;if(hpBefore>target.hp&&counterWindow076&&options.flurryCounterGate&&(affected(state,target.id,'counterStart')&&canReact(3)||(hasPassive(target,'counter')||hasPassive(target,'progenitor'))&&canReact()))options.flurryCounterGate.used=true;
    if(hpBefore>target.hp&&counterWindow076&&affected(state,target.id,'counterStart')&&canReact(3)&&evadeDraw()<.3){addGauge(target);append(state,`${characterInfo(target).name}の反撃開始！`);return {actorId:target.id,targetId:actor.id,reaction:'counter',damageMultiplier:3,reactionRange:3};}
    if(hpBefore>target.hp&&counterWindow076&&hasPassive(target,'progenitor')&&canReact()&&evadeDraw()<.8){addGauge(target);append(state,characterInfo(target).name+'の始祖・反撃！');return {actorId:target.id,targetId:actor.id,reaction:'counter'};}
    if(hpBefore>target.hp&&counterWindow076&&canReact()&&(
      options.ambush&&hasPassive(target,'intercept')&&(legacy095?hasPassive(target,'counter'):!guard&&options.normalAttack)||
      (hasPassive(target,'counter')||!legacy095&&!hasPassive(target,'progenitor')&&affected(state,target.id,'maternalBlessing'))&&evadeDraw()<.5)){addGauge(target);append(state,`${characterInfo(target).name}の反撃！`);return {actorId:target.id,targetId:actor.id,reaction:'counter'};}
    return null;
  }
  function resolveHits(state,actorId,targetId,followUp,events,draw,evadeDraw,count,reaction=null,rawDamage=null,damageMultiplier=1,suppressMirror=false,ambush=false,options={}) {
    const frame=(a,t,n,extra={})=>{const f={actorId:a,targetId:t,count:n,hit:0,side:find(state,a)?.side,targetSide:find(state,t)?.side,followUp:false,reaction:null,rawDamage:null,damageMultiplier:1,suppressMirror:false,...extra};f.options={...f.options,rewarded099:new Set()};f.ancestral=f.options.ancestralRite0842===true;if(f.reaction==='counter'&&hasPassive(find(state,a)||{},'progenitor'))f.options.progenitorCounter0842=true;f.flurry=(!f.reaction&&(f.followUp||f.options.normalAttack)||f.reaction==='counter')&&!f.options.skillId&&!f.options.noFlurry072&&hasPassive(find(state,a)||{},'flurry');f.options.flurry=f.flurry;if(f.flurry)f.options.flurryCounterGate={used:false};return f;};
    const pending=[frame(actorId,targetId,count,{followUp,reaction,rawDamage,damageMultiplier,suppressMirror,ambush,options})];
    while(pending.length){
      const f=pending[pending.length-1],actor=find(state,f.actorId),target=find(state,f.targetId);
      let stopped=!f.flurry&&!f.ancestral&&f.hit>=f.count||!active(state)||!actor||actor.hp<=0||stopped068(state,actor)||actor.side!==f.side||!target||target.hp<=0||target.side!==f.targetSide||!allowedRecipient0842(actor,target,f.options)||(!f.followUp&&!f.reaction&&!(f.options?.skillId?strikeAllowed068(state,actor,target,f.options):targets(state,actor.id).some(p=>p.id===target.id)))||(f.reaction&&distance(actor,target)>(f.reactionRange??characterInfo(actor).range));
      if(!stopped&&f.ancestral&&f.hit>0){const continued=draw()<.7;events.push({type:'ancestralContinuation',unitId:f.actorId,targetId:f.targetId,afterHit:f.hit,chance:.7,continued});stopped=!continued;}
      if(!stopped&&f.flurry&&f.hit>0){const enemyBleed=enemyBleed069(state,actor),chance=Math.min(80,enemyBleed)/100,continued=draw()<chance;events.push({type:'flurryContinuation',unitId:f.actorId,targetId:f.targetId,afterHit:f.hit,enemyBleed,chance,continued});stopped=!continued;}
      if(stopped){if(f.hit&&actor&&!f.options.skillId)delete actor.mana096;if(f.reaction==='counter'&&active(state)&&actor&&actor.hp>0&&actor.side===f.side&&hasPassive(actor,'rage')){actor.rageAttackBonus=fixedAttack(actor,'rage')+BALANCE_RULES.rageAttack;actor.rageBonus=(actor.rageBonus||0)+1;events.push({type:'rage',unitId:actor.id,stacks:actor.rageBonus});append(state,characterInfo(actor).name+'の憤怒：ATK＋'+fixedAttack(actor,'rage')+'。');}if(f.followUp&&f.hit>0&&active(state))for(const strategist of state.units.filter(p=>p.hp>0&&p.side===f.side&&hasPassive(p,'strategist'))){strategist.strategistAttackBonus=Math.min(legacy095?Infinity:5,(strategist.strategistAttackBonus||0)+1);events.push({type:'strategist',unitId:strategist.id,bonus:strategist.strategistAttackBonus});}pending.pop();continue;}
      if(f.followUp&&!f.options.supportNumber){const combo=f.options.supportCombo;const number=++combo.count;f.options={...f.options,supportNumber:number,supportPercent:100*PASSIVES.supportAttack.damageMultiplier+PASSIVES.supportAttack.comboStepPercent*(number-1)+(combo.bonus||0)+(combo.phone072||0)};combo.phone072=hasPassive(actor,'telephoneGame')?50:0;}
      f.hit++;
      const start073=events.length;
      const reply=resolveStrike(state,f.actorId,f.targetId,f.followUp,events,draw,evadeDraw,f.reaction,f.hit>1&&f.options.nextHitRaw072!=null?f.options.nextHitRaw072:f.rawDamage,f.damageMultiplier,f.suppressMirror,{...f.options,firstHit:f.hit===1,ambush:f.ambush===true,...(f.followUp?{supportFirstHit:f.hit===1}:{})});
      const splash=f.options.splash073;if(splash&&!splash.used&&events.slice(start073).some(e=>e.type==='attack'&&e.unitId===f.actorId&&!e.counter&&!e.followUp&&e.targetId===splash.originalId&&e.hpBefore>e.hpAfter)){splash.used=true;const rear=state.units.find(q=>q.hp>0&&q.side!==f.side&&q.x===splash.x&&q.y===splash.y);if(rear&&actor&&actor.hp>0&&actor.side===f.side)pending.push(frame(f.actorId,rear.id,1,{rawDamage:combatInfo(state,actor.id).atk*.75||Number.MIN_VALUE,options:{skillId:'splashFire073',committedRange:10,noFlurry072:true}}));}
      const replies=Array.isArray(reply)?reply:reply?[reply]:[];
      for(let i=replies.length-1;i>=0;i--){const r=replies[i];pending.push(frame(r.actorId,r.targetId,normalHitCount(state,r.actorId,r.reaction),{reaction:r.reaction,damageMultiplier:r.damageMultiplier??1,reactionRange:r.reactionRange}));}
    }
  }
  function resolveAttack(state,actorId,targetId,events,draw,evadeDraw,ambush=false) {
    const actor=find(state,actorId),actorSide=actor.side,targetSide087=find(state,targetId).side,startCharmed087=effectStacks(actor,'charm')>0,diagnosis072=hasPassive(actor,'deathDiagnosis')&&find(state,targetId).hp*2<=find(state,targetId).maxHp,borrowed072=borrowedATK072(state,actor),mainWasMax071=gauge(actor)===5,reverseScale073=actor.reverseScale073?.side===actor.side,hunting073=isolated073(state,actor,find(state,targetId)),splash073=hasPassive(actor,'splashFire')&&distance(actor,find(state,targetId))===1?{used:false,originalId:targetId,x:2*find(state,targetId).x-actor.x,y:2*find(state,targetId).y-actor.y}:null,composure069=hasPassive(actor,'composure')&&mainWasMax071;addGauge(actor);
    delete actor.reverseScale073;
    const chance=effectStacks(actor,'charm')/10;
    if(chance>0&&(chance>=1||draw()<chance)){
      delete actor.studyAhead072;
      const sourceId=actor.charm.sourceId,damage=Math.max(1,Math.floor(combatInfo(state,actorId).atk)),side=actor.side,count=hasPassive(actor,'dualWield')?2:1;
      for(let i=0;i<count&&active(state)&&find(state,actorId)&&actor.hp>0&&actor.side===side;i++)statusDamage(state,actor,damage,'charm',sourceId,events,draw);
      delete actor.mana096;
      if(active(state))for(const q of state.units.filter(q=>q.hp>0&&q.side!==side&&hasPassive(q,'dreamEater')).sort(byId))addGauge(q,2);
      return;
    }
    const prior=actor.normalTarget069,normalBonus069=(prior?.side===actor.side?(prior.targetId===targetId&&hasPassive(actor,'devotion')?2:prior.targetId!==targetId&&hasPassive(actor,'changeable')?1.5:1):1)*(affected(state,actor.id,'fullCheer')?2:1)*(hasPassive(actor,'tyrant')?2:1)*(hasPassive(actor,'giantSlayer')&&find(state,targetId).hp>=Math.max(...state.units.filter(p=>p.hp>0&&p.side!==actorSide).map(p=>p.hp))?1.5:1);actor.normalTarget069={side:actor.side,targetId};clearOnceEffect069(state,actor.id,'fullCheer');
    const firstStrike=hasPassive(actor,'firstStrike')&&!actor.battleOnce068?.firstStrike;if(firstStrike){actor.battleOnce068||={};actor.battleOnce068.firstStrike=true;}
    const normalOptions072={withhold096:hasPassive(actor,'withhold'),reverseScale073,hunting073,splash073,firstStrike,normalAttack:true,timeStealGate:{used:false},normalBonus069,composure069,diagnosis072,capriciousGate069:{used:false}},normalStart072=events.length;
    resolveHits(state,actorId,targetId,false,events,draw,evadeDraw,normalHitCount(state,actorId),null,borrowed072,1,false,ambush,normalOptions072);
    if(active(state)&&find(state,actorId)&&actor.hp>0&&actor.side===actorSide&&find(state,targetId)&&hasPassive(actor,'makeupExam')&&events.slice(normalStart072).some(e=>e.type==='attack'&&e.unitId===actorId&&!e.followUp&&!e.counter&&e.dodged))resolveHits(state,actorId,targetId,false,events,draw,evadeDraw,1,null,borrowed072,1,false,ambush,{...normalOptions072,noFlurry072:true});
    delete actor.studyAhead072;
    afterNormal087(state,actor,actorSide,targetId,targetSide087,startCharmed087,events,draw,evadeDraw,normalStart072);
    if(!active(state)||!find(state,targetId)||hasPassive(actor,'tyrant'))return;
    resolveSupport069(state,actorId,targetId,events,draw,evadeDraw,0,true,actorSide,mainWasMax071);
  }
  // Use the skill's target shape, never the number of enemies actually struck.
  // Deep Pressure targets a unit by ID but attacks a cross around that unit.
  function ultimateSupportTarget(state,actor,info,action){
    if(legacy095||!info.hits||!info.range||info.area||info.centerRange||info.waterCross088||
       info.allEnemies||info.pairEnemies||info.pairAllies||info.id==='allTogether'||hasPassive(actor,'tyrant'))return null;
    const target=find(state,action.targetId);
    return target&&target.side!==actor.side?target.id:null;
  }
  function canWait(state,id=null){return ['player','enemy'].includes(state.phase)&&(!id||state.units.some(u=>u.id===id&&u.side===state.phase&&u.hp>0));}
  function act(state, action, draw = Math.random, evadeDraw = draw) {
    const preview=arguments[4]===true;
    const events = [];
    const invalid = error => ({ ok: false, error, events });
    if (!active(state)) return invalid('この戦闘は終了しているよ。');
    if (!action || !['move','ambush','attack','wait','deploy','ultimate'].includes(action.type)) return invalid('行動を選んでね。');
    let actor = action.unitId ? find(state, action.unitId) : null;
    if (!['wait', 'deploy'].includes(action.type) && (!actor || actor.side !== state.phase || actor.hp <= 0)) return invalid('今の陣営の駒を選んでね。');
    if (action.type === 'wait' && !canWait(state,action.unitId)) return invalid('今の陣営の駒を選んでね。');

    const actingSide=state.phase,origin087=actor?{x:actor.x,y:actor.y}:null;
    const sideName = state.phase === 'player' ? '味方' : '敵';
    if(action.type==='ultimate') {
      const info=skillInfo(state,actor.id)[action.type];
      if(!info?.usable)return invalid(info?.reason||'この技は未設定だよ。');
      if(info.centerRange&&!legalSkillCenters(state,actor,info).some(p=>p.x===action.x&&p.y===action.y))return invalid('合法な敵を含む中心マスを選んでね。');
      if(info.range&&!info.pairEnemies&&!skillTargets(state,actor.id,action.type).some(p=>p.id===action.targetId))return invalid('技の射程内の対象を選んでね。');
      if(info.area&&!skillTargets(state,actor.id,action.type).length)return invalid('効果範囲内に対象がいないよ。');
      if(info.pairAllies||info.pairEnemies){const ids=action.targetIds,pool=legalSkillTargets(state,actor,info);if(!Array.isArray(ids)||ids.length!==2||ids[0]===ids[1]||!ids.every(id=>pool.some(p=>p.id===id)))return invalid('別個体の合法な交換対象2体を選んでね。');}
      if(info.gaugeSwap087){const [a,b]=action.targetIds.map(id=>find(state,id));if(a.side!==actor.side||b.side===actor.side||gauge(a)===gauge(b))return invalid('味方→敵の順に、ゲージが異なる2体を選んでね。');}
      if(info.rescue&&!skillLandings(state,actor.id,action.targetId).some(c=>c.x===action.x&&c.y===action.y))return invalid('味方と隣接する空き移動先を選んでね。');
      const supportTarget=ultimateSupportTarget(state,actor,info,action);
      const heat073=info.hits&&actor.heatStorage073?.side===actor.side;if(heat073){delete actor.heatStorage073;state.skillHeat073={actorId:actor.id};}
      const firstBorrow087=hasPassive(actor,'advanceBorrowing')&&!actor.borrowUsed087;if(firstBorrow087)actor.borrowUsed087=true;
      actor.ultimateGauge=0;
      if(hasPassive(actor,'bottleKeep')){const stored=Math.min(3,Math.max(0,Math.floor(actor.bottleGauge071||0)));actor.bottleGauge071=0;addGauge(actor,stored);}
      const consumedMirror096=buffStacks(actor);
      if(info.effect==='release'){actor.buffs ||= {};actor.buffs.meikyoShisui=0;}
      events.push({type:'skill',unitId:actor.id,skillId:info.id,name:info.name});
      append(state,`${sideName}の${characterInfo(actor).name}が《${info.name}》を発動。`);
      if(info.id!=='cheers'&&!info.gaugeSwap087)for(const p of state.units.filter(p=>p.hp>0&&p.side===actor.side&&p.id!==actor.id&&hasPassive(p,'recollection')))addGauge(p);
      if(['bloodBlossom','crimsonMist','bloodMirror'].includes(info.id))state.bloodHeal069={unitId:actor.id,side:actor.side,skillId:info.id};
      if(info.effect==='whiteWingOath'){
        addEffect069(state,actor,'protectiveCharm',find(state,action.targetId));
      }else if(info.effect==='lamplightPrayer'){
        const amount=combatInfo(state,actor.id).atk*3;
        for(const q of legalSkillTargets(state,actor,info))heal(state,q,amount,events,info.id,actor);
      }else if(info.effect==='mendShell'){
        heal(state,actor,actor.maxHp*35/100,events,info.id,actor);
      }else if(info.effect==='heal096'||info.effect==='mermaidHeal'){
        const target=info.range?find(state,action.targetId):legalSkillTargets(state,actor,info)[0];
        heal(state,target,combatInfo(state,actor.id).atk*(info.healPercent||600)/100,events,info.id,actor);
        if(info.id==='encore099')addGauge(target);
      }else if(!legacy095&&info.id==='lifeTide'){
        const amount=combatInfo(state,actor.id).atk;
        for(const q of state.units.filter(p=>p.hp>0&&p.side===actor.side)){
          delete q.poison;delete q.bleed;delete q.charm;heal(state,q,amount,events,info.id);
        }
      }else if(info.modern088)executeSkill088(state,actor,info,action,events,draw,evadeDraw);
      else if(info.modern087)executeSkill087(state,actor,info,action,events,draw,evadeDraw);
      else if(info.modern075)executeSkill075(state,actor,info,action,events,draw,evadeDraw);
      else if(info.modern073)executeSkill073(state,actor,info,action,events,draw,evadeDraw);
      else if(info.modern072)executeSkill072(state,actor,info,action,events,draw,evadeDraw);
      else if(info.modern071)executeSkill071(state,actor,info,action,events,draw,evadeDraw);
      else if(info.modern069)executeSkill069(state,actor,info,action,events,draw,evadeDraw);
      else if(info.modern068)executeSkill068(state,actor,info,action,events,draw,evadeDraw);
      else if(info.effect==='imperialOrder'){
        for(const target of legalSkillTargets(state,actor,info))target.imperialOrderStacks=Math.min(legacy095?Infinity:3,(target.imperialOrderStacks||0)+1);
      }else if(info.effect==='boardControl'){
        const [a,b]=action.targetIds.map(id=>find(state,id)),fromA={x:a.x,y:a.y},fromB={x:b.x,y:b.y};
        a.x=fromB.x;a.y=fromB.y;b.x=fromA.x;b.y=fromA.y;
        for(const target of [a,b])target.boardControlWard={side:target.side,expiresSide:opposite(target.side),expiresAt:completedTurns(state,opposite(target.side))+1};
        if(a.id===actor.id||b.id===actor.id)if(hasPassive(actor,'emperor'))actor.emperorMovedTurn=state.turn;
        events.push({type:'displace',moves:[{unitId:a.id,from:fromA,to:fromB},{unitId:b.id,from:fromB,to:fromA}]});
      }else if(info.effect==='divineBlessing'){
        const target=find(state,action.targetId);target.divineBlessingStacks=(target.divineBlessingStacks||0)+1;
        events.push({type:'blessing',unitId:actor.id,targetId:target.id,stacks:target.divineBlessingStacks});
        append(state,`${characterInfo(target).name}のATK強化＋${target.divineBlessingStacks*20}%（戦闘中）。`);
      }else if(info.effect==='charmSong'){
        for(const target of legalSkillTargets(state,actor,info))addCharm(state,target,actor,2);
      }else if(info.effect==='ancestralRite'){
        const raw=combatInfo(state,actor.id).atk;resolveHits(state,actor.id,action.targetId,false,events,draw,evadeDraw,1,null,raw||Number.MIN_VALUE,1,false,false,{skillId:info.id,ancestralRite0842:true});
      }else if(info.effect==='bloodMirror'){
        for(const target of legalSkillTargets(state,actor,info))addBleed(state,target,actor,2);
        addTactical(state,actor,'bloodMirror',null,info.opposingTurns);
      }else if(info.effect==='maternalBlessing'){
        for(const recipient of legalSkillTargets(state,actor,info))addTactical(state,actor,info.effect,recipient);
        append(state,!legacy095?'味方全員へ、敵軍3ターンの母神の加護。':'発動時の味方反撃持ちへ、敵軍完了3ターンの母神の加護。');
      }else if(['globalStrike','frost','lineStrike'].includes(info.effect)){
        const side=actor.side,center=info.lineRange?{x:action.x,y:action.y}:null,eventStart=events.length,ids=legalSkillTargets(state,actor,info,center).map(p=>p.id),fixedATK=combatInfo(state,actor.id).atk,damage=Math.max(1,Math.floor(fixedATK*(info.damageMultiplier??1)));
        for(const id of ids){if(!active(state)||!find(state,actor.id)||actor.hp<=0||actor.side!==side)break;if(!legalSkillTargets(state,actor,info,center).some(p=>p.id===id))continue;
          const percent=info.randomDamage?(preview?150:Math.min(300,Math.max(0,Math.floor(draw()*301)))):null,hitDamage=percent===null?damage:percent===0?0:Math.max(1,Math.floor(fixedATK*percent/100));
          resolveHits(state,actor.id,id,false,events,draw,evadeDraw,1,null,hitDamage,1,false,false,{skillId:info.id,center,poisonStacks:info.poisonStacks||0,...(info.effect==='frost'?{immobilizeTurns:2}:{})});
        }
        if(info.attentionPerKill&&active(state)&&find(state,actor.id)&&actor.hp>0&&actor.side===side){const killed=new Set(events.slice(eventStart).filter(e=>e.type==='attack'&&e.unitId===actor.id&&!e.counter&&!e.followUp&&e.hpAfter===0&&e.hpBefore>0).map(e=>e.targetId));if(killed.size)addAttention(actor,killed.size);}
      }else if(info.effect==='thunder'){
        const side=actor.side,center={x:action.x,y:action.y},ids=centerTargets(state,actor,info,center).map(p=>p.id),fixedDamage=['roaringRiff','crimsonMist'].includes(info.id)?Math.max(1,Math.floor(combatInfo(state,actor.id).atk*info.damageMultiplier)):null;
        for(const id of ids){if(!active(state)||!find(state,actor.id)||actor.hp<=0||actor.side!==side)break;if(centerTargets(state,actor,info,center).some(p=>p.id===id))resolveHits(state,actor.id,id,false,events,draw,evadeDraw,1,null,fixedDamage,info.damageMultiplier,false,false,{skillId:info.id,center,bleedStacks:info.bleedStacks||0});}
      }else if(info.effect==='release'){
        const side=actor.side,ids=legalSkillTargets(state,actor,info).map(p=>p.id);
        for(const id of ids){const target=find(state,id);if(!active(state)||!find(state,actor.id)||actor.hp<=0||actor.side!==side)break;if(target&&target.hp>0&&target.side!==side&&distance(actor,target)<=2&&legalSkillTargets(state,actor,info).some(p=>p.id===id))resolveHits(state,actor.id,id,false,events,draw,evadeDraw,1,null,null,legacy095?3:(200+30*consumedMirror096)/100,true,false,{skillId:info.id});}
      } else if(info.effect==='merge')mergeInto(state,actor,find(state,action.targetId),events);
      else if(info.effect==='swap') {
        const target=find(state,action.targetId),from={x:actor.x,y:actor.y},to={x:target.x,y:target.y};
        actor.x=to.x;actor.y=to.y;target.x=from.x;target.y=from.y;if(hasPassive(actor,'emperor'))actor.emperorMovedTurn=state.turn;
        events.push({type:'displace',moves:[{unitId:actor.id,from,to},{unitId:target.id,from:to,to:from}]});
        append(state,`${characterInfo(actor).name}と${characterInfo(target).name}の位置を交換。`);
      } else if(info.opposingTurns) {
        const recipients=info.area?skillTargets(state,actor.id,action.type):info.range?[find(state,action.targetId)]:[null];
        // Uses were just consumed; area membership is based on the committed cast position.
        const affectedUnits=info.area?state.units.filter(p=>p.side!==actor.side&&p.hp>0&&distance(actor,p)<=info.area):recipients;
        for(const target of affectedUnits)addTactical(state,actor,info.effect,target);
        append(state,`《${info.name}》は敵軍3ターン終了まで${info.area?`（${affectedUnits.length}体）`:''}。`);
      } else if(info.hits&&info.range) {
        const fromIndex=events.length,target=find(state,action.targetId),dx=target.x-actor.x,dy=target.y-actor.y;
        const multiplier=aimedMultiplier105(info,actor,target);
        resolveHits(state,actor.id,action.targetId,false,events,draw,evadeDraw,info.hits,null,info.effect==='missingHp'?actor.maxHp-actor.hp:['ironCleave','psychokinesis','lightningFlash'].includes(info.id)?Math.max(1,Math.floor(combatInfo(state,actor.id).atk*info.damageMultiplier)):null,multiplier,false,false,{skillId:info.id,poisonStacks:info.poisonStacks||0,bleedStacks:info.bleedStacks||0,...(info.instantKillChance?{instantKillChance:info.instantKillChance}:{})});
        if(info.effect==='mistStrike'&&active(state)&&find(state,actor.id)&&actor.hp>0&&actor.side===actingSide)actor.mistVeil={side:actor.side,expiresSide:opposite(actor.side),expiresAt:completedTurns(state,opposite(actor.side))+1};
        if(info.effect==='push'&&!hasPassive(target,'steadfast')&&active(state)&&find(state,target.id)&&target.hp>0&&target.side!==actor.side&&events.slice(fromIndex).some(e=>e.type==='attack'&&e.targetId===target.id&&e.originalTargetId===target.id&&e.hpBefore>e.hpAfter)) {
          const from={x:target.x,y:target.y};
          const pushX=info.pushToEdge?(Math.abs(dx)>=Math.abs(dy)?Math.sign(dx):0):dx,pushY=info.pushToEdge?(Math.abs(dx)<Math.abs(dy)?Math.sign(dy):0):dy;
          for(let i=0;i<(info.pushToEdge?WIDTH+HEIGHT:2);i++){const x=target.x+pushX,y=target.y+pushY;if(!inside(x,y)||state.units.some(p=>p.hp>0&&p.x===x&&p.y===y))break;target.x=x;target.y=y;}
          if(target.x!==from.x||target.y!==from.y){events.push({type:'displace',moves:[{unitId:target.id,from,to:{x:target.x,y:target.y}}]});append(state,`${characterInfo(target).name}を${distance(from,target)}マス押し出した。`);}
        }
      }
      if(info.gaugeSwap087)for(const q of state.units.filter(q=>q.hp>0&&q.side===actingSide&&q.id!==actor.id&&hasPassive(q,'recollection')))addGauge(q);
      delete state.skillHeat073;afterSkill073(state,actor,actingSide);
      finishBloodHeal069(state,events);delete state.bloodHeal069;
      if(!legacy095&&info.hits)delete actor.mana096;
      if(info.id==='cheers')for(const p of state.units.filter(p=>p.hp>0&&p.side===actingSide&&p.id!==actor.id&&hasPassive(p,'recollection')))addGauge(p);
      if(actor.hp>0&&actor.side===actingSide&&find(state,actor.id)&&hasPassive(actor,'frugal'))addGauge(actor);
      afterSkill087(state,actor,actingSide,firstBorrow087);
      // A miss or a fully blocked hit still counts. Do not carry skill or normal-only
      // bonuses into the shared support queue. Its checks stop on removal/side change.
      if(supportTarget&&active(state)&&events.some(e=>e.type==='attack'&&e.unitId===actor.id&&
        !e.counter&&!e.followUp&&e.originalTargetId===supportTarget)){
        resolveSupport069(state,actor.id,supportTarget,events,draw,evadeDraw,0,false,actingSide,false,info.id);
      }
    } else if (action.type === 'deploy') {
      const reason=deploymentBlockReason(state,handFor(state,state.phase).find(p=>p.id===action.unitId));if(reason)return invalid(reason);
      if (!inside(action.x, action.y) || !deploymentSquares(state, action.unitId).some(square => square.x === action.x && square.y === action.y)) return invalid('その手駒はそこへ再出撃できないよ。');
      const side = state.phase;
      const piece = handFor(state, side).find(other => other.id === action.unitId);
      state.hands[side] = state.hands[side].filter(other => other.id !== piece.id);
      const nurses072=state.units.some(p=>p.hp>0&&p.side===side&&hasPassive(p,'resuscitation'));
      delete piece.plunderCredited068;
      piece.side = side; piece.currentSide = side; piece.location = 'board'; piece.x = action.x; piece.y = action.y; if(piece.handKind!=='stock')piece.hp = piece.maxHp;
      state.units.push(piece);syncBattle(state,events);deployed072(state,piece,nurses072);
      events.push({ type: 'deploy', unitId: piece.id, unitType: piece.type, side, to: { x: piece.x, y: piece.y }, hpAfter: piece.hp });
      append(state, `${sideName}の${characterInfo(piece).name}が${piece.handKind==='stock'?'残HPを維持して':'HP全回復で'}再出撃。`);
    } else if (action.type === 'move'||action.type==='ambush') {
      const move = moves(state, actor.id).find(item => item.x === action.x && item.y === action.y);
      if (!move) return invalid('そこには移動できないよ。');
      if(action.type==='ambush'&&!ambushTargets(state,actor.id,action.x,action.y).some(p=>p.id===action.targetId))return invalid('移動先と攻撃する敵を選び直してね。');
      const from = { x: actor.x, y: actor.y };
      const history = state.history[actor.id] || [];
      history.push(from);
      state.history[actor.id] = history.slice(-6);
      actor.x = move.x;
      actor.y = move.y;
      moved068(state,actor,from);
      if(hasPassive(actor,'emperor'))actor.emperorMovedTurn=state.turn;
      events.push({ type: 'move', unitId: actor.id, from, to: { x: actor.x, y: actor.y }, path: move.path });
      append(state, `${sideName}の${characterInfo(actor).name}が移動。`);
      if(hasPassive(actor,'merge'))for(const partner of state.units.filter(p=>p.id!==actor.id&&p.side===actor.side&&p.type==='slime'&&distance(p,actor)===1).sort(byId))mergeInto(state,partner,actor,events);
      if(action.type==='ambush')resolveAttack(state,actor.id,action.targetId,events,draw,evadeDraw,true);
    } else if (action.type === 'attack') {
      if (!targets(state, actor.id).some(target => target.id === action.targetId)) return invalid('その駒には攻撃できないよ。');
      resolveAttack(state, actor.id, action.targetId, events, draw, evadeDraw);
    } else {
      if(actor&&hasPassive(actor,'snowWatch'))actor.mana096=(actor.mana096||0)+1;
      if(actor&&hasPassive(actor,'meditation'))addGauge(actor);
      if(actor&&hasPassive(actor,'studyAhead'))actor.studyAhead072={side:actor.side};
      if(actor&&hasPassive(actor,'heatStorage'))actor.heatStorage073={side:actor.side};
      events.push({ type: 'wait', side: state.phase, unitId: actor ? actor.id : null });
      append(state, `${sideName}${actor ? 'の' + characterInfo(actor).name : ''}は待機。`);
    }
    if(active(state))ambushers069(state,actor,actingSide,events,draw,evadeDraw);
    if(active(state)&&origin087)afterMove087(state,actor,actingSide,origin087);
    if(active(state))endStatusTurn(state,actingSide,events,draw);
    if(active(state))reaperTurnEnd(state,actingSide,events,draw,preview);
    const mainActor=action.unitId&&find(state,action.unitId);state.lastAction069={side:actingSide,unitId:mainActor&&mainActor.hp>0&&mainActor.side===actingSide?mainActor.id:null};
    if(active(state))syncBattle(state,events);
    rememberGauges(state);
    refreshProspects(state);
    state.lastLoss068={side:actingSide,losses:state.hpLoss068?.turn===state.turn?JSON.parse(JSON.stringify(state.hpLoss068.losses)):{}};
    state.totalActions++;
    state.completedTurns ||= {player:completedTurns(state,'player'),enemy:completedTurns(state,'enemy')};
    state.completedTurns[actingSide]++;
    if(state.terrain088)for(const [key,w]of Object.entries(state.terrain088))if(w.expiresAt<=completedTurns(state,w.side))delete state.terrain088[key];
    completedBattleTurn(state,actingSide,events);
    for(const p of allBattleUnits(state))if(p.borrowDebt087?.side===actingSide&&p.borrowDebt087.until<=completedTurns(state,actingSide))delete p.borrowDebt087;
    for(const p of allBattleUnits(state))if(p.charm?.side===actingSide&&p.charm.expiresAt<=completedTurns(state,actingSide))delete p.charm;
    state.tacticalEffects=active(state)?tacticalEffects(state):[];
    if (active(state)) {
      const nextSide=state.phase==='player'?'enemy':'player';
      beginSideTurn(state,nextSide,state.turn+1,events,draw);state.phase=nextSide;
      state.turn++;
      delete events.hitCounts073;resolveBreaths073(state,nextSide,events,draw,evadeDraw);
      resolveExtensions071(state,nextSide,events,draw,evadeDraw);
    }
    return { ok: true, events };
  }

  function predictAttack(state,actorId,targetId,kind='attack') {return predictAction(state,{type:kind,unitId:actorId,targetId});}
  function predictAction(state, action) {
    const simulated = JSON.parse(JSON.stringify(state));
    // Forecast assumes a hit for uncertain evasion; guaranteed evasion still applies. No live RNG is consumed.
    const result = act(simulated,action,()=>1,()=>1,true); // Uncertain evasion hits, 50% counter does not trigger; never consume live RNG.
    const damageById = {};
    for (const event of result.events) {
      if (!['attack','statusDamage'].includes(event.type)) continue;
      const loss = event.hpBefore - event.hpAfter;
      if (loss > 0) damageById[event.targetId] = (damageById[event.targetId] || 0) + loss;
    }
    const randomDamage=action.type==='ultimate'&&skillInfo(state,action.unitId).ultimate?.randomDamage===true||result.events.some(e=>e.type==='flurryContinuation'||e.type==='ancestralContinuation'||e.criticalChance075>0&&e.criticalChance075<1);
    const deaths = randomDamage?[]:result.events.filter(event => event.type === 'death');
    return {
      ...result, randomDamage, state: simulated, damageById, killedIds: deaths.map(event => event.unitId),
      kingKilledId: deaths.find(event => event.unitType === 'king')?.unitId || null,
      terminal: !active(simulated)
    };
  }

  // One opposing action, including all guards and follow-ups, on the candidate board.
  function forecastThreats(state, opponentSide) {
    const forecast = JSON.parse(JSON.stringify(state));
    if(forecast.phase!==opponentSide){forecast.phase=opponentSide;forecast.turn++;beginSideTurn(forecast,opponentSide,forecast.turn,[],()=>1);resolveBreaths073(forecast,opponentSide,[],()=>.99,()=>.99);resolveExtensions071(forecast,opponentSide,[],()=>.99,()=>.99);}
    const damage = new Map();
    for (const attacker of forecast.units.filter(piece => piece.side === opponentSide && piece.hp > 0).sort(byId)) {
      for (const target of targets(forecast, attacker.id)) {
        const predicted = predictAttack(forecast, attacker.id, target.id);
        for (const [id, loss] of Object.entries(predicted.damageById)) damage.set(id, Math.max(damage.get(id) || 0, loss));
      }
    }
    return damage;
  }

  function firingDistance(state, actor, position, opponents) {
    const occupied = new Set(state.units.filter(piece => piece.id !== actor.id).map(piece => `${piece.x},${piece.y}`));
    const queue = [{ x: position.x, y: position.y, steps: 0 }];
    const seen = new Set([`${position.x},${position.y}`]);
    for (let index = 0; index < queue.length; index++) {
      const current = queue[index];
      if (opponents.some(target => distance(current, target) <= characterInfo(actor).range)) return current.steps;
      for (const [dx, dy] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) {
        const x = current.x + dx, y = current.y + dy, key = `${x},${y}`;
        if (!inside(x, y) || (!hasPassive(actor,'flight')&&occupied.has(key)) || seen.has(key)) continue;
        seen.add(key);
        queue.push({ x, y, steps: current.steps + 1 });
      }
    }
    return WIDTH * HEIGHT;
  }

  function statusRisk(state,predicted){
    const self=predicted.events.filter(e=>e.type==='statusDamage'&&e.side===state.phase);
    return self.reduce((n,e)=>n+(e.hpBefore-e.hpAfter)*10+(e.hpAfter===0?(find(state,e.targetId)?.type==='king'?2000000:20000):0),0);
  }
  function aiAttackScore(state,predicted,kingId) {
    const loss=Object.values(predicted.damageById).reduce((sum,n)=>sum+n,0);
    return (predicted.kingKilledId===kingId?1000000:0)+predicted.killedIds.length*10000+Math.min(9000,loss*10+(predicted.damageById[kingId]||0)*40)-statusRisk(state,predicted);
  }
  function chooseBoardAI(state,skipKing=false) {
    if (state.phase !== 'enemy') return { type: 'wait' };
    const enemies = state.units.filter(piece => piece.side === 'enemy' && piece.hp > 0).sort(byId);
    const opponents = state.units.filter(piece => piece.side === 'player' && piece.hp > 0).sort(byId);
    const ownKing = enemies.find(piece => piece.type === 'king');
    const playerKing = opponents.find(piece => piece.type === 'king');
    let currentRisks;
    const risksNow = () => currentRisks || (currentRisks = forecastThreats(state, 'player'));
    const scoreAttack=predicted=>aiAttackScore(state,predicted,playerKing?.id);

    let bestAttack = null, attackScore = -Infinity;
    for (const actor of enemies.filter(p=>!skipKing||p.type!=='king')) {
      for (const target of targets(state, actor.id).sort(byId)) {
        const predicted = predictAttack(state, actor.id, target.id);
        let score = scoreAttack(predicted);
        if (actor.type === 'king' && !predicted.kingKilledId && (risksNow().get(actor.id) || 0) >= actor.hp) score -= 25;
        if (score > attackScore) {
          bestAttack = { type: 'attack', unitId: actor.id, targetId: target.id };
          attackScore = score;
        }
      }
    }
    if (bestAttack&&attackScore>=0) return bestAttack;

    const currentKingRisk = ownKing ? risksNow().get(ownKing.id) || 0 : 0;
    let bestMove = null, moveScore = -Infinity, progressMove = null, progressScore = -Infinity;
    for (const actor of enemies.filter(p=>!skipKing||p.type!=='king')) {
      const stats = characterInfo(actor);
      const currentThreat = risksNow().get(actor.id) || 0;
      const currentGap = firingDistance(state, actor, actor, opponents);
      for (const move of moves(state, actor.id)) {
        const simulated = { ...state, units: state.units.map(piece => piece.id === actor.id ? { ...piece, x: move.x, y: move.y } : piece) };
        const risks = forecastThreats(simulated, 'player');
        const threat = risks.get(actor.id) || 0;
        const kingRisk = ownKing ? risks.get(ownKing.id) || 0 : 0;
        const attackable = targets(simulated, actor.id);
        const gap = firingDistance(state, actor, move, opponents);
        const history = state.history[actor.id] || [];
        const recent = history.slice(-2).some(position => position.x === move.x && position.y === move.y);
        let futureDamage = 0, futureKill = false;
        for (const target of attackable) {
          const predicted = predictAttack(simulated, actor.id, target.id);
          futureDamage = Math.max(futureDamage, Object.values(predicted.damageById).reduce((sum, damage) => sum + damage, 0));
          futureKill = futureKill || predicted.killedIds.length > 0;
        }
        let score = (currentGap - gap) * 9 - gap * 2 + (attackable.length ? 24 : 0);
        score += futureKill ? 12 : attackable.length ? 2 : 0;
        score += Math.min(100,futureDamage * 0.2);
        score -= recent ? 22 : 0;
        score -= move.path.length * 0.15;
        score += playerKing ? (distance(actor, playerKing) - distance(move, playerKing)) * 0.3 : 0;
        if (actor.type === 'king') {
          score -= threat * 12;
          score += (currentThreat - threat) * 8;
          if (threat >= actor.hp) score -= 1000;
          score -= enemies.length > 1 ? 9 : 0;
        } else {
          score -= Math.max(0, threat - currentThreat) * 0.6;
          if (threat >= actor.hp) score -= 7;
        }
        if (ownKing && actor.id !== ownKing.id) {
          score -= Math.max(0, kingRisk - currentKingRisk) * 8;
          if (kingRisk >= ownKing.hp && currentKingRisk < ownKing.hp) score -= 1000;
        }
        const safeKing = !ownKing || kingRisk < ownKing.hp || currentKingRisk >= ownKing.hp;
        if (gap < currentGap && (actor.type !== 'king' || threat === 0) && safeKing && score > progressScore) {
          progressMove = { type: 'move', unitId: actor.id, x: move.x, y: move.y };
          progressScore = score;
        }
        if (score > moveScore) {
          bestMove = { type: 'move', unitId: actor.id, x: move.x, y: move.y };
          moveScore = score;
        }
      }
    }
    return bestMove && moveScore > 0 ? bestMove : progressMove || { type: 'wait' };
  }

  // Keep the existing board policy, and compare every legal redeployment with it.
  function chooseRegularAI(state,withScore=false,skipKing=false) {
    const finish=(action,value=0)=>withScore?{action,value}:action;
    const boardAction = chooseBoardAI(state,skipKing);
    if (state.phase !== 'enemy' || !handFor(state, 'enemy').length) return finish(boardAction);
    const deployable = handFor(state, 'enemy').filter(piece => deploymentSquares(state, piece.id).length).sort(byId);
    if (!deployable.length) return finish(boardAction);
    const ownKing = state.units.find(piece => piece.side === 'enemy' && piece.type === 'king');
    const playerKing = state.units.find(piece => piece.side === 'player' && piece.type === 'king');
    const attackValue = predicted => {
      if (predicted.kingKilledId === playerKing?.id) return 1000000;
      const captures = predicted.events.filter(event => event.type === 'capture');
      const capturedValue = captures.reduce((sum, event) => sum + 90 + Growth.coefficients[Growth.rank(event.unitType)] * 8, 0);
      const loss = Object.values(predicted.damageById).reduce((sum, damage) => sum + damage, 0);
      return predicted.killedIds.length*10000 + Math.min(9000,capturedValue + loss * 2 + (predicted.damageById[playerKing?.id] || 0) * 12)-statusRisk(state,predicted);
    };
    const futureOffense = candidate => {
      const next = { ...candidate, phase: 'enemy' };
      let value = 0;
      for (const actor of next.units.filter(piece => piece.side === 'enemy')) {
        for (const target of targets(next, actor.id)) value = Math.max(value, Math.min(1000, attackValue(predictAttack(next, actor.id, target.id))));
      }
      return value;
    };
    let bestAction = boardAction;
    let bestScore = boardAction.type === 'attack' ? attackValue(predictAttack(state, boardAction.unitId, boardAction.targetId)) : boardAction.type === 'move' ? 15 : 0;
    // An already available royal capture keeps its existing absolute priority.
    if (bestScore >= 1000000) return finish(boardAction);
    const currentKingRisk = ownKing ? forecastThreats(state, 'player').get(ownKing.id) || 0 : 0;
    const currentOffense = futureOffense(state);
    const currentAtk = new Map(state.units.filter(piece => piece.side === 'enemy').map(piece => [piece.id, combatInfo(state, piece.id).atk]));
    for (const piece of deployable) {
      for (const square of deploymentSquares(state, piece.id)) {
        const deployed = { ...piece, side: 'enemy', currentSide: 'enemy', location: 'board', x: square.x, y: square.y, hp: piece.maxHp };
        const candidate = { ...state, units: [...state.units, deployed], hands: { ...state.hands,
          enemy: state.hands.enemy.filter(other => other.id !== piece.id) } };
        const risks = forecastThreats(candidate, 'player');
        const kingRisk = ownKing ? risks.get(ownKing.id) || 0 : 0;
        const pieceRisk = risks.get(piece.id) || 0;
        let score = Growth.stats(piece).hp * 0.3 + Growth.stats(piece).atk * 3 + Growth.coefficients[Growth.rank(piece)];
        score += (futureOffense(candidate) - currentOffense) * 0.35;
        score += (currentKingRisk - kingRisk) * 200;
        score -= pieceRisk * 1.5;
        if (pieceRisk >= deployed.hp) score -= 70;
        if (ownKing && kingRisk >= ownKing.hp && currentKingRisk < ownKing.hp) score -= 1000;
        if (playerKing) score += Math.max(0, 4 - Math.max(0, distance(deployed, playerKing) - characterInfo(piece).range)) * 4;
        for (const ally of state.units.filter(other => other.side === 'enemy')) score += Math.max(0, combatInfo(candidate, ally.id).atk - currentAtk.get(ally.id)) * 3;
        if (ownKing && kingRisk >= ownKing.hp && currentKingRisk < ownKing.hp) continue;
        if (!ownKing || currentKingRisk < ownKing.hp) score=Math.min(9999,score);
        if (score > bestScore) {
          bestAction = { type: 'deploy', unitId: piece.id, x: square.x, y: square.y };
          bestScore = score;
        }
      }
    }
    return finish(bestAction,bestScore);
  }

  function chooseExistingAI(state,skipKing=false) {
    const royal=state.units.find(p=>p.type==='king'&&p.side==='enemy'),royalSkill=royal&&skillInfo(state,royal.id).ultimate;
    const regular=chooseRegularAI(state,true,skipKing),ordinary=regular.action;if(state.phase!=='enemy')return ordinary;
    const king=state.units.find(p=>p.side==='player'&&p.type==='king'),ownKing=state.units.find(p=>p.side==='enemy'&&p.type==='king');
    const score=p=>aiAttackScore(state,p,king?.id);
    let best=ordinary,value=ordinary.type==='attack'?score(predictAttack(state,ordinary.unitId,ordinary.targetId)):ordinary.type==='move'?5:ordinary.type==='deploy'?regular.value:0;
    if(value>=1000000)return best;
    if(ordinary.type==='deploy'&&ownKing&&(forecastThreats(state,'player').get(ownKing.id)||0)>=ownKing.hp)return ordinary;
    const opponents=state.units.filter(p=>p.side==='player'),danger=p=>opponents.reduce((n,e)=>n+(distance(e,p)<=characterInfo(e).range+characterInfo(e).move?battleStats(e).atk:0),0);
    let currentMoveKingRisk;
    const offer=(action,n,predicted=null)=>{
      n=Math.min(action.type==='ambush'||skillInfo(state,action.unitId).ultimate?.hits?1999999:9999,n);
      if(n<=value)return;
      if(action.type==='ambush'&&ownKing&&predicted?.kingKilledId!==king?.id){
        const nextKing=predicted?.state&&find(predicted.state,ownKing.id);
        if(!nextKing||nextKing.hp<=0)return;
        currentMoveKingRisk??=forecastThreats(state,'player').get(ownKing.id)||0;
        if(currentMoveKingRisk<ownKing.hp&&(forecastThreats(predicted.state,'player').get(ownKing.id)||0)>=nextKing.hp)return;
      }
      best=action;value=n;
    };
    for(const piece of state.units.filter(p=>p.side==='enemy'&&(!skipKing||p.type!=='king')).sort(byId)){
      if(canWait(state,piece.id)&&hasPassive(piece,'meditation')&&gauge(piece)<5&&!targets(state,piece.id).length&&danger(piece)<piece.hp)offer({type:'wait',unitId:piece.id},6+gauge(piece)*2);
      for(const move of moves(state,piece.id))for(const target of targetsAfterLegalMove(state,piece.id,move.x,move.y)){const action={type:'ambush',unitId:piece.id,x:move.x,y:move.y,targetId:target.id},predicted=predictAction(state,action);if(predicted.ok)offer(action,score(predicted),predicted);}
      if(hasPassive(piece,'merge')&&value<50)for(const move of moves(state,piece.id)){const absorbed=state.units.filter(p=>p.side===piece.side&&p.id!==piece.id&&p.type==='slime'&&distance(move,p)===1);if(absorbed.length)offer({type:'move',unitId:piece.id,x:move.x,y:move.y},absorbed.reduce((n,p)=>n+p.hp+battleStats(p).atk,0));}
      const info=skillInfo(state,piece.id).ultimate;if(!info?.usable)continue;
      const candidates=info.rescue?legalSkillTargets(state,piece,info).flatMap(t=>skillLandings(state,piece.id,t.id).map(c=>({...t,landing:c}))):(info.pairAllies||info.pairEnemies)?skillPairs(state,piece.id):info.centerRange?skillCenters(state,piece.id):info.range?skillTargets(state,piece.id):[null];
      for(const target of candidates){const action={type:'ultimate',unitId:piece.id,...(info.rescue?{targetId:target.id,...target.landing}:(info.pairAllies||info.pairEnemies)?{targetIds:target.map(p=>p.id)}:info.centerRange?{x:target.x,y:target.y}:target?{targetId:target.id}:{})};
        if(info.effect==='whiteWingOath'){offer(action,12+danger(target)*(target.type==='king'?4:2));continue;}
        if(!legacy095&&['heal096','mermaidHeal','lifeTide','lamplightPrayer','mendShell'].includes(info.effect)){
          const result=predictAction(state,action);
          const cleanse=info.id==='lifeTide'?state.units.filter(p=>p.side===piece.side).reduce((n,p)=>n+['poison','bleed','charm'].filter(k=>effectStacks(p,k)).length,0):0;
          const healed=result.events.filter(e=>e.type==='heal'&&e.kind===info.id).reduce((n,e)=>n+e.amount,0);
          const refill=info.id==='encore099'&&gauge(target)<5?8:0;
          if(healed||cleanse||refill)offer(action,healed*3+cleanse*15+refill);continue;
        }
        if(info.modern088){const n=info.hits?score(predictAction(state,action)):info.column088?Array.from({length:HEIGHT},(_,y)=>({x:target.x,y})).reduce((n,c)=>n+(waterAt088(state,c.x,c.y)?.side!==piece.side?7:0)+state.units.filter(q=>q.side===piece.side&&q.x===c.x&&q.y===c.y).reduce((a,q)=>a+['poison','bleed','charm'].filter(k=>effectStacks(q,k)>0).length*15,0),0):Math.max(0,danger(target)-danger(target.landing))*3+8;offer(action,n);continue;}
        if(info.modern087){const prediction=predictAction(state,action);if(prediction.ok)offer(action,info.hits?score(prediction):info.gaugeSwap087?Math.max(0,gauge(target[1])-gauge(target[0]))*18:info.column087?legalSkillTargets(state,piece,info,target).length*15:info.pull087?18:info.id==='midnightKiss'?20:10);continue;}
        if(info.modern075){offer(action,info.id==='fateScale'?(affected(state,target.id,'fateScale')?0:20+combatInfo(state,piece.id).atk*5):score(predictAction(state,action)));continue;}
        if(info.modern073){if(info.id==='scorchingBreath'){const pool=skillTargets(state,piece.id,'ultimate',target);offer(action,pool.reduce((n,p)=>n+Math.min(p.hp,combatInfo(state,piece.id).atk*3.5)*3,0));}else if(info.hits)offer(action,score(predictAction(state,action)));else if(info.id==='resonance')offer(action,state.units.filter(q=>q.hp>0&&q.side===piece.side&&q.id!==piece.id&&characterInfo(q).species===characterInfo(target).species).reduce((n,q)=>n+Math.min(2,5-gauge(q))*12,0));else if(info.id==='homing')offer(action,15+Math.min(piece.hp,danger(target))*5);else if(info.id==='inhalation')offer(action,targets073(state,piece,info).length*15);else offer(action,targets073(state,piece,info).filter(q=>!affected(state,q.id,info.id)).length*10);continue;}
        if(info.modern072&&!info.hits){let utility=0;if(info.handRecall)utility=30+characterInfo(target).atk*5;else if(info.id==='belongingsCheck')utility=targets072(state,piece,info).reduce((n,p)=>n+Math.min(2,gauge(p))*14,0);else if(info.id==='batonPass')utility=(5-gauge(target))*12;else if(info.id==='schoolBroadcast')utility=targets072(state,piece,info).filter(p=>!affected(state,p.id,'schoolBroadcast')).length*10;else if(info.rotation)utility=12+targets072(state,piece,info).length*4;else if(info.hallway)utility=20+Math.abs(target.landing.x-playerKing.x)*3;offer(action,utility);continue;}
        if(info.modern071&&!info.hits){let utility=0;if(info.companionMove){const old={x:piece.x,y:piece.y};utility=10+Math.max(0,danger(target)-danger({...target,...old}))*3+Math.max(0,distance(piece,playerKing)-distance({...piece,...target.landing},playerKing))*4;}else if(info.pairEnemies){const [a,b]=target;utility=10+Math.max(0,distance(a,piece)-distance(b,piece))*(battleStats(a).atk+1);}else if(info.id==='houseNomination')utility=Math.max(0,10-effectStacks(target,'charm'))*4;else if(info.id==='champagneCall')utility=tacticalEffects(state).some(e=>e.kind==='champagneCall'&&e.sourceSide===piece.side&&e.expiresAt-completedTurns(state,piece.side)>1)?0:state.units.filter(p=>p.hp>0&&p.side===piece.side&&p.id!==piece.id&&hasPassive(p,'supportAttack')).length*12;offer(action,utility);continue;}
        if(info.modern069&&!info.hits){const prediction=predictAction(state,action),gain=Object.values(prediction.healingById||{}).reduce((n,x)=>n+x,0);let utility=info.id==='switcheroo'?Math.max(0,danger(target)-danger({...target,x:piece.x,y:piece.y}))*3:info.id==='fragranceSpread'?20:info.id==='cheers'?legalSkillTargets(state,piece,info).length*12:info.id==='shareGauge'?legalSkillTargets(state,piece,info).length*8:info.id==='fullCheer'?battleStats(target).atk*5:info.id==='protectiveCharm'?Math.min(target.hp,danger(target))*3:info.id==='flowerHaze'?legalSkillTargets(state,piece,info).reduce((n,p)=>n+Math.min(p.hp,danger(p)),0):15;offer(action,utility+gain*2);continue;}
        if(info.modern068&&!info.hits){let utility=0;if(info.rescue)utility=Math.max(0,danger(target)-danger({...target,...target.landing}))*4;else if(info.id==='rewindTime')utility=previousLoss068(state,piece.side,target)*2+(cleanable068(state,target)?15:0);else if(info.id==='purify')utility=cleanable068(state,target)?20:0;else if(info.id==='refreshment')utility=(5-gauge(target))*8;else if(info.id==='tailwind')utility=legalSkillTargets(state,piece,info).filter(p=>!affected(state,p.id,'tailwind')).length*5;else utility=info.area?legalSkillTargets(state,piece,info).filter(p=>!affected(state,p.id,info.effect)).length*10:affected(state,target.id,info.id==='sandsOfStasis'?'timeStop':info.effect)?0:15+gauge(target)*5;offer(action,utility);continue;}
        if(info.pairAllies){const [a,b]=target,risk=target.reduce((n,p)=>n+Math.min(p.hp,danger(p))*(p.type==='king'?5:2),0),improvement=Math.max(0,danger(a)-danger({...a,x:b.x,y:b.y}))+Math.max(0,danger(b)-danger({...b,x:a.x,y:a.y}));offer(action,risk+improvement*3);continue;}
        if(info.effect==='imperialOrder'){const allies=legalSkillTargets(state,piece,info);offer(action,allies.reduce((n,p)=>n+4+battleStats(p).atk*.8,0));continue;}
        if(info.effect==='divineBlessing'){const gain=Math.floor(battleStats(target).atk*(100+(target.divineBlessingStacks||0)*20+20)/100)-Math.floor(battleStats(target).atk*(100+(target.divineBlessingStacks||0)*20)/100);offer(action,8+gain*12+targets(state,target.id).length*8);continue;}
        if(info.hits){const p=predictAction(state,action),friendlyLoss=info.effect==='ancestralRite'?Object.entries(p.damageById).filter(([id])=>find(state,id)?.side===piece.side).reduce((n,[,loss])=>n+loss,0):0,friendlyDeaths=info.effect==='ancestralRite'?p.events.filter(e=>e.type==='death'&&e.side===piece.side).length:0;offer(action,score(p)-friendlyLoss*20-friendlyDeaths*10000+(info.effect==='push'&&p.events.some(e=>e.type==='displace')?18:0));continue;}
        const allies=state.units.filter(p=>p.side==='enemy'&&p.id!==piece.id);
        if(info.effect==='charmSong')offer(action,legalSkillTargets(state,piece,info).reduce((n,p)=>n+Math.min(2,10-effectStacks(p,'charm'))*12,0));
        if(info.effect==='ancestralRite')offer(action,score(predictAction(state,action)));
        if(info.effect==='bloodMirror'){const near=legalSkillTargets(state,piece,info),buff=affected(state,piece.id,'bloodMirror');offer(action,near.length*16+(!buff||buff.expiresAt-completedTurns(state,buff.expiresSide)<=1?Math.min(piece.hp,danger(piece))*3:0));}
        if(info.effect==='maternalBlessing'){const recipients=legalSkillTargets(state,piece,info).filter(p=>!affected(state,p.id,'maternalBlessing')||affected(state,p.id,'maternalBlessing').expiresAt-completedTurns(state,'player')<=1);offer(action,recipients.reduce((n,p)=>n+Math.min(p.hp,danger(p))*4,0));}
        if(info.effect==='counterStart'){const buff=affected(state,piece.id,'counterStart');if(!buff||buff.expiresAt-completedTurns(state,buff.expiresSide)<=1)offer(action,Math.min(piece.hp,danger(piece)+allies.reduce((n,p)=>n+danger(p)*(p.type==='king'?2:1),0))*4);}
        if(info.effect==='taunt'){const pool=legalSkillTargets(state,piece,info).filter(p=>{const e=affected(state,p.id,'taunt');return !e||e.sourceId!==piece.id||e.expiresAt-completedTurns(state,e.expiresSide)<=1;});offer(action,Math.min(piece.hp,pool.reduce((n,p)=>n+battleStats(p).atk,0))*3);}
        if(info.effect==='absoluteGuard')offer(action,Math.min(piece.hp,allies.reduce((n,p)=>n+danger(p)*(p.type==='king'?3:1),0))*3);
        if(info.effect==='fortress'){const effect=affected(state,piece.id,'fortress'),risk=forecastThreats(state,'player').get(piece.id)||0;if(risk>1&&(!effect||effect.expiresAt-completedTurns(state,effect.expiresSide)<=1))offer(action,Math.min(piece.hp,risk)*5);}
        if(info.effect==='unyieldingStance')offer(action,allies.filter(p=>distance(p,piece)<=2).reduce((n,p)=>n+danger(p)*(p.type==='king'?3:1),0)*3);
        if(info.effect==='escort')offer(action,Math.min(piece.hp,danger(target))*(target.type==='king'?9:4));
        if(info.effect==='immobilize')offer(action,(characterInfo(target).move>1?9:3)+(ownKing&&distance(target,ownKing)<=characterInfo(target).range+characterInfo(target).move?12:0));
        if(info.effect==='swap')offer(action,Math.max(0,danger(target)-danger({...target,x:piece.x,y:piece.y}))*(target.type==='king'?10:4));
        if(info.effect==='merge')offer(action,piece.hp+battleStats(piece).atk+(target.type==='king'?20:0));
      }
    }
    return best;
  }

  // VER.093: only the enemy KING's priorities change; all attacks use the common resolver.
  function* attackActions093(state,piece) {
    for(const target of targets(state,piece.id).sort(byId))yield {type:'attack',unitId:piece.id,targetId:target.id};
    for(const move of moves(state,piece.id))for(const target of targetsAfterLegalMove(state,piece.id,move.x,move.y).sort(byId))yield {type:'ambush',unitId:piece.id,x:move.x,y:move.y,targetId:target.id};
    const info=skillInfo(state,piece.id).ultimate;if(!info?.usable||!info.hits)return;
    const candidates=info.rescue?legalSkillTargets(state,piece,info).flatMap(t=>skillLandings(state,piece.id,t.id).map(c=>({...t,landing:c}))):(info.pairAllies||info.pairEnemies)?skillPairs(state,piece.id):info.centerRange?skillCenters(state,piece.id):info.range?skillTargets(state,piece.id):[null];
    for(const target of candidates)yield {type:'ultimate',unitId:piece.id,...(info.rescue?{targetId:target.id,...target.landing}:(info.pairAllies||info.pairEnemies)?{targetIds:target.map(p=>p.id)}:info.centerRange?{x:target.x,y:target.y}:target?{targetId:target.id}:{})};
  }
  function kingApproach093(state,royal) {
    const legal=moves(state,royal.id);if(!legal.length)return null;
    const copy=JSON.parse(JSON.stringify(state)),actor=find(copy,royal.id),occupied=new Set(copy.units.filter(p=>p.hp>0&&p.id!==actor.id).map(p=>`${p.x},${p.y}`)),passable=new Set(copy.units.filter(p=>p.hp>0&&p.side===actor.side&&hasPassive(p,'guide')).map(p=>`${p.x},${p.y}`)),flight=flies073(copy,actor),gaps=new Map(),queue=[];
    // Reverse BFS from legal firing cells respects fixed attention, taunt and occupancy.
    for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){const key=`${x},${y}`;if(occupied.has(key))continue;actor.x=x;actor.y=y;if(targets(copy,actor.id).length){gaps.set(key,0);queue.push({x,y});}}
    for(let i=0;i<queue.length;i++){const p=queue[i];for(const [dx,dy]of [[1,0],[0,1],[0,-1],[-1,0]]){const x=p.x+dx,y=p.y+dy,key=`${x},${y}`;if(!inside(x,y)||gaps.has(key)||!flight&&occupied.has(key)&&!passable.has(key))continue;gaps.set(key,gaps.get(`${p.x},${p.y}`)+1);queue.push({x,y});}}
    const current=gaps.get(`${royal.x},${royal.y}`)??WIDTH*HEIGHT,recent=(state.history[royal.id]||[]).slice(-2);let best=null,rank=null;
    for(const move of legal){const gap=gaps.get(`${move.x},${move.y}`)??WIDTH*HEIGHT;if(gap>=current)continue;const next=[gap,recent.some(p=>p.x===move.x&&p.y===move.y)?1:0,move.path.length];if(!rank||next.some((n,i)=>n<rank[i]&&next.slice(0,i).every((v,j)=>v===rank[j]))){rank=next;best={type:'move',unitId:royal.id,x:move.x,y:move.y};}}
    return best;
  }
  function chooseAI(state) {
    const royal=state.phase==='enemy'&&state.units.find(p=>p.side==='enemy'&&p.type==='king'&&p.hp>0);
    if(!royal)return chooseExistingAI(state);
    const players=new Set(state.units.filter(p=>p.side==='player').map(p=>p.id)),playerKing=state.units.find(p=>p.side==='player'&&p.type==='king');
    const outcome=action=>{const p=predictAction(state,action);if(!p.ok)return null;const damage=Object.entries(p.damageById).reduce((n,[id,v])=>n+(players.has(id)?v:0),0),kills=p.killedIds.filter(id=>players.has(id)),win=kills.includes(playerKing?.id);return {action,damage,win,rank:[win?4:kills.length?3:action.type==='ultimate'?2:1,kills.length,damage]};};
    const better=(a,b)=>!b||a.rank.some((n,i)=>n>b.rank[i]&&a.rank.slice(0,i).every((v,j)=>v===b.rank[j]));let best=null;
    for(const action of attackActions093(state,royal)){const p=outcome(action);if(p?.damage>0&&better(p,best))best=p;}
    if(best){
      // Preserve every other enemy piece's immediate winning attack, even while the KING is threatened.
      for(const piece of state.units.filter(p=>p.hp>0&&p.side==='enemy'&&p.id!==royal.id).sort(byId))for(const action of attackActions093(state,piece)){const p=outcome(action);if(p?.win&&better(p,best))best=p;}
      return best.action;
    }
    let ordinary=chooseExistingAI(state);
    if(ordinary.unitId===royal.id&&['attack','ambush','ultimate'].includes(ordinary.type)&&(ordinary.type!=='ultimate'||skillInfo(state,royal.id).ultimate?.hits)&&!(outcome(ordinary)?.damage>0))ordinary=chooseExistingAI(state,true);
    // Other pieces retain their existing choices. A KING move cannot retreat for safety alone.
    if(ordinary.unitId===royal.id||ordinary.type==='wait'){
      const approach=kingApproach093(state,royal);if(approach)return approach;
      if(ordinary.type==='move')return {type:'wait',unitId:royal.id};
    }
    return ordinary;
  }

  function setFormation(state, ids) {
    if (acquisitionPending(state)||!['victory', 'preparation'].includes(state.phase)) return { ok: false, error: '探索前か階層クリア後に編成できるよ。' };
    if(ensureExpedition(state).fixedIds&&!state.expeditionParty.ended)return {ok:false,error:'初期軍団は今回の探索中固定。新しい探索で編成できるよ。'};
    const error = formationError(state, ids,true);
    if (error) return { ok: false, error };
    state.formation = ids.slice();
    return { ok: true };
  }

  function nextFloorParty(state) {
    return (state.expeditionParty?.fixedIds||state.formation).filter(id=>id!==state.kingId&&
      state.roster.some(p=>p.id===id)&&!expeditionStatus(state,id).unavailable);
  }
  function konatsuChoices(state) {
    if(legacy095||state.phase!=='victory')return [];
    const ids=nextFloorParty(state).filter(id=>state.roster.find(p=>p.id===id)?.type==='goldfishGirl');
    return ids.length>1?ids:[];
  }
  function advance(state,recordRoyal=true,konatsuId=null) {
    if (acquisitionPending(state)||state.phase !== 'victory' || state.floor >= EXPLORATION_RULES.maxFloor) return { ok: false, error: '今は次の階層へ進めないよ。', events: [] };
    const party=ensureExpedition(state);
    // The expedition party is normally fixed. Only the player can resolve a pre-102 duplicate.
    const choices=konatsuChoices(state);
    if(choices.length&&!choices.includes(konatsuId))return {ok:false,error:'次の階に出撃する小夏を1体選んでください。',events:[]};
    const keep=id=>!choices.includes(id)||id===konatsuId;
    const ids=nextFloorParty(state).filter(keep);
    const error=formationError(state,ids);
    if(error)return {ok:false,error,events:[]};
    if(choices.length&&party.fixedIds)party.fixedIds=party.fixedIds.filter(keep);
    state.formation=ids;
    if (!state.battleFinalized) {
      captureExpeditionVitals(state);
      state.formation = state.formation.filter(id=>!expeditionStatus(state,id).unavailable);
    }
    state.floor++;
    return startBattle(state,recordRoyal);
  }
  return Object.freeze({ abilityValues, itemDebuffs:itemDebuffs089, bleedSchedule, endStatusPreview, completedTurns, konatsuChoices, attackMatchup, matchup096, awakeningAutoSelect, itemTargets:itemTargets089,itemPreview:itemPreview089,useItem:useItem089, waterAt:waterAt088,waterCells:waterCells088,waterRemaining:waterRemaining088,waterSkillPreview:waterSkillPreview088,migrateStarterRanks0861,migrateAwakening083, acknowledgeExpeditionResult, acquireExternal, deploymentBlockReason,canAmbush,normalRange069,migrateVampire069,canWait, beginAttentionPhase, initialChoicePending, initialCandidates, completeInitialChoice, migrateRoyalHP, migrateBalance, migrateDurableHP, syncBattle, certainEvasion, developmentUnit, ensureExpedition, stockOwned, stockWaiting, canDevelop, chooseAcquisitionDestination, markFloorResult, setDebugRandom, createCollection, createRun, restoreRun, migrateKings, formationLimit, enemyFormationSize, namedFormationError, namedDeploymentError, availableStarts, setStartFloor, returnHome, statusEffects, expeditionStatus, acquisitionPending, acquire, acknowledgeAcquisition, abandonAcquisition, captureChance, playerOwnedId, gauge, ambushTargets, predictAction, battleStats, buffStacks, evasionChance, skillInfo, skillTargets, skillCenters, skillArea, skillPairs, skillLandings, movementRange, damageImmune, encounterWeights, begin, startBattle, preparePlacement, placementSquares, placeUnit, autoPlacement, confirmPlacement, moves, targets, act, chooseAI, setFormation, advance, train, developmentAvailable, materialError, fusionPreview, fusionAutoSelect, fuseRank, awakeningPreview, awaken, distance, combatInfo, passivesFor, predictAttack, deploymentSquares, rewardPreview });
})();

return { legacy095,legacy099,roleLabels096, SPECIES_ORDER,speciesCompare,ENEMY_RANK_UNLOCKS, BALANCE_RULES, ROYAL_FORMS, characterKey, characterInfo, BOARD_SKIN, SHOWCASE_MEDIA, MASTER, CHARACTER_MEDIA, SKILL_VISUALS, SKILL_EFFECT_TYPES, SKILL_PRESENTATION, TACTICAL_EFFECTS, BUFFS, SKILLS, SKILL_LOADOUTS, ARMY_RULES, PASSIVES, PASSIVE_LOADOUTS, TRAIT_LOADOUTS, ENCOUNTER_RULES, EXPLORATION_RULES, ITEM_MASTER, Items, Economy, Library, Summoning, Shop, Growth, Awakening, RankFusion, Discovery, RoyalDiscovery, OwnedData, PlayerProgress, Acquisition, Engine };
}
globalThis.Sekasoko = createRules096();
