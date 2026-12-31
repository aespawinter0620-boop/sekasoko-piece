'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const crypto = require('node:crypto');
const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'engine.js'), 'utf8');
const context = vm.createContext({console, Math, setTimeout, clearTimeout});
vm.runInContext(source, context);
const {MASTER, ARMY_RULES, PASSIVES, PASSIVE_LOADOUTS, Engine: Core} = context.Sekasoko;
const armyCollection = require('./army_fixture.cjs');
const E = Object.freeze({...Core, advance:(s)=>{const r=Core.advance(s);if(r.ok)armyCollection.seedEnemies(s,MASTER,ARMY_RULES.enemySlots);return r;}, createRun: () => armyCollection.seedEnemies(Core.createRun(armyCollection()),MASTER,ARMY_RULES.enemySlots), act: (state,action) => {armyCollection.seedCaptures(state);return Core.act(state,action,()=>0,()=>1);}});
const tests = [];
// Existing recruitment scenarios explicitly send new companions to reserve.
function acknowledgeAcquisition(s){if(s.acquisition?.destination)Core.chooseAcquisitionDestination(s,'reserve');return Core.acknowledgeAcquisition(s);}
function test(name, fn) { tests.push([name, fn]); }
function unit(id, type, side, x, y, hp = MASTER[type].hp, meta = {}) {
  return {id, type, side, currentSide:side, originSide:side, rosterId:null, location:'board', x, y, hp, maxHp:MASTER[type].hp, ...meta};
}
function setup(units, phase = 'player') {
  const s = E.createRun(), assigned=new Set();
  s.units = units;
  for(const u of s.units) if(u.originSide==='player'&&u.type!=='king') {
    let owned=u.rosterId&&s.roster.find(r=>r.id===u.rosterId);
    if(!owned) owned=s.roster.find(r=>r.type===u.type&&!assigned.has(r.id));
    if(!owned) { owned={id:`owned-${u.id}`,type:u.type}; s.roster.push(owned); }
    u.rosterId=owned.id; assigned.add(owned.id);
  }
  s.phase=phase; s.hands={player:[],enemy:[]}; s.candidates=[];
  s.lastRewards=[]; s.lastRewardDetails=[]; s.lastReturns=[]; s.battleFinalized=false;
  return s;
}
function hand(s,id,type,side,meta={}) {
  const u=unit(id,type,side,null,null,0,{originSide:'enemy',location:'hand',...meta});
  s.hands[side].push(u); armyCollection.seedCaptures(s,true); return u;
}
function allPieces(s) { return [...s.units,...s.hands.player,...s.hands.enemy]; }
function assertInventory(s, expectedIds) {
  const pieces=allPieces(s);
  assert.equal(new Set(pieces.map(p=>p.id)).size,pieces.length,'one individual can occupy only one container');
  if(expectedIds) assert.deepEqual(pieces.map(p=>p.id).sort(),[...expectedIds].sort());
  assert.equal(new Set(s.units.map(p=>`${p.x},${p.y}`)).size,s.units.length);
  for(const side of ['player','enemy']) {
    assert.ok(s.units.length<=35);
    for(const p of s.hands[side]) {
      assert.equal(p.side,side); assert.equal(p.currentSide,side); assert.equal(p.location,'hand');
      assert.equal(p.x,null); assert.equal(p.y,null); assert.notEqual(p.type,'king');
    }
  }
  for(const p of s.units) {
    assert.equal(p.location,'board'); assert.equal(p.currentSide,p.side);
    assert.ok(p.x>=0&&p.x<7&&p.y>=0&&p.y<5&&p.hp>0&&p.hp<=p.maxHp);
  }
}
function action(s, a) { const r = E.act(s, a); assert.equal(r.ok, true, r.error); return r; }
function json(v) { return JSON.parse(JSON.stringify(v)); }

test('VER.096 approved roster and all legacy master characters match their approved values', () => {
  // #113: the prior 341 entries must remain exact for suspended expeditions.
  // Current data is pinned below after comparison with the seven adopted tables by number.
  const {MASTER}=context.createRules096(true);
  const expected = {...{"minaria":[96,5,2,3],"nereis":[84,6,2,3],"luluka":[72,4,4,2]},...{"youngTatsuya":[92,6,4,1],"luciana":[96,6,3,3],"rose":[88,5,3,2],"milly":[76,4,3,2]},...{"shellHatchling":[46,4,1,1],"copperScaleDrake":[78,3,2,1],"sailWingDragon":[70,3,2,2],"whistleDragon":[82,4,3,1],"cliffClawDragon":[88,5,2,1],"dragonGatekeeper":[112,4,2,1],"thunderHornWyvern":[82,5,3,2],"frostCrownDragon":[116,6,2,2],"meteoricIronDragon":[110,7,2,1],"crimsonAncientDragon":[146,9,2,2],"cloudWhelp":[48,2,3,2],"bellDragon":[60,3,2,3],"waterfallAzureDragon":[74,4,3,1],"millstoneDragon":[108,5,1,1],"whirlpoolDragon":[90,4,2,1],"oniMaskDragon":[84,6,3,1],"goldenRingDragon":[106,4,2,2],"sakuraDragonPrincess":[80,7,2,3],"sunWheelDragon":[92,7,2,3],"heavenDrumThunderDragon":[124,7,2,3],"glassWingDragon":[54,3,3,2],"magnetiteDragon":[88,3,2,1],"crystalTailDragon":[78,4,3,1],"starReadingDragonkin":[76,4,2,3],"moltedDragon":[98,4,2,1],"boringDragon":[94,6,1,3],"twinMirrorDragon":[80,4,2,1],"eclipseDragon":[78,5,3,2],"deepSeaLanternDragon":[96,6,2,2],"starDevourerDragon":[96,8,1,4]},springFlowerSeller:[44,2,3,2],seamstress:[40,3,2,2],clogCourier:[36,1,6,1],pastryGirl:[54,2,2,1],ferryGirl:[66,3,2,1],tavernGirl:[56,2,3,2],bellGirl:[74,3,2,2],glassGirl:[52,4,2,2],flagGirl:[62,3,3,2],cauldronCook:[90,4,1,1],shieldPage:[72,3,2,1],starChartApprentice:[38,2,2,3],lanternScout:[46,2,4,1],noviceSwordDancer:[50,3,3,1],treasureAppraiser:[48,2,2,2],trumpetApprentice:[52,2,3,2],meteorArcher:[52,3,2,3],tinyHammerHero:[84,4,2,1],balloonExplorer:[54,3,4,2],whiteWingWarder:[60,3,2,2],moonRabbitGirl:[40,2,4,1],cloudSheepGirl:[68,2,2,1],nutSquirrelGirl:[42,2,3,3],pearlMermaid:[46,2,2,2],windChimeFoxGirl:[44,3,2,2],hatterCatGirl:[50,2,3,1],flowerCrownElf:[56,3,2,3],sandSeaWolfGirl:[76,4,3,1],stardustDevil:[58,3,3,2],amberHornDragonGirl:[88,4,2,1],courtMaid:[72,3,3,1],rosePerfumer:[62,3,2,3],winemaker:[76,3,2,2],femaleCaptain:[92,4,2,1],whiteGloveButler:[88,4,3,1],tavernDiva:[68,3,2,2],silverKnight:[110,5,2,1],redRoseLady:[78,4,2,2],palaceMage:[74,5,1,3],maskedPhantomThief:[76,4,4,1],teahouseOwner:[82,3,2,2],scarletParasolArtist:[70,3,3,2],biwaPlayer:[64,4,1,3],blackHairedSwordswoman:[86,5,2,1],jadeApothecary:[72,3,2,2],foreignDancer:[70,3,4,2],snowCamelliaMaiden:[82,4,2,3],hundredFlowerCourtesan:[88,4,2,2],goldenFanStrategist:[80,3,2,3],crimsonWarlord:[104,5,3,1],whiteSnakeBeauty:[76,4,2,2],blackPantherWarrior:[84,4,4,1],butterflyFairy:[60,3,4,2],coralMermaid:[74,3,2,3],darkElfBeauty:[62,4,1,4],whiteWolfHunter:[76,3,3,2],moonlightVampire:[92,4,3,1],fallenAngelDiva:[86,4,2,3],nineTailedFox:[80,4,3,2],azureDragonPrincess:[100,5,3,1],sparrow:[42,2,4,1],tanuki:[68,3,2,1],flyingSquirrel:[48,3,4,1],firefly:[36,2,2,3],pillBug:[74,2,1,1],katydid:[46,3,3,1],sikaDeer:[84,4,3,1],kingfisher:[52,3,3,2],rhinocerosBeetle:[88,4,2,1],stagBeetle:[76,4,2,1],takoyakiVendor:[72,3,2,1],goldfishGirl:[48,2,3,1],ramuneVendor:[56,2,2,2],maskVendor:[58,3,2,2],cottonCandyVendor:[60,2,2,2],hyottoko:[62,2,3,1],fireworksMaker:[54,3,1,3],mikoshiBearer:[92,4,2,1],taikoDrummer:[78,3,2,2],kaguraMaiden:[58,3,2,3],lanternBoy:[50,2,2,3],ghostSandals:[54,2,4,1],karakasa:[68,2,2,1],candyApple:[44,3,2,2],pinwheelSpirit:[42,2,3,2],origamiCrane:[38,2,4,1],daruma:[54,1,1,1],manekiNeko:[66,3,2,2],lionDancer:[86,4,2,1],goldfishDragon:[60,2,2,2],chronoa:[108,6,3,2],bastet:[92,5,4,1],estelle:[78,4,3,3],chick:[46,2,3,1],squirrel:[48,3,3,2],hedgehog:[66,2,1,1],mole:[60,3,2,1],duck:[62,2,2,2],piglet:[70,3,2,1],hen:[88,3,2,1],boar:[82,4,3,1],alpaca:[60,3,2,3],kangaroo:[78,4,3,1],bakersDaughter:[52,2,2,2],woodcutter:[78,4,1,1],fisher:[58,3,1,3],laundryGirl:[54,2,3,1],postman:[52,2,4,1],drunkard:[64,3,2,1],blacksmith:[86,4,1,1],innkeeper:[82,3,2,1],bard:[60,2,2,3],dancer:[56,3,3,2],candleBoy:[52,2,1,3],jarFrog:[78,2,1,1],cottonCloud:[40,2,2,2],walkingCactus:[62,2,1,3],ghostBroom:[48,2,3,1],pebble:[100,1,1,1],gemHermitCrab:[90,3,1,1],balloonFish:[68,2,2,2],clockworkBeetle:[80,4,2,1],spellbook:[48,3,2,3],celestia:[168,5,2,1],mireia:[124,5,2,2],lynette:[140,3,3,1],calicoCat:[54,3,4,1],shibaDog:[72,3,3,1],whiteRabbit:[58,3,4,1],bat:[44,3,3,2],farmer:[76,4,2,1],villageGirl:[56,2,2,2],merchant:[66,3,2,2],willOWisp:[42,2,2,3],ghost:[58,3,3,1],poisonMushroom:[68,3,1,2],ogre:[108,5,2,1],teito:[94,6,3,1],rihito:[68,4,2,3],sho:[76,5,5,2],shogiClubMember:[76,3,2,3],libraryCommittee:[76,3,2,3],ordinaryStudent:[84,4,3,1],judoClubMember:[94,3,2,1],soccerClubMember:[70,3,4,2],baseballClubMember:[76,3,2,2],mika:[110,4,3,3],archeterna:[65,1,6,3],lucia:[80,5,4,1],mirua:[70,4,3,2],valeria:[100,4,2,2],"kobold":[58, 3, 2, 1],"mandragora":[52, 2, 1, 2],"metalSpider":[74, 2, 2, 1],"apprenticeSwordsman":[70, 3, 1, 1],"apprenticeMage":[44, 3, 1, 2],"foxCub":[50, 2, 3, 1],"yuito":[100, 8, 3, 1],"iori":[62, 4, 2, 3],"kyudoGirl":[54, 4, 1, 4],"trackGirl":[76, 4, 4, 1],"delinquent":[86, 5, 2, 1],"skeleton":[78, 3, 1, 1],"lizardman":[76, 4, 2, 2],"killerBee":[44, 2, 2, 1],"mimic":[84, 3, 1, 1],"thief":[56, 4, 3, 1],"nun":[60, 2, 1, 2],"owl":[58, 3, 3, 2],"highMage":[68, 6, 1, 4],"kotone":[82, 5, 2, 3],"shion":[100, 5, 2, 2],"kanade":[112, 10, 0, 1],"luna":[150,5,4,3],"meilin":[76,6,4,1],"lucrezia":[84,5,2,4],"melusine":[120,7,3,2],"lichLord":[58,8,1,5],"iceWitch":[92,7,3,4],"magicGolem":[76,5,1,2],"king":[100,3,0,1],"mikoto":[90,7,5,1],"adamantiteGolem":[188,8,1,2],"kirin":[162,9,5,1],"dragon":[140,8,2,2],"hathor":[118,7,2,4],"goldenBehemoth":[102,8,1,1],"fenrir":[96,7,4,1],"nagi":[78,5,2,4],"yuzu":[76,6,4,1],"baal":[100,8,2,1],"ironGolem":[100,5,1,1],"dullahan":[68,6,4,1],"golem":[90,5,1,1],"heavyKnight":[102,5,1,1],"nandi":[110,5,2,3],"stoneTurtle":[100,4,1,1],"kunoichi":[80,5,3,1],"mage":[76,5,1,3],"shieldSoldier":[96,3,1,1],"wyvern":[94,4,3,1],"knight":[92,4,2,1],"archer":[64,3,1,3],"orc":[90,4,1,1],"gargoyle":[82,3,1,1],"bandit":[68,4,3,1],"goblin":[66,3,2,1],"royalGuard":[76,3,1,1],"wolf":[64,3,2,1],"slime":[50,2,1,1],"hamster":[60,3,3,1]};
  assert.equal(Object.keys(MASTER).length, 341);
  for (const [type, stats] of Object.entries(expected)) {
    const m = MASTER[type];
    assert.ok(m.name && m.icon);assert.equal(m.named,["minaria","nereis","luluka","youngTatsuya","luciana","rose","milly"].concat(["nephilia","meldy","wraithSayo","abyssHimari","abyssKoharu","abyssRino","abyssYumi","abyssMiku","abyssMadoka","abyssYui","abyssHina","abyssTsumugi","abyssKanon","abyssRuka","abyssAnna","abyssRena","abyssEma","abyssBeni","abyssNatsu","abyssJuri","abyssKaren","abyssSara","abyssTsubaki","abyssShizuku","abyssMari","abyssIto","abyssHonoka","abyssRan","abyssMio","abyssSae","abyssKaguraShion","abyssYukino","abyssReika",'chronoa','bastet','estelle','celestia','mireia','lynette','teito','rihito','sho','mika','archeterna','lucia','mirua','valeria','mikoto','nagi','yuzu','hathor','baal','nandi','luna','meilin','lucrezia','melusine','yuito','iori','kotone','shion','kanade']).includes(type));
    assert.deepEqual([m.hp,m.atk,m.move,m.range], stats);
  }
});

