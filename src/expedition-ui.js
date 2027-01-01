// One committed floor at a time. Rendering never advances the exploration.
function stopFloorTimer(){clearTimeout(floorTimer);floorTimer=null;floorGeneration++;}
function commitExplorationChange(change){
  const before=JSON.stringify({state,collection}),result=change();if(!result.ok){toast(result.error);return null;}
  Sekasoko.Items.settle(state);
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
  const wd=Sekasoko.Economy.run(state),e=Sekasoko.Economy.ensure(state),r=wd.last?.floor===state.floor?wd.last:{base:0,bonus:0,amount:0,before:e.wd,count:wd.cleared};
  const data={floor:state.floor,next:state.floor+1,streak:r.bonus>0,head:r.bonus?`${r.count}階連続踏破！`:'さらに、世界の底へ。',gain:r.amount,total:wd.earned,before:r.before,balance:e.wd,lines:[[state.floor%10===0?'ボス階':'通常階',r.base],...(r.bonus?[['連続踏破',r.bonus]]:[])],summary:`経験の結晶 ＋${state.lastCrystalReward} EXP · 獲得 ${state.lastRewardDetails.length}体${state.itemsRun089?.lastDrop?.floor===state.floor&&state.itemsRun089.lastDrop.id?" · "+Sekasoko.ITEM_MASTER[state.itemsRun089.lastDrop.id].name+" ×1":""}`,rankNotice:wdRankNotice078(),rights:wdRights078()};
  let advancing=false,token;
  const progress=async()=>{
    if(advancing||token!==floorGeneration||modalMode!=='floorResult'||state.phase!=='victory'||busy)return;
    if(state.player.pendingRewards?.length){clearTimeout(floorTimer);floorTimer=setTimeout(progress,150);return;}
    clearTimeout(floorTimer);floorTimer=null;advancing=true;
    const choices=Engine.konatsuChoices(state);
    if(choices.length){
      openModal('konatsuChoice',`<h2 id="modalTitle">次の階に出撃する小夏を選択</h2>
        <p>小夏は同じ陣営に1体までです。ほかの小夏も所持したまま、育成や覚醒の状態は変わりません。</p>
        <div class="modal-actions">${choices.map(id=>{
          const p=ownedPiece(id);
          return `<button data-konatsu="${id}">小夏 #${id} · Lv.${Growth.level(p)} · ${starText(p)}<br>HP ${Engine.expeditionStatus(state,id).hp} / ${Growth.stats(p).hp}${p.favorite?' ♥':''}${p.locked?' ロック':''}</button>`;
        }).join('')}</div><button id="konatsuBack">結果に戻る</button>`);
      for(const b of modal.querySelectorAll('[data-konatsu]'))b.onclick=()=>go(b.dataset.konatsu);
      $('konatsuBack').onclick=showFloorResult;
      return;
    }
    await go();
  };
  const go=async id=>{
    if(busy||state.phase!=='victory')return;
    const r=commitExplorationChange(()=>Engine.advance(state,true,id));if(!r){advancing=false;return;}
    selectedId=selectedHandId=null;attackMode=false;closeModal();render();await presentAutomaticDescents(r.events);
  };
  const manage=()=>commitExplorationChange(()=>Engine.markFloorResult(state,true));
  showWDScene078('floorResult',r.bonus?'Streak':'Win',data,id=>{if(id==='library'){openLibrary079();return;}if(id==='next'){progress();return;}if(busy||!manage())return;if(id==='return')confirmReturn();else showShowcase('owned');},rankRewardsHTML()+`<div class="rewards">${rewardsHTML()}</div><p id="floorProgress" role="status">残HP・ゲージを引き継ぎ、自動で${state.floor+1}Fへ。帰還確認・管理中は停止。</p>`);
  token=floorGeneration;acknowledgeRankRewards();
  const delay=reducedMotion?650:{normal:2400,fast:1200,off:650}[skillEffectsMode];floorTimer=setTimeout(progress,delay);
}

function showStockDetails(id){
  const p=ownedPiece(id),live=Engine.developmentUnit(state,id);if(busy||state.phase!=='player'||!p||!live)return;
  stockDetailId=id;const v=Engine.expeditionStatus(state,id);
  openModal('stockPiece',`<div class="eyebrow">${live.location==='board'?'FIXED ARMY':'EXPLORATION STOCK'} · #${id}</div><h2 id="modalTitle">${characterInfo(p).name}</h2>${roleHTML098(p,'detail')}<p>${rankText(p)} · Lv.${Growth.level(p)} · ${starHTML(p)}<br>HP ${live.hp}/${live.maxHp} · ゲージ ${Engine.gauge(live)}/5<br>${live.location==='board'?'初期固定軍団の盤上個体。素材には使えない。':'味方駒台で待機中。'}育成・覚醒はターンを使わず、HPは最大HPの増加分だけ増える。</p><p>ATK ${Growth.stats(p).atk} · MOV ${characterInfo(p).move} · RNG ${characterInfo(p).range}</p>${skillBrief098(live)}${passiveDetailsHTML(live)}${skillsHTML(live)}<div class="modal-actions"><button id="stockBack">戦闘へ戻る</button><button id="stockTrain">Lv強化</button><button id="stockAwaken" ${p.type==='king'?'disabled':''}>覚醒</button></div>`);
  $('stockBack').onclick=closeModal;$('stockTrain').onclick=()=>showTraining(id,()=>showStockDetails(id));$('stockAwaken').onclick=()=>showAwakening(id);
}
function showDebugSettings(){
  if(busy||state.phase==='enemy')return;
  openModal('debug',`<div class="eyebrow">DEBUG</div><h2 id="modalTitle">開発用設定</h2><p>次に新しく生成する敵軍だけに適用する。現在の敵・階層・報酬を再抽選しない。</p><button id="debugAllCharacters" aria-pressed="${state.debugSettings?.allCharacters===true}">全キャラランダム出現：${state.debugSettings?.allCharacters?'ON':'OFF'}</button><p>ON：実装済み非王の全種類を均等抽選（NAMED重複不可）。<br>OFF：通常の深度解禁・ランクウェイト。</p><div class="modal-actions"><button id="closeDebug">戻る</button></div>`);
  $('debugAllCharacters').onclick=()=>{if(commitExplorationChange(()=>Engine.setDebugRandom(state,!state.debugSettings?.allCharacters)))showDebugSettings();};$('closeDebug').onclick=closeModal;
}
