// SHOWCASE presentation uses the existing owned individuals and engine operations.
// SHOWCASE_DECORATION_SOURCE
// Cache display states, never individual IDs or ownership. All compositing is at adopted 480x260.
const showcaseBaseCache=new Map(),showcaseImageCache=new Map();
const emptyShowcaseBase='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function showcaseImage(src){
  if(!showcaseImageCache.has(src))showcaseImageCache.set(src,new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('SHOWCASE素材を読めない'));img.src=src;}));
  return showcaseImageCache.get(src);
}
function showcaseBase(rank,stars,favorite){
  const key=rank+':'+stars+':'+Number(favorite);
  if(!showcaseBaseCache.has(key))showcaseBaseCache.set(key,(async()=>{
    const entry=SHOWCASE_DECORATION.ranks[rank],image=await showcaseImage(entry?.file||Sekasoko.SHOWCASE_MEDIA.bases.KING);
    const canvas=document.createElement('canvas');[canvas.width,canvas.height]=SHOWCASE_DECORATION.canvas;const ctx=canvas.getContext('2d');
    const rect=entry?.base_rect||[0,0,canvas.width,canvas.height];ctx.drawImage(image,...rect,0,0,canvas.width,canvas.height);
    const alpha=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    for(const gem of entry?.stages[stars]||[]){const [x,y,w,h]=entry.sprites[gem.sprite].rect;ctx.drawImage(image,x,y,w,h,...gem.xy,w,h);}
    if(favorite){
      const layer=document.createElement('canvas');layer.width=canvas.width;layer.height=canvas.height;const overlay=layer.getContext('2d');overlay.drawImage(await showcaseImage(SHOWCASE_DECORATION.favorite.file),0,0);
      const pixels=overlay.getImageData(0,0,layer.width,layer.height);for(let i=3;i<pixels.data.length;i+=4)pixels.data[i]=Math.min(pixels.data[i],alpha[i]);overlay.putImageData(pixels,0,0);ctx.drawImage(layer,0,0);
    }
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);for(let i=3;i<pixels.data.length;i+=4)pixels.data[i]=alpha[i];ctx.putImageData(pixels,0,0);
    return canvas.toDataURL('image/png');
  })());
  return showcaseBaseCache.get(key);
}
function paintShowcaseBases(){
  for(const img of modal.querySelectorAll('.sc-base[data-base-key]')){
    const key=img.dataset.baseKey;
    if(img.dataset.baseRank==='KING'&&img.dataset.baseFavorite==='0'){img.src=Sekasoko.SHOWCASE_MEDIA.bases.KING;img.dataset.baseReady='true';continue;}
    showcaseBase(img.dataset.baseRank,Number(img.dataset.baseStars),img.dataset.baseFavorite==='1').then(src=>{if(img.isConnected&&img.dataset.baseKey===key){img.src=src;img.dataset.baseReady='true';}}).catch(error=>console.error(error));
  }
}
function showcaseRepresentative(entry,tab){
  if(tab!=='catalog')return ownedPiece(entry.id||entry.displayId)||null;
  if(!entry.unlocked)return null;
  if(entry.value.type==='king')return state.king;
  return state.roster.filter(p=>p.type===entry.value.type).reduce((best,p)=>!best||Growth.level(p)>Growth.level(best)?p:best,null);
}
const showcaseView={tab:'formation',page:0,catalogPage:0,formationPage:0,catalogFilter:'all',formationFilter:'all',filters:false,media:'art',selectedId:null};
const showcaseResizeObserver=new ResizeObserver(()=>{fitShowcaseFigures();fitShowcaseGallery();});
const royalValue=key=>({type:'king',side:['evilKing','lucifer'].includes(key)?'enemy':'player',divineForm:['valkyrie','lucifer'].includes(key)?'ascended':'statue',level:1,awakening:1});
const royalSkillKeys={king:['revelation','valkyrieDescent'],valkyrie:['ragnarok'],evilKing:['devilsWhisper','luciferDescent'],lucifer:['catastrophe']};
const showcaseSkillKeys=p=>p.type==='king'?royalSkillKeys[characterKey(p)]:Object.values(SKILL_LOADOUTS[p.type]||{});
function showcaseCatalog(){
  const normal=Sekasoko.Discovery.merge(state.catalog),royal=Sekasoko.RoyalDiscovery.merge(state.royalCatalog);
  return [...Sekasoko.RoyalDiscovery.keys.map(key=>({key,value:royalValue(key),unlocked:royal.unlocked.includes(key),acquired:royal.unlocked.includes(key)})),...Object.keys(MASTER).filter(type=>type!=='king').map(type=>({key:type,value:{type,level:1,awakening:1},unlocked:normal.encountered.includes(type),acquired:normal.acquired.includes(type)}))];
}
function showcaseCatalogRows(){
  const v=collectionView,q=v.query.trim().normalize('NFKC').toLocaleLowerCase('ja');
  const rows=showcaseCatalog().filter(e=>(showcaseView.catalogFilter!=='acquired'||e.acquired)&&(showcaseView.catalogFilter!=='encountered'||e.unlocked)&&(!q||e.unlocked&&characterInfo(e.value).name.normalize('NFKC').toLocaleLowerCase('ja').includes(q))&&(!v.rank||e.unlocked&&Growth.rank(e.value)===v.rank)&&(!v.species||e.unlocked&&OwnedData.species(e.value.type)===v.species));
  const score=e=>({rank:e.value.type==='king'?11:Growth.coefficients[Growth.rank(e.value)],level:1,...Growth.stats(e.value),move:characterInfo(e.value).move,range:characterInfo(e.value).range,acquiredOrder:Object.keys(MASTER).indexOf(e.value.type)})[v.sort];
  return rows.sort((a,b)=>Number(b.unlocked)-Number(a.unlocked)||(v.direction==='asc'?1:-1)*(score(a)-score(b))||a.key.localeCompare(b.key));
}
function matchingOwned(type){const v=collectionView,old={mode:v.mode,type:v.type};v.mode='individual';v.type=type;try{return collectionEntries();}finally{Object.assign(v,old);}}
function showcaseSlot(entry,tab){
  if(!entry)return '<div class="sc-slot sc-empty" aria-label="空き展示枠"></div>';
  const catalog=tab==='catalog',formation=tab==='formation',p=catalog?entry.value:entry,m=characterInfo(p),unknown=catalog&&!entry.unlocked,id=p.id,chosen=id===state.kingId||state.formation.includes(id),health=!catalog&&id?Engine.expeditionStatus(state,id):null;
  const rank=unknown?'F':rankText(p),representative=showcaseRepresentative(entry,tab),stars=rank==='KING'||!representative?0:Growth.stars(representative),favorite=!!representative?.favorite;
  const baseKey=rank+':'+stars+':'+Number(favorite),base=rank==='KING'&&!favorite?Sekasoko.SHOWCASE_MEDIA.bases.KING:emptyShowcaseBase;
  const action=catalog?`data-catalog-key="${entry.key}"`:tab==='formation'||collectionView.mode==='individual'?`data-owned-id="${id}"`:`data-collection-type="${p.type}"`;
  const caption=unknown?'？？？':m.name,subtitle=catalog?(unknown?'未遭遇':`${rank} · ${entry.acquired?'⭐ 永久獲得':'遭遇済み'}`):tab==='formation'?`Lv.${Growth.level(p)} · HP ${health.hp}/${Growth.stats(p).hp}`:p.count?`${rank} · 最高Lv.${p.level} ×${p.count}`:`${rank} · Lv.${Growth.level(p)} · ${starText(p)}`;
  const locked=formation&&!!state.expeditionParty?.fixedIds&&!state.expeditionParty.ended,fixed=formation&&p.type==='king',status=fixed?'♛ 王固定':health?.unavailable?'出撃不可':Engine.stockOwned(state,id)?'◆ 探索ストック':chosen?'✓ 出撃中':locked?'控え・今回使用不可':'控え';
  return `<div class="sc-slot ${chosen?'chosen':''} ${formation?`sc-formation-slot ${fixed?'sc-royal':chosen?'sc-deployed':''} ${health.unavailable?'sc-unavailable':''}`:''}"><button class="sc-card ${formation?'roster-card':'collection-card'} ${chosen?'chosen':''} ${p.type==='king'?'fixed':''} ${unknown?'sc-unknown':''}" ${action} ${unknown?'disabled':''} aria-label="${caption}${unknown?'':` ${subtitle}${formation?' '+status:''}${id?' 個体 #'+id:''}`}" aria-pressed="${chosen}"><span class="sc-stage" data-form-key="${characterKey(p)}"><img class="sc-base" src="${base}" data-base-key="${baseKey}" data-base-rank="${rank}" data-base-stars="${stars}" data-base-favorite="${Number(favorite)}" data-display-id="${representative?.id||''}" alt="" draggable="false"><span class="sc-figure">${unknown?'？':characterHTML(p)}</span></span><span class="sc-caption"><b>${caption}</b><small>${subtitle}</small>${formation?`<span class="sc-state">${status}</span>`:''}${!catalog&&p.isNew?'<i>NEW</i>':''}${!catalog&&favorite?'<i>♥</i>':''}${!catalog&&p.locked?'<i>🔒</i>':''}</span></button>${formation?`<button class="sc-assignment ${chosen?'sc-return':'sc-deploy'}" ${fixed?'disabled':`data-roster="${id}" aria-label="${caption}を${chosen?'控えに戻す':'出撃させる'}"`} ${locked||!chosen&&health.unavailable?'disabled':''}>${fixed?'王は固定':locked?'探索中は固定':chosen?'控えに戻す':'＋ 出撃する'}</button>`:''}</div>`;
}
function fitShowcaseFigures(){
  const portrait=matchMedia('(orientation:portrait)').matches;const panel=modal.querySelector('.sc-filter-panel'),tabs=modal.querySelector('.sc-tabs');if(panel&&tabs)panel.style.top=(tabs.offsetTop+tabs.offsetHeight+2)+'px';
  const shelf=$('showcaseShelf'),formation=shelf?.querySelector('.sc-formation-slot');
  if(formation)shelf.style.setProperty('--sc-action-h',Math.max(28,Math.min(44,Math.round(formation.clientHeight*.28)))+'px');
  for(const stage of modal.querySelectorAll('.sc-stage')){
    const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)continue;
    const base=stage.querySelector('.sc-base'),scale=Math.min(w*(portrait?.74:.72)/416,h*.24/194),top=h-7*scale-227*scale,anchor=top+74*scale;
    Object.assign(base.style,{width:480*scale+'px',height:260*scale+'px',left:(w-480*scale)/2+'px',top:top+'px'});
    const fig=stage.querySelector('.sc-figure'),img=fig.querySelector('img'),meta=CHARACTER_MEDIA[stage.dataset.formKey]?.pieceBounds;
    if(img&&meta){const[l,t,r,b]=meta.bounds,bw=(r-l)*meta.width,bh=(b-t)*meta.height,k=Math.min(w*.91/bw,Math.max(8,anchor-3)/bh);Object.assign(img.style,{position:'absolute',width:meta.width*k+'px',height:meta.height*k+'px',left:(w-bw*k)/2-l*meta.width*k+'px',top:anchor-b*meta.height*k+'px',maxWidth:'none',maxHeight:'none'});}
    else Object.assign(fig.style,{height:Math.max(8,anchor)+'px',fontSize:Math.min(w*.6,anchor*.78)+'px'});
  }
  if(shelf){const rows=portrait?4:2,offset=formation?parseFloat(shelf.style.getPropertyValue('--sc-action-h'))+50:36;for(const line of shelf.querySelectorAll('.sc-glass')){line.style.top=`calc(${(Number(line.dataset.row)+1)*100/rows}% - ${offset}px)`;line.style.borderImageSource='url("'+Sekasoko.SHOWCASE_MEDIA.shelves[portrait?'portrait':'landscape']+'")';}}
}
function paintShowcaseShelf(){
  const tab=showcaseView.tab,v=collectionView;let rows,pageKey;
  if(tab==='owned'){rows=collectionEntries();pageKey='page';}
  else if(tab==='catalog'){rows=showcaseCatalogRows();pageKey='catalogPage';}
  else {rows=[state.king,...state.roster].filter(p=>showcaseView.formationFilter==='all'||showcaseView.formationFilter==='chosen'&&(p.id===state.kingId||state.formation.includes(p.id))||showcaseView.formationFilter==='reserve'&&p.id!==state.kingId&&!state.formation.includes(p.id));pageKey='formationPage';}
  const owner=tab==='owned'?v:showcaseView,pages=Math.max(1,Math.ceil(rows.length/12));owner[pageKey]=Math.max(0,Math.min(owner[pageKey]||0,pages-1));
  const offset=owner[pageKey]*12,list=rows.slice(offset,offset+12);
  $('collectionList').innerHTML=Array.from({length:12},(_,i)=>showcaseSlot(list[i],tab)).join('');
  $('collectionSummary').textContent=`${rows.length}${tab==='catalog'||tab==='owned'&&v.mode==='group'?'種類':'体'} · 棚 ${owner[pageKey]+1}/${pages}`;
  $('collectionPrevious').disabled=owner[pageKey]===0;$('collectionNext').disabled=owner[pageKey]===pages-1;
  $('showcasePage').value=owner[pageKey]+1;$('showcasePage').max=pages;$('showcasePages').textContent='/ '+pages;
  modal.querySelectorAll('[data-formation-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.formationFilter===showcaseView.formationFilter)));
  $('collectionList').onclick=event=>{
    if(performance.now()<(showcaseView.suppressUntil||0))return;
    const button=event.target.closest('button');if(!button||button.disabled)return;
    if(button.dataset.roster){const id=button.dataset.roster,wasChosen=state.formation.includes(id),result=Engine.setFormation(state,wasChosen?state.formation.filter(x=>x!==id):[...state.formation,id]);if(!result.ok){toast(result.error);return;}saveState();showShowcase('formation');if(!wasChosen&&!reducedMotion&&skillEffectsMode!=='off'){const slot=Array.from(modal.querySelectorAll('[data-roster]')).find(b=>b.dataset.roster===id)?.closest('.sc-slot');if(slot){slot.style.setProperty('--sc-flash-duration',skillEffectsMode==='fast'?'180ms':'360ms');slot.classList.add('sc-selection-flash');}}return;}
    if(button.dataset.ownedId){showcaseView.selectedId=button.dataset.ownedId;showOwnedDetails(button.dataset.ownedId);return;}
    if(button.dataset.collectionType){const members=matchingOwned(button.dataset.collectionType);if(members.length===1)showOwnedDetails(members[0].id);else showIndividualPicker(button.dataset.collectionType);return;}
    if(button.dataset.catalogKey)showCatalogDetails(button.dataset.catalogKey);
  };
  const move=step=>{owner[pageKey]=Math.max(0,Math.min(pages-1,owner[pageKey]+step));paintShowcaseShelf();};
  $('collectionPrevious').onclick=()=>move(-1);$('collectionNext').onclick=()=>move(1);$('showcasePage').onchange=e=>{const next=Math.max(0,Math.min(pages-1,Number(e.target.value)-1||0));if(next===owner[pageKey])return;owner[pageKey]=next;paintShowcaseShelf();};
  let touch=null;const shelf=$('showcaseShelf');shelf.onpointerdown=e=>{touch={id:e.pointerId,x:e.clientX,y:e.clientY};};shelf.onpointerup=e=>{if(!touch||touch.id!==e.pointerId)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)*1.3){showcaseView.suppressUntil=performance.now()+450;move(dx<0?1:-1);}};shelf.onpointercancel=()=>touch=null;
  paintShowcaseBases();fitShowcaseFigures();showcaseResizeObserver.observe(shelf);
}
function showShowcase(tab=showcaseView.tab){
  if(busy||!Engine.developmentAvailable(state))return;if(Engine.acquisitionPending(state)){showAcquisition();return;}
  showcaseView.tab=tab;const v=collectionView,preparing=state.phase==='preparation',limit=Engine.formationLimit(state),named=Engine.namedFormationError(state),over=state.formation.length+1>limit,cat=showcaseCatalog(),stars=cat.filter(e=>e.acquired).length;
  const species=[...new Set(Object.keys(MASTER).map(type=>OwnedData.species(type)))];
  openModal(tab==='formation'?'formation':tab==='catalog'?'catalog':'collection',`<header class="sc-header"><button id="showcaseClose">‹ 盤面</button><h2 id="modalTitle">SHOWCASE</h2><button id="showcaseRankInfo" aria-label="プレイヤーランク詳細">Rank.${state.player.rank}</button><button id="collectionFusion">合成 ◇</button></header><nav class="sc-tabs" aria-label="SHOWCASE"><button id="collectionBtn" data-showcase-tab="owned" aria-selected="${tab==='owned'}">所有手駒</button><button data-showcase-tab="catalog" aria-selected="${tab==='catalog'}">図鑑</button><button data-showcase-tab="formation" aria-selected="${tab==='formation'}">編成</button><button id="showcaseFilters" aria-expanded="${showcaseView.filters}">検索・絞込 ▾</button></nav><section class="sc-filter-panel" ${showcaseView.filters?'':'hidden'}><div class="collection-modes"><button id="collectionModegroup" aria-pressed="${v.mode==='group'}">同種集約</button><button id="collectionModeindividual" aria-pressed="${v.mode==='individual'}">個体一覧</button></div><label>検索<input id="collectionSearch" type="search" autocomplete="off"></label><label>並べ替え<select id="collectionSort">${[['rank','ランク'],['level','Lv'],['hp','最大HP'],['atk','ATK'],['move','MOV'],['range','RNG'],['acquiredOrder','入手順']].map(([k,n])=>`<option value="${k}" ${v.sort===k?'selected':''}>${n}</option>`).join('')}</select></label><button id="collectionDirection">${v.direction==='desc'?'降順 ↓':'昇順 ↑'}</button><label>ランク<select id="collectionRank"><option value="">すべて</option>${['S','A','B','C','D','E','F'].map(r=>`<option ${v.rank===r?'selected':''}>${r}</option>`).join('')}</select></label><label>種族<select id="collectionSpecies"><option value="">すべて</option>${species.map(s=>`<option value="${s}" ${v.species===s?'selected':''}>${speciesName(s)}</option>`).join('')}</select></label>${tab==='owned'?[['favorite','お気に入り'],['formation','編成中'],['isNew','NEW']].map(([k,n])=>`<label><input type="checkbox" data-collection-filter="${k}" ${v[k]?'checked':''}>${n}</label>`).join(''):''}</section><div class="sc-subnav">${tab==='owned'?`<button id="scAll" aria-pressed="${!v.favorite}">全手駒</button><button id="scFavorites" aria-pressed="${v.favorite}">♥ お気に入り</button>`:tab==='catalog'?['all','encountered','acquired'].map((x,i)=>`<button data-catalog-filter="${x}" aria-pressed="${showcaseView.catalogFilter===x}">${['全て','遭遇済み','⭐ 永久獲得'][i]}</button>`).join(''):[['all','全て'],['chosen','編成中'],['reserve','控え']].map(([key,label])=>`<button data-formation-filter="${key}" aria-pressed="${showcaseView.formationFilter===key}">${label}</button>`).join('')}<span>${tab==='catalog'?`⭐ ${stars}/${cat.length} · 遭遇 ${cat.filter(e=>e.unlocked).length}/${cat.length}`:tab==='formation'?`<b class="formation-count">手駒 ${state.formation.length}/${limit-1}</b> · 王固定`:`Rank.${state.player.rank} · 所有 ${state.roster.length+1}体`}</span>${tab==='formation'&&!preparing?`<details class="sc-results" ${state.player.pendingRewards?.length?'open':''}><summary>獲得 ${state.lastRewards.length} · 返還 ${state.lastReturns?.length||0}</summary><div class="sc-results-body"><div class="rewards">${rewardsHTML()}</div>${rankRewardsHTML()}<p>HP・出撃可否はそのまま引き継ぐ。</p></div></details>`:''}</div>${tab==='formation'&&(named||over)?`<p class="sc-warning" role="alert">${named||`王込み${limit}体以内に調整してね。`}</p>`:''}${tab==='formation'?'<p class="sc-formation-hint">駒をタップ：詳細／下のボタン：出撃切替</p>':''}<main id="showcaseShelf" class="sc-shelf">${Array.from({length:4},(_,i)=>`<div class="sc-glass" data-row="${i}"><img alt="" draggable="false"></div>`).join('')}<div id="collectionList" class="sc-grid ${tab==='formation'?'roster':''}"></div></main><footer id="formationActions" class="sc-footer"><button id="collectionClose">編成へ</button><span id="collectionSummary" role="status"></span><div class="sc-pages"><button id="collectionPrevious" aria-label="前の棚">‹</button><input id="showcasePage" type="number" min="1" aria-label="棚番号"><span id="showcasePages"></span><button id="collectionNext" aria-label="次の棚">›</button></div>${preparing?`<label>開始<select id="startFloorSelect" aria-label="探索開始地点">${Engine.availableStarts(state).map(f=>`<option value="${f}" ${f===state.startFloor?'selected':''}>${f}F</option>`).join('')}</select></label>`:'<button id="returnHomeBtn">帰還</button>'}<button id="nextFloorBtn" class="primary" ${named||over?'disabled':''}>${preparing?'配置へ進む →':'探索へ戻る'}</button></footer>`);
  $('showcaseClose').onclick=closeModal;$('showcaseRankInfo').onclick=()=>{openModal('showcaseRank',`<h2 id="modalTitle">プレイヤーランク</h2>${playerRankHTML()}<div class="modal-actions"><button id="rankInfoBack">展示へ戻る</button></div>`);$('rankInfoBack').onclick=()=>showShowcase();};$('collectionClose').onclick=()=>showFormation();$('collectionFusion').onclick=()=>showRankFusion();
  modal.querySelectorAll('[data-showcase-tab]').forEach(b=>b.onclick=()=>showShowcase(b.dataset.showcaseTab));
  $('showcaseFilters').onclick=()=>{showcaseView.filters=!showcaseView.filters;showShowcase(tab);};$('collectionSearch').value=v.query;
  const refresh=()=>{v.page=0;showcaseView.catalogPage=0;paintShowcaseShelf();};$('collectionSearch').oninput=e=>{v.query=e.target.value;refresh();};
  for(const[id,k]of [['collectionSort','sort'],['collectionRank','rank'],['collectionSpecies','species']])$(id).onchange=e=>{v[k]=e.target.value;refresh();};
  $('collectionDirection').onclick=()=>{v.direction=v.direction==='asc'?'desc':'asc';$('collectionDirection').textContent=v.direction==='desc'?'降順 ↓':'昇順 ↑';refresh();};
  for(const mode of ['group','individual'])$('collectionMode'+mode).onclick=()=>{v.mode=mode;v.type=null;showShowcase('owned');};
  modal.querySelectorAll('[data-collection-filter]').forEach(i=>i.onchange=()=>{v[i.dataset.collectionFilter]=i.checked;if(v.favorite)v.mode='individual';showShowcase(tab);});
  $('scAll')?.addEventListener('click',()=>{v.favorite=false;v.type=null;v.page=0;showShowcase('owned');});$('scFavorites')?.addEventListener('click',()=>{v.favorite=true;v.mode='individual';v.type=null;v.page=0;showShowcase('owned');});
  modal.querySelectorAll('[data-catalog-filter]').forEach(b=>b.onclick=()=>{showcaseView.catalogFilter=b.dataset.catalogFilter;showcaseView.catalogPage=0;showShowcase('catalog');});modal.querySelectorAll('[data-formation-filter]').forEach(b=>b.onclick=()=>{showcaseView.formationFilter=b.dataset.formationFilter;paintShowcaseShelf();});
  $('startFloorSelect')?.addEventListener('change',e=>{const r=Engine.setStartFloor(state,Number(e.target.value));if(!r.ok){toast(r.error);return;}saveState();render();});$('returnHomeBtn')?.addEventListener('click',confirmReturn);
  $('nextFloorBtn').onclick=()=>{if(state.phase==='victory'){showFloorResult();return;}const result=Engine.preparePlacement(state);if(!result.ok){toast(result.error);return;}saveState();attackMode=false;selectedId=null;selectedHandId=null;closeModal();render();toast('自陣15マスへ配置して、戦闘開始で確定しよう。');};
  if(tab==='formation')acknowledgeRankRewards();paintShowcaseShelf();
}
function showIndividualPicker(type,page=0){
  if(busy||!Engine.developmentAvailable(state))return;const rows=matchingOwned(type),pages=Math.max(1,Math.ceil(rows.length/24));page=Math.min(page,pages-1);
  openModal('individualPicker',`<div class="eyebrow">SELECT AN INDIVIDUAL</div><h2 id="modalTitle">${MASTER[type].name} · 個体選択</h2><p>強化する個体IDを選んでね。</p><div class="collection-grid">${rows.slice(page*24,(page+1)*24).map(p=>`<button class="collection-card" data-owned-id="${p.id}">${faceHTML(p)}<b>#${p.id}</b><span>Lv.${Growth.level(p)} · ${starText(p)} · ${p.favorite?'♥':''}${p.locked?'🔒':''}</span></button>`).join('')}</div><div class="modal-actions"><button id="individualBack">展示へ戻る</button><button id="individualPrevious" ${page?'':'disabled'}>前へ</button><span>${page+1}/${pages}</span><button id="individualNext" ${page+1<pages?'':'disabled'}>次へ</button></div>`);
  modal.querySelectorAll('[data-owned-id]').forEach(b=>b.onclick=()=>showOwnedDetails(b.dataset.ownedId));$('individualBack').onclick=()=>showShowcase();$('individualPrevious').onclick=()=>showIndividualPicker(type,page-1);$('individualNext').onclick=()=>showIndividualPicker(type,page+1);
}
function fitShowcaseGallery(){
  const stage=modal.querySelector('.sc-gallery'),img=stage?.querySelector('img');if(!img)return;
  const role=img.dataset.mediaAsset,media=CHARACTER_MEDIA[img.dataset.characterType],meta=role==='piece'?media?.pieceBounds:media?.heroBounds?.[role];
  if(!meta){Object.assign(img.style,{position:'absolute',width:'100%',height:'100%',left:'0',top:'0',objectFit:'contain'});return;}
  const[l,t,r,b]=meta.bounds,w=stage.clientWidth,h=stage.clientHeight,k=Math.min(w/((r-l)*meta.width),h/((b-t)*meta.height));Object.assign(img.style,{position:'absolute',width:meta.width*k+'px',height:meta.height*k+'px',left:(w-(r-l)*meta.width*k)/2-l*meta.width*k+'px',top:h-b*meta.height*k+'px',maxWidth:'none',maxHeight:'none'});
}
function showShowcaseDetails(p,readOnly=false,key=null){
  const m=characterInfo(p),id=p.id,health=readOnly?{hp:Growth.stats(p).hp}:Engine.expeditionStatus(state,id),stats=Growth.stats(p),chosen=!readOnly&&(id===state.kingId||state.formation.includes(id));
  openModal(readOnly?'catalogPiece':'ownedPiece',`<header class="sc-header"><button id="backToCollection">‹ 展示へ</button><h2 id="modalTitle">${m.name}</h2><button id="closeDetailsBtn" aria-label="展示へ戻る">×</button></header><div class="sc-detail-layout"><div class="sc-art-panel"><div class="sc-gallery" aria-label="${m.name}の鑑賞">${characterHTML(p,showcaseView.media)}</div><div class="sc-media-roles">${['art','piece','face','attack'].map(role=>`<button data-showcase-role="${role}" aria-pressed="${showcaseView.media===role}">${role[0].toUpperCase()+role.slice(1)}</button>`).join('')}</div></div><section class="sc-detail-copy"><div class="sc-detail-identity"><b>${rankText(p)} ${m.named?' · NAMED':''}</b><span>${readOnly?'図鑑・種類別基礎性能':`個体 #${id}`}</span></div><h3>Lv.${Growth.level(p)} · ${starText(p)}</h3><p>${readOnly?'鑑賞専用 · 所有個体の操作はできない':`EXP ${p.exp||0}/${Growth.required(p)} · 結晶 ${state.crystals||0} EXP`}</p><div class="detail-stats"><span>HP<b>${health.hp} / ${stats.hp}</b></span><span>ATK<b>${stats.atk}</b></span><span>MOV<b>${m.move}</b></span><span>RNG<b>${m.range}</b></span></div><div class="sc-skill-info">${passiveDetailsHTML(p)}${showcaseSkillKeys(p).map(k=>`<details><summary>必殺 · ${SKILLS[k].name}</summary><p>${SKILLS[k].description}</p></details>`).join('')||'<p>必殺未設定</p>'}</div>${readOnly?`<p>${showcaseCatalog().find(e=>e.key===key)?.acquired?'⭐ 永久獲得':'遭遇済み'} · 個体の覚醒★とは独立</p>`:`<div class="owned-actions"><button id="ownedTrain" class="primary">Lv強化 ›</button><button id="ownedAwaken" ${p.type==='king'?'disabled':''}>覚醒 ›</button><button id="ownedFormation" ${p.type==='king'||state.expeditionParty?.fixedIds&&!state.expeditionParty.ended||!chosen&&health.unavailable?'disabled':''}>${p.type==='king'?'王は固定編成':chosen?'編成から外す':'編成に追加'}</button><button id="ownedFavorite" aria-pressed="${p.favorite}">${p.favorite?'♥':'♡'} お気に入り</button><button id="ownedLock" aria-pressed="${p.locked}">${p.locked?'🔒 ロック中':'ロックなし'}</button></div><p class="owned-note">${health.unavailable?'この探索では出撃不可。新規探索で復帰。':chosen?'編成中。':'控え。'} ロック・お気に入り・編成中は素材から保護。覚醒は素材EXP継承、ランクアップ合成はEXP非継承。</p>`}</section></div>`);
  $('backToCollection').onclick=$('closeDetailsBtn').onclick=()=>showShowcase();
  modal.querySelectorAll('[data-showcase-role]').forEach(b=>b.onclick=()=>{showcaseView.media=b.dataset.showcaseRole;showShowcaseDetails(p,readOnly,key);});
  if(!readOnly){for(const[button,prop]of [['ownedFavorite','favorite'],['ownedLock','locked']])$(button).onclick=()=>{p[prop]=!p[prop];saveState();showOwnedDetails(id);};$('ownedAwaken').onclick=()=>showAwakening(id);$('ownedTrain').onclick=()=>showTraining(id,()=>showOwnedDetails(id));$('ownedFormation').onclick=()=>{const r=Engine.setFormation(state,state.formation.includes(id)?state.formation.filter(x=>x!==id):[...state.formation,id]);if(!r.ok){toast(r.error);return;}saveState();showOwnedDetails(id);};}
  fitShowcaseGallery();showcaseResizeObserver.observe(modal.querySelector('.sc-gallery'));modal.querySelectorAll('.sc-gallery img').forEach(img=>img.addEventListener('load',fitShowcaseGallery));
}
function showCatalogDetails(key){const e=showcaseCatalog().find(e=>e.key===key);if(!e?.unlocked||!Engine.developmentAvailable(state))return;showShowcaseDetails(e.value,true,key);}