test('New data chooses exactly two companions; legacy Mikoto migration and the full-army fixture remain intact', () => {
  assert.ok(!Core.createCollection().catalog.acquired.includes('mikoto'),'the initial-choice migration receipt is not evidence of Mikoto ownership');
  const fresh = Core.createRun(), collection = Core.createCollection();
  assert.equal(collection.king.type,'king');assert.equal(collection.roster.length,0);assert.equal(Core.initialChoicePending(fresh),true);
  assert.equal(Core.initialCandidates().length,372);assert.equal(Core.completeInitialChoice(fresh,['knight','mikoto']).ok,true);
  assert.deepEqual(json(fresh.roster.map(p=>p.type)),['knight','mikoto']);assert.equal(Core.begin(fresh).ok,true);
  assert.equal(fresh.units.filter(p=>p.side==='player').length,3);
  // Real pre-058 data has no initial-choice marker and keeps the old additive gift migration.
  const legacyCollection=context.createRules096(true).Engine.createCollection();delete legacyCollection.grants;delete legacyCollection.initialChoice;
  legacyCollection.roster=[{id:'r2',type:'knight',level:1,exp:0,awakening:1},{id:'r3',type:'archer',level:1,exp:0,awakening:1}];legacyCollection.nextId=4;
  legacyCollection.formation=legacyCollection.roster.map(p=>p.id);
  const legacy=context.createRules096(true).Engine.createRun(legacyCollection);legacyCollection.nextId=legacy.nextId;
  const oldUnits=json(legacy.units),oldFormation=json(legacy.formation);
  let record=JSON.stringify({schema:1,collection:legacyCollection,exploration:legacy});
  context.localStorage={getItem:()=>record,setItem:(_key,value)=>{record=value;}};
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..','src','storage.js'),'utf8'),context);
  const storage=context.Sekasoko.Storage,migrated=storage.load();assert.ok(migrated);assert.ok(context.Sekasoko.legacy095);
  const gift=migrated.collection.roster.find(p=>p.type==='mikoto');
  assert.equal(gift.level,1);assert.equal(gift.exp,0);assert.deepEqual(json(migrated.exploration.units),oldUnits);
  assert.deepEqual(json(migrated.exploration.formation),oldFormation);
  assert.equal(Core.expeditionStatus(migrated.exploration,gift.id).unavailable,true);
  assert.equal(storage.save(migrated.collection,migrated.exploration),true);
  assert.equal(storage.load().collection.roster.filter(p=>p.type==='mikoto').length,1);
  assert.equal(Core.expeditionStatus(Core.createRun(migrated.collection,true),gift.id).unavailable,false);
  assert.ok(storage.clear());assert.equal(context.Sekasoko.Engine,Core);
  const s = E.createRun();
  assert.equal(s.floor,1); assert.equal(s.turn,1); assert.equal(s.phase,'player');
  const starting = ['knight','farmer','wolf','kobold','archer','duck','bat','squirrel','slime','slime','slime'];
  const enemies = ['slime','slime','slime','slime','slime','slime','slime','heavyKnight','goblin','goblin','goblin'];
  assert.deepEqual(json(s.roster.map(r=>r.type)),starting);
  assert.deepEqual(json(s.formation),json(s.roster.map(r=>r.id)));
  assert.equal(s.roster.length,11); assert.equal(new Set(s.roster.map(r=>r.id)).size,11);
  for (const [side, types, slots, kingX] of [['player',starting,ARMY_RULES.playerSlots,0],['enemy',enemies,ARMY_RULES.enemySlots,6]]) {
    const army=s.units.filter(u=>u.side===side);
    assert.equal(army.length,12); assert.equal(army[0].type,'king');
    assert.deepEqual([army[0].x,army[0].y],[kingX,2]);
    assert.deepEqual(json(army.slice(1).map(u=>u.type)),types);
    assert.deepEqual(json(army.slice(1).map(({x,y})=>({x,y}))),json(slots));
  }
  assert.equal(new Set(s.units.map(u=>u.id)).size,24);
  assert.equal(new Set(s.units.map(u=>`${u.x},${u.y}`)).size,24);
  assert.ok(s.units.every(u=>u.x!==3&&u.hp===Math.floor(MASTER[u.type].hp*(100+(u.type==='king'?8:5)*((u.level||1)-1))*[0,100,105,110,115,120,130,140,150,160,180][u.awakening||1]/10000)));
});

test('Shared army limits and ordered slots are deeply frozen and exact', () => {
  const slots=[[2,0],[2,1],[2,2],[2,3],[2,4],[1,1],[1,3],[0,0],[0,1],[0,3],[0,4]];
  assert.equal(ARMY_RULES.maxHandPieces,11); assert.equal(Object.hasOwn(ARMY_RULES,'costLimit'),false);
  assert.deepEqual(json(ARMY_RULES.playerSlots.map(p=>[p.x,p.y])),slots);
  assert.deepEqual(json(ARMY_RULES.enemySlots.map(p=>[p.x,p.y])),slots.map(([x,y])=>[6-x,y]));
  assert.ok(Object.isFrozen(ARMY_RULES));
  for(const value of Object.values(ARMY_RULES)) if(Array.isArray(value)) {
    assert.ok(Object.isFrozen(value));
    for(const item of value) if(typeof item==='object') assert.ok(Object.isFrozen(item));
  }
});

test('BFS movement counts steps, cannot pass through pieces, and stays on the 7x5 board', () => {
  const s = setup([unit('k','king','player',0,4), unit('h','blackWingTaxCollector','player',0,2), unit('b','slime','player',1,2), unit('ek','king','enemy',6,2)]);
  const moves = E.moves(s,'h');
  assert.ok(!moves.some(p=>p.x===1&&p.y===2));
  assert.ok(!moves.some(p=>p.x===2&&p.y===2), 'blocked direct path requires four steps');
  assert.ok(moves.some(p=>p.x===1&&p.y===1), 'two-step route around blocker exists');
  assert.ok(moves.every(p=>p.x>=0&&p.x<7&&p.y>=0&&p.y<5));
  assert.ok(!moves.some(p=>p.x===0&&p.y===2));
  for (const dest of moves) {
    assert.ok(Array.isArray(dest.path));
    let prev = s.units.find(u=>u.id==='h');
    for (const p of dest.path) {
      // Paths may include the initial position.
      const d = Math.abs(p.x-prev.x)+Math.abs(p.y-prev.y);
      assert.ok(d===0||d===1);
      assert.ok(!s.units.some(u=>u.id!=='h'&&u.x===p.x&&u.y===p.y));
      prev=p;
    }
    assert.equal(prev.x,dest.x); assert.equal(prev.y,dest.y);
  }
  const trapped = setup([unit('p','knight','player',0,0),unit('a','slime','player',1,0),unit('b','slime','enemy',0,1),unit('ek','king','enemy',6,2)]);
  assert.equal(E.moves(trapped,'p').length,0);
});

test('Ranged targets use Manhattan distance and ignore intervening pieces', () => {
  const s = setup([unit('a','archer','player',0,2),unit('block','slime','player',1,2),unit('near','slime','enemy',3,2),unit('far','slime','enemy',2,4),unit('ek','king','enemy',6,2)]);
  const ids = E.targets(s,'a').map(u=>u.id);
  assert.ok(ids.includes('near'));
  assert.ok(!ids.includes('far')); assert.ok(!ids.includes('block'));
  const r=action(s,{type:'attack',unitId:'a',targetId:'near'});
  assert.equal(s.units.find(u=>u.id==='near').hp,93);
  assert.ok(r.events.some(e=>e.type==='attack'&&e.damage===9));
});

test('Each move or attack consumes exactly one action and alternates sides', () => {
  const s = setup([unit('k','king','player',0,2),unit('n','knight','player',1,1),unit('e','slime','enemy',3,1),unit('ek','king','enemy',6,2)]);
  const turn=s.turn;
  action(s,{type:'move',unitId:'n',x:2,y:1});
  assert.equal(s.phase,'enemy'); assert.equal(s.turn,turn+1);
  const before=json(s);
  assert.equal(E.act(s,{type:'attack',unitId:'n',targetId:'e'}).ok,false);
  assert.deepEqual(json(s),before);
  action(s,{type:'wait'});
  assert.equal(s.phase,'player'); assert.equal(s.turn,turn+2);
  action(s,{type:'attack',unitId:'n',targetId:'e'});
  assert.equal(s.phase,'enemy'); assert.equal(s.units.find(u=>u.id==='e').hp,87);
});

test('Illegal movement and attacks are rejected without changing state', () => {
  const s=E.createRun();
  const k=s.units.find(u=>u.side==='player'&&u.type==='king');
  const ally=s.units.find(u=>u.side==='player'&&u.type==='knight');
  const enemy=s.units.find(u=>u.side==='enemy');
  const invalid=[
    {type:'move',unitId:k.id,x:-1,y:2},
    {type:'move',unitId:k.id,x:6,y:0},
    {type:'move',unitId:k.id,x:ally.x,y:ally.y},
    {type:'attack',unitId:k.id,targetId:ally.id},
    {type:'attack',unitId:k.id,targetId:enemy.id},
    {type:'attack',unitId:enemy.id,targetId:k.id},
    {type:'attack',unitId:'missing',targetId:enemy.id},
    {type:'unexpected'}
  ];
  for(const a of invalid) { const before=json(s); assert.equal(E.act(s,a).ok,false); assert.deepEqual(json(s),before); }
});

test('Wait ends a turn even when the selected piece has no legal moves or attacks', () => {
  const s=setup([unit('k','king','player',0,0),unit('b1','slime','player',1,0),unit('b2','slime','player',0,1),unit('ek','king','enemy',6,2)]);
  assert.equal(E.moves(s,'k').length,0); assert.equal(E.targets(s,'k').length,0);
  action(s,{type:'wait',unitId:'k'}); assert.equal(s.phase,'enemy');
});

test('Captured enemies remain temporary until a saved victory draw succeeds exactly once', () => {
  const s=setup([unit('k','king','player',0,4),unit('a','archer','player',0,2),unit('s1','slime','enemy',1,2,1),unit('s2','slime','enemy',2,2,1),unit('ek','king','enemy',3,2,2),unit('survivor','goblin','enemy',6,4)]);
  const original=s.roster.length;
  action(s,{type:'attack',unitId:'a',targetId:'s1'});
  assert.deepEqual(json(s.candidates),['slime']); assert.equal(s.roster.length,original);
  s.phase='player'; action(s,{type:'attack',unitId:'a',targetId:'s2'});
  assert.deepEqual(json(s.candidates),['slime','slime']);
  s.phase='player'; action(s,{type:'attack',unitId:'a',targetId:'ek'});
  assert.equal(s.phase,'victory');assert.equal(s.roster.length,original);
  for(const id of ['s1','s2']){assert.equal(Core.acquire(s,id,()=>0).result.success,true);const pending=json(s);assert.equal(Core.acquire(s,id,()=>0).ok,false);assert.deepEqual(json(s),pending);acknowledgeAcquisition(s);}
  assert.equal(s.roster.length,original+2);
  assert.equal(new Set(s.roster.map(r=>r.id)).size,s.roster.length);
  assert.deepEqual(json(s.lastRewards),['slime','slime']);
  assert.equal(s.roster.filter(r=>r.type==='king').length,0);
  assert.equal(s.roster.filter(r=>r.type==='goblin').length,0);
  assert.equal(E.act(s,{type:'wait'}).ok,false); assert.equal(s.roster.length,original+2);
});

test('Defeat awards no held captives and is triggered solely by friendly king HP', () => {
  const s=setup([unit('k','king','player',0,2,1),unit('n','knight','player',0,1),unit('a','archer','enemy',3,2),unit('ek','king','enemy',6,2)],'enemy');
  hand(s,'held-dragon','dragon','player'); hand(s,'held-slime','slime','player'); const count=s.roster.length;
  action(s,{type:'attack',unitId:'a',targetId:'k'});
  assert.equal(s.phase,'defeat'); assert.equal(s.candidates.length,0); assert.equal(s.roster.length,count);
  assert.equal(E.advance(s).ok,false);
});

test('Stone kings cannot move but can attack, and losing a nonking does not end battle', () => {
  const s=setup([unit('k','king','player',2,2),unit('n','slime','player',1,1,1),unit('e','slime','enemy',2,1),unit('ek','king','enemy',6,2)]);
  assert.ok(E.targets(s,'k').some(p=>p.id==='e'));
  assert.equal(E.act(s,{type:'move',unitId:'k',x:2,y:2}).ok,false);
  action(s,{type:'wait',unitId:'k'});
  action(s,{type:'attack',unitId:'e',targetId:'n'});
  assert.equal(s.phase,'player'); assert.ok(!s.units.some(u=>u.id==='n'));
  action(s,{type:'attack',unitId:'k',targetId:'e'});
  assert.equal(s.units.find(u=>u.id==='e').hp,99);
});

test('Formation permits eleven distinct instances without cost limits and rejects twelve', () => {
  const s=E.createRun(); s.phase='preparation';s.expeditionParty.fixedIds=null;
  s.roster.push(...Array.from({length:6},(_,i)=>({id:`dragon${i}`,type:'dragon'})),
    ...Array.from({length:12},(_,i)=>({id:`slime${i}`,type:'slime'})),
    {id:'not-handpiece',type:'king'},{id:'unknown-type',type:'missing'});
  const eleven=Array.from({length:11},(_,i)=>`slime${i}`);
  assert.equal(E.setFormation(s,eleven).ok,true);
  assert.deepEqual(json(s.formation),eleven);
  const cost35=[...Array.from({length:4},(_,i)=>`dragon${i}`),...s.roster.filter(r=>MASTER[r.type]?.role==='shooter').map(r=>r.id),...Array.from({length:3},(_,i)=>`slime${i}`)];
  assert.equal(cost35.length,11); assert.equal(E.setFormation(s,cost35).ok,true);
  assert.equal(E.setFormation(s,Array.from({length:6},(_,i)=>`dragon${i}`)).ok,true);
  const invalid=[Array.from({length:12},(_,i)=>`slime${i}`),
    ['slime0','slime0'],['missing'],['not-handpiece'],['unknown-type'],null];
  for(const ids of invalid) {
    const before=json(s.formation); assert.equal(E.setFormation(s,ids).ok,false); assert.deepEqual(json(s.formation),before);
  }
  assert.equal(E.setFormation(s,[]).ok,true);
  s.phase='player'; assert.equal(E.setFormation(s,['slime0']).ok,false);
});

