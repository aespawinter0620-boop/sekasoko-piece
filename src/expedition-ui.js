// One committed floor at a time. Rendering never advances the exploration.
function stopFloorTimer(){clearTimeout(floorTimer);floorTimer=null;floorGeneration++;}
function commitExplorationChange(change){
  const before=JSON.stringify({state,collection}),result=change();if(!result.ok){toast(result.error);return null;}
  if(saveState()!==false)return result;
  const saved=JSON.parse(before);state=Engine.restoreRun(saved.state);collection=saved.collection;
  toast('保存できなかったため変更を取り消した。保存設定を確認してね。');return null;
}
function showAcquisitionDestination(){
  const q=state.acquisition,choice=q?.destination,p=ownedPiece(choice?.rosterId);if(!choice||!p){showAcquisition();return;}
  openModal('stockDestination',`<div class="eyebrow">PERMANENTLY OWNED</div><h2 id="modalTitle">${characterInfo(p).name}をどこへ？</h2><p>永久所有は確定済み。#${p.id}<br>HP ${Engine.expeditionStatus(state,p.id).hp}/${Growth.stats(p).hp} · ゲージ ${state.expeditionGauges[p.id]||0}/5</p><p>駒台に追加すると、この探索のストックとして出撃できる。<br>控えに送っても所有は残るけど、今回の探索では使えないよ。次の新規探索から編成できる。</p><div class="modal-actions"><button id="sendToReserve">控えに送る</button><button id="addToStock" class="primary">駒台に追加</button></div>`);
  for(const [id,to]of [['sendToReserve','reserve'],['addToStock','stock']])$(id).onclick=()=>{if(busy)return;const r=commitExplorationChange(()=>{const r=Engine.chooseAcquisitionDestination(state,to);if(!r.ok)return r;return Engine.acknowledgeAcquisition(state);});if(!r)return;render();if(state.acquisition.done)showResult();else showAcquisition();};
}
function showFloorResult(){
  if(state.phase!=='victory'||Engine.acquisitionPending(state))return;
  if(!commitExplorationChange(()=>Engine.markFloorResult(state)))return;
  openModal('floorResult',`<div class="eyebrow">${state.floor}F CLEAR</div><h2 id="modalTitle">さらに、世界の底へ。</h2><p>経験の結晶 ＋${state.lastCrystalReward} EXP<br>永久獲得 ${state.lastRewardDetails.length}体 · 探索ストック ${state.expeditionParty.stockIds.length}体</p><div class="rewards">${rewardsHTML()}</div>${rankRewardsHTML()}<p>残HP・ゲージと初期陣形を引き継ぎ、自動で${state.floor+1}Fへ。<br>帰還・手駒管理を開いている間は進まないよ。</p><div class="modal-actions"><button id="floorReturn">帰還</button><button id="floorManage">手駒管理・育成</button></div><p id="floorProgress" role="status">次の階層を準備中…</p>`);
  acknowledgeRankRewards();
  const manage=()=>commitExplorationChange(()=>Engine.markFloorResult(state,true));
  $('floorReturn').onclick=()=>{if(manage())confirmReturn();};$('floorManage').onclick=()=>{if(manage())showShowcase('owned');};
  const token=floorGeneration,delay=reducedMotion?650:{normal:2400,fast:1200,off:650}[skillEffectsMode];
  const progress=async()=>{
    if(token!==floorGeneration||modalMode!=='floorResult'||state.phase!=='victory'||busy)return;
    if(state.player.pendingRewards?.length){floorTimer=setTimeout(progress,150);return;}
    const r=commitExplorationChange(()=>Engine.advance(state));if(!r){$('floorProgress').textContent='保存設定を確認して、探索へ戻ってね。';return;}
    selectedId=selectedHandId=null;attackMode=false;closeModal();render();await presentAutomaticDescents(r.events);
  };floorTimer=setTimeout(progress,delay);
}
function showStockDetails(id){
  const p=ownedPiece(id),live=Engine.developmentUnit(state,id);if(busy||state.phase!=='player'||!p||!live)return;
  stockDetailId=id;const v=Engine.expeditionStatus(state,id);
  openModal('stockPiece',`<div class="eyebrow">${live.location==='board'?'FIXED ARMY':'EXPLORATION STOCK'} · #${id}</div><h2 id="modalTitle">${characterInfo(p).name}</h2><p>${rankText(p)} · Lv.${Growth.level(p)} · ${starHTML(p)}<br>HP ${live.hp}/${live.maxHp} · ゲージ ${Engine.gauge(live)}/5<br>${live.location==='board'?'初期固定軍団の盤上個体。素材には使えない。':'味方駒台で待機中。'}育成・覚醒はターンを使わず、HPは最大HPの増加分だけ増える。</p><div class="modal-actions"><button id="stockBack">戦闘へ戻る</button><button id="stockTrain">Lv強化</button><button id="stockAwaken" ${p.type==='king'?'disabled':''}>覚醒</button></div>`);
  $('stockBack').onclick=closeModal;$('stockTrain').onclick=()=>showTraining(id,()=>showStockDetails(id));$('stockAwaken').onclick=()=>showAwakening(id);
}
function showDebugSettings(){
  if(busy||state.phase==='enemy')return;
  openModal('debug',`<div class="eyebrow">DEBUG</div><h2 id="modalTitle">開発用設定</h2><p>次に新しく生成する敵軍だけに適用する。現在の敵・階層・報酬を再抽選しない。</p><button id="debugAllCharacters" aria-pressed="${state.debugSettings?.allCharacters===true}">全キャラランダム出現：${state.debugSettings?.allCharacters?'ON':'OFF'}</button><p>ON：実装済み非王の全種類を均等抽選（NAMED重複不可）。<br>OFF：通常の深度解禁・ランクウェイト。</p><div class="modal-actions"><button id="closeDebug">戻る</button></div>`);
  $('debugAllCharacters').onclick=()=>{if(commitExplorationChange(()=>Engine.setDebugRandom(state,!state.debugSettings?.allCharacters)))showDebugSettings();};$('closeDebug').onclick=closeModal;
}
