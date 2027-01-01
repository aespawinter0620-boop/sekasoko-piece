/* One atomic localStorage record keeps permanent ownership and exploration in sync. */
(() => {
'use strict';
const current=globalThis.Sekasoko;
let previous,previous099;
const oldRules=()=>previous ||= createRules096(true);
const KEY='sekasoko-piece.save.v096', ORIGINAL='sekasoko-piece.save.v1';
let readError=false;
const clone=value=>JSON.parse(JSON.stringify(value));
const CLEARED='{"cleared096":true}';
function readRaw(){
  const saved=localStorage.getItem(KEY);
  return saved===CLEARED?null:saved??localStorage.getItem(ORIGINAL);
}
function rulesFor(data){
  const v=data.collection?.roleVersion096;
  if(v!==data.exploration?.roleVersion096||v!==undefined&&v!==96)throw Error('Invalid rules');
  const version=data.exploration?.rules100;
  if(version!==undefined&&(version!==100||v!==96))throw Error('Invalid expedition rules');
  const enemyRules=data.exploration?.enemyRules104;
  if(enemyRules!==undefined&&(enemyRules!==104||version!==100))throw Error('Invalid enemy rules');
  if(v!==96)return oldRules();
  return version===100?current:(previous099 ||= createRules096(false,true));
}
// Inspecting an imported file is detached. Switch both battle and presentation only after commit.
function activate(rules){
  for(const field of ['inspect','display'])if(!rules[field]&&globalThis.Sekasoko[field])rules[field]=globalThis.Sekasoko[field];
  rules.Storage=api;globalThis.Sekasoko=rules;
}
function atBoundary(s){
  if(s.summon080?.pending||s.shop081?.pending||s.rankFusionResult?.pending||oldRules().Engine.acquisitionPending(s))return false;
  return s.phase==='preparation'||(['returned','defeat','clear'].includes(s.phase)&&s.battleFinalized&&s.expeditionResult?.acknowledged);
}
function upgrade(data){
  const c=data.collection,s=data.exploration;
  if(rulesFor(data)===current||!atBoundary(s))return false;
  // Only the role and floor-count rule change from 096–099. Preserve all receipts.
  if(c.roleVersion096===96){
    s.rules100=100;delete s.enemyFormationTotal0841;
    return true;
  }
  const {MASTER,Growth,Library,Discovery,Engine}=current;
  const removed=c.roster.filter(p=>!MASTER[p.type]).map(p=>p.id);
  c.roster=c.roster.filter(p=>MASTER[p.type]);
  c.retiredOwnedIds=[...new Set([...(c.retiredOwnedIds||[]),...removed])];
  for(const id of removed)delete c.deploymentLayout[id];
  const kept=new Set(),best=new Map(),roster=new Map(c.roster.map(p=>[p.id,p]));
  for(const id of c.formation){
    const piece=roster.get(id);if(!piece)continue;
    if(!['knight','archer','hamster','pebble'].includes(piece.type)){kept.add(id);continue;}
    const {hp,atk}=Growth.stats(piece),prev=best.get(piece.type);
    if(!prev||hp+atk>prev.score)best.set(piece.type,{id,score:hp+atk});
  }
  for(const {id} of best.values())kept.add(id);
  c.formation=c.formation.filter(id=>kept.has(id));
  c.catalog=Discovery.merge(c.catalog);
  c.library079=Library.merge(c.library079);
  const shop=c.shop081;
  shop.stock=shop.stock.filter(p=>MASTER[p.type]);
  if(!shop.stock.some(p=>p.id===shop.hold))shop.hold=null;
  c.roleVersion096=96;
  const next=Engine.createRun(c,true);
  next.roleVersion096=96;
  if(s.phase==='preparation'){
    next.floor=s.floor;next.startFloor=s.startFloor;next.journey=clone(s.journey);
    next.itemsRun089=clone(s.itemsRun089);
  }else{
    // Preserve the settled result as a receipt. Never run rewards/settlement a second time.
    next.phase=s.phase;next.floor=s.floor;next.turn=s.turn;next.battleFinalized=true;
    next.expeditionParty.ended=true;next.expeditionResult=clone(s.expeditionResult);
    for(const k of ['wdRun078','journey','totalActions','itemsRun089','lastCrystalReward','log','history'])if(s[k]!==undefined)next[k]=clone(s[k]);
  }
  data.exploration=next;
  validateRecord(data,current);
  return true;
}
function replaceRecord(target,saved){
  for(const key of Object.keys(target))delete target[key];
  Object.assign(target,saved);
}
function decodeRecord(raw,rules) {
const { MASTER, ARMY_RULES, EXPLORATION_RULES, Growth, OwnedData, PlayerProgress, Discovery, RoyalDiscovery, Economy, Library, Summoning, Shop, Items, Engine } = rules;
    const data = JSON.parse(raw), c = data.collection, s = data.exploration;
    let awakeningMigrated=false;
    // Additive VER.010 migration: keep ownership, IDs and progress; fill only new fields.
    if (c && s && Array.isArray(c.roster) && Array.isArray(s.roster)) {
      Growth.ensure(c.king); c.roster.forEach(Growth.ensure); s.roster.forEach(Growth.ensure);
      s.king = Growth.ensure(s.king || { ...c.king });
      OwnedData.ensureAll([c.king,...c.roster]);OwnedData.ensureAll([s.king,...s.roster]);
      const legacyCleared=Math.max(c.records?.maxClearedFloor||0,s.records?.maxClearedFloor||0);
      if(!c.player&&s.player)c.player=clone(s.player);
      PlayerProgress.ensure(c,legacyCleared);s.player ||= clone(c.player);PlayerProgress.ensure(s,legacyCleared);
      c.crystals ??= 0; s.crystals ??= c.crystals;
      // Migrate before recalculating maxHp so the original saved HP ratio is available.
      Engine.migrateBalance(s);Engine.migrateBalance(c);Engine.migrateRoyalHP(s);Engine.migrateRoyalHP(c); c.kingRulesVersion = 46;
      awakeningMigrated=!!(Engine.migrateAwakening083(s)+Engine.migrateAwakening083(c));
      if(JSON.stringify(c.roster)!==JSON.stringify(s.roster))throw Error('Invalid ownership');
      awakeningMigrated=Engine.migrateStarterRanks0861(s)||awakeningMigrated;awakeningMigrated=Engine.migrateStarterRanks0861(c)||awakeningMigrated;
      awakeningMigrated=Items.migrate(c,s)||awakeningMigrated;
      s.defeatedForEXP ||= []; s.damageContributors ||= {}; s.lastCrystalReward ??= 0;
      c.deploymentLayout ||= {}; s.deploymentLayout ||= clone(c.deploymentLayout);
      for (const piece of [...s.units, ...s.hands.player, ...s.hands.enemy, ...(s.consumedUnits||[]), ...(s.annihilatedUnits||[])]) {
        Growth.ensure(piece); piece.maxHp = Engine.battleStats(piece).hp;
      }
    }
    if (data.schema !== 1 || c?.king?.type !== 'king' || !c.king.id || !Array.isArray(c.roster)
      || !Array.isArray(c.formation) || !s || !Array.isArray(s.units) || !Array.isArray(s.roster)
      || !Array.isArray(s.hands?.player) || !Array.isArray(s.hands?.enemy)
      || !['preparation','placement','player','enemy','victory','defeat','clear','returned'].includes(s.phase)
      || !Number.isInteger(s.floor) || s.floor < 1 || s.floor > EXPLORATION_RULES.maxFloor
      || !Number.isInteger(c.nextId) || c.nextId < 1 || s.nextId !== c.nextId
      || s.kingId !== c.king.id) throw Error('Invalid save');
    const owned = [c.king, ...c.roster];
    if (new Set(owned.map(p => p.id)).size !== owned.length || owned.some(p => !p.id || !MASTER[p.type])
      || c.roster.some(p => p.type === 'king') || JSON.stringify(s.roster) !== JSON.stringify(c.roster)
      || JSON.stringify(s.formation) !== JSON.stringify(c.formation)
      || c.formation.length > ARMY_RULES.maxHandPieces || new Set(c.formation).size !== c.formation.length
      || c.formation.some(id => !c.roster.some(p => p.id === id))) throw Error('Invalid ownership');
    if(c.initialChoice||s.initialChoice){const q=c.initialChoice,normal=q?.version===861&&q.mode==='normal';if(![58,861].includes(q?.version)||typeof q.complete!=='boolean'||q.complete&&(!Array.isArray(q.types)||q.types.length!==(normal?4:2)||q.types.some(t=>!MASTER[t]&&!(c.roleVersion096===96&&oldRules().MASTER[t])||t==='king')||q.version===861&&!['normal','test'].includes(q.mode)||normal&&q.types.join(',')!=='knight,archer,hamster,pebble'))throw Error('Invalid initial choice marker');if(JSON.stringify(c.initialChoice)!==JSON.stringify(s.initialChoice))throw Error('Invalid initial choice');if(Engine.initialChoicePending(c)&&(c.roster.length||c.formation.length||s.units.length||s.phase!=='preparation'))throw Error('Invalid pending choice');}
    const pieces = [...s.units, ...s.hands.player, ...s.hands.enemy, ...(s.consumedUnits||[]), ...(s.annihilatedUnits||[])];
    if (new Set(pieces.map(p => p.id)).size !== pieces.length
      || pieces.some(p => !MASTER[p.type] || !['player','enemy'].includes(p.originSide) || p.currentSide !== p.side)
      || s.units.some(p => !Number.isInteger(p.x) || !Number.isInteger(p.y) || p.x < 0 || p.x > 6 || p.y < 0 || p.y > 4 || p.hp <= 0)
      || new Set(s.units.map(p => `${p.x},${p.y}`)).size !== s.units.length
      || (['victory','clear','defeat','returned'].includes(s.phase) && !s.battleFinalized)) throw Error('Invalid battle');
    Economy.ensure(c);Economy.ensure(s,c.economy);Summoning.ensure(c);Summoning.ensure(s,c.summon080);Shop.ensure(c);Shop.ensure(s,c.shop081);
    if(!Items.validShelf(c)||!Items.validShelf(s)||JSON.stringify(c.shop081.items100)!==JSON.stringify(s.shop081.items100))throw Error('Invalid item shelf');
    data.exploration = Engine.restoreRun(s);
    const restoredProgress=data.exploration;
    const unlocked=Engine.availableStarts({records:{maxClearedFloor:Math.max(c.records?.maxClearedFloor||0,restoredProgress.records?.maxClearedFloor||0)},unlockedStarts:[...(c.unlockedStarts||[]),...(restoredProgress.unlockedStarts||[])]});
    c.unlockedStarts=restoredProgress.unlockedStarts=unlocked;
    c.startFloor=restoredProgress.startFloor;
    if([58,861].includes(c.initialChoice?.version))c.grants={...c.grants,mikoto017:true};
    if(!c.grants?.mikoto017) {
      const restored=data.exploration;
      if(!c.roster.some(p=>p.type==='mikoto')) {
        let id;do{id='r'+c.nextId++;}while(c.roster.some(p=>p.id===id));
        const gift={id,type:'mikoto',level:1,exp:0,awakeningRulesVersion:83};
        c.roster.push(gift);restored.roster.push({...gift});restored.nextId=c.nextId;
        // Keep an ongoing expedition intact. The gift becomes deployable on a new exploration.
        restored.expeditionVitals[id]={hp:0,unavailable:true};
      }
      c.grants={...c.grants,mikoto017:true};
    }
    OwnedData.ensureAll([c.king,...c.roster]);OwnedData.ensureAll([restoredProgress.king,...restoredProgress.roster]);
    const catalog=Discovery.merge(Discovery.migrate(c),Discovery.migrate(restoredProgress));
    c.catalog=clone(catalog);restoredProgress.catalog=clone(catalog);
    const royal=RoyalDiscovery.merge(RoyalDiscovery.migrate(c),RoyalDiscovery.migrate(restoredProgress));c.royalCatalog=clone(royal);restoredProgress.royalCatalog=clone(royal);
    c.library079=Library.merge(c.library079,restoredProgress.library079);restoredProgress.library079=clone(c.library079);Library.reconcile(restoredProgress);c.library079=clone(restoredProgress.library079);
    return {data,migrated:awakeningMigrated};
}
function load() {
  readError=false;
  try {
    const raw=readRaw();if(raw===null){activate(current);return null;}
    const rules=rulesFor(JSON.parse(raw)),result=decodeRecord(raw,rules);
    if(upgrade(result.data)||result.migrated||localStorage.getItem(KEY)===null){
      if(readRaw()!==raw)throw Error('Save changed');
      localStorage.setItem(KEY,JSON.stringify(result.data));
    }
    activate(rulesFor(result.data));
    return result.data;
  }catch(_){readError=true;return null;}
}

function sync(collection, state) {
  const {Items,Discovery,Growth,Economy,Shop,Summoning,PlayerProgress,Engine,OwnedData,RoyalDiscovery,Library}=globalThis.Sekasoko;
  if(!globalThis.Sekasoko.legacy095)collection.roleVersion096=state.roleVersion096=96;
  Items.ensure(state);state.itemsRun089 ||=Items.run(0);collection.items089=clone(state.items089);
  collection.starterRankRulesVersion=state.starterRankRulesVersion=861;
  if(state.initialChoice)collection.initialChoice=clone(state.initialChoice);
  collection.kingRulesVersion = state.kingRulesVersion = 46;
  collection.hpRulesVersion = state.hpRulesVersion = 48;
  collection.balanceRulesVersion = state.balanceRulesVersion = 50;
  collection.royalHpRulesVersion = state.royalHpRulesVersion = 52;
  collection.statRulesVersion = state.statRulesVersion = 56;
  collection.vampireRulesVersion = state.vampireRulesVersion = 69;
  collection.debugSettings={allCharacters:state.debugSettings?.allCharacters===true};
  const catalog=Discovery.merge(Discovery.migrate(collection),Discovery.migrate(state));
  // Ownership never disappears when an individual changes side in battle.
  const retired=new Set([...(collection.retiredOwnedIds||[]),...(state.retiredOwnedIds||[])]);
  collection.retiredOwnedIds=state.retiredOwnedIds=[...retired];
  const owned = new Map(collection.roster.filter(p=>!retired.has(p.id)).map(p => [p.id, { ...p }]));
  for (const piece of state.roster.filter(p=>!retired.has(p.id))) owned.set(piece.id, { ...Growth.ensure(piece) });
  collection.roster = [...owned.values()];
  collection.king = { ...Growth.ensure(state.king || collection.king) };
  collection.crystals = state.crystals || 0;
  Economy.ensure(collection);collection.economy=clone(Economy.ensure(state,collection.economy));Economy.run(state);
  collection.shop081=clone(Shop.ensure(state,collection.shop081));
  collection.summon080=clone(Summoning.ensure(state,collection.summon080));
  collection.player=clone(PlayerProgress.ensure(state));
  collection.records={maxDepth:Math.max(collection.records?.maxDepth||0,state.records?.maxDepth||0),
    maxClearedFloor:Math.max(collection.records?.maxClearedFloor||0,state.records?.maxClearedFloor||0)};
  state.records={...collection.records};
  collection.unlockedStarts=Engine.availableStarts({...collection,unlockedStarts:[...(collection.unlockedStarts||[]),...(state.unlockedStarts||[])]});
  state.unlockedStarts=collection.unlockedStarts.slice();
  collection.startFloor=state.startFloor||1;
  collection.deploymentLayout = clone(state.deploymentLayout || {});
  OwnedData.ensureAll([collection.king,...collection.roster]);
  state.king={...collection.king};state.roster=collection.roster.map(p=>({...p}));
  collection.formation = state.formation.slice();
  collection.catalog=clone(catalog);state.catalog=clone(catalog);
  const royal=RoyalDiscovery.merge(RoyalDiscovery.migrate(collection),RoyalDiscovery.migrate(state));collection.royalCatalog=clone(royal);state.royalCatalog=clone(royal);
  const permanent=Library.merge(collection.library079,state.library079);permanent.wanted=Library.merge(state.library079).wanted;state.library079=permanent;Library.reconcile(state);collection.library079=clone(state.library079);
  collection.nextId = Math.max(collection.nextId, state.nextId);
  state.nextId = collection.nextId;
}

function save(collection, state) {
  if (readError) return false; // Keep an unreadable record until explicit initialization.
  try {
    sync(collection,state);
    const record={schema:1,collection:clone(collection),exploration:clone(state)};
    const upgraded=upgrade(record);
    localStorage.setItem(KEY,JSON.stringify(record));
    if(upgraded){
      replaceRecord(collection,record.collection);replaceRecord(state,record.exploration);
      activate(current);
    }
    return true;
  } catch (_) { return false; }
}

const BACKUP_INFO=Object.freeze({gameId:'sekasoko-piece',formatVersion:1,gameVersion:'0.0.105',maxBytes:64*1024*1024});
const EXPORT_KEY='sekasoko-piece.backup.last-export.v1';
const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const int=(v,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const validId=v=>typeof v==='string'&&/^[A-Za-z0-9_.:-]{1,100}$/.test(v)&&!['__proto__','prototype','constructor'].includes(v);

const need=(ok,message)=>{if(!ok)throw Error(message);};
const byteSize=text=>typeof TextEncoder==='function'?new TextEncoder().encode(text).byteLength:new Blob([text]).size;
function validateRecord(data,rules=rulesFor(data)){
  const {MASTER,Growth,Shop,Items,ARMY_RULES}=rules;
  const knownType=v=>typeof v==='string'&&Object.hasOwn(MASTER,v);
  const historyType=v=>knownType(v)||typeof v==='string'&&Object.hasOwn(oldRules().MASTER,v);
  need(obj(data)&&data.schema===1&&Object.keys(data).every(k=>['schema','collection','exploration'].includes(k)),'ゲーム記録の形式が対応外です（schema 1が必要）。');
  const queue=[[data,0]];
  while(queue.length){const [v,depth]=queue.pop();need(depth<80,'記録の構造が深すぎます。');if(typeof v==='number')need(Number.isFinite(v),'記録に不正な数値があります。');if(v&&typeof v==='object')for(const [k,x]of Object.entries(v)){need(!['__proto__','prototype','constructor'].includes(k),'記録に未対応の項目があります。');queue.push([x,depth+1]);}}
  const c=data.collection,s=data.exploration;
  if(s?.terrain088!==undefined){need(obj(s.terrain088)&&Object.keys(s.terrain088).length<=35,'地形の記録が不正です。');for(const [key,w]of Object.entries(s.terrain088))need(obj(w)&&int(w.x,0,6)&&int(w.y,0,4)&&key===w.x+','+w.y&&['player','enemy'].includes(w.side)&&int(w.startsAfter)&&int(w.expiresAt)&&w.expiresAt===w.startsAfter+3,'水域の記録が不正です。');}if(s?.waterStarted088!==undefined)need(typeof s.waterStarted088==='boolean','戦闘開始地形の記録が不正です。');
  if(s?.enemyFormationTotal0841!==undefined)need(int(s.enemyFormationTotal0841,2,12),'探索開始時の敵編成数が不正です。');
  need(obj(c)&&obj(s)&&obj(c.king)&&c.king.type==='king'&&Array.isArray(c.roster)&&Array.isArray(c.formation),'所有記録の必須項目がありません。');
  need(Array.isArray(s.roster)&&Array.isArray(s.formation)&&Array.isArray(s.units)&&obj(s.hands)&&Array.isArray(s.hands.player)&&Array.isArray(s.hands.enemy),'探索記録の必須項目がありません。');
  need(['preparation','placement','player','enemy','victory','defeat','clear','returned'].includes(s.phase)&&int(s.floor,1,100)&&int(s.turn,1)&&int(c.nextId,1)&&s.nextId===c.nextId&&s.kingId===c.king.id,'階層・手番・個体番号の記録が不正です。');
  for(const x of [c,s])if(x.items089!==undefined){need(obj(x.items089)&&x.items089.version===89&&x.items089.starterGranted===true&&obj(x.items089.counts),'アイテム記録が不正です。');for(const[k,v]of Object.entries(x.items089.counts))need(!!Items.master[k]&&int(v,0),'所持数が不正です。');}
  if(s.itemsRun089!==undefined){const q=s.itemsRun089;need(obj(q)&&q.version===89&&int(q.supply,0,1)&&obj(q.deferred)&&obj(q.drops)&&obj(q.losses),'探索アイテム記録が不正です。');for(const[k,v]of Object.entries(q.deferred))need(!!Items.master[k]&&int(v,0)&&v<=Items.count(s,k),'中断購入数が不正です。');for(const[f,id]of Object.entries(q.drops))need(int(Number(f),1,100)&&(id===null||!!Items.master[id]),'ドロップ記録が不正です。');for(const[id,l]of Object.entries(q.losses))need(validId(id)&&obj(l)&&int(l.floor,1,100)&&['defeat','annihilate','ancestralRite','sacrifice'].includes(l.reason),'喪失記録が不正です。');}
  const owned=[c.king,...c.roster],owners=new Map();
  function piece(p,historical=false){need(obj(p)&&validId(p.id)&&(historical?historyType:knownType)(p.type),'個体IDまたはキャラクター種別が不正です。');for(const [k,min,max]of [['level',1],['exp',0],['awakening',p.type==='king'?0:1,10],['awakeningCarry',0],['awakeningRulesVersion',0,83],['hp',0],['maxHp',1],['ultimateGauge',0,5]])if(p[k]!==undefined)need(int(p[k],min,max),'個体のHP・成長・覚醒・ゲージが不正です。');}
  for(const p of owned){piece(p);need(!owners.has(p.id),'所有個体IDが重複しています。');owners.set(p.id,p);}
  need(c.roster.every(p=>p.type!=='king'),'王を通常手駒として扱う記録は復元できません。');
  for(const p of s.roster)piece(p);if(s.king)piece(s.king);
  need(c.formation.length<=ARMY_RULES.maxHandPieces&&new Set(c.formation).size===c.formation.length&&c.formation.every(id=>owners.has(id)&&id!==c.king.id),'編成が存在しない個体や重複個体を参照しています。');
  need(JSON.stringify(c.roster)===JSON.stringify(s.roster)&&JSON.stringify(c.formation)===JSON.stringify(s.formation),'所有と探索の個体・編成記録が一致しません。');
  for(const source of [c,s])if(source.retiredOwnedIds!==undefined)need(Array.isArray(source.retiredOwnedIds),'消費済み個体の一覧が不正です。');
  const retired=new Set([...(c.retiredOwnedIds||[]),...(s.retiredOwnedIds||[])]),knownOwned=id=>validId(id)&&(owners.has(id)||retired.has(id));
  need([...retired].every(id=>validId(id)&&!owners.has(id)),'消費済み個体の記録が不正です。');
  const ownedType=(id,type)=>knownOwned(id)&&(!owners.has(id)||owners.get(id).type===type);
  const battle=new Map(),positions=new Set();
  const groups=[['board',s.units],['player',s.hands.player],['enemy',s.hands.enemy],['consumed',s.consumedUnits||[]],['annihilated',s.annihilatedUnits||[]]];
  for(const [where,rows]of groups){need(Array.isArray(rows),'盤上・駒台の記録が不正です。');for(const p of rows){piece(p);need(!battle.has(p.id)&&['player','enemy'].includes(p.side)&&p.side===p.currentSide&&['player','enemy'].includes(p.originSide),'戦闘個体ID・所属が不正または重複しています。');battle.set(p.id,p);
    if(p.reaper103!=null){
      const r=p.reaper103;
      need((p.kingType077||p.type)==='grimReaper'&&int(r.startHP,1)&&int(r.fallen,0)&&int(r.kills,0,r.fallen)&&int(r.turns,0),'死神の戦闘記録が不正です。');
    }
    need(int(p.hp,0)&&int(p.maxHp,1)&&p.hp<=p.maxHp,'戦闘個体の残HPが不正です。');
    if(where==='board'){const xy=p.x+','+p.y;need(p.location==='board'&&p.hp>0&&int(p.x,0,6)&&int(p.y,0,4)&&!positions.has(xy),'盤上の位置または残HPが不正です。');positions.add(xy);}else if(['player','enemy'].includes(where))need(p.location==='hand'&&p.side===where&&(p.x==null&&p.y==null),'駒台の所属・位置が不正です。');
    if(p.rosterId!=null)need(owners.has(p.rosterId)&&owners.get(p.rosterId).type===p.type,'戦闘個体が存在しない所有個体を参照しています。');
    if(p.divineForm!==undefined)need(['statue','ascended'].includes(p.divineForm),'王の形態が不正です。');
    if(p.kingType077!=null)need(p.type==='king'&&knownType(p.kingType077)&&p.kingType077!=='king','敵KINGの元種別が不正です。');
  }}
  if(['placement','player','enemy'].includes(s.phase))for(const side of ['player','enemy'])need(s.units.filter(p=>p.type==='king'&&p.side===side).length===1,'戦闘中の王の記録が不足または重複しています。');
  for(const [unit,id]of Object.entries(s.ownershipByUnit||{}))need(validId(unit)&&owners.has(id)&&(!battle.has(unit)||battle.get(unit).type===owners.get(id).type),'所有個体との対応関係が不正です。');
  for(const source of [c,s]){
    for(const k of ['crystals','totalActions','lastCrystalReward'])if(source[k]!==undefined)need(int(source[k]),'経験・行動数の記録が不正です。');
    if(source.records)for(const k of ['maxDepth','maxClearedFloor'])need(int(source.records[k]||0,0,100),'到達記録が不正です。');
    if(source.player){const p=source.player;need(obj(p)&&int(p.rank,1)&&int(p.exp)&&int(p.rewardedRank??p.rank,1)&&Array.isArray(p.firstClearedFloors)&&p.firstClearedFloors.every(n=>int(n,1,100))&&Array.isArray(p.pendingRewards),'プレイヤーRank・報酬の記録が不正です。');}
    if(source.economy){const e=source.economy;need(e.version===78&&['wd','clearedFloors','freeRefreshes'].every(k=>int(e[k])),'WD・無料権の記録が不正です。');}
    if(source.summon080){const q=source.summon080;need(q.version===80&&int(q.total)&&int(q.sinceS,0,29)&&int(q.nextId,1),'召喚回数・天井の記録が不正です。');for(const tx of [q.pending,q.last].filter(Boolean))need(obj(tx)&&validId(tx.id)&&[1,10].includes(tx.count)&&Array.isArray(tx.items)&&tx.items.length===tx.count&&['before','balance','cost'].every(k=>int(tx[k]))&&tx.items.every(p=>(tx===q.last?historyType:knownType)(p.type)&&p.type!=='king'&&ownedType(p.ownedId,p.type)&&(p.rank===Growth.rank(p.type)||tx===q.last&&p.rank===oldRules().Growth.rank(p.type)||['knight','archer'].includes(p.type)&&p.rank==='D')&&['normal','rainbow','promotion','sisters'].includes(p.variant)),'召喚の確定結果が不正です。');}
    if(source.shop081){const q=source.shop081;need(Items.validShelf(source)&&q.version===81&&Shop.ranks.includes(q.rank)&&typeof q.initialized==='boolean'&&int(q.nextOffer,1)&&int(q.nextId,1)&&Array.isArray(q.stock)&&(!q.pending||q.initialized),'店舗の投資・陳列記録が不正です。');need(new Set(q.stock.map(p=>p.id)).size===q.stock.length&&q.stock.every(p=>obj(p)&&validId(p.id)&&knownType(p.type)&&p.type!=='king'&&int(p.base)&&int(p.price)&&typeof p.sold==='boolean'&&typeof p.discount==='boolean')&&(!q.hold||q.stock.some(p=>p.id===q.hold&&!p.sold)),'店舗の陳列・取り置きが不正です。');for(const tx of [q.pending,q.last].filter(Boolean))need(obj(tx)&&validId(tx.id)&&['buy','refresh','invest'].includes(tx.kind)&&['before','balance','cost'].every(k=>int(tx[k]))&&Shop.ranks.includes(tx.rank)&&(tx.kind!=='buy'||obj(tx.piece)&&ownedType(tx.piece.id,tx.piece.type)&&(tx===q.last?historyType:knownType)(tx.piece.type)&&obj(tx.offer)&&tx.offer.type===tx.piece.type&&int(tx.offer.price)&&int(tx.offer.base)&&typeof tx.offer.discount==='boolean'),'店舗の確定結果が不正です。');}
    for(const [id,v]of Object.entries(source.deploymentLayout||{}))need(owners.has(id)&&obj(v)&&int(v.x,0,2)&&int(v.y,0,4),'初期配置が存在しない個体または盤外を参照しています。');
  }
  for(const key of ['economy','summon080','shop081','player'])if(c[key]&&s[key])need(JSON.stringify(c[key])===JSON.stringify(s[key]),'所有と探索の'+key+'記録が一致しません。');
  for(const [id,v]of Object.entries(s.expeditionVitals||{}))need(owners.has(id)&&obj(v)&&int(v.hp,0)&&(v.unavailable===undefined||typeof v.unavailable==='boolean'),'探索HPの個体参照・値が不正です。');
  for(const [id,v]of Object.entries(s.expeditionGauges||{}))need(owners.has(id)&&int(v,0,5),'探索ゲージの個体参照・値が不正です。');
  if(s.expeditionParty){const p=s.expeditionParty;for(const key of ['fixedIds','stockIds','reserveIds'])if(p[key]!=null)need(Array.isArray(p[key])&&new Set(p[key]).size===p[key].length&&p[key].every(id=>owners.has(id)),'探索軍団が存在しない個体を参照しています。');}
  if(s.expeditionResult){const r=s.expeditionResult;need(obj(r)&&['return','defeat','clear'].includes(r.reason)&&Array.isArray(r.acquired),'探索結果の記録が不正です。');for(const p of r.acquired){piece(p,!!r.acknowledged);need(knownOwned(p.id),'探索結果が存在しない個体を参照しています。');}if(r.acknowledged!==undefined)need(typeof r.acknowledged==='boolean','結果確認状態が不正です。');}
  if(s.rankFusionResult)need(obj(s.rankFusionResult)&&knownType(s.rankFusionResult.type)&&knownOwned(s.rankFusionResult.rosterId)&&typeof s.rankFusionResult.pending==='boolean','合成の確定結果が不正です。');
  for(const p of s.lastRewardDetails||[])need(obj(p)&&knownType(p.type)&&knownOwned(p.rosterId)&&validId(p.unitId),'獲得済み個体の参照が不正です。');
  if(s.journey?.newOwnedIds)need(Array.isArray(s.journey.newOwnedIds)&&s.journey.newOwnedIds.every(knownOwned),'探索中の獲得個体参照が不正です。');
  need(Array.isArray(s.log)&&s.log.every(x=>typeof x==='string')&&obj(s.history)&&Object.values(s.history).every(Array.isArray),'戦闘ログ・行動履歴が不正です。');
  if(s.acquisition){const q=s.acquisition;need(obj(q)&&int(q.referenceRank,1)&&int(q.total,0,5)&&int(q.remaining,0,q.total)&&Array.isArray(q.candidates)&&Array.isArray(q.results)&&q.candidates.every(p=>validId(p.unitId)&&knownType(p.type)&&p.type!=='king'&&typeof p.chance==='number'&&p.chance>=0&&p.chance<=1&&(!p.acquiredId||ownedType(p.acquiredId,p.type))),'獲得抽選の記録が不正です。');need(q.pendingResult==null||int(q.pendingResult,0,q.results.length-1),'獲得結果の確認位置が不正です。');const ids=new Set(q.candidates.map(p=>p.unitId));need(ids.size===q.candidates.length&&q.results.length<=q.total&&q.results.every(r=>obj(r)&&validId(r.unitId)&&typeof r.success==='boolean'&&typeof r.chance==='number'&&r.chance>=0&&r.chance<=1&&(r.success?knownOwned(r.rosterId):r.rosterId==null)),'獲得結果の個体参照が不正です。');if(q.pendingResult!=null)need(ids.has(q.results[q.pendingResult].unitId),'確認待ち結果の対象個体がありません。');if(q.destination)need(obj(q.destination)&&ids.has(q.destination.unitId)&&knownOwned(q.destination.rosterId),'獲得先選択の参照が不正です。');}
}
function currentRecord(){try{return {ok:true,raw:readRaw()};}catch(_){return {ok:false,error:'端末内の保存データを読み出せません。'};}}
function inspectBackup(text){
  try{
    const size=typeof text==='string'?byteSize(text):0;need(size>0&&size<=BACKUP_INFO.maxBytes,'空のファイル、または64MiBを超えるファイルは復元できません。');
    let envelope;try{envelope=JSON.parse(text);}catch(_){throw Error('JSONファイルが壊れているか、JSON以外のファイルです。');}
    need(obj(envelope)&&envelope.gameId===BACKUP_INFO.gameId,'この作品のバックアップではありません。');
    need(envelope.formatVersion===1,'未対応のバックアップ形式です。');
    const version=typeof envelope.gameVersion==='string'&&/^0\.0\.(\d+)(?:-[a-z0-9.-]+)?$/i.exec(envelope.gameVersion);
    need(envelope.gameVersion===BACKUP_INFO.gameVersion||["0.0.84","0.0.84.1","0.0.84.2","0.0.85","0.0.86","0.0.86.1","0.0.87","0.0.87.1","0.0.88","0.0.89","0.0.89.1","0.0.90","0.0.90.1","0.0.90.2","0.0.90.3","0.0.91","0.0.91.1","0.0.92","0.0.93","0.0.94","0.0.95","0.0.96","0.0.97","0.0.98","0.0.99","0.0.100","0.0.101","0.0.102","0.0.103","0.0.104"].includes(envelope.gameVersion)||version&&int(Number(version[1]),10,83),'ゲーム版が未対応です。将来版のバックアップは復元できません。');
    need(typeof envelope.createdAt==='string'&&Number.isFinite(Date.parse(envelope.createdAt))&&new Date(envelope.createdAt).toISOString()===envelope.createdAt,'バックアップの作成日時が不正です。');
    validateRecord(envelope.record);
    const decoded=decodeRecord(JSON.stringify(envelope.record),rulesFor(envelope.record));
    decoded.migrated=upgrade(decoded.data)||decoded.migrated;
    return {ok:true,candidate:{source:text,createdAt:envelope.createdAt,gameVersion:envelope.gameVersion,data:decoded.data,migrated:decoded.migrated}};
  }catch(error){return {ok:false,error:/^Invalid /.test(error.message)?'所有・盤面・進行の整合性が一致しないため復元できません。':error.message||'ゲーム記録を検査できませんでした。'};}
}
function exportBackup(){
  try{const current=currentRecord();need(current.ok,current.error);need(current.raw!==null,'書き出せる確定済み記録がありません。');const record=JSON.parse(current.raw);validateRecord(record);decodeRecord(current.raw,rulesFor(record));
    const createdAt=new Date().toISOString(),text=JSON.stringify({...BACKUP_INFO,maxBytes:undefined,createdAt,record});need(byteSize(text)<=BACKUP_INFO.maxBytes,'記録が64MiBを超えるため書き出せません。');return {ok:true,text,createdAt,filename:'sekasoko-piece_VER'+BACKUP_INFO.gameVersion.split('.').pop()+'_'+createdAt.replace(/[-:.]/g,'')+'.json'};
  }catch(error){return {ok:false,error:error.message||'確定済み記録を書き出せません。'};}
}
function restoreBackup(candidate,expectedRaw){
  const inspected=inspectBackup(candidate?.source);if(!inspected.ok)return {...inspected,code:'invalid'};
  if(expectedRaw!==null&&typeof expectedRaw!=='string')return {ok:false,code:'changed',error:'現在の記録を確認し直してね。'};
  try{if(readRaw()!==expectedRaw)return {ok:false,code:'changed',error:'確認中に現在の記録が変わったため、上書き内容を確認し直してね。'};
    const data=inspected.candidate.data;localStorage.setItem(KEY,JSON.stringify(data));activate(rulesFor(data));readError=false;return {ok:true,data};
  }catch(_){return {ok:false,code:'write',error:'復元を書き込めませんでした。容量や保存設定を確認してね。元の記録とプレイ状態は保持しています。'};}
}
function lastExport(){try{const v=JSON.parse(localStorage.getItem(EXPORT_KEY));return v&&['file','share','download'].includes(v.kind)&&Number.isFinite(Date.parse(v.at))?v:null;}catch(_){return null;}}
function noteExport(kind){try{if(!['file','share','download'].includes(kind))return false;localStorage.setItem(EXPORT_KEY,JSON.stringify({kind,at:new Date().toISOString()}));return true;}catch(_){return false;}}

function clear() {
  try { localStorage.setItem(KEY,CLEARED);activate(current); readError = false; return true; }
  catch (_) { return false; }
}

const api=Object.freeze({ load, save, sync, clear, backupInfo:BACKUP_INFO, currentRecord, exportBackup, inspectBackup, restoreBackup, lastExport, noteExport, readFailed:()=>readError });
activate(current);
})();