test('Zero through eleven handpieces deploy into the ordered prefix with one fixed king', () => {
  for(let count=0;count<=11;count++) {
    const s=Core.createRun(armyCollection(),true);
    const ids=s.roster.slice(0,count).map(r=>r.id);
    assert.equal(E.setFormation(s,ids).ok,true); assert.equal(Core.begin(s).ok,true);
    const army=s.units.filter(u=>u.side==='player');
    assert.equal(army.length,count+1); assert.deepEqual([army[0].type,army[0].x,army[0].y],['king',0,2]);
    assert.deepEqual(json(army.slice(1).map(({x,y})=>({x,y}))),json(ARMY_RULES.playerSlots.slice(0,count)));
    assert.equal(s.units.filter(u=>u.side==='enemy').length,2);
    assert.equal(new Set(s.units.map(u=>`${u.x},${u.y}`)).size,s.units.length);
    assert.equal(new Set(s.units.map(u=>u.id)).size,s.units.length);
    assert.ok(s.units.every(u=>u.x!==3));
  }
});

test('Next floor preserves wounded HP and excludes enemy-held owned individuals without deleting ownership', () => {
  const s=E.createRun();
  const initialFormation=json(s.formation);
  const lost=s.units.find(u=>u.side==='player'&&u.type==='knight');
  s.units=s.units.filter(u=>u.id!==lost.id);
  Object.assign(lost,{side:'enemy',currentSide:'enemy',location:'hand',hp:0,x:null,y:null});s.hands.enemy.push(lost);
  s.units.find(u=>u.side==='player'&&u.type==='king').hp=1;
  const wounded=s.units.find(u=>u.side==='player'&&u.type==='archer');wounded.hp=2;
  s.phase='victory'; hand(s,'between-floor-slime','slime','player');
  const result=E.advance(s); assert.equal(result.ok,true,result.error);
  assert.equal(s.floor,2); assert.equal(s.phase,'player'); assert.equal(s.turn,1);
  assert.deepEqual(json(s.formation),initialFormation.filter(id=>id!==lost.rosterId));
  assert.equal(s.units.filter(u=>u.side==='player').length,11);
  assert.equal(s.units.find(u=>u.side==='player'&&u.type==='king').hp,1);
  assert.equal(s.units.find(u=>u.rosterId===wounded.rosterId).hp,2);
  assert.equal(E.expeditionStatus(s,lost.rosterId).unavailable,true);
  assert.ok(s.roster.some(p=>p.id===lost.rosterId));
  assert.equal(s.candidates.length,0);
  assert.equal(s.units.filter(u=>u.side==='enemy').length,12);
});

test('AI prioritizes a lethal king attack over other captures', () => {
  const s=setup([unit('pk','king','player',2,2,2),unit('p','slime','player',3,1,1),unit('e','archer','enemy',4,2),unit('ek','king','enemy',6,2)],'enemy');
  const a=E.chooseAI(s);
  assert.equal(a.type,'attack'); assert.equal(a.targetId,'pk');
  action(s,a); assert.equal(s.phase,'defeat');
});

test('AI prefers a lethal nonking target when the friendly king cannot be killed', () => {
  const s=setup([unit('pk','king','player',2,2),unit('p','slime','player',3,1,1),unit('e','archer','enemy',4,2),unit('ek','king','enemy',6,2)],'enemy');
  const a=E.chooseAI(s); assert.equal(a.type,'attack'); assert.equal(a.targetId,'p'); action(s,a);
  assert.equal(s.phase,'player'); assert.ok(s.units.some(u=>u.id==='pk'));
});

test('A committed isolated king needs no deployable hand; allies prevent HP-based descent', () => {
  const s=setup([unit('pk','king','player',0,0),unit('pa','slime','player',0,1),unit('ek','king','enemy',6,4,10),unit('ea','slime','enemy',5,4)],'enemy');
  const descent=[];Core.syncBattle(s,descent);assert.equal(descent.length,0);
  const ally=s.units.find(p=>p.id==='ea');s.units=s.units.filter(p=>p.id!=='ea');Object.assign(ally,{location:'hand',x:null,y:null,hp:0});s.hands.enemy.push(ally);
  const king=s.units.find(p=>p.id==='ek');king.hp=50;king.ultimateGauge=5;s.phase='placement';Core.syncBattle(s,descent);assert.equal(descent.length,0);
  s.phase='enemy';Core.syncBattle(s,descent);assert.equal(descent.length,0);s.hands.enemy=[];Core.syncBattle(s,descent);assert.equal(descent.filter(e=>e.automatic).length,1);assert.equal(king.hp,50);assert.equal(king.ultimateGauge,5);
  assert.equal(king.divineForm,'ascended');assert.deepEqual(json(Core.passivesFor(king).map(p=>p.id)),[]);
  king.ultimateGauge=0;s.hands.enemy=[];const mobile=E.chooseAI(s);assert.equal(mobile.type,'move');action(s,mobile);
});

test('Stone king stays immobile; mobile king attacks through lethal interception without crediting self damage', () => {
  const s=setup([unit('pk','king','player',0,0),unit('pa','archer','player',3,3),unit('ek','king','enemy',6,4,2)],'enemy');
  const a=E.chooseAI(s);
  assert.equal(a.type,'wait');
  action(s,a);
  const mobile=setup([unit('ek','king','enemy',6,2,1,{kingType077:'slime'}),unit('target','yuito','player',4,2,100),unit('pk','king','player',0,4)],'enemy');
  const before=json(mobile),chosen=Core.chooseAI(mobile);assert.deepEqual(json(mobile),before);assert.equal(chosen.type,'ambush');assert.equal(chosen.targetId,'target');
  const p=Core.predictAction(mobile,chosen);assert.ok(p.damageById.target>0);assert.equal(p.kingKilledId,'ek');assert.deepEqual(json(mobile),before);const result=Core.act(mobile,chosen,()=>1,()=>1);assert.equal(result.ok,true);assert.equal(mobile.totalActions,before.totalActions+1);assert.equal(mobile.phase,'victory');
  const zero=setup([unit('ek','king','enemy',6,2,1,{kingType077:'slime'}),unit('target','mikoto','player',5,2,100,{buffs:{meikyoShisui:10}}),unit('pk','king','player',0,4)],'enemy');
  const onlySelf=Core.predictAttack(zero,'ek','target');assert.equal(onlySelf.damageById.target,undefined);assert.equal(onlySelf.damageById.ek,1);const untouched=json(zero),noAttack=Core.chooseAI(zero);assert.deepEqual(json(zero),untouched);assert.equal(noAttack.type,'wait');

});

test('AI returns legal actions across a reproducible sample of fight sequences', () => {
  for(let trial=0;trial<20;trial++) {
    const s=E.createRun();
    for(let step=0;step<180&&(s.phase==='player'||s.phase==='enemy');step++) {
      if(s.phase==='player') {
        const all=s.units.filter(u=>u.side==='player');
        const attacks=all.flatMap(u=>E.targets(s,u.id).map(t=>({type:'attack',unitId:u.id,targetId:t.id})));
        const moves=all.flatMap(u=>E.moves(s,u.id).map(p=>({type:'move',unitId:u.id,x:p.x,y:p.y})));
        const options=attacks.length?attacks:moves.length?moves:[{type:'wait'}];
        action(s,options[(step*7+trial*11)%options.length]);
      } else action(s,E.chooseAI(s));
      assert.equal(new Set(s.units.map(u=>`${u.x},${u.y}`)).size,s.units.length);
      assert.ok(s.units.every(u=>u.x>=0&&u.x<7&&u.y>=0&&u.y<5&&u.hp>0));
    }
  }
});

test('First ten floors can be cleared consecutively with valid twelve-unit deployment and continued progression', () => {
  const s=E.createRun();
  for(let floor=1;floor<=10;floor++) {
    assert.equal(s.floor,floor);
    assert.equal(s.units.filter(u=>u.side==='enemy').length,12);
    assert.equal(s.units.filter(u=>u.side==='player').length,12);
    assert.ok(s.units.every(u=>u.hp===u.maxHp));
    const actor=s.units.find(u=>u.side==='player'&&u.type==='archer');
    const king=s.units.find(u=>u.side==='enemy'&&u.type==='king');
    // Isolate progression from protection: deployment was checked above; guard behavior has dedicated fixtures.
    s.units=s.units.filter(u=>u.side!=='enemy'||u.type==='king');
    actor.x=3;actor.y=2;king.hp=1;
    action(s,{type:'attack',unitId:actor.id,targetId:king.id});
    assert.equal(s.phase,'victory');
    if(floor<10) { assert.equal(E.setFormation(s,json(s.formation)).ok,false);assert.equal(E.advance(s).ok,true); }
  }
  assert.equal(E.advance(s).ok,true);assert.equal(s.floor,11);
});

test('100F victory clears the prototype and a new run fully resets it', () => {
  const s=setup([unit('k','king','player',0,2),unit('a','archer','player',3,2),unit('ek','king','enemy',6,2,1)]);
  s.floor=100; hand(s,'held-dragon','dragon','player');
  action(s,{type:'attack',unitId:'a',targetId:'ek'});
  assert.equal(s.phase,'clear'); assert.deepEqual(json(s.lastRewards),['dragon']);
  assert.equal(E.advance(s).ok,false);
  const fresh=E.createRun(); assert.equal(fresh.floor,1); assert.equal(fresh.phase,'player'); assert.equal(fresh.roster.length,11); assert.equal(fresh.candidates.length,0);
});


test('Victory recruitment fixes rates, consumes failed retries and restores without duplicate ownership', () => {
  const positions=[];
  for(let y=0;y<5;y++) for(let x=0;x<7;x++) if(Math.abs(x-3)+Math.abs(y-2)<=2&&!(x===3&&y===2)) positions.push({x,y});
  const types=['slime','slime','slime','slime','slime','slime','slime','heavyKnight','goblin','goblin','goblin'];
  const defeated=types.map((type,i)=>unit(`capture${i}`,type,'enemy',positions[i].x,positions[i].y,1));
  const s=setup([unit('pk','king','player',0,4),unit('dragon','dragon','player',3,2),...defeated,
    unit('ek','king','enemy',6,2,1)]);
  const initial=s.roster.length;
  // This existing recruitment scenario exercises the Rank.45 two-attempt bracket.
  s.player.rank=s.player.rewardedRank=45;
  // Defeat the newly guarding tank first so no candidate dies before its own turn.
  for(const enemy of [...defeated].sort((a,b)=>Number(b.type==='heavyKnight')-Number(a.type==='heavyKnight'))){s.phase='player';action(s,{type:'attack',unitId:'dragon',targetId:enemy.id});assert.equal(s.roster.length,initial);}
  assert.equal(s.candidates.length,11);const actor=s.units.find(u=>u.id==='dragon');actor.x=4;actor.y=2;s.phase='player';
  action(s,{type:'attack',unitId:'dragon',targetId:'ek'});
  const q=s.acquisition,A=context.Sekasoko.Acquisition;
  assert.equal(q.candidates.length,11);assert.equal(q.total,2);assert.equal(s.roster.length,initial);
  assert.deepEqual([1,24,25,49,50,74,75,99,100,500].map(A.attempts),[1,1,2,2,3,3,4,4,5,5]);
  assert.equal(A.chance({type:'mikoto',awakening:1},1),.05);assert.equal(A.chance({type:'mikoto',awakening:5},10000),.5/5);
  const target=q.candidates.find(p=>p.type==='heavyKnight');assert.equal(target.chance,A.chance(target,q.referenceRank));
  const rankBefore=s.player.rank,expBefore=s.player.exp;
  assert.equal(Core.acquire(s,target.unitId,()=>.999999).result.success,false);assert.equal(q.remaining,1);assert.equal(s.roster.length,initial);
  acknowledgeAcquisition(s);assert.equal(Core.acquire(s,target.unitId,()=>0).result.success,true);assert.equal(q.remaining,0);assert.equal(q.done,true);
  const restored=Core.restoreRun(json(s));assert.equal(restored.acquisition.remaining,0);assert.equal(restored.acquisition.pendingResult,1);
  const before=json(restored);assert.equal(Core.acquire(restored,target.unitId,()=>0).ok,false);assert.deepEqual(json(restored),before);
  acknowledgeAcquisition(restored);assert.equal(Core.acquisitionPending(restored),false);
  assert.equal(restored.roster.length,initial+1);assert.deepEqual(json(restored.lastRewards),['heavyKnight']);
  assert.equal(restored.player.rank,rankBefore);assert.equal(restored.player.exp,expBefore);
  assert.equal(new Set(restored.roster.map(r=>r.id)).size,restored.roster.length);assert.equal(restored.hands.player.length,0);
});

test('Defeat retains eleven already owned captured individuals', () => {
  const s=setup([unit('pk','king','player',0,2,1),unit('a','archer','enemy',3,2),unit('ek','king','enemy',6,2)],'enemy');
  armyCollection.enemyTypes.forEach((type,i)=>hand(s,`held${i}`,type,'player')); const ids=json(s.roster);
  action(s,{type:'attack',unitId:'a',targetId:'pk'});
  assert.equal(s.phase,'defeat'); assert.deepEqual(json(s.roster),ids);
  assert.equal(s.candidates.length,0); assert.equal(s.lastRewards.length,11);
});

test('Dense initial-board BFS paths avoid all 23 blockers and freed squares become usable', () => {
  const s=E.createRun();
  for(const actor of s.units) for(const move of E.moves(s,actor.id)) {
    let previous=actor;
    assert.ok(move.path.length<=MASTER[actor.type].move);
    for(const p of move.path) {
      assert.equal(Math.abs(p.x-previous.x)+Math.abs(p.y-previous.y),1);
      assert.ok(!s.units.some(u=>u.id!==actor.id&&u.x===p.x&&u.y===p.y)); previous=p;
    }
    assert.deepEqual([previous.x,previous.y],[move.x,move.y]);
  }
  const king=s.units.find(u=>u.side==='player'&&u.type==='king');
  assert.deepEqual(json(E.moves(s,king.id)),[]);
  const front=s.units.find(u=>u.side==='player'&&u.x===2&&u.y===0);
  assert.ok(E.moves(s,front.id).some(m=>m.x===3&&m.y===0));
  assert.ok(!E.moves(s,front.id).some(m=>m.x===4&&m.y===0));
  const fixture=setup([unit('pk','king','player',0,2),unit('n','knight','player',1,2),
    unit('a','archer','player',1,1),unit('block','slime','enemy',2,2,1),unit('ek','king','enemy',6,2)]);
  assert.ok(!E.moves(fixture,'n').some(m=>m.x===2&&m.y===2));
  action(fixture,{type:'attack',unitId:'a',targetId:'block'});
  assert.ok(E.moves(fixture,'n').some(m=>m.x===2&&m.y===2));
});

