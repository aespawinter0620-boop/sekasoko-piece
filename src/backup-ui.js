// Manual file I/O handles detached candidates, never tentative writes to the live save key.
let backupIO084=false,backupToken084=0,backupBack084=null,backupPending084=null;
const backupDate084=value=>new Date(value).toLocaleString('ja-JP');
function backupSummary084(data){const c=data?.collection,s=data?.exploration;return `所有 ${Array.isArray(c?.roster)?c.roster.length+1:'—'}体 · Rank.${Number.isSafeInteger(c?.player?.rank)?c.player.rank:'—'} · ${Number.isSafeInteger(s?.floor)?s.floor:'—'}F · WD ${Number.isSafeInteger(c?.economy?.wd)?c.economy.wd:'—'}`;}
function updateBackupDate084(){const node=$('backupLastExport');if(!node)return;const last=Storage.lastExport(),kind={file:'保存APIで書き込み完了',share:'共有先への受け渡し',download:'ダウンロード操作'};node.textContent='最終書き出し：'+(last?backupDate084(last.at)+'（'+kind[last.kind]+'）':'未実施／この端末の日時記録なし');}
function backupFeedback084(message){if($('backupFeedback'))$('backupFeedback').textContent=message;else toast(message);}
function showBackupData084(back=showSettings){
  if(busy)return;
  backupToken084++;backupPending084=null;backupBack084=back;
  openModal('dataManagement',`<div class="eyebrow">SETTINGS / DATA MANAGEMENT</div><h2 id="modalTitle">データ管理</h2><section class="management-card"><h3>バックアップと復元</h3><p>確定済みのゲーム記録を1つのJSONファイルへ。画像・表示設定は含まない。iPhoneでは「ファイルに保存」またはダウンロードから保存先を選べるよ。</p><p id="backupLastExport"></p><p>日時はこの端末で確認できた操作の記録。共有・ダウンロードでは、保存先への保存完了は確認できないので「ファイル」やダウンロード一覧で確認してね。</p><div class="backup-actions"><button id="backupExportBtn">バックアップを書き出す</button><button id="backupImportBtn">ファイルから復元</button></div><input id="backupFileInput" type="file" accept=".json,application/json" aria-label="復元するバックアップファイル" hidden><p id="backupFeedback" role="status" aria-live="polite"></p><p>復元はファイル検査と上書き内容の確認後。ファイルを選ぶだけでは今の記録は変わらない。対応サイズは64MiBまで。</p></section><section class="management-card"><p>読込状態：${Storage.readFailed()?'読み込み失敗・元データを保護中':saveWarningShown?'自動保存に失敗・書き出し対象は最後に保存できた記録のみ':'この端末へ自動保存'}</p>${Storage.readFailed()?'<button id="backupRetryLoad">元の記録を再読込</button>':''}</section><section class="management-card reset-warning backup-reset"><h3>全データ初期化</h3><p>所有・育成・記録を削除する、取り消せない操作。バックアップの書き出し・復元とは別の機能。</p><div id="dataSlot"></div></section><button id="dataBack">${back===showInitialChoice?'手駒選択へ戻る':'設定へ戻る'}</button>`);
  $('dataSlot').append($('dataControls'));updateBackupDate084();$('dataBack').onclick=back;
  $('backupExportBtn').onclick=exportBackup084;$('backupImportBtn').onclick=()=>{if(backupIO084)return;const input=$('backupFileInput');input.value='';input.click();};
  $('backupRetryLoad')?.addEventListener('click',()=>location.reload());
  $('backupFileInput').oncancel=()=>backupFeedback084('ファイル選択を中止したよ。現在の記録は変更していない。');
  $('backupFileInput').onchange=async event=>{
    const file=event.target.files?.[0];if(!file||backupIO084)return;const token=++backupToken084;backupIO084=true;backupFeedback084('バックアップを検査しているよ…');
    try{if(file.size<=0||file.size>Storage.backupInfo.maxBytes)throw Error('空のファイル、または64MiBを超えるファイルは復元できません。');const text=await file.text();if(token!==backupToken084||modalMode!=='dataManagement')return;const result=Storage.inspectBackup(text);if(!result.ok)throw Error(result.error);showBackupConfirmation084(result.candidate,file.name);}
    catch(error){if(token===backupToken084&&modalMode==='dataManagement')backupFeedback084('復元を中止：'+error.message+' 現在の記録は変更していない。');}
    finally{backupIO084=false;}
  };
}
async function exportBackup084(){
  if(backupIO084||busy)return;const result=Storage.exportBackup();if(!result.ok){backupFeedback084('書き出せなかった：'+result.error);return;}
  backupIO084=true;for(const id of ['backupExportBtn','backupExportCurrent'])if($(id))$(id).disabled=true;
  try{
    const blob=new Blob([result.text],{type:'application/json'});let kind;
    if(typeof window.showSaveFilePicker==='function'){
      const handle=await window.showSaveFilePicker({suggestedName:result.filename,types:[{description:'JSONバックアップ',accept:{'application/json':['.json']}}]}),writer=await handle.createWritable();
      try{await writer.write(blob);await writer.close();}catch(error){try{await writer.abort();}catch{}throw error;}kind='file';
    }else{
      const file=new File([blob],result.filename,{type:'application/json'});
      if(navigator.canShare?.({files:[file]})&&navigator.share){await navigator.share({files:[file],title:'セカソコ！ バックアップ'});kind='share';}
      else{const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=result.filename;document.body.append(link);try{link.click();}finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}kind='download';}
    }
    const noted=Storage.noteExport(kind);updateBackupDate084();backupFeedback084(({file:'ファイルへ書き込めたよ。',share:'共有先へ受け渡したよ。保存先を確認してね。',download:'ダウンロード操作を行ったよ。保存完了は確認できないので、保存先を確認してね。'})[kind]+(noted?'':' この端末の日時記録は保存できなかった。'));
  }catch(error){backupFeedback084(error.name==='AbortError'?'書き出しを中止したよ。日時とゲーム記録は変更していない。':'書き出せなかった。保存先や共有・ダウンロードの設定を確認してね。ゲーム記録は変更していない。');}
  finally{backupIO084=false;for(const id of ['backupExportBtn','backupExportCurrent'])if($(id))$(id).disabled=false;}
}
function showBackupConfirmation084(candidate,filename,changed=false){
  const current=Storage.currentRecord();if(!current.ok){backupFeedback084(current.error);return;}
  let currentData;try{currentData=JSON.parse(current.raw);}catch{}
  const expectedState=JSON.stringify(state);backupPending084={candidate,expectedRaw:current.raw,expectedState,filename};
  openModal('backupPreview',`<div class="eyebrow">RESTORE / CONFIRM OVERWRITE</div><h2 id="modalTitle">バックアップから復元する？</h2>${changed?'<p class="reset-warning" role="alert">確認中に現在の進行が変わったため、上書き内容をもう一度確認してね。</p>':''}<section class="management-card"><h3>復元する記録</h3><p class="backup-copy">${Icon.escape(filename)}<br>作成日時：${Icon.escape(backupDate084(candidate.createdAt))}<br>ゲーム版：${Icon.escape(candidate.gameVersion)}<br>${Icon.escape(backupSummary084(candidate.data))}</p><p>表示・操作設定と最終書き出し日時は、この端末のものを保持する。</p></section><section class="management-card reset-warning"><h3>現在のデータは上書きされる</h3><p>${currentData?Icon.escape(backupSummary084(currentData)):'現在の記録は読み出せないため進行を表示できません。元記録は復元確定まで保護しています。'}</p><p>バックアップ後の進行は失われる。所有・育成・探索・WDなどを復元元で一括置換し、今の記録とは混ぜない。</p><button id="backupExportCurrent">上書き前に現在の記録を書き出す</button></section><p id="backupFeedback" role="status" aria-live="polite"></p><div class="modal-actions"><button id="backupCancel">戻る・復元を中止</button><button id="backupConfirm" class="primary">現在のデータを上書きして復元</button></div>`);
  $('backupExportCurrent').onclick=exportBackup084;$('backupCancel').onclick=()=>showBackupData084(backupBack084);
  $('backupConfirm').onclick=()=>{
    if(backupIO084||busy||!backupPending084)return;const pending=backupPending084;
    if(JSON.stringify(state)!==pending.expectedState){showBackupConfirmation084(pending.candidate,pending.filename,true);return;}
    $('backupConfirm').disabled=true;const result=Storage.restoreBackup(pending.candidate,pending.expectedRaw);
    if(!result.ok){if(result.code==='changed')showBackupConfirmation084(pending.candidate,pending.filename,true);else{backupFeedback084(result.error);$('backupConfirm').disabled=false;}return;}
    acceptRestoredGame084(result.data);toast('バックアップの記録から再開したよ。');
  };
}
function acceptRestoredGame084(data){
  generation++;stopFloorTimer();stopSummon080();stopShop081();if(homeVisible)leaveHome();homeModalReturn=false;
  showcaseResizeObserver.disconnect();restoreFormationActions();parkSettingsControls();overlay.hidden=true;modalMode='';document.body.style.overflow='';
  bindRules096();collection=data.collection;state=data.exploration;busy=false;saveWarningShown=false;backupPending084=null;backupToken084++;
  selectedId=selectedHandId=null;attackMode=false;attackKind='attack';ambushDestination=skillCenter=areaPreviewStamp=rescueTargetId=battleDevelopmentReturn=null;pairSelection=[];initialChoices=[];summonView080.slot=0;shopView081.selected=null;
  for(const el of unitElements.values())el.remove();unitElements.clear();board.querySelectorAll('.floating-damage,.passive-cue').forEach(el=>el.remove());
  fitBattleLayout();paintProjection();render();resumeSavedGame084();
}
function resumeSavedGame084(){
  if(state.shop081?.pending){showHome();homeModalReturn=true;stopHomeGuide();openShop081();}
  else if(state.summon080?.pending){showHome();homeModalReturn=true;stopHomeGuide();openSummon080();}
  else if(state.rankFusionResult?.pending&&(['preparation','victory'].includes(state.phase)||state.expeditionParty?.ended&&state.expeditionResult?.acknowledged&&['defeat','clear','returned'].includes(state.phase))&&!Engine.acquisitionPending(state))showRankFusionResult();
  else if(Storage.readFailed())showFormation();
  else if(state.phase==='preparation'){if(Engine.acquisitionPending(state))showFormation();else showHome();}
  else if(['victory','defeat','clear','returned'].includes(state.phase))showResult();
  else if(state.phase==='enemy')scheduleEnemy();
}
