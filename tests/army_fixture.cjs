'use strict';
// Preserve existing full-army cases independently of the floor count (VER.100).
module.exports = function armyCollection(legacy=false) {
  // #113 makes both starters NAMED. Keep the same 4 melee, 4 ranged, 3 slime slots.
  const types = legacy ? ['knight','knight','knight','knight','archer','archer','archer','archer','slime','slime','slime'] : ['knight','farmer','wolf','kobold','archer','duck','bat','squirrel','slime','slime','slime'];
  const roster = types.map((type,i) => ({ id: `r${i+2}`, type }));
  return { king: { id: 'r1', type: 'king' }, roster, formation: roster.map(p => p.id), nextId: 13, player:{rank:50,exp:0,rewardedRank:50,firstClearedFloors:[],pendingRewards:[]} };
};

// Existing synthetic hand/recapture fixtures represent already successful captures.
module.exports.seedCaptures = function seedCaptures(s,legacy=false) {
  s.playerCapturedIds ||= [];s.captureEXPGranted ||= [];
  s.ownershipByUnit ||= {};s.lastRewards ||= [];s.lastRewardDetails ||= [];s.expeditionVitals ||= {};
  for(const r of s.lastRewardDetails){s.ownershipByUnit[r.unitId]=r.rosterId;if(s.journey&&!s.journey.newOwnedIds.includes(r.rosterId))s.journey.newOwnedIds.push(r.rosterId);}
  for(const p of [...s.units,...s.hands.player,...s.hands.enemy]) {
    if(p.type==='king')continue;
    if(p.location==='hand'||p.side!==p.originSide)p.capturedOnce=true;
    if(p.originSide==='enemy'&&p.capturedOnce&&!s.playerCapturedIds.includes(p.id))s.playerCapturedIds.push(p.id);
    if(!legacy)continue;
    if(p.originSide!=='enemy'||!(p.side==='player'||p.location==='hand'||p.capturedOnce)||p.rosterId||s.ownershipByUnit[p.id])continue;
    const id='r'+s.nextId++;s.roster.push({id,type:p.type,level:p.level||1,exp:p.exp||0});
    s.ownershipByUnit[p.id]=id;if(s.journey&&!s.journey.newOwnedIds.includes(id))s.journey.newOwnedIds.push(id);s.lastRewards.push(p.type);s.lastRewardDetails.push({unitId:p.id,type:p.type,rosterId:id});
    s.expeditionVitals[id]={hp:p.side==='player'?(p.location==='hand'?p.maxHp:p.hp):0,unavailable:p.side!=='player'};
  }
};

// Fixed interaction fixtures stay independent from the production encounter lottery.
module.exports.enemyTypes = Object.freeze(['slime','slime','slime','slime','slime','slime','slime','heavyKnight','goblin','goblin','goblin']);
module.exports.seedEnemies = function seedEnemies(s,master,slots=globalThis.Sekasoko.ARMY_RULES.enemySlots) {
  // Synthetic full-board interaction cases still need all eleven escort slots at 1F.
  const escorts=s.units.filter(p=>p.side==='enemy'&&p.type!=='king');
  for(let i=escorts.length;i<slots.length;i++)s.units.push({...escorts[0],...slots[i],id:'u'+s.nextId++});
  // Fixed interaction scenarios retain the already-generated legacy royal form.
  const king=s.units.find(p=>p.side==='enemy'&&p.type==='king');
  if(king){delete king.kingType077;delete king.kingHpMultiplier077;delete king.suppaBonus;delete king.cowAllies;delete king.lightMusicAllies;king.ultimateGauge=0;Object.assign(king,{divineForm:'statue',royalGrowth:0,bossHpMultiplier:s.floor%10===0?3:1});king.hp=king.maxHp=Math.floor(master.king.hp*(100+8*((king.level||1)-1))/100)*king.bossHpMultiplier;}
  const types=['slime','slime','slime','slime','slime','slime','slime','heavyKnight','goblin','goblin','goblin'];
  s.units.filter(p=>p.side==='enemy'&&p.type!=='king').forEach((p,i)=>{
    p.ultimateGauge=0;
    p.type=types[i];p.hp=p.maxHp=master[p.type].role?Math.floor(master[p.type].hp*(100+5*((p.level||1)-1))*[0,100,105,110,115,120,130,140,150,160,180][p.awakening||1]/10000):Math.floor(master[p.type].hp*(100+8*((p.level||1)-1)+10*Math.min((p.awakening||1)-1,4)+20*Math.max((p.awakening||1)-5,0))/100);
  });
  s.enemyKingFloors077={};s.sBossHistory077=[]; // The fixed legacy royal replaces the generated KING and its receipt.
  s.earlyBirdApplied068={}; // Replaced armies have no earlyBird units or their opening receipts.
  // This fresh fixture discards the generated enemies; its receipts must use the fixed enemies too.
  if(globalThis.Sekasoko?.Discovery){delete s.catalog;globalThis.Sekasoko.Discovery.migrate(s);}
  return s;
};