test('Floors 1–10 independently draw rank then character with floor-based totals and ordered slots', () => {
  const rankRolls=[0,.01,.1,.25,.4,.5,.6,.7,.8,.9,.999999];
  const shallow=['knight','knight','knight','goblin','goblin','goblin','slime','slime','slime','slime','slime'],ten=['mage','mage','mage','knight','goblin','goblin','slime','slime','slime','slime','slime'];
  for(let floor=1;floor<=10;floor++) {
    let calls=0;const math=Object.create(Math);math.random=()=>{calls++;return 0;};
    const c=vm.createContext({Math:math});vm.runInContext(source,c);
    const e=c.Sekasoko.Engine,s=e.createRun(armyCollection());assert.equal(calls,3);
    const count=[2,3,3,3,4,4,4,5,5,6][floor-1];
    calls=0;s.floor=floor;assert.equal(e.startBattle(s).ok,true);assert.equal(calls,(count-1)*2+(floor===1?0:1)-(floor%10===0&&e.encounterWeights(floor,s.player.rank).flatMap(x=>x.types).some(t=>c.Sekasoko.MASTER[t].species===c.Sekasoko.characterInfo(s.units.find(p=>p.side==='enemy'&&p.type==='king')).species)?1:0));
    const king=s.units.find(u=>u.side==='enemy'&&u.type==='king');assert.ok(king.kingType077);assert.equal(c.Sekasoko.Growth.rank(king.kingType077)==='S',floor===10);
    const army=s.units.filter(u=>u.side==='enemy');assert.equal(army.length,count);
    assert.ok(army.slice(1).every(u=>c.Sekasoko.Growth.rank(u.type)==='F'));if(floor===10&&e.encounterWeights(floor,s.player.rank).flatMap(x=>x.types).some(t=>c.Sekasoko.MASTER[t].species===c.Sekasoko.characterInfo(king).species))assert.equal(c.Sekasoko.characterInfo(army[1]).species,c.Sekasoko.characterInfo(king).species);
    assert.deepEqual(json(army.slice(1).map(({x,y})=>({x,y}))),json(ARMY_RULES.enemySlots.slice(0,count-1)));
    assert.equal(new Set(s.units.map(u=>`${u.x},${u.y}`)).size,12+count);
    assert.equal(new Set(s.units.map(u=>u.id)).size,12+count);assert.ok(s.units.every(u=>u.x!==3));
  }
});

test('Approved master, army, movement, targeting, and encounter rules match the current specification', () => {
  // VER.039 adds master entries, root movement and taunt targeting; army and encounter weights stay unchanged. No Git dependency in shallow CI.
  const expected={
    moves:'bcde4777fa8be64bede1ac86f91b79693522f825fcdc47510549ac31f574d2ac',
    targets:'0e7aa1aa26557ad9fc670872095486ae3e3964816ee5b0edf95fb4d0aab83ea9',

  };
  const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
  for(const [name,fingerprint] of Object.entries(expected)) assert.equal(hash(E[name].toString()),fingerprint,name);
  for(const [name,fingerprint] of Object.entries({MASTER:'b1fb29677a74ccf5b07fba88afbf39cc15e1c8ac76012cc220e461976d7f3c60',ARMY_RULES:'9583e08e04f4a20268fd88978c4b52feff99d21de16b39dae37a9cad6f816d18'})) {
    const start=source.indexOf(`const ${name} =`),end=source.indexOf('\n\n',start);
    assert.equal(hash(name==='MASTER'?JSON.stringify(MASTER):source.slice(start,end).replace(/, named: (true|false)/g,'')),fingerprint,name);
  }
  const privateFunctions=[
    ['encounterWeights','drawCharacter','f8aaf8e570a435c5d22ef78fedac34dc38735319be941b17da6224600b9d4d9d']
  ];
  for(const [name,next,fingerprint] of privateFunctions) {
    const start=source.indexOf(`  function ${name}(`), end=source.indexOf(`  function ${next}(`,start);
    assert.ok(start>=0&&end>start,name); assert.equal(hash(source.slice(start,end)),fingerprint,name);
  }
});

function hits(result) { return result.events.filter(e=>e.type==='attack'); }
function guards(result) { return result.events.filter(e=>e.type==='guard'); }
function hp(s,id) { return s.units.find(u=>u.id===id)?.hp ?? 0; }
function predictMatchesAct(s,actorId,targetId) {
  armyCollection.seedCaptures(s);
  const before=json(s), prediction=E.predictAttack(s,actorId,targetId);
  assert.deepEqual(json(s),before,'prediction must preserve every field of the input state');
  assert.notEqual(prediction.state,s); assert.notEqual(prediction.state.units,s.units);
  const actualState=json(s), actual=E.act(actualState,{type:'attack',unitId:actorId,targetId});
  assert.equal(prediction.ok,actual.ok);
  if(!actual.ok) assert.equal(prediction.error,actual.error);
  assert.deepEqual(json(prediction.events),json(actual.events),'ordered event stream');
  assert.deepEqual(json(prediction.state),json(actualState),'entire resulting state including IDs, history, logs and counters');
  const damage={};
  for(const u of before.units) {
    const dealt=u.hp-(allPieces(actualState).find(p=>p.id===u.id)?.hp??0); if(dealt>0) damage[u.id]=dealt;
  }
  assert.deepEqual(json(prediction.damageById),damage,'actual HP loss, excluding overkill');
  const deaths=json(actual.events).filter(e=>e.type==='death');
  assert.deepEqual(json(prediction.killedIds),deaths.map(e=>e.unitId));
  assert.equal(prediction.kingKilledId,deaths.find(e=>e.unitType==='king')?.unitId ?? null);
  assert.equal(prediction.terminal,['victory','defeat','clear'].includes(actualState.phase));
  return prediction;
}

