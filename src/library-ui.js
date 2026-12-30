// Independent Royal Archive. Browsing never touches owned-individual metadata.
const libraryView079={mode:'list',query:'',rank:'',species:'',attribute:'',status:'',wantedOnly:false,sort:'number',direction:'asc',page:0,scroll:0,key:null,receipt:null,returnTo:null};
let libraryRevision079=0,libraryNotification079=false,libraryHomeRevision079=0;
const libraryEscape079=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function libraryRecords079(){return showcaseCatalog();}
function libraryRows079(){
  const v=libraryView079,q=v.query.trim().normalize('NFKC').toLocaleLowerCase('ja');
  const active=!!(q||v.rank||v.species||v.attribute||v.wantedOnly),score=e=>e.unlocked?({number:Number(characterInfo(e.value).number)||0,hp:Growth.stats(e.value).hp,atk:Growth.stats(e.value).atk,move:characterInfo(e.value).move,range:characterInfo(e.value).range})[v.sort]:0;
  return libraryRecords079().map((e,index)=>({...e,index})).filter(e=>{
    if(!e.unlocked)return !active&&(!v.status||v.status==='unseen');
    const m=characterInfo(e.value),status=e.royal?'royal':e.acquired?'acquired':'encountered';
    return (!q||(m.name+' '+(m.number||'')).normalize('NFKC').toLocaleLowerCase('ja').includes(q))&&(!v.status||status===v.status)&&(!v.rank||rankText(e.value)===v.rank)&&(!v.species||m.species===v.species)&&(!v.attribute||(v.attribute==='named'?!!m.named:v.attribute==='normal'?!m.named&&!e.royal:e.royal))&&(!v.wantedOnly||!e.royal&&Library079.isWanted(state,e.key));
  }).sort((a,b)=>Number(b.unlocked)-Number(a.unlocked)||(a.unlocked&&b.unlocked?(v.sort==='species'?Sekasoko.speciesCompare(a.value,b.value):(v.direction==='asc'?1:-1)*(score(a)-score(b))):0)||a.index-b.index);
}
function openLibrary079(){
  if(busy||state.phase==='enemy')return false;
  if(!modalMode.startsWith('library')){
    const old=modalMode,home=homeVisible,owned=showcaseView.selectedId;
    libraryView079.returnTo=()=>{if(home){closeModal();return;}if(Engine.acquisitionPending(state)){showAcquisition();return;}if(['victory','defeat','clear','returned'].includes(state.phase)){showResult();return;}if(old==='ownedPiece'&&owned){showOwnedDetails(owned);return;}if(['collection','formation'].includes(old)){showShowcase('owned');return;}closeModal();render();};
  }
  $('wantedNotice79')?.remove();stopFloorTimer();showLibrary079('list');return true;
}
function backLibrary079(){
  if(libraryView079.mode!=='list'){showLibrary079('list');return;}
  const back=libraryView079.returnTo;libraryView079.returnTo=null;modalMode='';modal.classList.remove('library-modal');if(back)back();else closeModal();updateLibraryHome079();
}
function showLibrary079(mode='list'){
  libraryView079.mode=mode;openModal('library'+mode,`<h2 id="modalTitle" class="wd-data78">王立書庫</h2><div id="libraryViewport79"><div id="libraryStage79"></div></div>`);modal.classList.add('library-modal');paintLibrary079();
}
async function libraryImages079(){
  const urls={floor:BOARD_SKIN.floor,wd:WD_MEDIA078.icon,libP:'assets/library/royal-library-portrait-v01.webp',libL:'assets/library/royal-library-landscape-v01.webp',corner:BOARD_SKIN.frame.cornerTL,tr:BOARD_SKIN.frame.cornerTR,bl:BOARD_SKIN.frame.cornerBL,br:BOARD_SKIN.frame.cornerBR,topedge:BOARD_SKIN.frame.edgeTop,bottomedge:BOARD_SKIN.frame.edgeBottom,leftedge:BOARD_SKIN.frame.edgeLeft,rightedge:BOARD_SKIN.frame.edgeRight};
  return Object.fromEntries(await Promise.all(Object.entries(urls).map(async([k,src])=>[k,await wdImage078(src)])));
}
function libraryControl079(stage,label,rect,callback,id,scale=1){
  const b=document.createElement('button'),[x,y,w,h]=rect,hh=Math.max(h,44/scale);b.className='library-hit79';Object.assign(b.style,{left:x+'px',top:y+(h-hh)/2+'px',width:w+'px',height:hh+'px'});b.setAttribute('aria-label',label);b.dataset.libraryAction=id;b.onclick=callback;stage.append(b);return b;
}
async function paintLibrary079(){
  if(!modalMode.startsWith('library')||overlay.hidden)return;
  const rev=++libraryRevision079,v=libraryView079,viewport=$('libraryViewport79'),stage=$('libraryStage79'),P=viewport.clientHeight>=viewport.clientWidth,W=P?390:844,H=P?844:390,scale=Math.min(viewport.clientWidth/W,viewport.clientHeight/H);
  let images;try{images=await libraryImages079();}catch{if(rev===libraryRevision079)toast('書庫の素材を読めなかった。記録は保持しているよ。');return;}
  if(rev!==libraryRevision079||!stage.isConnected)return;
  Object.assign(stage.style,{width:W+'px',height:H+'px',left:(viewport.clientWidth-W*scale)/2+'px',top:(viewport.clientHeight-H*scale)/2+'px',transform:`scale(${scale})`});stage.dataset.scale=scale;stage.dataset.mode=v.mode;
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');stage.replaceChildren(canvas);
  const ui=RoyalUI.view(canvas,P?'P':'L',images,{wd:WD_MEDIA078.crop},{dpr:Math.min(2,devicePixelRatio||1)}),stats=Library079.stats(state),p=Library079.pending(state),balance=Sekasoko.Economy.ensure(state).wd;
  const parts=archiveDecor079(ui,{met:stats.met,owned:stats.owned,possible:stats.normal,forms:stats.forms,royals:stats.royals,balance,due:p.total,unitCount:p.entries.length,milestones:p.milestones.length,individualWD:p.individual, milestoneWD:p.bonus});
  const button=(id,label,rect,fn)=>libraryControl079(stage,label,rect,fn,id,scale),html=(className,rect,content)=>{const e=document.createElement('section');e.className=className;const[x,y,w,h]=rect;Object.assign(e.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});e.innerHTML=content;stage.append(e);return e;};
  const backLabel=v.mode==='list'?(homeVisible?'HOME':'元の画面'):'一覧';
  ui.bg('lib',135,132);ui.topbar(v.mode==='detail'?'図鑑詳細':'王立書庫','THE ROYAL ARCHIVE',backLabel);ui.cash(W-(P?151:159),17,balance,139);
  button('back',backLabel+'へ戻る',[P?16:24,16,73,37],backLibrary079);
  if(v.mode==='list'){
    parts.progress();const rows=libraryRows079(),pages=Math.max(1,Math.ceil(rows.length/24));v.page=Math.min(v.page,pages-1);
    const summary=html('library-sr79',[0,0,1,1],`完成 ${stats.complete}/${stats.total}＝${stats.percent}%、通常種の遭遇 ${stats.met}/${stats.normal}、永久入手 ${stats.owned}/${stats.normal}、自軍王 ${stats.forms}/${stats.royals}。未受取 ${p.total} WD、残高 ${balance} WD。`);summary.setAttribute('role','status');
    const a=P?[15,195,216,41]:[19,146,237,41],b=P?[240,195,135,41]:[265,146,131,41];ui.btn('filter','検索・絞り込み',...a);ui.btn('sort','並べ替え',...b);button('filter','検索・絞り込み',a,()=>showLibrary079('filter'));button('sort','並べ替え',b,()=>showLibrary079('filter'));
    if(P)parts.wallet(15,741,360,80);else parts.wallet(411,141,414,53);
    const cr=ui.report().hits.find(h=>h.id==='claim');if(cr)button('claim','図鑑WDを一括受取',cr.box,()=>showLibrary079('confirm'));
    if(!p.total){const disabled=button('claim','未受取0 WD・受取済み',P?[218,759,143,44]:[692,146,123,44],()=>{});disabled.disabled=true;}
    const grid=html('library-grid79',P?[15,249,360,437]:[19,203,806,119],'');grid.style.setProperty('--library-columns',P?3:6);grid.setAttribute('aria-label','図鑑一覧・縦スクロール');
    rows.slice(v.page*24,(v.page+1)*24).forEach(e=>{
      const slot=document.createElement('article'),b=document.createElement('button');slot.className='library-slot79';b.className='library-card79';b.disabled=!e.unlocked;b.setAttribute('aria-label',e.unlocked?`${characterInfo(e.value).name} ${e.royal?'王形態':e.acquired?'永久入手':'遭遇のみ'}${Library079.isWanted(state,e.key)?'・欲しい手駒に登録済み':''}`:'未遭遇・？？？');if(e.unlocked)b.dataset.libraryKey=e.key;b.onclick=()=>{v.key=e.key;showLibrary079('detail');};slot.append(b);grid.append(slot);paintLibraryCard079(b,e,P,images,rev);
      if(v.wantedOnly&&e.unlocked){const remove=document.createElement('button');remove.className='library-remove79';remove.textContent='登録を解除';remove.setAttribute('aria-label',characterInfo(e.value).name+'の登録を解除');remove.onclick=()=>{if(commitExplorationChange(()=>Library079.wanted(state,e.key,false)))paintLibrary079();};slot.append(remove);}
    });
    if(!rows.length)grid.innerHTML='<p>条件に合う記録はありません。</p>';grid.scrollTop=v.scroll;grid.onscroll=()=>v.scroll=grid.scrollTop;
    const pager=html('library-pager79',P?[15,694,360,41]:[19,334,806,44],`<button id="libraryPrev79" ${v.page?'':'disabled'}>‹ 前</button><span>${v.page+1}/${pages} · ${rows.length}件</span><button id="libraryNext79" ${v.page+1<pages?'':'disabled'}>次 ›</button><button id="libraryClear79">絞り込みを解除</button>`);
    $('libraryPrev79').onclick=()=>{v.page--;v.scroll=0;paintLibrary079();};$('libraryNext79').onclick=()=>{v.page++;v.scroll=0;paintLibrary079();};$('libraryClear79').onclick=()=>{Object.assign(v,{query:'',rank:'',species:'',attribute:'',status:'',wantedOnly:false,page:0,scroll:0});paintLibrary079();};
  }else if(v.mode==='filter'){
    const known=libraryRecords079().filter(e=>e.unlocked),species=[...new Set(known.map(e=>characterInfo(e.value).species).filter(Boolean))].sort(),ranks=[...new Set(known.map(e=>rankText(e.value)))];
    ui.panel(P?14:21,P?76:70,P?362:802,P?664:234,32);
    const options=(values,selected)=>'<option value="">すべて</option>'+values.map(([k,n])=>`<option value="${k}" ${selected===k?'selected':''}>${libraryEscape079(n)}</option>`).join('');
    const form=html('library-form79',P?[31,96,328,620]:[43,83,758,202],`<label>名前・No.<input id="libraryQuery79" type="search" autocomplete="off"></label><label>状態<select id="libraryStatus79">${options([['unseen','未遭遇'],['encountered','遭遇のみ'],['acquired','永久入手'],['royal','王形態']],v.status)}</select></label><label>ランク<select id="libraryRank79">${options(ranks.map(r=>[r,r]),v.rank)}</select></label><label>種族<select id="librarySpecies79">${options(species.map(s=>[s,speciesName(s)]),v.species)}</select></label><label>属性<select id="libraryAttribute79">${options([['normal','通常'],['named','NAMED'],['royal','王形態']],v.attribute)}</select></label><label>並べ替え<select id="librarySort79">${[['species','種族順'],['number','図鑑番号'],['hp','HP'],['atk','ATK'],['move','MOV'],['range','RNG']].map(([k,n])=>`<option value="${k}" ${v.sort===k?'selected':''}>${n}</option>`).join('')}</select></label><label>順序<select id="libraryDirection79"><option value="asc" ${v.direction==='asc'?'selected':''}>昇順</option><option value="desc" ${v.direction==='desc'?'selected':''}>降順</option></select></label><label class="library-check79"><input id="libraryWanted79" type="checkbox" ${v.wantedOnly?'checked':''}>欲しい手駒だけ</label><p>未遭遇の名前・No.・ランク・能力は検索対象外。絞り込み解除で登録は消えません。</p>`);
    $('libraryQuery79').value=v.query;for(const[id,key]of [['libraryQuery79','query'],['libraryStatus79','status'],['libraryRank79','rank'],['librarySpecies79','species'],['libraryAttribute79','attribute'],['librarySort79','sort'],['libraryDirection79','direction']])$(id).oninput=()=>v[key]=$(id).value;$('libraryWanted79').onchange=()=>v.wantedOnly=$('libraryWanted79').checked;
    const r=P?[36,762,318,54]:[504,316,294,49];ui.btn('apply','条件を適用',...r,true);button('apply','条件を適用',r,()=>{v.page=0;v.scroll=0;showLibrary079('list');});
  }else if(v.mode==='detail'){
    const e=libraryRecords079().find(e=>e.key===v.key);if(!e?.unlocked){showLibrary079('list');return;}
    const m=characterInfo(e.value),st=Growth.stats(e.value),registered=!e.royal&&Library079.isWanted(state,e.key),art=CHARACTER_MEDIA[characterKey(e.value)]?.art;
    ui.orbit(P?195:193,P?224:208,P?125:114,23,'#608aca');ui.panel(P?13:386,P?399:63,P?364:438,P?426:312,31);
    if(art){const image=document.createElement('img');image.src=art;image.alt=m.name;image.className='library-art79';Object.assign(image.style,{left:(P?46:44)+'px',top:'65px',width:'298px',height:(P?321:301)+'px'});stage.append(image);}
    const skills=showcaseSkillKeys(e.value).map(k=>`<details><summary>${SKILLS[k]?.kind==='unique'?'固有':'技'} · ${libraryEscape079(SKILLS[k]?.name||k)}</summary><p>${libraryEscape079(SKILLS[k]?.description||'')}</p>${skillRangeHTML(SKILLS[k])}</details>`).join(''),rank=rankText(e.value);
    const condition=e.royal?'王形態は通常の永久入手・図鑑WDの対象外。':`通常兵：${ENEMY_RANK_UNLOCKS[rank]}Fから解禁。敵KING：${rank==='S'?'10の倍数階':`${{F:1,E:4,D:7,C:11,B:21,A:31}[rank]}F以降の通常階`}の候補。王役は獲得不可。候補でも出現は確約されません。`;
    const copy=html('library-detail79',P?[35,417,320,387]:[408,77,394,281],`<p class="library-code79">${e.royal?'自軍王の形態':`No.${m.number} / ${m.species||''}`}</p><h3>${libraryEscape079(m.name)}</h3>${roleHTML098(e.value,'detail')}<p>${rank} · ${e.royal?(e.key==='king'?'初期解放':'実降臨済み'):m.named?'NAMED':'通常'} · ${e.royal?'解放済み':e.acquired?'永久入手':'遭遇のみ'}</p><div class="library-stats79">${[['HP',st.hp],['ATK',st.atk],['MOV',m.move],['RNG',m.range]].map(([k,n])=>`<span>${k}<b>${n}</b></span>`).join('')}</div>${skillBrief098(e.value)}<section>${passiveDetailsHTML(e.value)}${skills||'<p>技未設定</p>'}</section><p>${condition}</p>${!e.royal&&!e.acquired?`<button id="libraryWish79" aria-pressed="${registered}">${registered?'登録を解除':'欲しい手駒に登録'}</button>`:''}${e.acquired?'<p>永久入手済み。現在の所有数にかかわらず記録は残ります。</p>':''}`);
    if(registered){parts.mark(P?343:788,P?435:94,28);copy.classList.add('is-wanted');}
    $('libraryWish79')?.addEventListener('click',()=>{if(commitExplorationChange(()=>Library079.wanted(state,e.key,!registered))){showLibrary079('detail');paintUnits();}});
  }else if(v.mode==='confirm'){
    ui.panel(P?16:43,P?78:69,P?358:758,P?666:235,35);
    const content=html('library-claim79',P?[45,110,300,580]:[78,90,688,190],`<h3>図鑑WDを一括受取</h3><p>初永久入手 ${p.entries.length}種 × 20 = ${p.individual.toLocaleString('ja-JP')} WD</p><p>累計10種ごとの節目 ${p.milestones.length}回 = ${p.bonus.toLocaleString('ja-JP')} WD</p><strong>今回 ${p.total.toLocaleString('ja-JP')} WD</strong><p>所持残高 ${balance.toLocaleString('ja-JP')} → ${(balance+p.total).toLocaleString('ja-JP')} WD</p><p>探索内のWD・連続数・無料入れ替え権には加算しません。</p>`);
    const r=P?[36,762,318,54]:[504,316,294,49];ui.btn('confirm','一括受取を確定',...r,true);const confirm=button('confirm','一括受取を確定',r,()=>{if(busy)return;busy=true;const receipt=commitExplorationChange(()=>Library079.claim(state));busy=false;if(receipt){v.receipt=receipt;showLibrary079('receipt');updateLibraryHome079();}else paintLibrary079();});confirm.disabled=!p.total;
  }else if(v.mode==='receipt'){
    const r=v.receipt;if(!r){showLibrary079('list');return;}const render=archiveDecor079(ui,{balance:r.before,due:r.total,unitCount:r.entries.length,milestones:r.milestones.length,individualWD:r.individual,milestoneWD:r.bonus});render.claim();
    const hit=ui.report().hits.find(h=>h.id==='codex');button('codex','図鑑に戻る',hit.box,()=>showLibrary079('list'));
    html('library-sr79',[0,0,1,1],`受取済み。今回 ${r.total} WD。初永久入手 ${r.entries.length}種・${r.individual} WD、節目 ${r.milestones.length}回・${r.bonus} WD。残高 ${r.before} → ${r.balance} WD。`);
  }
}
async function paintLibraryCard079(button,e,P,images,rev){
  const w=P?114:126,h=P?142:116,cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');button.append(cv);const key=characterKey(e.value),rank=rankText(e.value),asset=e.unlocked&&CHARACTER_MEDIA[key]?.piece,local={...images},crops={};
  if(e.unlocked&&asset){try{local[key]=await wdImage078(asset);local['base'+rank]=await wdImage078(rank==='KING'?Sekasoko.SHOWCASE_MEDIA.bases.KING:await showcaseBase(rank,1,false));const bounds=CHARACTER_MEDIA[key]?.pieceBounds?.bounds;if(bounds)crops[key]=[bounds[0]*local[key].naturalWidth,bounds[1]*local[key].naturalHeight,(bounds[2]-bounds[0])*local[key].naturalWidth,(bounds[3]-bounds[1])*local[key].naturalHeight];}catch{}}
  if(rev!==libraryRevision079||!button.isConnected)return;const ui=RoyalUI.view(cv,P?'P':'L',local,crops,{width:w,height:h,dpr:Math.min(2,devicePixelRatio||1)}),d=archiveDecor079(ui,{});
  if(e.unlocked&&local[key])d.listRow({state:2,asset:key,name:characterInfo(e.value).name,rank},0,0,w,h,0);
  else if(e.unlocked){d.atlasFrame(0,0,w,h,true,false);ui.t(characterInfo(e.value).icon||'◆',w/2,h*.38,35);ui.t(characterInfo(e.value).name,w/2,h-35,13);}
  else d.listRow(null,0,0,w,h,0);
  if(e.unlocked){button.insertAdjacentHTML('beforeend',roleHTML098(e.value));ui.rect(2,h-27,w-4,24,'#07101ffb');ui.t(e.royal?'王形態解放':e.acquired?'永久入手':'遭遇のみ',w/2,h-15,11,e.acquired?ui.A:ui.C,ui.sans);if(Library079.isWanted(state,e.key))d.mark(w-14,16,22);}
}
async function updateLibraryHome079(){
  const cv=$('homeArchiveCanvas79');if(!cv)return;const rev=++libraryHomeRevision079,P=!$('homeScene').classList.contains('wide'),images=await libraryImages079();if(rev!==libraryHomeRevision079)return;
  const ui=RoyalUI.view(cv,P?'P':'L',images,{wd:WD_MEDIA078.crop},{dpr:Math.min(2,devicePixelRatio||1)});archiveDecor079(ui,{homeOverlay:true,due:Library079.pending(state).total,ready:{shop:true,summon:true}}).home();
  const pending=Library079.pending(state).total,b=$('homeCodex79');b.setAttribute('aria-label',pending?'図鑑・報酬未受取':'図鑑');b.dataset.pending=String(pending>0);
}
let wantedMark079='';
function libraryWantedMark079(){
  if(!wantedMark079){const c=document.createElement('canvas'),ui=RoyalUI.view(c,'P',{}, {},{width:32,height:32,dpr:2});archiveDecor079(ui).mark(16,16,30);wantedMark079=c.toDataURL('image/png');}return wantedMark079;
}
function paintWantedUnits079(){
  for(const u of state.units){const el=unitElements.get(u.id);if(!el)continue;let mark=el.querySelector('.wanted-mark79');if(u.side==='enemy'&&Library079.isWanted(state,u)){if(!mark){mark=document.createElement('img');mark.className='wanted-mark79';mark.src=libraryWantedMark079();mark.alt='欲しい手駒に登録済み';el.append(mark);}}else mark?.remove();}
}
function notifyWanted079(){
  if(libraryNotification079||busy||state.phase==='enemy'||!Library079.notifications(state).length)return;
  libraryNotification079=true;queueMicrotask(()=>{libraryNotification079=false;if(busy||state.phase==='enemy')return;const pending=Library079.notifications(state);if(!pending.length)return;const done=commitExplorationChange(()=>Library079.acknowledge(state));if(!done)return;
    $('wantedNotice79')?.remove();const bar=document.createElement('aside');bar.id='wantedNotice79';bar.setAttribute('role','status');bar.innerHTML=`<img src="${libraryWantedMark079()}" alt="" width="28" height="28"><span>欲しい手駒を初永久入手！ ${done.entries.map(t=>libraryEscape079(MASTER[t].name)).join('、')}</span><button data-wanted-open>図鑑へ</button><button data-wanted-dismiss aria-label="通知を閉じる">×</button>`;document.body.append(bar);setTimeout(()=>bar.remove(),4000);bar.querySelector('[data-wanted-open]').onclick=()=>{if(openLibrary079())bar.remove();};bar.querySelector('[data-wanted-dismiss]').onclick=()=>bar.remove();
  });
}
window.addEventListener('resize',()=>{if(modalMode.startsWith('library'))requestAnimationFrame(paintLibrary079);if(homeVisible)updateLibraryHome079();});
