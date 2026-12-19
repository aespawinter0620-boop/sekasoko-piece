/* One atomic localStorage record keeps permanent ownership and exploration in sync. */
(() => {
'use strict';
const { MASTER, ARMY_RULES, EXPLORATION_RULES, Growth, OwnedData, PlayerProgress, Discovery, RoyalDiscovery, Economy, Library, Summoning, Shop, Engine } = globalThis.Sekasoko;
const KEY = 'sekasoko-piece.save.v1';
let readError = false;
const clone = value => JSON.parse(JSON.stringify(value));

function load() {
  readError = false;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw == null) return null;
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
    if(c.initialChoice||s.initialChoice){const q=c.initialChoice;if(q?.version!==58||typeof q.complete!=='boolean'||q.complete&&(!Array.isArray(q.types)||q.types.length!==2||q.types.some(t=>!MASTER[t]||t==='king')))throw Error('Invalid initial choice marker');if(JSON.stringify(c.initialChoice)!==JSON.stringify(s.initialChoice))throw Error('Invalid initial choice');if(Engine.initialChoicePending(c)&&(c.roster.length||c.formation.length||s.units.length||s.phase!=='preparation'))throw Error('Invalid pending choice');}
    const pieces = [...s.units, ...s.hands.player, ...s.hands.enemy, ...(s.consumedUnits||[]), ...(s.annihilatedUnits||[])];
    if (new Set(pieces.map(p => p.id)).size !== pieces.length
      || pieces.some(p => !MASTER[p.type] || !['player','enemy'].includes(p.originSide) || p.currentSide !== p.side)
      || s.units.some(p => !Number.isInteger(p.x) || !Number.isInteger(p.y) || p.x < 0 || p.x > 6 || p.y < 0 || p.y > 4 || p.hp <= 0)
      || new Set(s.units.map(p => `${p.x},${p.y}`)).size !== s.units.length
      || (['victory','clear','defeat','returned'].includes(s.phase) && !s.battleFinalized)) throw Error('Invalid battle');
    Economy.ensure(c);Economy.ensure(s,c.economy);Summoning.ensure(c);Summoning.ensure(s,c.summon080);Shop.ensure(c);Shop.ensure(s,c.shop081);
    data.exploration = Engine.restoreRun(s);
    const restoredProgress=data.exploration;
    const unlocked=Engine.availableStarts({records:{maxClearedFloor:Math.max(c.records?.maxClearedFloor||0,restoredProgress.records?.maxClearedFloor||0)},unlockedStarts:[...(c.unlockedStarts||[]),...(restoredProgress.unlockedStarts||[])]});
    c.unlockedStarts=restoredProgress.unlockedStarts=unlocked;
    c.startFloor=restoredProgress.startFloor;
    if(c.initialChoice?.version===58)c.grants={...c.grants,mikoto017:true};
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
    if(awakeningMigrated)localStorage.setItem(KEY,JSON.stringify(data));
    return data;
  } catch (_) { readError = true; return null; }
}

function sync(collection, state) {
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
  sync(collection, state);
  if (readError) return false; // Keep an unreadable record until explicit initialization.
  try {
    localStorage.setItem(KEY, JSON.stringify({ schema: 1, collection: clone(collection), exploration: clone(state) }));
    return true;
  } catch (_) { return false; }
}

function clear() {
  try { localStorage.removeItem(KEY); readError = false; return true; }
  catch (_) { return false; }
}

globalThis.Sekasoko.Storage = Object.freeze({ load, save, sync, clear, readFailed:()=>readError });
})();