test('Trait descriptors and current and legacy character loadouts are immutable common data', () => {
  // #113: retain all legacy checks and pin the 372 role + personal loadouts separately.
  assert.equal(crypto.createHash('sha256').update(JSON.stringify(context.Sekasoko.PASSIVE_LOADOUTS)).digest('hex'),'026ac00dc0f43f0c843465805d33bdba52966b46f54d5204a8fad0034ee31207');
  for(const [type,m] of Object.entries(context.Sekasoko.MASTER)){
    const ids=context.Sekasoko.PASSIVE_LOADOUTS[type];
    assert.ok(Object.isFrozen(ids));
    assert.deepEqual(json(context.Sekasoko.Engine.passivesFor(type).map(p=>p.id)),json(ids));
    if(type!=='king')assert.equal(ids[1],{attacker:'assault',shooter:'supportRange',tank:'stoneWall',magician:'mana',healer:'treatment'}[m.role]);
  }
  const {MASTER,PASSIVES,PASSIVE_LOADOUTS,Engine:E}=context.createRules096(true);
  const traits={...{"minaria":["wellspring","seaBlessing","earlyBird","meditation"],"nereis":["erosion","deepPrison","supportRange"],"luluka":["aquaStep","bubbleVeil","earlyBird"]},...{"waxSealGatekeeper":["jointSurety","steadfast"],"chippedHornBrawler":["tyrant"],"cageJailer":["returnKiss","taunt"],"blackWingTaxCollector":["magicSense","flight"],"moltenSiegeDemon":["giantSlayer","heavyArmor"],"fallenStandardBearer":["jointSurety","inspiration"],"copperDuelist":["advanceBorrowing"],"mirrorPrisonWarden":["tyrant","ironWall","intimidation"],"ashWingExecutioner":["magicSense","flight"],"thronelessDemonKing":["tyrant","loneWolf","flight"],"maskedBroker":["jointSurety","earlyBird"],"coinEater":["giantSlayer","rankSlayer"],"hourglassScrivener":["advanceBorrowing","meditation"],"roseContractDemon":["magicSense","earlyBird"],"equivalentArchduke":["advanceBorrowing","earlyBird","block"],"candelabrumLilith":["dreamEater","enchantment"],"twilightLilith":["jealousy","allure"],"waterMirrorLilith":["luringScent","flight"],"frozenMoonLilith":["hotGaze","enchantment","elegance"],"eternalNightLilith":["dreamEater","enchantment","allure"],"dreamPerfumer":["luringScent"],"moonWindowDiva":["hotGaze","meditation"],"dreamInnServer":["dreamEater","earlyBird"],"scarletDancer":["returnKiss","enchantment"],"blackRoseMaid":["jealousy","enchantment"],"pearlDiviner":["hotGaze","enchantment"],"thornRingmaster":["returnKiss","taunt"],"dreamPathThief":["jealousy","enchantment","flight"],"amberPerfumer":["luringScent","enchantment"],"nightmareBride":["giantSlayer","enchantment","dualWield"]},...{"youngTatsuya":["dualWield","hostessKiller"],"luciana":["luckyStart","doubleDice","earlyBird","miracle"],"rose":["loadedHand","winningBet"],"milly":["lastChance","windfall","helper"]},...{"shellHatchling":["metamorphosis"],"copperScaleDrake":["layeredScales"],"sailWingDragon":["gliding","flight"],"whistleDragon":["splashFire","earlyBird"],"cliffClawDragon":["huntingInstinct","counter"],"dragonGatekeeper":["nestGuard","steadfast","earlyBird"],"thunderHornWyvern":["heatStorage","flight"],"frostCrownDragon":["shedding","flight","ironWall"],"meteoricIronDragon":["intimidation","ironWall","steadfast"],"crimsonAncientDragon":["reverseScale","flight","counter"],"cloudWhelp":["shedding"],"bellDragon":["reverseScale"],"waterfallAzureDragon":["gliding"],"millstoneDragon":["intimidation","carapace"],"whirlpoolDragon":["splashFire"],"oniMaskDragon":["huntingInstinct"],"goldenRingDragon":["layeredScales","counter"],"sakuraDragonPrincess":["metamorphosis","earlyBird","flight"],"sunWheelDragon":["heatStorage","meditation"],"heavenDrumThunderDragon":["nestGuard","inspiration","supportRange"],"glassWingDragon":["huntingInstinct","flight"],"magnetiteDragon":["intimidation","steadfast"],"crystalTailDragon":["splashFire"],"starReadingDragonkin":["nestGuard","meditation"],"moltedDragon":["shedding","guts"],"boringDragon":["layeredScales","steadfast"],"twinMirrorDragon":["metamorphosis","dualWield"],"eclipseDragon":["reverseScale","flight"],"deepSeaLanternDragon":["gliding","afterimage"],"starDevourerDragon":["heatStorage","recollection","guts"]},lateGirl:["lateHabit"],sleepyGirl:["meditation"],homeClubMember:["homeClub"],chatterGirl:["telephoneGame"],umbrellaGirl:["sharedUmbrella"],failingStudent:["cheating", "makeupExam"],afterSchoolGal:["afterSchool"],windowHonorStudent:["studyAhead"],sukeban:["competitive"],classPresident:["earlyBird", "inspiration"],tableTennisPlayer:["makeupExam"],sportsManager:["sharedUmbrella"],rhythmicGymnast:["acrobat"],volleyballPlayer:["block"],relayRunner:["morningPractice", "earlyBird"],tennisPlayer:["morningPractice"],cheerClubMember:["inspiration", "telephoneGame"],kendoClubMember:["firstStrike", "counter"],basketballAce:["morningPractice", "afterSchool"],substituteKeeper:["stoneWall", "block", "homeClub"],gardeningClubMember:["afterSchool"],artClubMember:["shy"],photoClubMember:["studyAhead"],broadcastCommittee:["telephoneGame"],cleaningCommittee:["steadfast"],dramaClubMember:["cheating"],disciplineCommittee:["taunt", "ironWall"],quizClubMember:["earlyBird", "makeupExam"],windBandMember:["music", "supportRange", "telephoneGame"],studentCouncilMember:["inspiration", "sharedUmbrella", "counter"],nephilia:["soulEater", "deadQueen", "flight", "meditation"],meldy:["deathDiagnosis","resuscitation"],wraithSayo:["funeralBell", "lingeringAttachment", "earlyBird"],abyssHimari:["helper"],abyssKoharu:["regularClient"],abyssRino:["premiumClient"],abyssYumi:["bottleKeep"],abyssMiku:["businessCard", "changeable"],abyssMadoka:["helper", "supportRange"],abyssYui:["premiumClient", "composure"],abyssHina:["regularClient", "premiumClient", "elegance"],abyssTsumugi:["bottleKeep", "applause", "inspiration"],abyssKanon:["regularClient", "helper", "bottleKeep", "earlyBird"],abyssRuka:["businessCard"],abyssAnna:["brushOff"],abyssRena:["helper"],abyssEma:["regularClient"],abyssBeni:["popular", "competitive"],abyssNatsu:["businessCard", "tomboy"],abyssJuri:["bottleKeep", "terrainAdvantage"],abyssKaren:["regularClient","devotion"],abyssSara:["brushOff", "stoneWall", "businessCard"],abyssTsubaki:["businessCard", "popular", "counter", "ironWall"],abyssShizuku:["businessCard"],abyssMari:["popular"],abyssIto:["helper"],abyssHonoka:["premiumClient"],abyssRan:["regularClient", "businessCard"],abyssMio:["popular", "capricious"],abyssSae:["brushOff", "acrobat"],abyssKaguraShion:["businessCard", "enchantment", "supportRange"],abyssYukino:["bottleKeep", "composure", "premiumClient"],abyssReika:["popular", "enchantment", "brushOff", "bottleKeep"],springFlowerSeller:["shy"],seamstress:["devotion"],clogCourier:["tomboy"],pastryGirl:["frugal"],ferryGirl:["guide"],tavernGirl:["showoff"],bellGirl:["guide"],glassGirl:["competitive"],flagGirl:["inspiration"],cauldronCook:["luckyCharm"],shieldPage:["brave"],starChartApprentice:["shy"],lanternScout:["guide"],noviceSwordDancer:["competitive"],treasureAppraiser:["frugal"],trumpetApprentice:["luckyCharm"],meteorArcher:["showoff"],tinyHammerHero:["competitive"],balloonExplorer:["flight"],whiteWingWarder:["frugal"],moonRabbitGirl:["tomboy"],cloudSheepGirl:["guide"],nutSquirrelGirl:["showoff"],pearlMermaid:["shy"],windChimeFoxGirl:["devotion"],hatterCatGirl:["brave"],flowerCrownElf:["devotion"],sandSeaWolfGirl:["brave"],stardustDevil:["frugal"],amberHornDragonGirl:["luckyCharm"],courtMaid:["elegance","guide"],rosePerfumer:["capricious"],winemaker:["applause"],femaleCaptain:["terrainAdvantage","steadfast"],whiteGloveButler:["ambusher"],tavernDiva:["applause"],silverKnight:["loneWolf","ironWall"],redRoseLady:["elegance","composure"],palaceMage:["elegance","changeable"],maskedPhantomThief:["grace","acrobat"],teahouseOwner:["sociable"],scarletParasolArtist:["grace"],biwaPlayer:["composure"],blackHairedSwordswoman:["ambusher"],jadeApothecary:["venom"],foreignDancer:["changeable"],snowCamelliaMaiden:["elegance","grace"],hundredFlowerCourtesan:["allure","capricious"],goldenFanStrategist:["sociable","applause"],crimsonWarlord:["vengeance","desperation"],whiteSnakeBeauty:["venom"],blackPantherWarrior:["vengeance"],butterflyFairy:["flight","grace"],coralMermaid:["allure"],darkElfBeauty:["changeable"],whiteWolfHunter:["ambusher","supportRange"],moonlightVampire:["laceration","composure"],fallenAngelDiva:["flight","vengeance"],nineTailedFox:["allure","capricious"],azureDragonPrincess:["flight","ambusher"],sparrow:["flock"],tanuki:["feignDeath"],flyingSquirrel:["fleetfoot"],firefly:["supportRange"],pillBug:["carapace"],katydid:["firstStrike"],sikaDeer:["desperation"],kingfisher:["plunder"],rhinocerosBeetle:["steadfast"],stagBeetle:["rankSlayer"],takoyakiVendor:["supportRange"],goldfishGirl:["acrobat"],ramuneVendor:["earlyBird"],maskVendor:["allure"],cottonCandyVendor:["fleetfoot"],hyottoko:["acrobat"],fireworksMaker:[],mikoshiBearer:["unity"],taikoDrummer:["inspiration"],kaguraMaiden:[],lanternBoy:["loneWolf"],ghostSandals:["acrobat"],karakasa:["ironWall"],candyApple:["guts"],pinwheelSpirit:["earlyBird"],origamiCrane:["flight"],daruma:["guts"],manekiNeko:[],lionDancer:["unity"],goldfishDragon:["rankSlayer"],chronoa:["foresight","finalHour","flight","miracle"],bastet:["afterimage","timeSteal"],estelle:["recollection","meditation","supportRange"],chick:[],squirrel:[],hedgehog:[],mole:[],duck:[],piglet:[],hen:["stoneWall"],boar:[],alpaca:[],kangaroo:[],bakersDaughter:[],woodcutter:[],fisher:[],laundryGirl:[],postman:[],drunkard:["allure"],blacksmith:[],innkeeper:[],bard:[],dancer:[],candleBoy:[],jarFrog:[],cottonCloud:[],walkingCactus:[],ghostBroom:[],pebble:["ironWall","stoneWall"],gemHermitCrab:[],balloonFish:[],clockworkBeetle:[],spellbook:[],celestia:["stoneWall","ironWall","inspiration","miracle"],mireia:["counter","intercept","heavyArmor"],lynette:["stoneWall","inspiration","allure","ironWall"],calicoCat:[],shibaDog:[],whiteRabbit:[],bat:[],farmer:[],villageGirl:[],merchant:[],willOWisp:[],ghost:[],poisonMushroom:[],ogre:[],teito:["command","inspiration","counter","emperor"],rihito:["command","inspiration","strategist"],sho:["dualWield","quickness"],shogiClubMember:["inspiration"],libraryCommittee:["meditation"],ordinaryStudent:["counter"],judoClubMember:["taunt","counter","rage"],soccerClubMember:[],baseballClubMember:["counter"],mika:["allure","music","enchantment"],archeterna:["progenitorVampirism","progenitor","flight"],lucia:["laceration","flight","dualWield"],mirua:["laceration","flight","counter"],valeria:["bloodLoss","queen","taunt","counter","ironWall"],"kobold":["counter"],"mandragora":[],"metalSpider":["ironWall"],"apprenticeSwordsman":[],"apprenticeMage":[],"foxCub":[],"yuito":["counter", "intercept"],"iori":["counter", "intercept", "rage", "miracle"],"kyudoGirl":[],"trackGirl":[],"delinquent":[],"skeleton":["stoneWall"],"lizardman":[],"killerBee":["flight", "venom"],"mimic":["taunt"],"thief":[],"nun":["inspiration"],"owl":["flight"],"highMage":["meditation"],"kotone":["attention", "allure", "music", "lightMusic"],"shion":["attention", "counter", "rage", "music", "lightMusic"],"kanade":["command", "beat", "music", "lightMusic"],luna:['attention','allure'],meilin:['venom','dualWield'],lucrezia:['venom','meditation'],melusine:['venom','counter'],lichLord:['meditation'],iceWitch:['meditation'],magicGolem:['ironWall'],hathor:["counter","intercept","cowKin"],baal:["counter","intercept","rage","cowKin"],nandi:["counter","intercept","cowKin"],hamster:["dualWield"],orc:["counter"],dragon:["flight","ironWall"],nagi:['meikyoShisui','evasionCounter','suppa','command'],yuzu:['meikyoShisui','evasionCounter','suppa','assassination','dualWield'],kirin:["flight","inspiration"],fenrir:["counter"],dullahan:["ironWall"],kunoichi:["dualWield"],wyvern:["flight"],bandit:[],wolf:[],mikoto:['meikyoShisui','evasionCounter','dualWield','suppa'],adamantiteGolem:['taunt','ironWall','stoneWall','counter'],goldenBehemoth:['ironWall','taunt','counter'],ironGolem:['ironWall','stoneWall'],stoneTurtle:['taunt','ironWall'],shieldSoldier:['stoneWall'],gargoyle:['ironWall'],royalGuard:['ironWall'],heavyKnight:['heavyArmor','ironWall'],golem:['stoneWall','ironWall'],knight:['inspiration'],slime:['merge']};
  const names={...{"wellspring":"湧き水","seaBlessing":"海の祝福","erosion":"浸食","deepPrison":"深海の檻","aquaStep":"アクアステップ","bubbleVeil":"泡のヴェール"},...{"luringScent":"誘い香","returnKiss":"返礼のキス","dreamEater":"夢喰い","hotGaze":"熱視線","jealousy":"嫉妬","advanceBorrowing":"前借り","magicSense":"魔力感知","tyrant":"暴君","jointSurety":"連帯保証","giantSlayer":"大物喰い"},progenitorVampirism:"吸血",...{"hostessKiller":"キャバ嬢キラー","luckyStart":"ラッキースタート","doubleDice":"ダブルダイス","loadedHand":"イカサマの手","winningBet":"必勝の賭け","lastChance":"ラストチャンス","windfall":"一攫千金"},...{"reverseScale":"逆鱗","layeredScales":"重ね鱗","heatStorage":"蓄熱","gliding":"滑空","intimidation":"威圧","splashFire":"飛び火","huntingInstinct":"狩猟本能","shedding":"脱皮","metamorphosis":"変貌","nestGuard":"巣守り"},morningPractice:"朝練",studyAhead:"予習",cheating:"カンニング",makeupExam:"追試",sharedUmbrella:"相合傘",block:"ブロック",telephoneGame:"伝言ゲーム",lateHabit:"遅刻常習犯",homeClub:"帰宅部",afterSchool:"放課後",soulEater:"魂喰い",deadQueen:"死者の女王",deathDiagnosis:"死の診断",resuscitation:"蘇生処置",funeralBell:"弔いの鈴",lingeringAttachment:"未練",businessCard:"名刺交換",regularClient:"本指名",helper:"ヘルプ",premiumClient:"太客",brushOff:"あしらい上手",bottleKeep:"ボトルキープ",popular:"売れっ子",devotion:"一途",shy:"人見知り",tomboy:"おてんば",showoff:"お調子者",frugal:"倹約",luckyCharm:"お守り",guide:"道案内",competitive:"負けず嫌い",brave:"健気",changeable:"移り気",elegance:"気品",sociable:"社交家",grace:"華麗",applause:"喝采",composure:"余裕",terrainAdvantage:"地の利",ambusher:"待ち伏せ",capricious:"気まぐれ",vengeance:"仇討ち",rankSlayer:"下剋上",desperation:"背水",loneWolf:"孤高",flock:"群れ",firstStrike:"先制",plunder:"略奪",guts:"根性",acrobat:"軽業",steadfast:"踏ん張り",carapace:"甲殻",feignDeath:"擬死",fleetfoot:"健脚",supportRange:"援護",earlyBird:"早熟",unity:"結束",foresight:"未来視",finalHour:"終刻",afterimage:"残像",timeSteal:"時盗",recollection:"追憶",emperor:"帝王",strategist:"軍師",quickness:"瞬発",enchantment:"魔性",laceration:"裂傷",vampirism:"吸血",progenitor:"始祖",flurry:"血気乱舞",bloodLoss:"失血",queen:"女王",miracle:'奇跡',music:'音楽',lightMusic:'軽音',beat:'拍動',venom:'猛毒',attention:'注目',allure:'幻惑',meditation:'瞑想',cowKin:"牛娘",intercept:"迎撃",rage:"憤怒",suppa:'透波',command:'指揮',assassination:'暗殺',supportAttack:'支援',inspiration:'鼓舞',stoneWall:'守護',meikyoShisui:'明鏡',evasionCounter:'見切',heavyArmor:'重装甲',ironWall:'鉄壁',taunt:'挑発',counter:'反撃',dualWield:'二刀',merge:'合体',ambush:'奇襲',flight:'飛行'};
  assert.deepEqual(Object.keys(PASSIVES).sort(),Object.keys(names).sort());
  assert.deepEqual(json(PASSIVE_LOADOUTS),Object.fromEntries(Object.keys(MASTER).map(type=>[type,['supportAttack',...(traits[type]||[])]])));
  assert.ok(Object.isFrozen(PASSIVES));assert.ok(Object.isFrozen(PASSIVE_LOADOUTS));
  for(const [id,p] of Object.entries(PASSIVES)){assert.equal(p.id,id);assert.equal(p.name,names[id]);assert.ok(p.description);assert.ok(Object.isFrozen(p));}
  for(const [type,ids] of Object.entries(PASSIVE_LOADOUTS)){assert.ok(Object.isFrozen(ids));assert.deepEqual(json(E.passivesFor(type).map(p=>p.id)),json(ids));assert.equal(ids[0],'supportAttack');}
  assert.deepEqual(json(E.passivesFor('missing')),[]);
});

// #113: approved Lv1 values, assault at distance 1, shooter support +1, one matchup after guard.
// Use NoName fireflies with the same ATK/RNG for multi-shooter formations.
test('Inspiration adds zero to four orthogonal friendly knights before flooring on either side', () => {
  const adjacent=[[2,2],[4,2],[3,1],[3,3]], expected=[10,15,20,25,30];
  for(const side of ['player','enemy']) for(let n=0;n<=4;n++) {
    const other=side==='player'?'enemy':'player';
    const s=setup([unit('actor','knight',side,3,2),
      ...adjacent.slice(0,n).map(([x,y],i)=>unit(`knight${i}`,'knight',side,x,y)),
      unit('sameKing','king',side,0,4),unit('otherKing','king',other,6,4)],side);
    const info=E.combatInfo(s,'actor');
    assert.equal(info.baseAtk,10); assert.equal(info.atk,expected[n]); assert.equal(info.bonusAtk,expected[n]-10);
    assert.deepEqual(json(info.knightIds),Array.from({length:n},(_,i)=>`knight${i}`));
    assert.equal(info.passives[2].id,'inspiration');
  }
});

test('Inspiration excludes self, diagonal, hostile and dead knights and can strengthen kings', () => {
  const s=setup([unit('actor','orc','player',3,2),unit('diagonal','knight','player',2,1),
    unit('dead','knight','player',3,1,0),unit('hostile','knight','enemy',4,2),
    unit('pk','king','player',0,4),unit('ek','king','enemy',6,4)]);
  assert.equal(E.combatInfo(s,'actor').atk,16); assert.deepEqual(json(E.combatInfo(s,'actor').knightIds),[]);
  assert.equal(E.combatInfo(s,'diagonal').atk,10); assert.equal(E.combatInfo(s,'dead'),null); assert.equal(E.combatInfo(s,'missing'),null);
  s.units.push(unit('kingKnight','knight','player',0,3));
  assert.equal(E.combatInfo(s,'pk').atk,4);
});

test('Inspiration updates immediately after a knight moves adjacent and is then defeated', () => {
  const s=setup([unit('actor','orc','player',3,2),unit('n','knight','player',1,2,1),
    unit('a','archer','enemy',3,0),unit('pk','king','player',0,4),unit('ek','king','enemy',6,4)]);
  assert.equal(E.combatInfo(s,'actor').atk,16);
  action(s,{type:'move',unitId:'n',x:2,y:2}); assert.equal(E.combatInfo(s,'actor').atk,24);
  action(s,{type:'attack',unitId:'a',targetId:'n'});
  assert.equal(hp(s,'n'),0); assert.equal(E.combatInfo(s,'actor').atk,16); assert.deepEqual(json(E.combatInfo(s,'actor').knightIds),[]);
});

test('Every in-range supporting archer fires once in lexical ID order with no follow-up chain', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','orc','player',2,2),
    unit('u2','archer','player',1,2),unit('u10','archer','player',3,0),unit('outside','archer','player',6,4),
    unit('dead','archer','player',2,0,0),unit('target','golem','enemy',3,2),unit('ek','king','enemy',6,0)]);
  const beforeActions=s.totalActions, beforeTurn=s.turn;
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.deepEqual(json(hits(r).map(e=>[e.unitId,e.targetId,e.originalTargetId,e.followUp,e.damage])),
    [['actor','target','target',false,24],['u10','target','target',true,4],['u2','target','target',true,6]]);
  assert.equal(hp(s,'target'),162); assert.equal(s.totalActions,beforeActions+1); assert.equal(s.turn,beforeTurn+1); assert.equal(s.phase,'enemy');
});

test('An archer initiating an attack excludes itself from support attack and does not start support chains', () => {
  const s=setup([unit('pk','king','player',0,4),unit('starter','archer','player',2,2),
    unit('supporter','archer','player',1,2),unit('target','golem','enemy',3,2),unit('ek','king','enemy',6,4)]);
  const r=action(s,{type:'attack',unitId:'starter',targetId:'target'});
  assert.deepEqual(json(hits(r).map(e=>[e.unitId,e.followUp])),[['starter',false],['supporter',true]]);
  assert.equal(hp(s,'target'),189);
});

test('Support attack uses its own current inspired ATK at the shared combo percentage with flooring and minimum one', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','orc','player',2,2),
    unit('archer','archer','player',0,2),unit('knight','knight','player',0,1),
    unit('target','golem','enemy',3,2),unit('ek','king','enemy',6,4)]);
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.deepEqual(json(hits(r).map(e=>e.damage)),[24,6]); assert.equal(hp(s,'target'),166);
});

