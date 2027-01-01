// SHOWCASE presentation uses the existing owned individuals and engine operations.
// SHOWCASE_DECORATION_SOURCE
const SHOWCASE_FRAMES=Object.freeze({"king":{"tl":"assets/showcase/status/scf-king-tl-v01.webp","tr":"assets/showcase/status/scf-king-tr-v01.webp","bl":"assets/showcase/status/scf-king-bl-v01.webp","br":"assets/showcase/status/scf-king-br-v01.webp","plate":"assets/showcase/status/scf-king-plate-v01.webp"},"deployed":{"tl":"assets/showcase/status/scf-dep-tl-v01.webp","tr":"assets/showcase/status/scf-dep-tr-v01.webp","bl":"assets/showcase/status/scf-dep-bl-v01.webp","br":"assets/showcase/status/scf-dep-br-v01.webp","plate":"assets/showcase/status/scf-dep-plate-v01.webp"}});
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
    const rect=entry?.bases[stars>=6?'gold':'silver']||[0,0,canvas.width,canvas.height];ctx.drawImage(image,...rect,0,0,canvas.width,canvas.height);
    const alpha=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    for(const gem of (rank==='F'&&entry.variant_f_all_gold?.[stars])||entry?.stages[stars]||[]){const [x,y,w,h]=entry.sprites[gem.sprite].rect;ctx.drawImage(image,x,y,w,h,...gem.xy,w,h);}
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
const showcaseView={tab:'owned',positions:{},geometry:null,rows:[],renderVersion:0,page:0,catalogPage:0,catalogFilter:'all',formationFilter:'all',filters:false,media:'art',selectedId:null};
window.addEventListener('blur',()=>showcaseView.cancelPress?.());document.addEventListener('visibilitychange',()=>{if(document.hidden)showcaseView.cancelPress?.();});
for(const type of ['contextmenu','selectstart'])modal.addEventListener(type,e=>{if(modal.classList.contains('showcase-modal')&&!e.target.closest('input,textarea,select,[contenteditable="true"]'))e.preventDefault();});
modal.addEventListener('click',e=>{if(e.detail>0&&performance.now()<(showcaseView.suppressUntil||0)){e.preventDefault();e.stopImmediatePropagation();}},true);
const showcaseResizeObserver=new ResizeObserver(()=>{layoutShowcaseShelf(true);fitShowcaseGallery();});
const royalValue=key=>({type:'king',side:['evilKing','lucifer'].includes(key)?'enemy':'player',divineForm:['valkyrie','lucifer'].includes(key)?'ascended':'statue',level:1,awakening:1});
const royalSkillKeys={king:['revelation','valkyrieDescent'],valkyrie:['ragnarok'],evilKing:['devilsWhisper','luciferDescent'],lucifer:['catastrophe']};
const showcaseSkillKeys=p=>p.type==='king'?royalSkillKeys[characterKey(p)]:Object.values(SKILL_LOADOUTS[p.type]||{});
function showcaseCatalog(){
  const normal=Sekasoko.Discovery.merge(state.catalog),royal=Sekasoko.RoyalDiscovery.merge(state.royalCatalog);
  return [...Sekasoko.RoyalDiscovery.keys.map(key=>({key,value:royalValue(key),royal:true,unlocked:royal.unlocked.includes(key),acquired:false})),...Object.keys(MASTER).filter(type=>type!=='king'&&MASTER[type].implemented!==false).map(type=>({key:type,value:{type,level:1,awakening:1},unlocked:normal.encountered.includes(type),acquired:normal.acquired.includes(type)}))];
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
  const catalog=tab==='catalog',group=!catalog&&collectionView.mode==='group',p=catalog?entry.value:entry,m=characterInfo(p),unknown=catalog&&!entry.unlocked,representative=showcaseRepresentative(entry,tab),id=group?entry.displayId:p.id,chosen=!catalog&&(id===state.kingId||state.formation.includes(id)),health=!catalog&&id?Engine.expeditionStatus(state,id):null;
  const rank=unknown?'F':rankText(p),stars=rank==='KING'||!representative?0:Growth.stars(representative),favorite=!!representative?.favorite;
  const baseKey=rank+':'+stars+':'+Number(favorite),base=rank==='KING'&&!favorite?Sekasoko.SHOWCASE_MEDIA.bases.KING:emptyShowcaseBase;
  const action=catalog?`data-catalog-key="${entry.key}"`:group?`data-collection-type="${p.type}"`:`data-owned-id="${id}"`;
  const caption=unknown?'？？？':m.name,subtitle=catalog?(unknown?'未遭遇':`${rank} · ${entry.royal?(entry.key==='valkyrie'?'降臨済み':'初期解放'):entry.acquired?'永久獲得':'遭遇済み'}`):group?`${rank} · 最高Lv.${p.level} ×${p.count}`:`${rank} · Lv.${Growth.level(p)} · ${starText(p)}`;
  const status=catalog?'':id===state.kingId?'♛ 王固定':health?.unavailable?'出撃不可':chosen?'出撃中':Engine.stockOwned(state,id)?'◆ 探索ストック':'控え';
  const frameState=catalog?'':id===state.kingId?'king':health?.unavailable?'':chosen?'deployed':'';
  const frame=SHOWCASE_FRAMES[frameState],decoration=frame?'<span class="sc-state-frame" data-frame-state="'+frameState+'" aria-hidden="true">'+Object.entries(frame).filter(([role])=>role!=='plate').map(([role,src])=>'<img class="sc-frame-'+role+'" src="'+src+'" alt="" draggable="false">').join('')+'</span>':'';
  const frontPlate=frame?'<img class="sc-front-plate sc-'+(frameState==='king'?'king':'deploy')+'-plate" src="'+frame.plate+'" alt="" aria-hidden="true" draggable="false">':'';
  const exception=!catalog&&id!==state.kingId&&(health?.unavailable||!chosen&&Engine.stockOwned(state,id))?'<span class="sc-state-exception" aria-hidden="true">'+status+'</span>':'';

  const army=showcaseView.formationMode&&!catalog,crest=unknown?'':roleHTML098(p);
  const shelfLabel=army||(!catalog&&showcaseView.geometry.columns===3);
  const flags=`${!catalog&&p.isNew?'<i>NEW</i>':''}${!catalog&&favorite?'<i>♥</i>':''}${!catalog&&p.locked?'<i class="sc-locked">'+Icon.mark('lock',13)+'</i>':''}`;
  const name=shelfLabel?`<b class="sc-name101">${crest}<span>${caption}</span></b>`:`<b>${caption}</b>`;
  return `<div class="sc-slot ${chosen?'chosen':''} ${health?.unavailable?'sc-unavailable':''}"><button class="sc-card collection-card ${chosen?'chosen':''} ${p.type==='king'?'fixed':''} ${unknown?'sc-unknown':''}" ${action} ${unknown?'disabled':''} aria-label="${caption}${unknown?'':` ${subtitle} ${status}${id?' 個体 #'+id:''}`}" aria-pressed="${chosen}"><span class="sc-stage" data-form-key="${characterKey(p)}">${decoration}${exception}${shelfLabel?'':crest}<img class="sc-base" src="${base}" data-base-key="${baseKey}" data-base-rank="${rank}" data-base-stars="${stars}" data-base-favorite="${Number(favorite)}" data-display-id="${representative?.id||''}" alt="" draggable="false"><span class="sc-figure">${unknown?'？':characterHTML(p)}</span>${frontPlate}</span><span class="sc-caption${shelfLabel?' sc-army101':''}">${name}<small>${catalog&&!unknown&&entry.acquired?Icon.mark('medal',11):''}${!catalog&&!group?subtitle.replace(/ · ★\d+$/,''):subtitle}${representative&&rank!=='KING'?` · ${starHTML(representative)}`:''}${shelfLabel&&flags?`<span class="sc-flags101">${flags}</span>`:''}</small>${shelfLabel?'':flags}</span></button>${army?`<button class="formation-detail090" data-formation-detail="${id}" aria-label="${caption}の詳細">詳細</button>`:''}</div>`;
}
function rememberShowcasePosition(){
  const shelf=$('showcaseShelf'),g=showcaseView.geometry;if(!shelf||!shelf.dataset.laidOut||!g||!showcaseView.rows)return;
  const row=Math.floor(shelf.scrollTop/g.rowHeight),entry=showcaseView.rows[row*g.columns];
  showcaseView.positions[shelf.dataset.tab||showcaseView.tab]={top:shelf.scrollTop,key:showcaseEntryKey(entry),offset:shelf.scrollTop-row*g.rowHeight};
}
const showcaseEntryKey=e=>e?.key||e?.id||e?.displayId||e?.type||null;
const showcaseFormationEditable=()=>['preparation','victory'].includes(state.phase)&&!Engine.acquisitionPending(state)&&!(state.expeditionParty?.fixedIds&&!state.expeditionParty.ended);
function toggleShowcaseFormation(id){
  if(id===state.kingId){showOwnedDetails(id);return;}
  if(!showcaseFormationEditable()){showOwnedDetails(id);return;}
  const result=applyOwnedChange(()=>Engine.setFormation(state,state.formation.includes(id)?state.formation.filter(x=>x!==id):[...state.formation,id]));
  if(result){
    render();
    if(modal.querySelector('.sc-warning'))showFormation();
    else paintShowcaseShelf();
  }
  return result;
}
function activateShowcaseCard(button,longPress=false){
  rememberShowcasePosition();
  if(button.dataset.catalogKey){showCatalogDetails(button.dataset.catalogKey);return;}
  if(button.dataset.collectionType){showIndividualPicker(button.dataset.collectionType,0,showcaseView.formationMode?'formation':'detail');return;}
  const id=button.dataset.ownedId;if(!id)return;
  showcaseView.selectedId=id;
  if(!showcaseView.formationMode||id===state.kingId||!showcaseFormationEditable())showOwnedDetails(id);else toggleShowcaseFormation(id);
}
function fitShowcaseFrames(){
  for(const layer of modal.querySelectorAll('.sc-state-frame')){
    const stage=layer.parentElement,w=stage.closest('.sc-card').clientWidth,h=stage.clientHeight,pad=4/3;
    const k=Math.max(0,Math.min(w/900,(w-2*pad)/750,(h-2*pad)/394));
    layer.style.setProperty('--sc-corner-width',165*k+'px');layer.style.setProperty('--sc-plate-width',420*k+'px');
  }
}
function fitShowcaseFigures(){
  const portrait=matchMedia('(orientation:portrait)').matches,panel=modal.querySelector('.sc-filter-panel'),tabs=modal.querySelector('.sc-tabs');if(panel&&tabs)panel.style.top=(tabs.offsetTop+tabs.offsetHeight+2)+'px';
  for(const stage of modal.querySelectorAll('.sc-stage')){
    const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)continue;
    // Fit long names and dense status rows independently without resizing the crest or stage.
    const title=stage.parentElement.querySelector('.sc-name101');
    if(title){
      const name=title.lastElementChild,info=title.nextElementSibling;
      const fit=(element,room)=>element.style.transform=room<element.scrollWidth?`scaleX(${room/element.scrollWidth})`:'';
      fit(name,name.clientWidth);
      fit(info,title.clientWidth);
    }
    const base=stage.querySelector('.sc-base'),scale=Math.min(w*(portrait?.74:.72)/416,h*.24/194),top=h-7*scale-227*scale,anchor=top+74*scale;
    Object.assign(base.style,{width:480*scale+'px',height:260*scale+'px',left:(w-480*scale)/2+'px',top:top+'px'});
    const plate=stage.querySelector('.sc-front-plate');if(plate){const pad=4/3,cw=stage.closest('.sc-card').clientWidth,k=Math.max(0,Math.min(cw/900,(cw-2*pad)/750,(h-2*pad)/394)),ph=136*k;Object.assign(plate.style,{width:420*k+'px',top:Math.max(1,Math.min(h-ph-1,top+185*scale-ph/2))+'px'});}
    const fig=stage.querySelector('.sc-figure'),img=fig.querySelector('img'),meta=CHARACTER_MEDIA[stage.dataset.formKey]?.pieceBounds;
    if(img&&meta){img.decoding='async';const[l,t,r,b]=meta.bounds,bw=(r-l)*meta.width,bh=(b-t)*meta.height,k=Math.min(w*.91/bw,Math.max(8,anchor-3)/bh);Object.assign(img.style,{position:'absolute',width:meta.width*k+'px',height:meta.height*k+'px',left:(w-bw*k)/2-l*meta.width*k+'px',top:anchor-b*meta.height*k+'px',maxWidth:'none',maxHeight:'none'});}
    else Object.assign(fig.style,{height:Math.max(8,anchor)+'px',fontSize:Math.min(w*.6,anchor*.78)+'px'});
  }
  fitShowcaseFrames();
  const shelf=$('showcaseShelf'),g=showcaseView.geometry;if(shelf&&g)for(const line of shelf.querySelectorAll('.sc-glass')){line.style.top=((Number(line.dataset.row)+1)*g.rowHeight-36)+'px';line.style.borderImageSource='url("'+Sekasoko.SHOWCASE_MEDIA.shelves[portrait?'portrait':'landscape']+'")';}
}
function renderShowcaseWindow(force=false){
  const shelf=$('showcaseShelf'),g=showcaseView.geometry,list=$('collectionList');if(!shelf||!g||!list)return;
  const start=Math.max(0,Math.floor(shelf.scrollTop/g.rowHeight)-1),end=Math.min(g.rows,Math.ceil((shelf.scrollTop+shelf.clientHeight)/g.rowHeight)+1),stamp=[start,end,g.columns,g.rowHeight,showcaseView.renderVersion].join(':');
  if(!force&&list.dataset.window===stamp)return;list.dataset.window=stamp;list.style.top=start*g.rowHeight+'px';
  list.innerHTML=Array.from({length:(end-start)*g.columns},(_,i)=>showcaseSlot(showcaseView.rows[start*g.columns+i],showcaseView.tab)).join('');
  shelf.querySelectorAll('.sc-glass').forEach(e=>e.remove());
  for(let row=start;row<end;row++){const line=document.createElement('div');line.className='sc-glass';line.dataset.row=row;line.setAttribute('aria-hidden','true');shelf.firstElementChild.append(line);}
  paintShowcaseBases();fitShowcaseFigures();
}
function layoutShowcaseShelf(resizing=false){
  const shelf=$('showcaseShelf');if(!shelf)return;
  const portrait=matchMedia('(orientation:portrait)').matches,columns=portrait?3:6,visibleRows=portrait?4:2,rowHeight=Math.max(1,shelf.clientHeight/visibleRows),old=showcaseView.geometry;
  if(resizing&&old&&old.width===shelf.clientWidth&&old.height===shelf.clientHeight&&old.columns===columns)return;
  if(resizing)rememberShowcasePosition();
  const saved=showcaseView.positions[showcaseView.listKey]||{top:0},rows=Math.max(visibleRows,Math.ceil(showcaseView.rows.length/columns));
  showcaseView.geometry={columns,rowHeight,rows,width:shelf.clientWidth,height:shelf.clientHeight};shelf.style.setProperty('--sc-row-height',rowHeight+'px');shelf.firstElementChild.style.height=rows*rowHeight+'px';
  const index=showcaseView.rows.findIndex(e=>showcaseEntryKey(e)===saved.key),top=index>=0?Math.floor(index/columns)*rowHeight+(saved.offset||0):saved.top||0;
  shelf.scrollTop=Math.max(0,Math.min(top,rows*rowHeight-shelf.clientHeight));renderShowcaseWindow(true);shelf.dataset.laidOut='true';
}
function paintShowcaseShelf(reset=false){
  const shelf=$('showcaseShelf');if(!shelf)return;
  if(!reset)rememberShowcasePosition();else showcaseView.positions[showcaseView.listKey]={top:0};
  showcaseView.rows=showcaseView.tab==='owned'?collectionEntries():showcaseCatalogRows();showcaseView.renderVersion++;
  $('collectionSummary').textContent=`${showcaseView.rows.length}${showcaseView.tab==='catalog'||collectionView.mode==='group'?'種類':'体'}`;
  const empty=$('shelfEmpty102');
  if(empty){
    empty.hidden=showcaseView.rows.length>0;
    if(!empty.hidden){
      const role=collectionView.role;
      const missing=role&&!state.roster.some(p=>roleKey098(p)===role);
      empty.textContent=missing?`${Sekasoko.roleLabels096[role]}の手駒を所持していません。`:
        !state.roster.length?'所持している手駒がありません。':'条件に合う手駒がありません。';
    }
    // Retain an active portrait filter across rotation, with a way to clear it in landscape.
    if(collectionView.role){
      const clear=document.createElement('button');
      clear.className='sc-clear102';clear.textContent=Sekasoko.roleLabels096[collectionView.role]+' ×';
      clear.onclick=()=>modal.querySelector('[data-shelf-role=""]').click();
      $('collectionSummary').append(clear);
    }
  }
  const count=modal.querySelector('.formation-count');if(count)count.textContent=`手駒 ${state.formation.length}/${Engine.formationLimit(state)-1}`;
  layoutShowcaseShelf();
}
function bindShowcaseShelf(){
  const shelf=$('showcaseShelf');shelf.dataset.tab=showcaseView.listKey;let press=null,timer=null,canceledPress=false;
  const cancel=()=>{clearTimeout(timer);timer=null;press=null;};showcaseView.cancelPress=cancel;
  shelf.onpointerdown=e=>{cancel();canceledPress=false;const button=e.target.closest('.sc-card');if(!button||button.disabled||e.button!==0)return;press={id:e.pointerId,x:e.clientX,y:e.clientY,button};};
  shelf.onpointermove=e=>{if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>8){canceledPress=true;showcaseView.suppressUntil=performance.now()+350;cancel();}};
  shelf.onpointerup=e=>{if(canceledPress){showcaseView.suppressUntil=performance.now()+350;cancel();canceledPress=false;return;}const chosen=press;if(chosen?.long&&chosen.id===e.pointerId&&chosen.button.isConnected){cancel();showcaseView.suppressUntil=performance.now()+450;e.preventDefault();e.stopPropagation();activateShowcaseCard(chosen.button,true);}else cancel();};shelf.onpointercancel=()=>{canceledPress=true;showcaseView.suppressUntil=performance.now()+350;cancel();};shelf.onlostpointercapture=()=>{if(press)canceledPress=true;cancel();};
  shelf.oncontextmenu=e=>{if(e.target.closest('.sc-card'))e.preventDefault();};
  shelf.onscroll=()=>{if(press){canceledPress=true;showcaseView.suppressUntil=performance.now()+350;cancel();}rememberShowcasePosition();renderShowcaseWindow();};
  shelf.onclick=e=>{if(e.detail>0&&performance.now()<(showcaseView.suppressUntil||0))return;const detail=e.target.closest('[data-formation-detail]');if(detail){showOwnedDetails(detail.dataset.formationDetail);return;}const button=e.target.closest('.sc-card');if(button&&!button.disabled)activateShowcaseCard(button);};
  showcaseResizeObserver.observe(shelf);
}
function returnToShowcase(){
  if(showcaseView.formationMode)showFormation();else showShowcase();
}
function showcaseRoleBar(selectedRole=collectionView.role){
  const buttons=['','attacker','tank','shooter','magician','healer'].map(role=>{
    const icon=role?`<img src="${crests096[role]}" alt="" draggable="false">`:'<i aria-hidden="true"></i>';
    return `<button data-shelf-role="${role}" aria-pressed="${selectedRole===role}">${icon}<span>${role?Sekasoko.roleLabels096[role]:'すべて'}</span></button>`;
  });
  return `<nav class="sc-roles102" aria-label="ロールで絞り込み">${buttons.join('')}</nav>`;
}
function showShowcase(tab=showcaseView.tab,reset=false,formationMode=false,clearFilters=false){
  if(tab==='catalog'){openLibrary079();return;}
  if(busy||(!Engine.developmentAvailable(state)&&!homeVisible))return;
  if(Engine.acquisitionPending(state)){showAcquisition();return;}
  if(tab==='formation')tab='owned';
  // Each list owns its filters and scroll anchor, including through detail views.
  if(!!showcaseView.formationMode!==formationMode){
    [collectionView,showcaseView.otherList]=[showcaseView.otherList||freshCollectionView(),collectionView];
    [showcaseView.filters,showcaseView.otherFilters]=[!!showcaseView.otherFilters,showcaseView.filters];
  }
  if(clearFilters)collectionView=freshCollectionView();
  showcaseView.formationMode=formationMode;
  showcaseView.listKey=formationMode?'formation':tab;

  if(!reset)rememberShowcasePosition();

  showcaseView.tab=tab;const v=collectionView,preparing=state.phase==='preparation',limit=Engine.formationLimit(state),named=Engine.namedFormationError(state),over=state.formation.length+1>limit,cat=showcaseCatalog(),stars=cat.filter(e=>e.acquired||e.royal&&e.unlocked).length;
  const species=[...new Set(Object.keys(MASTER).map(type=>OwnedData.species(type)))];
  const roleBar=!formationMode&&tab==='owned'&&!Sekasoko.legacy095;
  const toHome=(formationMode&&preparing)||(homeModalReturn&&homeVisible);
  openModal(formationMode?'formation':tab==='catalog'?'catalog':'collection',`<header class="sc-header"><button id="showcaseClose">‹ ${toHome?'HOME':'盤面'}</button><h2 id="modalTitle">${formationMode?'軍団編成':'SHOWCASE'}</h2><button id="showcaseRankInfo" aria-label="プレイヤーランク詳細">Rank.${state.player.rank}</button><button id="showcaseActionsBtn">個体操作</button><button id="collectionFusion">合成 ◇</button></header><nav class="sc-tabs" aria-label="SHOWCASE"><button id="collectionBtn" data-showcase-tab="owned" aria-selected="${tab==='owned'}">所有手駒</button><button id="showcaseFilters" aria-expanded="${showcaseView.filters}">検索・絞込 ▾</button></nav><section class="sc-filter-panel" ${showcaseView.filters?'':'hidden'}><div class="collection-modes"><button id="collectionModegroup" aria-pressed="${v.mode==='group'}">同種集約</button><button id="collectionModeindividual" aria-pressed="${v.mode==='individual'}">個体一覧</button></div><label>検索<input id="collectionSearch" type="search" autocomplete="off"></label><label>並べ替え<select id="collectionSort">${[['species','種族順'],['rank','ランク'],['level','Lv'],['hp','最大HP'],['atk','ATK'],['move','MOV'],['range','RNG'],['acquiredOrder','入手順']].map(([k,n])=>`<option value="${k}" ${v.sort===k?'selected':''}>${n}</option>`).join('')}</select></label><button id="collectionDirection">${v.direction==='desc'?'降順 ↓':'昇順 ↑'}</button><label>ランク<select id="collectionRank"><option value="">すべて</option>${['S','A','B','C','D','E','F'].map(r=>`<option ${v.rank===r?'selected':''}>${r}</option>`).join('')}</select></label><label>種族<select id="collectionSpecies"><option value="">すべて</option>${species.map(s=>`<option value="${s}" ${v.species===s?'selected':''}>${speciesName(s)}</option>`).join('')}</select></label>${tab==='owned'?[['favorite','お気に入り'],['formation','編成中'],['isNew','NEW']].map(([k,n])=>`<label><input type="checkbox" data-collection-filter="${k}" ${v[k]?'checked':''}>${n}</label>`).join(''):''}</section><div class="sc-subnav">${tab==='owned'?[['all','全手駒'],['chosen','出撃中'],['reserve','控え'],['favorite','♥ お気に入り']].map(([key,label])=>`<button data-owned-filter="${key}" aria-pressed="${key==='favorite'?v.favorite:!v.favorite&&v.listFilter===key}">${label}</button>`).join(''):['all','encountered','acquired'].map((x,i)=>`<button data-catalog-filter="${x}" aria-pressed="${showcaseView.catalogFilter===x}">${['全て','遭遇済み','永久獲得'][i]}</button>`).join('')}<span>${tab==='catalog'?`${Icon.mark('medal',11)} 完成 ${stars}/${cat.length}（永久獲得 ${cat.filter(e=>e.acquired).length}種・王形態 ${cat.filter(e=>e.royal&&e.unlocked).length}/${Sekasoko.RoyalDiscovery.keys.length}） · 遭遇 ${cat.filter(e=>e.unlocked).length}/${cat.length}`:tab==='owned'?`<b class="formation-count">手駒 ${state.formation.length}/${limit-1}</b> · 王固定`:`Rank.${state.player.rank} · 所有 ${state.roster.length+1}体`}</span>${tab==='owned'&&!preparing?`<details class="sc-results" ${state.player.pendingRewards?.length?'open':''}><summary>獲得 ${state.lastRewards.length} · 返還 ${state.lastReturns?.length||0}</summary><div class="sc-results-body"><div class="rewards">${rewardsHTML()}</div>${rankRewardsHTML()}<p>HP・出撃可否はそのまま引き継ぐ。</p></div></details>`:''}</div>${formationMode&&(named||over)?`<p class="sc-warning" role="alert">${named||`王込み${limit}体以内に調整してね。`}</p>`:''}${roleBar?showcaseRoleBar():''}<main id="showcaseShelf" class="sc-shelf" aria-label="${tab==='owned'?'所有手駒・編成':'図鑑'}・縦スクロール"><div class="sc-scroll-space"><div id="collectionList" class="sc-grid"></div></div>${roleBar?'<p id="shelfEmpty102" role="status" hidden></p>':''}</main><footer id="formationActions" class="sc-footer"><button id="collectionClose">編成へ</button><span id="collectionSummary" role="status"></span>${preparing?`<label>開始<select id="startFloorSelect" aria-label="探索開始地点">${Engine.availableStarts(state).map(f=>`<option value="${f}" ${f===state.startFloor?'selected':''}>${f}F</option>`).join('')}</select></label>`:'<button id="returnHomeBtn">帰還</button>'}<button id="nextFloorBtn" class="primary" ${formationMode&&(named||over)?'disabled':''}>${preparing?'配置へ進む →':'探索へ戻る'}</button></footer>`);
  $('showcaseClose').onclick=()=>formationMode&&preparing?showHome():closeModal();$('showcaseRankInfo').onclick=()=>{openModal('showcaseRank',`<h2 id="modalTitle">プレイヤーランク</h2>${playerRankHTML()}<div class="modal-actions"><button id="rankInfoBack">${showcaseView.formationMode?'軍団編成':'展示'}へ戻る</button></div>`);$('rankInfoBack').onclick=returnToShowcase;};$('collectionClose').onclick=()=>showFormation();$('showcaseActionsBtn').onclick=()=>showShowcaseActions();$('collectionFusion').onclick=()=>showRankFusion();
  modal.querySelectorAll('[data-showcase-tab]').forEach(b=>b.onclick=()=>showShowcase(b.dataset.showcaseTab,false,formationMode));
  const roles=modal.querySelectorAll('[data-shelf-role]');
  roles.forEach(b=>b.onclick=()=>{
    if(v.role===b.dataset.shelfRole)return;
    v.role=b.dataset.shelfRole;
    roles.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    paintShowcaseShelf(true);
  });
  $('showcaseFilters').onclick=()=>{showcaseView.filters=!showcaseView.filters;showShowcase(tab,false,formationMode);};$('collectionSearch').value=v.query;
  const refresh=()=>paintShowcaseShelf(true);$('collectionSearch').oninput=e=>{v.query=e.target.value;refresh();};
  for(const[id,k]of [['collectionSort','sort'],['collectionRank','rank'],['collectionSpecies','species']])$(id).onchange=e=>{v[k]=e.target.value;refresh();};
  $('collectionDirection').onclick=()=>{v.direction=v.direction==='asc'?'desc':'asc';$('collectionDirection').textContent=v.direction==='desc'?'降順 ↓':'昇順 ↑';refresh();};
  for(const mode of ['group','individual'])$('collectionMode'+mode).onclick=()=>{v.mode=mode;v.type=null;showShowcase('owned',true,formationMode);};
  modal.querySelectorAll('[data-collection-filter]').forEach(i=>i.onchange=()=>{v[i.dataset.collectionFilter]=i.checked;showShowcase(tab,true,formationMode);});
  modal.querySelectorAll('[data-owned-filter]').forEach(b=>b.onclick=()=>{v.favorite=b.dataset.ownedFilter==='favorite';v.listFilter=v.favorite?'all':b.dataset.ownedFilter;v.formation=false;v.type=null;showShowcase('owned',true,formationMode);});
  modal.querySelectorAll('[data-catalog-filter]').forEach(b=>b.onclick=()=>{showcaseView.catalogFilter=b.dataset.catalogFilter;showShowcase('catalog',true);});
  $('startFloorSelect')?.addEventListener('change',e=>{const r=Engine.setStartFloor(state,Number(e.target.value));if(!r.ok){toast(r.error);return;}saveState();render();});$('returnHomeBtn')?.addEventListener('click',confirmReturn);
  $('nextFloorBtn').onclick=()=>{if(state.phase==='victory'){showFloorResult();return;}if(Engine.initialChoicePending(state)){leaveHome();showInitialChoice();return;}const result=Engine.preparePlacement(state);if(!result.ok){toast(result.error);return;}leaveHome();saveState();attackMode=false;selectedId=null;selectedHandId=null;closeModal();render();toast('自陣15マスへ配置して、戦闘開始で確定しよう。');};
  if(homeVisible&&!Engine.developmentAvailable(state)){for(const id of ['nextFloorBtn','returnHomeBtn','collectionFusion','showcaseActionsBtn'])if($(id))$(id).hidden=true;}
  modal.classList.toggle('formation-list090',formationMode);if(!formationMode){for(const id of [...(state.phase==='victory'?[]:['nextFloorBtn']),'returnHomeBtn','startFloorSelect'])if($(id))($(id).closest('label')||$(id)).hidden=true;$('collectionClose').textContent='戻る';$('collectionClose').onclick=closeModal;}else{modal.querySelector('.collection-modes').hidden=true;}
  if(tab==='owned'&&Engine.developmentAvailable(state))acknowledgeRankRewards();paintShowcaseShelf(reset);bindShowcaseShelf();
}
function showShowcaseActions(page=0){
  const rows=[state.king,...state.roster],pages=Math.max(1,Math.ceil(rows.length/24));page=Math.min(page,pages-1);
  openModal('showcaseActions',`<div class="eyebrow">FORMATION / SELECT AN INDIVIDUAL</div><h2 id="modalTitle">操作する個体を選択</h2><p>実個体を選ぶと詳細・鑑賞・お気に入り・ロックを操作。王固定・NAMED制限・探索中の編成固定はそのまま。</p><div class="showcase-action-list">${rows.slice(page*24,(page+1)*24).map(p=>`<button data-action-owned="${p.id}">${faceHTML(p)}<span><b>${characterInfo(p).name} #${p.id}</b><small>Lv.${Growth.level(p)} · ${starHTML(p)} · ${p.id===state.kingId?'王固定':state.formation.includes(p.id)?'出撃中':'控え'}<br>個体詳細へ ›</small></span></button>`).join('')}</div><div class="modal-actions"><button id="actionBack">SHOWCASEへ戻る</button><button id="actionPrev" ${page?'':'disabled'}>前へ</button><span>${page+1}/${pages}</span><button id="actionNext" ${page+1<pages?'':'disabled'}>次へ</button></div>`);
  modal.querySelectorAll('[data-action-owned]').forEach(b=>b.onclick=()=>showOwnedDetails(b.dataset.actionOwned));$('actionBack').onclick=returnToShowcase;$('actionPrev').onclick=()=>showShowcaseActions(page-1);$('actionNext').onclick=()=>showShowcaseActions(page+1);
}
function showIndividualPicker(type,page=0,intent='detail'){
  if(busy||!Engine.developmentAvailable(state))return;const rows=matchingOwned(type),pages=Math.max(1,Math.ceil(rows.length/24));page=Math.min(page,pages-1);
  openModal('individualPicker',`<div class="eyebrow">SELECT AN INDIVIDUAL</div><h2 id="modalTitle">${MASTER[type].name} · 個体選択</h2><p>${intent==='formation'&&showcaseFormationEditable()?'出撃／控えを切り替える個体IDを選んでね。':'詳細を開く個体IDを選んでね。'}</p><div class="collection-grid">${rows.slice(page*24,(page+1)*24).map(p=>`<button class="collection-card" data-owned-id="${p.id}">${faceHTML(p)}<b>#${p.id}</b><span>Lv.${Growth.level(p)} · ${starHTML(p)} · ${p.favorite?'♥':''}${p.locked?Icon.mark('lock',13):''} · ${state.formation.includes(p.id)?'出撃中':'控え'}</span></button>`).join('')}</div><div class="modal-actions"><button id="individualBack">${showcaseView.formationMode?'軍団編成':'展示'}へ戻る</button><button id="individualPrevious" ${page?'':'disabled'}>前へ</button><span>${page+1}/${pages}</span><button id="individualNext" ${page+1<pages?'':'disabled'}>次へ</button></div>`);
  modal.querySelectorAll('[data-owned-id]').forEach(b=>b.onclick=event=>{if(event.detail>0&&performance.now()<(showcaseView.suppressUntil||0))return;if(intent==='formation'&&showcaseFormationEditable()&&b.dataset.ownedId!==state.kingId){if(toggleShowcaseFormation(b.dataset.ownedId))showIndividualPicker(type,page,intent);}else showOwnedDetails(b.dataset.ownedId);});$('individualBack').onclick=returnToShowcase;$('individualPrevious').onclick=()=>showIndividualPicker(type,page-1,intent);$('individualNext').onclick=()=>showIndividualPicker(type,page+1,intent);
}
function fitShowcaseGallery(){
  const stage=modal.querySelector('.sc-gallery'),img=stage?.querySelector('img');if(!img)return;
  const role=img.dataset.mediaAsset,media=CHARACTER_MEDIA[img.dataset.characterType],meta=role==='piece'?media?.pieceBounds:media?.heroBounds?.[role];
  if(!meta){Object.assign(img.style,{position:'absolute',width:'100%',height:'100%',left:'0',top:'0',objectFit:'contain'});return;}
  const[l,t,r,b]=meta.bounds,w=stage.clientWidth,h=stage.clientHeight,k=Math.min(w/((r-l)*meta.width),h/((b-t)*meta.height));Object.assign(img.style,{position:'absolute',width:meta.width*k+'px',height:meta.height*k+'px',left:(w-(r-l)*meta.width*k)/2-l*meta.width*k+'px',top:h-b*meta.height*k+'px',maxWidth:'none',maxHeight:'none'});
}
function showShowcaseDetails(p,readOnly=false,key=null){
  const m=characterInfo(p),id=p.id,health=readOnly?{hp:Growth.stats(p).hp}:Engine.expeditionStatus(state,id),stats=Growth.stats(p),chosen=!readOnly&&(id===state.kingId||state.formation.includes(id));
  openModal(readOnly?'catalogPiece':'ownedPiece',`<header class="sc-header"><button id="backToCollection">‹ 展示へ</button><h2 id="modalTitle">${m.name}</h2><button id="closeDetailsBtn" aria-label="展示へ戻る">×</button></header><div class="sc-detail-layout"><div class="sc-art-panel"><div class="sc-gallery" aria-label="${m.name}の鑑賞">${characterHTML(p,showcaseView.media)}</div><div class="sc-media-roles">${['art','piece','face','attack'].map(role=>`<button data-showcase-role="${role}" aria-pressed="${showcaseView.media===role}">${role[0].toUpperCase()+role.slice(1)}</button>`).join('')}</div></div><section class="sc-detail-copy">${roleHTML098(p,'detail')}<div class="sc-detail-identity"><b>${rankText(p)} ${m.named?' · NAMED':''}</b><span>${readOnly?'図鑑・種類別基礎性能':`個体 #${id}`}</span></div><h3>Lv.${Growth.level(p)} · ${starHTML(p)}</h3><p>${readOnly?'鑑賞専用 · 所有個体の操作はできない':`EXP ${p.exp||0}/${Growth.required(p)} · 結晶 ${state.crystals||0} EXP`}</p><div class="detail-stats"><span>HP<b>${health.hp} / ${stats.hp}</b></span><span>ATK<b>${stats.atk}</b></span><span>MOV<b>${m.move}</b></span><span>RNG<b>${m.range}</b></span></div>${skillBrief098(p)}<div class="sc-skill-info">${passiveDetailsHTML(p)}${showcaseSkillKeys(p).map(k=>`<details><summary>必殺 · ${SKILLS[k].name}</summary><p>${Guide105.detail(SKILLS[k])}</p>${skillRangeHTML(SKILLS[k])}</details>`).join('')||'<p>必殺未設定</p>'}</div>${readOnly?`<p>${p.type==='king'?(key==='valkyrie'?'降臨済み':'初期解放'):showcaseCatalog().find(e=>e.key===key)?.acquired?Icon.mark('medal',11)+' 永久獲得':'遭遇済み'} · 個体の覚醒★とは独立</p>`:`<div class="owned-actions"><button id="ownedTrain" class="primary">Lv強化 ›</button><button id="ownedAwaken" ${p.type==='king'?'disabled':''}>覚醒 ›</button><button id="ownedFormation" ${p.type==='king'||state.expeditionParty?.fixedIds&&!state.expeditionParty.ended||!chosen&&health.unavailable?'disabled':''}>${p.type==='king'?'王は固定編成':chosen?'編成から外す':'編成に追加'}</button><button id="ownedFavorite" aria-pressed="${p.favorite}">${p.favorite?'♥':'♡'} お気に入り</button><button id="ownedLock" aria-pressed="${p.locked}">${Icon.mark('lock',14)} ${p.locked?'ロック中':'ロックなし'}</button></div><p class="owned-note">${health.unavailable?'この探索では出撃不可。新規探索で復帰。':chosen?'編成中。':'控え。'} ロック・お気に入り・編成中は素材から保護。覚醒は素材EXP継承、ランクアップ合成はEXP非継承。</p>`}</section></div>${readOnly?'':'<footer class="sc-detail-footer"><button id="ownedDetailBack">展示へ戻る</button></footer>'}`);
  if(showcaseView.formationMode){
    $('backToCollection').textContent='‹ 編成へ';
    $('closeDetailsBtn').setAttribute('aria-label','軍団編成へ戻る');
    if(!readOnly)$('ownedDetailBack').textContent='軍団編成へ戻る';
  }
  $('backToCollection').onclick=$('closeDetailsBtn').onclick=returnToShowcase;
  if(!readOnly)$('ownedDetailBack').onclick=returnToShowcase;
  modal.querySelectorAll('[data-showcase-role]').forEach(b=>b.onclick=()=>{showcaseView.media=b.dataset.showcaseRole;showShowcaseDetails(p,readOnly,key);});
  if(!readOnly){for(const[button,prop]of [['ownedFavorite','favorite'],['ownedLock','locked']])$(button).onclick=()=>{p[prop]=!p[prop];saveState();showOwnedDetails(id);};$('ownedAwaken').onclick=()=>showAwakening(id);$('ownedTrain').onclick=()=>showTraining(id,()=>showOwnedDetails(id));$('ownedFormation').onclick=()=>{const r=applyOwnedChange(()=>Engine.setFormation(state,state.formation.includes(id)?state.formation.filter(x=>x!==id):[...state.formation,id]));if(r)showOwnedDetails(id);};}
  for(const id of ['ownedTrain','ownedAwaken','ownedFormation'])$(id)?.remove();
  fitShowcaseGallery();showcaseResizeObserver.observe(modal.querySelector('.sc-gallery'));modal.querySelectorAll('.sc-gallery img').forEach(img=>img.addEventListener('load',fitShowcaseGallery));
}
function showCatalogDetails(key){const e=showcaseCatalog().find(e=>e.key===key);if(!e?.unlocked||!Engine.developmentAvailable(state))return;showShowcaseDetails(e.value,true,key);}
