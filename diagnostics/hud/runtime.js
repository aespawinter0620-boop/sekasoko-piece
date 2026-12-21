// Diagnostic only: fixed-size battle content in a smaller scroll viewport.
(()=>{
 'use strict';
 const diagnostic=window.BoardHudDiagnostic,hud=window.HudCorrection,$=id=>document.getElementById(id);
 if(!diagnostic||!hud)return;
 document.title='セカソコ！ HUD診断作業版';
 for(const name of ['apple-mobile-web-app-title','application-name'])document.querySelector(`meta[name="${name}"]`)?.setAttribute('content','セカソコ！HUD診断');
 let desired=hud.level,mode='current',applying=false,pendingResize=false,resizeTimer,viewport=null,restore=null,baseline=null,baselineMetrics=null,last=null;
 const app=$('app'),battle=document.querySelector('.battle-layout');
 const ids=['hud','inspector','normalPortrait','board','enemyTray','playerTray'];
 const supported=()=>hud.iosHome()&&matchMedia('(orientation:portrait)').matches&&!document.body.classList.contains('home-active');
 const measure=()=>Object.fromEntries(ids.map(id=>{const r=$(id).getBoundingClientRect();return[id,{x:r.x,y:r.y,width:r.width,height:r.height}];}));
 const settle=()=>new Promise(resolve=>setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)),220));
 const reflow=()=>window.dispatchEvent(new Event('orientationchange')); 
 const panel=document.createElement('aside');panel.id='hudDiagnostic';panel.dataset.collapsed='false';
 panel.innerHTML=`<header><h2>HUD診断作業版</h2><button id="hudDiagCollapse">畳む</button></header><div id="hudDiagBody"><p>診断中は進行・設定を保存しません。</p><div class="hud-diag-controls"><select id="hudDiagLevel" aria-label="診断の要求補正量">${Array.from({length:11},(_,i)=>`<option value="${i}">${i?'Lv.'+i+' / '+i*10+'px':'OFF / 0px'}</option>`).join('')}</select><button id="hudDiagCurrent">現行方式</button><button id="hudDiagSafe">上端を先に確保</button></div><div class="hud-diag-controls"><button id="hudDiagText" aria-pressed="false">同一文字を比較</button><button id="hudDiagTop">先頭へ</button><button id="hudDiagBottom">下端へ</button><button id="hudDiagCopy">診断値コピー</button></div><p id="hudDiagNotice"></p><output id="hudDiagValues"></output><textarea id="hudDiagExport" hidden readonly aria-label="コピーする診断値"></textarea></div>`;
 document.body.append(panel);$('hudDiagLevel').value=String(desired);
 const texts=['upper','center'].map(position=>{const el=document.createElement('div');el.className='hud-diag-text';el.dataset.position=position;el.hidden=true;el.innerHTML='HUD Aa 0123456789 漢字かな<small>HUD Aa 0123456789 漢字かな</small>';document.body.append(el);return el;});
 function restoreLayout(){
  if(!restore)return;
  restore.parent.insertBefore(app,restore.next?.parentNode===restore.parent?restore.next:null);
  for(const[el,values]of restore.styles)for(const[k,v,p]of values){if(v)el.style.setProperty(k,v,p);else el.style.removeProperty(k);}
  viewport.remove();viewport=null;restore=null;
 }
 async function apply(){
  if(applying)return;applying=true;
  try{
   restoreLayout();hud.setLevel(0);reflow();await settle();
   baseline=measure();baselineMetrics={foregroundBottom:Number(battle.dataset.hudOffBottom)};
   if(mode==='safe'&&supported()&&desired>0){
    const r=app.getBoundingClientRect(),br=battle.getBoundingClientRect();
    restore={parent:app.parentNode,next:app.nextSibling,styles:[[app,['height','width'].map(k=>[k,app.style.getPropertyValue(k),app.style.getPropertyPriority(k)])],[battle,['height'].map(k=>[k,battle.style.getPropertyValue(k),battle.style.getPropertyPriority(k)])]]};
    viewport=document.createElement('div');viewport.id='hudSafeViewport';viewport.style.top=desired*10+'px';
    restore.parent.insertBefore(viewport,app);viewport.append(app);
    app.style.height=r.height+'px';app.style.width=r.width+'px';battle.style.height=br.height+'px';
    viewport.addEventListener('scroll',update,{passive:true});
   }else hud.setLevel(desired);
   reflow();await settle();update();
  }finally{applying=false;update();if(pendingResize){pendingResize=false;clearTimeout(resizeTimer);resizeTimer=setTimeout(apply,220);}}
 }
 function info(){
  const now=measure(),safe=!!viewport,current=Number(battle.dataset.hudShift)||0;
  const delta=baseline?now.hud.y-baseline.hud.y:null,clip=viewport?.getBoundingClientRect();
  const hudVisible=hud.visible($('hud'))&&(!clip||(now.hud.y+now.hud.height>clip.top&&now.hud.y<clip.bottom));
  return{ready:!applying,version:diagnostic.version,build:diagnostic.build,mode,effectiveMode:safe?'safe-scroll':'current',requestedPx:desired*10,currentTranslationPx:current,layoutReservePx:safe?desired*10:0,visibleHudDeltaPx:delta,hudVisible,scrollTop:viewport?.scrollTop||0,visualViewport:{width:window.visualViewport?.width??innerWidth,height:window.visualViewport?.height??innerHeight,offsetTop:window.visualViewport?.offsetTop||0,scale:window.visualViewport?.scale||1},standalone:hud.iosHome(),portrait:matchMedia('(orientation:portrait)').matches,offForegroundBottom:baselineMetrics?.foregroundBottom??Number(battle.dataset.hudOffBottom),currentForegroundBottom:Number(battle.dataset.hudOffBottom),viewportBottom:Number(battle.dataset.hudViewportBottom),safeBottom:Number(battle.dataset.hudSafeBottom),limitReason:battle.dataset.hudLimitReason,dimensions:now,offDimensions:baseline,dimensionPreserved:!!baseline&&ids.every(id=>Math.abs(now[id].width-baseline[id].width)<.5&&Math.abs(now[id].height-baseline[id].height)<.5),nativeStorageUnchanged:diagnostic.storageUnchanged(),userAgent:navigator.userAgent};
 }
 function update(){
  const r=info();last=r;
  const text=`要求 ${r.requestedPx}px / 現行の移動 ${r.currentTranslationPx}px\n上端の先行確保 ${r.layoutReservePx}px / 現在のHUD差分 ${r.visibleHudDeltaPx?.toFixed(1)??'—'}px\nスクロール ${r.scrollTop.toFixed(1)}px / HUD ${r.hudVisible?'表示中':'範囲外'} / 寸法維持 ${r.dimensionPreserved?'○':'要確認'}\nOFF前景下端 ${r.offForegroundBottom.toFixed(1)} / 表示下端 ${r.viewportBottom.toFixed(1)} / safe ${r.safeBottom.toFixed(1)}\n通常セーブ・設定 ${r.nativeStorageUnchanged?'変更なし':'別画面等の変更を検出（診断側はRAMのみ）'}`;
  if($('hudDiagValues').textContent!==text)$('hudDiagValues').textContent=text;
  const note=r.effectiveMode==='safe-scroll'?'戦闘限定の試験。下端はスクロールで表示。実機でのぼやけ解消は未確認。':mode==='safe'?'先行確保はiOSホーム起動・縦向き・戦闘画面で有効。現在は現行方式。':'現行方式の下端制限を含む値。比較文字は背景・装飾・変換のない同一条件。';
  if($('hudDiagNotice').textContent!==note)$('hudDiagNotice').textContent=note;
  $('hudDiagCurrent').setAttribute('aria-pressed',String(mode==='current'));$('hudDiagSafe').setAttribute('aria-pressed',String(mode==='safe'));
 }
 $('hudDiagLevel').onchange=()=>{desired=Number($('hudDiagLevel').value);apply();};
 $('hudDiagCurrent').onclick=()=>{mode='current';apply();};$('hudDiagSafe').onclick=()=>{mode='safe';apply();};
 $('hudDiagText').onclick=()=>{const on=texts[0].hidden;texts.forEach(el=>el.hidden=!on);$('hudDiagText').setAttribute('aria-pressed',String(on));};
 $('hudDiagCollapse').onclick=()=>{const collapsed=panel.dataset.collapsed!=='true';panel.dataset.collapsed=String(collapsed);$('hudDiagCollapse').textContent=collapsed?'HUD診断':'畳む';};
 $('hudDiagTop').onclick=()=>viewport?.scrollTo({top:0,behavior:'smooth'});$('hudDiagBottom').onclick=()=>viewport?.scrollTo({top:viewport.scrollHeight,behavior:'smooth'});
 $('hudDiagCopy').onclick=async()=>{const out=$('hudDiagExport');const report=info();report.devicePixelRatio=devicePixelRatio;report.hudAncestors=[];for(let el=$('hud');el;el=el.parentElement){const style=getComputedStyle(el);report.hudAncestors.push({node:el.id||el.tagName.toLowerCase(),transform:style.transform,translate:style.translate,filter:style.filter,backdropFilter:style.backdropFilter,opacity:style.opacity,position:style.position});}out.value=JSON.stringify(report,null,2);out.hidden=false;try{await navigator.clipboard.writeText(out.value);}catch{out.focus();out.select();}};
 const resized=event=>{if(!event.isTrusted)return;if(applying){pendingResize=true;return;}clearTimeout(resizeTimer);resizeTimer=setTimeout(apply,220);};
 window.addEventListener('resize',resized);window.addEventListener('orientationchange',resized);window.addEventListener('pageshow',resized);window.visualViewport?.addEventListener('resize',resized);
 const timer=setInterval(update,500);window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});
 window.BoardHudDiagnostic.inspect=info;
 apply();
})();