test('A protected original target stays the range reference even after its first guard dies', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','orc','player',2,2),
    unit('support','archer','player',0,2),unit('target','slime','enemy',3,2),
    unit('guard','golem','enemy',4,2,1),unit('ek','king','enemy',6,4)]);
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.deepEqual(json(hits(r).map(e=>[e.unitId,e.targetId,e.originalTargetId,e.damage])),
    [['actor','guard','target',24],['support','target','target',13]]);
  assert.equal(hp(s,'guard'),0); assert.equal(hp(s,'target'),89);
  assert.deepEqual(json(s.candidates),['golem']);
});

test('An archer in range of only the guard does not support an out-of-range original target', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','orc','player',4,1),
    unit('support','archer','player',0,1),unit('target','slime','enemy',4,2),
    unit('guard','golem','enemy',3,2),unit('ek','king','enemy',6,4)]);
  // Guard is distance four from the archer; the original target is distance five.
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.equal(hits(r).length,1); assert.equal(hits(r)[0].targetId,'guard'); assert.equal(hp(s,'target'),102);
});

test('Support stops immediately when a normal hit or a follow-up defeats the original nonking', () => {
  for(const normalKill of [true,false]) {
    const s=setup([unit('pk','king','player',0,4),unit('actor',normalKill?'dragon':'slime','player',2,2),
      unit('a','archer','player',1,2),unit('z','archer','player',3,0),
      unit('target','slime','enemy',3,2,normalKill?6:14),unit('ek','king','enemy',6,4)]);
    const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
    assert.deepEqual(json(hits(r).map(e=>e.unitId)),normalKill?['actor']:['actor','a']);
    assert.equal(hp(s,'target'),0); assert.deepEqual(json(s.candidates),['slime']);
    assert.equal(r.events.filter(e=>e.type==='death').length,1); assert.equal(s.totalActions,1);
  }
});

test('A guard protects a king and absorbs overkill without overflow to the original target on both sides', () => {
  for(const side of ['player','enemy']) {
    const other=side==='player'?'enemy':'player';
    const s=setup([unit('ownKing','king',side,0,4),unit('actor','dragon',side,2,2),
      unit('target','king',other,3,2,1),unit('guard','golem',other,4,2,1)],side);
    assert.equal(E.combatInfo(s,'target').guardId,'guard');
    const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
    assert.equal(hp(s,'target'),1); assert.equal(hp(s,'guard'),0); assert.equal(s.phase,other);
    assert.deepEqual(json(guards(r)),[{type:'guard',unitId:'guard',protectedId:'target',attackerId:'actor',damage:18}]);
    assert.deepEqual([hits(r)[0].hpBefore,hits(r)[0].hpAfter,hits(r)[0].damage],[1,0,18]);
    assert.equal(E.combatInfo(s,'target').guardId,null);
  }
});

test('Guard priority uses current HP descending and then lexical ID order, excluding self and diagonal enemies', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','archer','player',0,2),
    unit('target','slime','enemy',3,2),unit('u2','golem','enemy',4,2,29),unit('u10','golem','enemy',3,1,33),
    unit('lower','golem','enemy',2,2,10),unit('diagonal','golem','enemy',4,3),
    unit('hostile','golem','player',3,3),unit('ek','king','enemy',6,4)]);
  assert.deepEqual(json(E.combatInfo(s,'target').guardIds),['u10','u2','lower']);
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.equal(guards(r)[0].unitId,'u10'); assert.equal(hp(s,'u10'),20); assert.equal(hp(s,'u2'),29);
  assert.equal(E.combatInfo(s,'target').guardId,'u2');
  const lone=setup([unit('target','golem','enemy',3,2),unit('pk','king','player',0,4),unit('ek','king','enemy',6,4)]);
  assert.equal(E.combatInfo(lone,'target').guardId,null);
});

test('Guard selection is recalculated before every hit even while all guards survive', () => {
  const s=setup([unit('pk','king','player',0,4),unit('starter','archer','player',0,2),
    unit('a','archer','player',1,2),unit('b','archer','player',3,4),unit('target','slime','enemy',3,2),
    unit('gA','golem','enemy',3,1,31),unit('gB','golem','enemy',4,2,30),unit('ek','king','enemy',6,4)]);
  const r=action(s,{type:'attack',unitId:'starter',targetId:'target'});
  assert.deepEqual(json(guards(r).map(e=>e.unitId)),['gA','gB','gA']);
  assert.deepEqual([hp(s,'gA'),hp(s,'gB'),hp(s,'target')],[22,26,102]);
});

test('A redirected hit never redirects recursively to a second golem', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','archer','player',0,2),
    unit('target','golem','enemy',3,2),unit('guard','golem','enemy',4,2),unit('recursive','golem','enemy',5,2),
    unit('ek','king','enemy',6,4)]);
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.equal(guards(r).length,1); assert.equal(guards(r)[0].unitId,'guard');
  assert.deepEqual([hp(s,'target'),hp(s,'guard'),hp(s,'recursive')],[196,193,196]);
});

test('Dead or distant golems never protect, while a defeated selected guard is removed immediately', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','orc','player',2,2),
    unit('target','slime','enemy',3,2),unit('dead','golem','enemy',4,2,0),
    unit('diagonal','golem','enemy',4,3),unit('ek','king','enemy',6,4)]);
  assert.equal(E.combatInfo(s,'target').guardId,null);
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.equal(guards(r).length,0); assert.equal(hp(s,'target'),78);
});

function guardedKingFinish(side='player',floor=1) {
  const other=side==='player'?'enemy':'player';
  const s=setup([unit('ownKing','king',side,0,4),unit('actor','dragon',side,2,2),
    unit('a','archer',side,1,2),unit('z','archer',side,3,0),
    unit('target','king',other,3,2,1),unit('guard','golem',other,4,2,1)],side);
  s.floor=floor; hand(s,'held-orc1','orc','player'); hand(s,'held-orc2','orc','player'); return s;
}

test('Guard death permits support to finish the king, then victory/100F rewards commit once and remaining support stops', () => {
  for(const floor of [1,100]) {
    const s=guardedKingFinish('player',floor), count=s.roster.length, turn=s.turn;
    const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
    assert.equal(s.phase,floor===100?'clear':'victory');
    assert.deepEqual(json(hits(r).map(e=>[e.unitId,e.targetId])),[['actor','guard'],['a','target']]);
    assert.deepEqual(json(s.lastRewards).sort(),['orc','orc']);assert.equal(s.acquisition.candidates.length,1);if(floor===100)assert.equal(s.expeditionResult,null);Core.acquire(s,'guard',()=>0);acknowledgeAcquisition(s);assert.deepEqual(json(s.lastRewards).sort(),['golem','orc','orc']);assert.equal(s.candidates.length,0);
    assert.equal(s.roster.length,count+1); assert.equal(new Set(s.roster.map(r=>r.id)).size,s.roster.length);
    assert.equal(s.totalActions,1); assert.equal(s.turn,turn);
    assert.deepEqual(json(r.events.filter(e=>e.type==='death').map(e=>e.unitId)),['guard','target']);
    const before=json(s); assert.equal(E.act(s,{type:'attack',unitId:'z',targetId:'target'}).ok,false); assert.deepEqual(json(s),before);
  }
});

test('A follow-up killing the friendly king retains owned captures and completes only one action', () => {
  const s=guardedKingFinish('enemy'), count=s.roster.length, turn=s.turn;
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.equal(s.phase,'defeat'); assert.equal(s.candidates.length,0); assert.equal(s.lastRewards.length,2);
  assert.equal(s.roster.length,count); assert.equal(s.totalActions,1); assert.equal(s.turn,turn);
  assert.deepEqual(json(hits(r).map(e=>e.unitId)),['actor','a']);
});

test('Full attack prediction matches ordered events, actual HP loss, rewards, counters and outcome without mutation', () => {
  for(const side of ['player','enemy']) for(const floor of [1,100]) {
    const s=guardedKingFinish(side,floor); s.history={actor:[{x:1,y:2}]}; s.log=['prediction sentinel'];
    const p=predictMatchesAct(s,'actor','target');
    assert.equal(p.damageById.guard,1); assert.equal(p.damageById.target,1);
    assert.deepEqual(json(p.killedIds),['guard','target']); assert.equal(p.kingKilledId,'target'); assert.equal(p.terminal,true);
  }
});

test('Nonterminal prediction includes dynamic guard reselection and inspired support on either side', () => {
  for(const side of ['player','enemy']) {
    const other=side==='player'?'enemy':'player';
    const s=setup([unit('pk','king',side,0,4),unit('actor','archer',side,0,2),
      unit('a','archer',side,1,2),unit('b','archer',side,3,4),unit('n','knight',side,3,3),
      unit('target','slime',other,3,2),unit('gA','golem',other,3,1,45),
      unit('gB','golem',other,4,2,30),unit('ek','king',other,6,4)],side);
    const p=predictMatchesAct(s,'actor','target');
    assert.equal(p.terminal,false); assert.equal(p.kingKilledId,null);
    assert.deepEqual(json(p.damageById),{gA:16,gB:30}); assert.equal(hp(p.state,'target'),102);
  }
});

test('Invalid predictions and actions preserve all state even when passives are available', () => {
  const s=guardedKingFinish();
  for(const [actor,target] of [['missing','target'],['actor','missing'],['actor','a'],['target','actor'],['z','ownKing']]) {
    const p=predictMatchesAct(s,actor,target); assert.equal(p.ok,false);
  }
  s.phase='victory'; assert.equal(predictMatchesAct(s,'actor','target').ok,false);
  // VER.092: reuse this atomicity case for a former non-holder on both sides.
  for(const side of ['player','enemy']) {
    const other=side==='player'?'enemy':'player';
    const moved=setup([unit('m','orc',side,1,2),unit('t','slime',other,3,2,500,{maxHp:500}),unit('mk','king',side,0,4),unit('tk','king',other,6,4)],side);
    const prior=json(moved);let draws=0;
    assert.equal(Core.canAmbush(moved,'m'),true);
    assert.ok(Core.ambushTargets(moved,'m',2,2).some(p=>p.id==='t'));
    assert.deepEqual(json(moved),prior);
    const bad=Core.act(moved,{type:'ambush',unitId:'m',x:3,y:2,targetId:'t'},()=>{draws++;return .99;});
    assert.equal(bad.ok,false);assert.equal(draws,0);assert.deepEqual(json(moved),prior);
    const predicted=Core.predictAction(moved,{type:'ambush',unitId:'m',x:2,y:2,targetId:'t'});
    assert.equal(predicted.ok,true);assert.deepEqual(json(moved),prior);
    const done=Core.act(moved,{type:'ambush',unitId:'m',x:2,y:2,targetId:'t'},()=>.99,()=>.99);
    assert.equal(done.ok,true);assert.equal(moved.totalActions,prior.totalActions+1);
    assert.equal(done.events.filter(e=>e.type==='move').length,1);
    assert.equal(hits(done).filter(e=>e.unitId==='m'&&!e.followUp).length,1);
    assert.equal(moved.phase,other);assert.deepEqual([moved.units.find(p=>p.id==='m').x,moved.units.find(p=>p.id==='m').y],[2,2]);
  }

});

test('Prediction stays exact and non-destructive throughout seeded passive fights for both active sides', () => {
  for(let trial=0;trial<4;trial++) {
    const math=Object.create(Math); let seed=0x600000+trial;
    math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/0x100000000);
    const c=vm.createContext({Math:math}); vm.runInContext(source,c); const engine=c.Sekasoko.Engine;
    const s=engine.createRun(armyCollection()); s.floor=trial%2?5:10; engine.startBattle(s);armyCollection.seedEnemies(s,c.Sekasoko.MASTER,c.Sekasoko.ARMY_RULES.enemySlots);
    for(let step=0;step<100&&['player','enemy'].includes(s.phase);step++) {
      const actors=s.units.filter(u=>u.side===s.phase);
      const options=actors.flatMap(u=>engine.targets(s,u.id).map(t=>[u.id,t.id]));
      if(options.length) {
        const [actor,target]=options[(step*7+trial)%options.length]; predictMatchesAct(s,actor,target);
        action(s,{type:'attack',unitId:actor,targetId:target});
      } else {
        const moves=actors.flatMap(u=>engine.moves(s,u.id).map(p=>({type:'move',unitId:u.id,x:p.x,y:p.y})));
        action(s,moves.length?moves[(step*3+trial)%moves.length]:{type:'wait'});
      }
    }
  }
});

test('AI recognizes a king kill supplied by inspired and supporting damage rather than base ATK', () => {
  const s=setup([unit('pk','king','player',3,2,29),unit('other','slime','player',4,0,1),
    unit('actor','slime','enemy',2,2),unit('support','archer','enemy',3,4),
    unit('n','knight','enemy',2,4),unit('ek','king','enemy',6,4)],'enemy');
  // No base attack is lethal. Even assault + one inspired shooter deals only 25.
  // Add a second archer so a real sequence kills the king although no base attack does.
  s.units.push(unit('support2','archer','enemy',5,2));
  const before=json(s), selected=E.chooseAI(s); assert.deepEqual(json(s),before,'AI selection itself is non-destructive');
  assert.equal(selected.type,'attack'); assert.equal(selected.targetId,'pk');
  const prediction=predictMatchesAct(s,selected.unitId,selected.targetId);
  assert.equal(prediction.kingKilledId,'pk'); action(s,selected); assert.equal(s.phase,'defeat');
});

test('AI does not mistake a guarded low-HP king for an immediate kill and chooses a real capture', () => {
  const s=setup([unit('pk','king','player',3,2,1),unit('guard','golem','player',4,2),
    unit('victim','slime','player',3,0,1),unit('actor','archer','enemy',2,1),unit('ek','king','enemy',6,4)],'enemy');
  const p=E.predictAttack(s,'actor','pk'); assert.equal(p.kingKilledId,null); assert.equal(p.damageById.pk,undefined);
  const selected=E.chooseAI(s); assert.equal(selected.type,'attack'); assert.equal(selected.targetId,'victim');
  action(s,selected); assert.equal(s.phase,'player'); assert.equal(hp(s,'pk'),1); assert.equal(hp(s,'victim'),0);
});


test('AI resolves a guard death followed by inspired support before choosing a king kill over another capture', () => {
  const s=setup([unit('pk','king','player',3,2,1),unit('guard','golem','player',4,2,1),
    unit('victim','slime','player',3,0,1),unit('actor','archer','enemy',2,1),
    unit('support','archer','enemy',1,2),unit('n','knight','enemy',1,3),unit('ek','king','enemy',6,4)],'enemy');
  const selected=E.chooseAI(s); assert.equal(selected.type,'attack'); assert.equal(selected.targetId,'pk');
  const p=predictMatchesAct(s,selected.unitId,selected.targetId);
  assert.equal(p.kingKilledId,'pk'); assert.deepEqual(json(p.killedIds),['guard','pk']);
  action(s,selected); assert.equal(s.phase,'defeat'); assert.equal(hp(s,'victim'),1);
});


function assertNoImmediateKingKill(s,kingId) {
  for(const actor of s.units.filter(u=>u.side===s.phase)) for(const target of E.targets(s,actor.id)) {
    const p=E.predictAttack(s,actor.id,target.id);
    assert.notEqual(p.kingKilledId,kingId,`${actor.id} can defeat ${kingId} by attacking ${target.id}`);
  }
}

test('AI evaluates guard protection on the candidate move state and does not expose its king to a one-action kill', () => {
  const s=setup([unit('eK','king','enemy',6,2,2),unit('eG','golem','enemy',5,2),
    unit('eS','slime','enemy',4,4),unit('pA','archer','player',3,2),unit('pK','king','player',0,4)],'enemy');
  const unsafe=json(s); action(unsafe,{type:'move',unitId:'eG',x:4,y:2});
  assert.equal(E.predictAttack(unsafe,'pA','eK').kingKilledId,'eK','withdrawing this guard really exposes the king');
  const before=json(s), selected=E.chooseAI(s); assert.deepEqual(json(s),before);
  action(s,selected); assertNoImmediateKingKill(s,'eK'); assert.equal(hp(s,'eK'),2);
});

test('AI includes enemy support attack when predicting the king danger after its own move', () => {
  const s=setup([unit('eK','king','enemy',5,2,20),unit('pG','goblin','player',3,2),
    unit('pA','archer','player',5,0),unit('pK','king','player',0,4)],'enemy');
  const unsafe=json(s);Object.assign(unsafe.units.find(p=>p.id==='eK'),{x:4,y:2});unsafe.phase='player'; // Hypothetical unsafe candidate; stone kings themselves cannot move.
  const threat=E.predictAttack(unsafe,'pG','eK');
  assert.equal(threat.kingKilledId,'eK'); assert.deepEqual(json(hits(threat).map(e=>e.damage)),[15,9]);
  const before=json(s), selected=E.chooseAI(s); assert.deepEqual(json(s),before);
  action(s,selected); assertNoImmediateKingKill(s,'eK'); assert.equal(hp(s,'eK'),20);
});


test('A legal king plus eleven shooters resolves all twelve combo hits once with guard absorption and exact prediction', () => {
  const occupied=new Set(['2,2','3,2','4,2','6,4']), positions=[];
  for(let y=0;y<5;y++) for(let x=0;x<7;x++) {
    if(Math.abs(x-3)+Math.abs(y-2)<=3&&!occupied.has(`${x},${y}`)) positions.push({x,y});
  }
  const archerIds=Array.from({length:11},(_,i)=>`a${String(i).padStart(2,'0')}`);
  const s=setup([unit('actor','king','player',2,2),
    ...archerIds.map((id,i)=>unit(id,'firefly','player',positions[i].x,positions[i].y)),
    unit('target','golem','enemy',3,2),unit('guard','golem','enemy',4,2,17,{maxHp:17}),unit('ek','king','enemy',6,4)]);
  s.roster=archerIds.map((id,i)=>({id:`owned${i}`,type:'firefly'})); s.formation=s.roster.map(r=>r.id);
  assert.equal(s.units.filter(u=>u.side==='player').length,12);
  assert.equal(new Set(s.units.map(u=>`${u.x},${u.y}`)).size,s.units.length);
  const p=predictMatchesAct(s,'actor','target'); assert.deepEqual(json(p.damageById),{guard:17,target:112});
  const beforeTurn=s.turn, beforeActions=s.totalActions;
  const r=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.equal(hits(r).length,12); assert.deepEqual(json(hits(r).map(e=>e.unitId)),['actor',...archerIds]);
  assert.deepEqual(json(hits(r).map(e=>e.followUp)),[false,...Array(11).fill(true)]);
  assert.deepEqual(json(hits(r).map(e=>e.damage)),[3,4,6,7,9,10,12,13,15,16,18,19]);assert.ok(hits(r).every(e=>e.originalTargetId==='target'));
  assert.deepEqual(json(hits(r).map(e=>e.targetId)),[...Array(4).fill('guard'),...Array(8).fill('target')]);
  assert.equal(guards(r).length,4); assert.deepEqual(json(s.candidates),['golem']);
  assert.equal(r.events.filter(e=>e.type==='death'&&e.unitId==='guard').length,1);
  assert.equal(hp(s,'guard'),0); assert.equal(hp(s,'target'),84); assert.equal(s.phase,'enemy');
  assert.equal(s.totalActions,beforeActions+1); assert.equal(s.turn,beforeTurn+1);
});

function captureFixture(side='player') {
  const other=side==='player'?'enemy':'player';
  const s=setup([unit('ownKing','king',side,side==='player'?0:6,4),
    unit('actor','dragon',side,side==='player'?2:4,2),unit('captured','slime',other,3,2,1),
    unit('otherKing','king',other,side==='player'?6:0,4)],side);
  const original=json(s.units.find(u=>u.id==='captured'));
  const result=action(s,{type:'attack',unitId:'actor',targetId:'captured'});
  return {s,original,result};
}
function cycleFixture() {
  const s=setup([unit('pk','king','player',0,4),unit('actor','dragon','player',2,2,88,{battleBonus:{atk:200}}),
    unit('captured','slime','enemy',3,2,1),unit('enemyDragon','dragon','enemy',6,2,88,{battleBonus:{atk:200}}),unit('ek','king','enemy',6,4,1)]);
  action(s,{type:'attack',unitId:'actor',targetId:'captured'}); return s;
}

test('Every starting board individual has immutable-origin metadata and hands start empty', () => {
  const s=E.createRun(); assert.deepEqual(json(s.hands),{player:[],enemy:[]}); assert.equal(s.battleFinalized,false);
  assertInventory(s); assert.deepEqual(json(E.rewardPreview(s)),[]);
  for(const u of s.units) {
    assert.equal(u.originSide,u.side); assert.equal(u.currentSide,u.side);
    if(u.side==='player'&&u.type!=='king') assert.equal(s.roster.find(r=>r.id===u.rosterId)?.type,u.type);
    else if(u.side==='player') assert.equal(u.rosterId,s.kingId);
    else assert.equal(u.rosterId,null);
  }
  assert.equal(new Set(s.units.filter(u=>u.side==='player'&&u.type!=='king').map(u=>u.rosterId)).size,11);
});

test('Normal captures on either side preserve the real individual and change only current allegiance and board location', () => {
  for(const side of ['player','enemy']) {
    const {s,original,result}=captureFixture(side), captive=s.hands[side][0];
    assert.equal(s.units.some(u=>u.id===original.id),false); assert.equal(captive.id,original.id);
    assert.deepEqual([captive.type,captive.originSide,captive.rosterId],[original.type,original.originSide,original.rosterId]);
    assert.deepEqual([captive.side,captive.currentSide,captive.location,captive.hp,captive.x,captive.y],[side,side,'hand',0,null,null]);
    assert.deepEqual(json(result.events.filter(e=>e.type==='capture').map(e=>({unitId:e.unitId,unitType:e.unitType,side:e.side,fromSide:e.fromSide,originSide:e.originSide,rosterId:e.rosterId,from:e.from}))),
      [{unitId:original.id,unitType:original.type,side,fromSide:original.side,originSide:original.originSide,rosterId:original.rosterId,from:{x:original.x,y:original.y}}]);
    assert.equal(result.events.some(e=>e.type==='candidate'),false); assert.equal(s.lastRewards.length,0);
    assertInventory(s); assert.equal(s.roster.filter(r=>r.id===original.rosterId).length,original.originSide==='player'?1:0);
  }
});

test('Repeated capture and redeployment conserve the same battle ID and original ownership over six allegiance changes', () => {
  const s=cycleFixture(), ids=allPieces(s).map(u=>u.id), roster=json(s.roster), history=[];
  for(let cycle=0;cycle<3;cycle++) {
    action(s,{type:'wait'});
    action(s,{type:'deploy',unitId:'captured',x:5,y:2}); assert.equal(hp(s,'captured'),102);
    action(s,{type:'attack',unitId:'enemyDragon',targetId:'captured'}); assertInventory(s,ids);
    history.push(s.hands.enemy.find(u=>u.id==='captured').side);
    action(s,{type:'wait'}); action(s,{type:'deploy',unitId:'captured',x:3,y:2});
    action(s,{type:'attack',unitId:'actor',targetId:'captured'}); assertInventory(s,ids);
    const u=s.hands.player.find(u=>u.id==='captured'); history.push(u.side);
    assert.equal(u.originSide,'enemy'); assert.equal(u.rosterId,null); assert.deepEqual(json(s.roster),roster);
  }
  assert.deepEqual(history,['enemy','player','enemy','player','enemy','player']);
  assert.deepEqual(json(E.rewardPreview(s).map(r=>r.unitId)),['captured']);
});

test('Every one of the 35 cells is checked for deployment on both sides, including hostile territory and king adjacency', () => {
  for(const side of ['player','enemy']) {
    const {s}=captureFixture(side); action(s,{type:'wait'});
    const occupied=new Set(s.units.map(u=>`${u.x},${u.y}`));
    const before=json(s), squares=E.deploymentSquares(s,'captured'); assert.deepEqual(json(s),before);
    assert.equal(squares.length,35-occupied.size);
    for(let y=0;y<5;y++) for(let x=0;x<7;x++) {
      const copy=json(s), snapshot=json(copy), result=E.act(copy,{type:'deploy',unitId:'captured',x,y});
      assert.equal(result.ok,!occupied.has(`${x},${y}`),`${side} (${x},${y})`);
      if(!result.ok) { assert.deepEqual(json(copy),snapshot); continue; }
      const deployed=copy.units.find(u=>u.id==='captured');
      assert.deepEqual([deployed.x,deployed.y,deployed.hp,deployed.maxHp,deployed.side,deployed.currentSide,deployed.location],[x,y,102,102,side,side,'board']);
      assert.equal(copy.hands[side].length,0); assert.equal(copy.totalActions,s.totalActions+1); assert.equal(copy.turn,s.turn+1);
      assert.equal(copy.phase,side==='player'?'enemy':'player'); assert.equal(result.events.filter(e=>e.type==='deploy').length,1);
      assert.equal(result.events.some(e=>['move','attack'].includes(e.type)),false); assertInventory(copy);
      const after=json(copy); assert.equal(E.act(copy,{type:'move',unitId:'captured',x:3,y:3}).ok,false); assert.deepEqual(json(copy),after);
    }
    assert.ok(squares.some(p=>p.x===(side==='player'?6:0)&&p.y===3),'enemy king adjacent cell is eligible');
  }
});

test('Deployment rejects missing, foreign, board, king, occupied, fractional, out-of-board and out-of-turn input atomically', () => {
  const {s}=captureFixture(); action(s,{type:'wait'});
  hand(s,'foreign','goblin','enemy',{originSide:'player',rosterId:'owned-foreign'});
  const base=json(s);
  const invalid=[
    {type:'deploy',unitId:'missing',x:3,y:2},{type:'deploy',unitId:'foreign',x:3,y:2},
    {type:'deploy',unitId:'actor',x:3,y:2},{type:'deploy',unitId:'captured',x:2,y:2},
    {type:'deploy',unitId:'captured',x:-1,y:0},{type:'deploy',unitId:'captured',x:7,y:0},
    {type:'deploy',unitId:'captured',x:0,y:-1},{type:'deploy',unitId:'captured',x:0,y:5},
    {type:'deploy',unitId:'captured',x:.5,y:0},{type:'deploy',unitId:'captured',x:0,y:NaN}
  ];
  for(const input of invalid) { const copy=json(base), before=json(copy); assert.equal(E.act(copy,input).ok,false); assert.deepEqual(json(copy),before); }
  const royal=json(base); hand(royal,'fakeKing','king','player',{originSide:'player'});
  assert.deepEqual(json(E.deploymentSquares(royal,'fakeKing')),[]);
  const royalBefore=json(royal); assert.equal(E.act(royal,{type:'deploy',unitId:'fakeKing',x:3,y:2}).ok,false); assert.deepEqual(json(royal),royalBefore);
  const wrongTurn=json(base); wrongTurn.phase='enemy'; const snapshot=json(wrongTurn);
  assert.equal(E.act(wrongTurn,{type:'deploy',unitId:'captured',x:3,y:2}).ok,false); assert.deepEqual(json(wrongTurn),snapshot);
  const ended=json(base); ended.phase='victory'; const endedBefore=json(ended);
  assert.equal(E.act(ended,{type:'deploy',unitId:'captured',x:3,y:2}).ok,false); assert.deepEqual(json(ended),endedBefore);
});

test('A captured piece can become the thirteenth player unit without changing initial formation limits', () => {
  const s=E.createRun(), actor=s.units.find(u=>u.side==='player'&&u.type==='archer');
  const target=s.units.find(u=>u.side==='enemy'&&u.x===4&&u.y===4); target.hp=1;
  action(s,{type:'attack',unitId:actor.id,targetId:target.id}); action(s,{type:'wait'});
  assert.equal(s.hands.player.length,1); assert.equal(s.units.filter(u=>u.side==='player').length,12);
  assert.ok(E.deploymentSquares(s,target.id).some(p=>p.x===3&&p.y===2));
  action(s,{type:'deploy',unitId:target.id,x:3,y:2});
  assert.equal(s.units.filter(u=>u.side==='player').length,13); assert.equal(s.hands.player.length,0); assert.equal(s.formation.length,11); assertInventory(s);
});

test('Hands have no eleven-piece limit and deploying a captive has no formation-cost charge', () => {
  const s=E.createRun(), nonKings=s.units.filter(u=>u.type!=='king'); s.units=s.units.filter(u=>u.type==='king');
  s.hands.player=nonKings.map(u=>({...u,side:'player',currentSide:'player',location:'hand',hp:0,x:null,y:null}));
  assert.equal(s.hands.player.length,22); assertInventory(s);
  action(s,{type:'deploy',unitId:nonKings[0].id,x:3,y:2}); assert.equal(s.hands.player.length,21); assertInventory(s);
  const types=[...Array(5).fill('dragon'),...Array(5).fill('slime')], cells=[];
  for(let y=0;y<5;y++) for(let x=0;x<3;x++) if(!(x===0&&y===4)) cells.push({x,y});
  const costly=setup([unit('pk','king','player',0,4),...types.map((type,i)=>unit(`p${i}`,type,'player',cells[i].x,cells[i].y)),unit('ek','king','enemy',6,4)]);
  costly.roster=costly.units.filter(u=>u.side==='player'&&u.type!=='king').map(u=>({id:u.rosterId,type:u.type})); costly.formation=costly.roster.map(r=>r.id); hand(costly,'freeDragon','dragon','player');
  action(costly,{type:'deploy',unitId:'freeDragon',x:6,y:3}); assertInventory(costly);
});

test('A captured knight is inactive in hand and its redeployment immediately inspires only its new allies', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','orc','player',2,2),
    unit('n','knight','enemy',3,2,1),unit('enemyOrc','orc','enemy',3,1),unit('ek','king','enemy',6,4)]);
  assert.equal(E.combatInfo(s,'enemyOrc').atk,24);
  action(s,{type:'attack',unitId:'actor',targetId:'n'});
  assert.equal(E.combatInfo(s,'actor').atk,16); assert.equal(E.combatInfo(s,'enemyOrc').atk,16);
  assert.equal(E.combatInfo(s,'n'),null); assert.deepEqual(json(E.moves(s,'n')),[]); assert.deepEqual(json(E.targets(s,'n')),[]);
  action(s,{type:'wait'}); action(s,{type:'deploy',unitId:'n',x:2,y:1});
  assert.equal(E.combatInfo(s,'actor').atk,24); assert.equal(E.combatInfo(s,'enemyOrc').atk,16);
});

test('A captured archer cannot support from hand but supports immediately after a full-HP redeployment', () => {
  const s=setup([unit('pk','king','player',0,0),unit('actor','dragon','player',2,2),
    unit('a','archer','enemy',3,2,1),unit('target','golem','enemy',2,4,100,{maxHp:100}),unit('ek','king','enemy',6,4)]);
  action(s,{type:'attack',unitId:'actor',targetId:'a'}); action(s,{type:'wait'});
  const first=action(s,{type:'attack',unitId:'actor',targetId:'target'}); assert.equal(hits(first).length,1); assert.equal(hp(s,'target'),78);
  action(s,{type:'wait'}); action(s,{type:'deploy',unitId:'a',x:0,y:4}); assert.equal(hp(s,'a'),40);
  action(s,{type:'wait'}); const second=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.deepEqual(json(hits(second).map(e=>[e.unitId,e.followUp])),[['actor',false],['a',true]]); assert.equal(hp(s,'target'),46);
});

test('A captured golem in hand cannot guard, and redeployment protects its new king immediately', () => {
  const s=setup([unit('pk','king','player',0,4,1),unit('actor','dragon','player',2,2),
    unit('g','golem','enemy',3,2,1),unit('a','archer','enemy',3,4),unit('ek','king','enemy',6,0)]);
  action(s,{type:'attack',unitId:'actor',targetId:'g'}); assert.equal(E.predictAttack(s,'a','pk').kingKilledId,'pk');
  action(s,{type:'wait'}); action(s,{type:'deploy',unitId:'g',x:0,y:3});
  assert.equal(E.combatInfo(s,'pk').guardId,'g'); assert.equal(E.predictAttack(s,'a','pk').kingKilledId,null);
  action(s,{type:'attack',unitId:'a',targetId:'pk'}); assert.equal(hp(s,'pk'),1); assert.equal(hp(s,'g'),193);
});

test('Victory draws exclude enemy-held temporary captures and commit eligible individuals once', () => {
  const held=cycleFixture(), deployed=json(held); action(deployed,{type:'wait'}); action(deployed,{type:'deploy',unitId:'captured',x:5,y:2});
  const enemyHeld=json(deployed); action(enemyHeld,{type:'attack',unitId:'enemyDragon',targetId:'captured'});
  const enemyBoard=json(enemyHeld); action(enemyBoard,{type:'wait'}); action(enemyBoard,{type:'deploy',unitId:'captured',x:3,y:2});
  for(const [s,acquired] of [[held,true],[deployed,true],[enemyHeld,false],[enemyBoard,false]]) {
    const originalCount=s.roster.length;
    if(s.phase==='enemy') action(s,{type:'wait'});
    assert.equal(E.rewardPreview(s).some(r=>r.unitId==='captured'),acquired);
    const actor=s.units.find(u=>u.id==='actor'); actor.x=5; actor.y=4;
    action(s,{type:'attack',unitId:'actor',targetId:'ek'});
    assert.equal(s.phase,'victory');assert.equal(s.roster.length,originalCount);if(acquired){assert.equal(Core.acquire(s,'captured',()=>0).result.success,true);acknowledgeAcquisition(s);}
    assert.deepEqual(json(s.lastRewardDetails.map(r=>r.unitId)),acquired?['captured']:[]);
    assert.deepEqual(json(s.lastRewards),acquired?['slime']:[]);
    assert.equal(s.lastRewardDetails.some(r=>['enemyDragon','ek'].includes(r.unitId)),false);
    if(acquired) assert.equal(s.roster.find(r=>r.id===s.lastRewardDetails[0].rosterId)?.type,'slime');
    const after=json(s); assert.equal(E.act(s,{type:'wait'}).ok,false); assert.deepEqual(json(s),after); assertInventory(s);
  }
});

test('Original player ownership IDs return without reacquisition in every location, result and final floor', () => {
  for(const floor of [1,100]) for(const win of [true,false]) for(const mode of ['player-board','player-hand','enemy-board','enemy-hand']) {
    const s=setup([unit('pk','king','player',0,4),unit('owned','knight','player',2,2),
      unit('enemyActor','dragon','enemy',3,2),unit('ek','king','enemy',6,4)],'player'); s.floor=floor;
    const u=s.units.find(p=>p.id==='owned'), rosterBefore=json(s.roster), rid=u.rosterId;
    const [side,location]=mode.split('-'); u.side=side; u.currentSide=side; u.location=location;
    if(location==='hand') { s.units=s.units.filter(p=>p.id!==u.id); u.hp=0; u.x=null; u.y=null; s.hands[side].push(u); }
    if(win) {
      const king=s.units.find(p=>p.id==='ek'); king.x=1; king.y=4; king.hp=1;
      action(s,{type:'attack',unitId:'pk',targetId:'ek'});
    } else {
      const king=s.units.find(p=>p.id==='pk'); king.x=3; king.y=3; king.hp=1;
      action(s,{type:'wait'}); action(s,{type:'attack',unitId:'enemyActor',targetId:'pk'});
    }
    assert.equal(s.phase,win?(floor===100?'clear':'victory'):'defeat'); assert.deepEqual(json(s.roster.filter(p=>rosterBefore.some(r=>r.id===p.id))),rosterBefore);assert.equal(s.roster.length,rosterBefore.length);
    assert.equal(s.roster.filter(r=>r.id===rid).length,1); assert.equal(s.lastRewards.length,0);
    assert.deepEqual(json(s.lastReturns.map(r=>[r.unitId,r.rosterId,r.fromSide,r.fromLocation])),[['owned',rid,side,location]]);
    const returned=allPieces(s).find(p=>p.id==='owned'); assert.equal(returned.originSide,'player'); assert.equal(returned.rosterId,rid);
    assert.equal(returned.side,'player'); assert.equal(returned.currentSide,'player');
    if(side==='enemy') assert.equal(returned.location,'hand'); else assert.equal(returned.location,location);
    assertInventory(s);
  }
});

test('Next battle returns acquired exploration stock to the hand under the same owned ID',()=>{
 const s=cycleFixture();action(s,{type:'wait'});const actor=s.units.find(u=>u.id==='actor');actor.x=5;actor.y=4;action(s,{type:'attack',unitId:'actor',targetId:'ek'});
 Core.acquire(s,'captured',()=>0);const acquired=s.lastRewardDetails[0];assert.equal(Core.chooseAcquisitionDestination(s,'stock').ok,true);Core.acknowledgeAcquisition(s);
 assert.equal(E.setFormation(s,[acquired.rosterId]).ok,false);assert.equal(E.advance(s).ok,true);assert.equal(s.floor,2);
 const u=s.hands.player.find(p=>p.rosterId===acquired.rosterId);assert.ok(u);assert.notEqual(u.id,'captured');assert.deepEqual([u.type,u.side,u.currentSide,u.originSide,u.location,u.hp],['slime','player','player','player','hand',102]);
 assert.equal(s.units.some(p=>p.rosterId===acquired.rosterId),false);assert.equal(s.lastRewardDetails.length,0);assertInventory(s);
 const fresh=E.createRun();assert.deepEqual(json(fresh.hands),{player:[],enemy:[]});assert.equal(fresh.roster.length,11);
});

test('Kings are never captured and a terminal settlement cannot be applied a second time', () => {
  for(const side of ['player','enemy']) {
    const other=side==='player'?'enemy':'player';
    const s=setup([unit('actor','dragon',side,2,2),unit('ownKing','king',side,0,4),unit('royal','king',other,3,2,1)],side);
    const result=action(s,{type:'attack',unitId:'actor',targetId:'royal'});
    assert.equal(result.events.some(e=>e.type==='capture'&&e.unitId==='royal'),false);
    assert.equal(allPieces(s).some(u=>u.id==='royal'),false); assert.equal(s.battleFinalized,true);
    assert.equal(s.hands.player.some(u=>u.type==='king')||s.hands.enemy.some(u=>u.type==='king'),false);
    const after=json(s); assert.equal(E.act(s,{type:'attack',unitId:'actor',targetId:'royal'}).ok,false); assert.deepEqual(json(s),after);
  }
});

test('Guardian and follow-up captures take the actual struck individuals exactly once without auto-deployment', () => {
  const s=setup([unit('pk','king','player',0,4),unit('actor','dragon','player',2,2),
    unit('a','archer','player',1,2),unit('b','archer','player',3,0),
    unit('target','slime','enemy',3,2,2),unit('guard','golem','enemy',4,2,1),unit('ek','king','enemy',6,4)]);
  const preview=predictMatchesAct(s,'actor','target');
  assert.deepEqual(json(preview.events.filter(e=>e.type==='capture').map(e=>e.unitId)),['guard','target']);
  const result=action(s,{type:'attack',unitId:'actor',targetId:'target'});
  assert.deepEqual(json(result.events.filter(e=>e.type==='capture').map(e=>e.unitId)),['guard','target']);
  assert.deepEqual(json(s.hands.player.map(u=>u.id)),['guard','target']); assert.equal(hits(result).length,2);
  assert.equal(s.units.some(u=>u.id==='guard'||u.id==='target'),false); assert.equal(s.totalActions,1); assertInventory(s);
});

test('AI uses a captured golem to guard its threatened king and evaluates deployment without input mutation', () => {
  const s=setup([unit('eK','king','enemy',6,2,1),unit('b1','slime','enemy',6,1),unit('b2','slime','enemy',6,3),
    unit('pA','archer','player',3,2),unit('pK','king','player',0,4)],'enemy');
  s.roster.push({id:'original-golem',type:'golem'}); hand(s,'handGolem','golem','enemy',{originSide:'player',rosterId:'original-golem'});
  const before=json(s), selected=E.chooseAI(s); assert.deepEqual(json(s),before);
  assert.equal(selected.type,'deploy'); assert.equal(selected.unitId,'handGolem'); assert.deepEqual([selected.x,selected.y],[5,2]);
  action(s,selected); assert.equal(E.combatInfo(s,'eK').guardId,'handGolem');
  assert.equal(E.predictAttack(s,'pA','eK').kingKilledId,null); assertInventory(s);
});

test('AI deployment can use hostile king-adjacent cells and always respects the board limit', () => {
  const s=setup([unit('eK','king','enemy',6,4),unit('pK','king','player',0,2)],'enemy');
  s.roster.push({id:'original-dragon',type:'dragon'}); hand(s,'handDragon','dragon','enemy',{originSide:'player',rosterId:'original-dragon'});
  const before=json(s), selected=E.chooseAI(s); assert.deepEqual(json(s),before); assert.equal(selected.type,'deploy');
  assert.equal(selected.unitId,'handDragon'); assert.ok(E.deploymentSquares(s,selected.unitId).some(p=>p.x===selected.x&&p.y===selected.y));
  action(s,selected); assertInventory(s); assert.ok(E.targets(s,'handDragon').some(p=>p.id==='pK'));
});


test('Returning a surviving original ally at defeat is not predicted as attack damage', () => {
  const s=setup([unit('pk','king','player',2,2,1),unit('owned','knight','player',6,0,7),
    unit('actor','archer','enemy',4,2),unit('ek','king','enemy',6,4)],'enemy');
  const owned=s.units.find(u=>u.id==='owned'), rosterId=owned.rosterId;
  owned.side='enemy'; owned.currentSide='enemy';
  const p=predictMatchesAct(s,'actor','pk'); assert.deepEqual(json(p.damageById),{pk:1});
  const returned=p.state.hands.player.find(u=>u.id==='owned');
  assert.deepEqual([returned.hp,returned.rosterId,returned.originSide,returned.currentSide,returned.location],[7,rosterId,'player','player','hand']);
  assert.equal(p.killedIds.includes('owned'),false); assert.equal(p.events.some(e=>e.type==='capture'&&e.unitId==='owned'),false);
});

test('Enemy deployment also permits a thirteenth unit and AI evaluation remains non-mutating', () => {
  const s=E.createRun(); s.phase='enemy';
  const captive=s.units.find(u=>u.side==='player'&&u.type==='knight'); s.units=s.units.filter(u=>u.id!==captive.id);
  captive.side='enemy'; captive.currentSide='enemy'; captive.location='hand'; captive.hp=0; captive.x=null; captive.y=null;
  s.hands.enemy.push(captive);
  assert.equal(s.units.filter(u=>u.side==='enemy').length,12); assert.ok(E.deploymentSquares(s,captive.id).some(p=>p.x===3&&p.y===2));
  const before=json(s), selected=E.chooseAI(s); assert.deepEqual(json(s),before);
  action(json(s),selected);
  action(s,{type:'deploy',unitId:captive.id,x:3,y:2}); assert.equal(s.units.filter(u=>u.side==='enemy').length,13); assertInventory(s);
});


test('AI can deploy a captured knight to inspire an archer king-kill opportunity', () => {
  const s=setup([unit('eA','archer','enemy',0,0),unit('eK','king','enemy',6,4),unit('pK','king','player',3,0,9)],'enemy');
  const rosterId=s.roster.find(r=>r.type==='knight').id; hand(s,'hN','knight','enemy',{originSide:'player',rosterId});
  assert.equal(E.predictAttack(s,'eA','pK').kingKilledId,null);
  const before=json(s), selected=E.chooseAI(s); assert.deepEqual(json(s),before);
  assert.equal(selected.type,'deploy'); assert.equal(selected.unitId,'hN'); action(s,selected);
  assert.equal(E.combatInfo(s,'eA').atk,9); const nextEnemyTurn=json(s); nextEnemyTurn.phase='enemy';
  assert.equal(E.predictAttack(nextEnemyTurn,'eA','pK').events.filter(e=>e.type==='attack').length,1); // Inspired archer is already lethal; no later support Hit.
  assert.equal(E.predictAttack(nextEnemyTurn,'eA','pK').kingKilledId,'pK'); assertInventory(s);
});

let failed=0;
for(const [name,fn] of tests) {
  try { fn(); console.log(`PASS ${name}`); }
  catch(error) { failed++; console.error(`FAIL ${name}\n${error.stack}`); }
}
console.log(`\n${tests.length-failed}/${tests.length} tests passed`);
process.exitCode=failed?1:0;
