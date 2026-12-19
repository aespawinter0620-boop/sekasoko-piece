// Adopted Win / Streak / Return composition with real game values.
function drawWDScene078(ui,key,d){
const {P,W,H,U,G,C,S,jp,sans,num,layer,t,note,nm,en,fmt,btn,orbit,gem,star,fit,rule,tag,panel,rect,ver,cash,plate,fig,bg,numberLabel,line}=ui
function backdrop(){fit('floor',0,0,W,H);rect(0,0,W,H,ver(0,H,'#030b19fb','#030b199b','#030b1993','#040b19e9'));rect(0,0,W,58,ver(0,58,'#03101b','#04102000'))}
function rewardArt(){
 const x=P?195:260,y=P?296:208
 layer('decoration',()=>orbit(x,y,P?63:74,P?33:31))
 gem(x,y,P?95:113)
 layer('decoration',()=>{star(x-(P?34:38),y-(P?18:20),9);star(x+(P?27:31),y+(P?29:29),P?5:7)})
}
function earnings(){
 const x=P?195:577,y=P?430:105
 note('今回の獲得',x,P?391:67,13,G)
 nm('+'+fmt(d.gain),x-(P?17:16),y,P?41:36,C,'center',P?116:100)
 en('WD',x+(d.streak?(P?72:57):(P?59:43)),y+7,P?20:19,U,0)
 const msg=d.lines.map(([s,n])=>s+' '+fmt(n)).join('  ＋  ')
 note(msg,x,P?469:142,13,P?U:S,'center',P?284:269)
}
function totals(){
 let x=P?53:442,y=P?584:243,w=P?284:270
 rule(x,P?499:167,w);numberLabel(x,P?534:199,d.total,'探索累計',w)
 note('所持残高',x,y,13,S,'left')
 nm(fmt(d.before),P?167:543,y,P?16:15,S,'center',67)
 t('→',P?207:582,y,14,G);nm(fmt(d.balance),P?297:675,y,P?23:21,U,'right',78);en('WD',P?322:698,y+1,15,G,0)
}
function victory(){
 if(P){
   fit('emblem',17,18,32,33);t(d.floor+'F  階層クリア',59,34,16,U,jp,700,'left',0,166);cash(235,17,d.balance)
   panel(19,96,352,543,42);en('F L O O R   C L E A R',195,135,12,G,1.2)
   t(d.head,195,174,26,U,jp,700,'center',2,283);rule(76,204,238)
 }else{
   panel(82,17,680,356,43)
   en('F L O O R   C L E A R',260,65,13,G,1.2);t(d.floor+'F  階層クリア',260,103,23)
   t(d.head,260,321,19,G,jp,700,'center',1,264)
   rect(407,57,1,276,ver(57,276,'#d9ac5500','#d9ac55a8','#d9ac5500'))
 }
 rewardArt();layer('earnings',earnings);layer('totals',totals);note(d.summary,P?195:577,P?225:37,11,S);note(d.rights,P?195:577,P?616:266,11,C);if(d.rankNotice)note(d.rankNotice,P?195:577,P?239:50,11,C,'center',P?310:300)
 if(P){
   rect(0,661,390,183,ver(661,183,'#04102000','#071024f8','#040b17'));note('次の階層',195,690);t(d.next+' F',195,720,23,G,num)
   line(20,750,350);btn('return','帰還',17,766,117,51);btn('next','次の階層へ  ›',145,766,228,51,true,17);btn('manage','手駒管理・育成',53,641,180,38,false,13);btn('library','図鑑',243,641,94,38,false,13)
 }else{btn('return','帰還',440,284,96,49);btn('next','次の階層へ  ›',546,284,171,49,true);btn('manage','手駒管理・育成',440,344,174,28,false,12);btn('library','図鑑',623,344,94,28,false,12)}
}
function recap(x,y,w){plate(x,y,w,120,1,9,true);gem(x+41,y+47,52);note('探索で獲得したWD',x+80,y+25,13,U,'left')
 nm(fmt(d.total),x+80,y+59,31,C,'left',69);en('WD',x+165,y+61,16,U,.5);line(x+7,y+80,w-14);numberLabel(x+17,y+99,d.balance,'反映後の所持残高',w-34)}
function stats(x,y,w,s){d.stats.forEach(([k,v],i)=>{note(k,x,y+s*i,12,S,'left');t(v,x+w,y+s*i,14,U,sans,700,'right');if(i<d.stats.length-1)rect(x,y+s*i+s*.5,w,.55,'#d8b97c55')})}
function loot(x,y,w){if(d.piecesCount){plate(x,y,w,68);return;}if(!d.piece){plate(x,y,w,68);note('新規獲得なし',x+w/2,y+34,14,U);return;}plate(x,y,w,68);fig(d.piece,x+9,y+7,55,51);note('新たな手駒 '+d.piecesCount+'体',x+79,y+18,11,G,'left');t(d.piece.name,x+79,y+44,16,U,jp,700,'left',0,w-174);tag(d.piece.rank,x+w-87,y+33,22);note('Lv. '+d.piece.level,x+w-16,y+44,13,U,'right')}
function returned(){
 let x=P?195:233
 if(P){panel(12,24,366,796,43);fit('emblem',174,51,42,44)}else panel(32,12,780,366,39)
 en('EXPEDITION RESULTS',x,P?111:49,12,G,2);t(d.endingTitle||'仲間と成果を持ち帰った。',x,P?145:83,21);note(d.reason,x,P?177:112,13,G);if(d.rankNotice)note(d.rankNotice,x,P?194:128,11,C,'center',P?310:312)
 layer('totals',()=>recap(P?41:77,P?203:137,P?308:312))
 note('獲得分は残高に反映済みです。',x,P?345:276);note(d.rights,P?195:602,P?368:365,11,C)
 if(P){stats(47,389,296,34);loot(41,591,308);btn('formation','HOMEへ戻る  ›',40,722,204,51,true);btn('library','図鑑',254,722,96,51)}
 else{stats(449,54,306,32);loot(446,245,312);btn('formation','HOMEへ戻る  ›',77,302,206,46,true);btn('library','図鑑',293,302,96,46)}
 note(d.keptText||'所有駒・経験値・経験の結晶は保持されます。',P?195:602,P?686:335)
}
layer('background',backdrop)
if(key==='Return')returned();else victory()
}

const WD_MEDIA078=Object.freeze({icon:'assets/economy/wd-a5-v01.webp',crop:[171*384/1254,61*384/1254,912*384/1254,1140*384/1254]});
const wdImages078=new Map();let wdActive078=null,wdPaint078=0;
function wdImage078(src){if(!wdImages078.has(src))wdImages078.set(src,new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src;}));return wdImages078.get(src);}
function wdRights078(){const e=Sekasoko.Economy.ensure(state);return `無料入れ替え権 ${e.freeRefreshes}回 · 次まで ${10-e.clearedFloors%10}階`;} 
function showWDScene078(mode,key,data,actions,extra=''){
  openModal(mode,`<h2 id="modalTitle" class="wd-data78">${data.endingTitle||data.head}</h2><div id="wdViewport78"><div id="wdStage78"></div></div><div class="wd-data78" aria-live="polite">${data.reason||data.summary||''}${data.keptText||''}${data.stats?'<dl class="result-stats">'+data.stats.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>':''}${data.floor?`${data.floor}F：今回 ${data.gain} WD／内訳 ${data.lines.map(([n,v])=>n+' '+v).join('、')}。`:''}探索累計 ${data.total} WD。所持残高 ${data.balance} WD。${data.rights}${extra}</div>`);
  modal.classList.add('wd-reward-modal');wdActive078={mode,key,data,actions};paintWD078();
}
async function paintWD078(){
  const view=wdActive078;if(!view||!modal.classList.contains('wd-reward-modal')||modalMode!==view.mode||overlay.hidden)return;
  const revision=++wdPaint078,viewport=$('wdViewport78'),P=viewport.clientHeight>=viewport.clientWidth,W=P?390:844,H=P?844:390,k=Math.min(viewport.clientWidth/W,viewport.clientHeight/H),stage=$('wdStage78');
  const sources={floor:BOARD_SKIN.floor,emblem:BOARD_SKIN.emblem,wd:WD_MEDIA078.icon,corner:BOARD_SKIN.frame.cornerTL,tr:BOARD_SKIN.frame.cornerTR,bl:BOARD_SKIN.frame.cornerBL,br:BOARD_SKIN.frame.cornerBR,topedge:BOARD_SKIN.frame.edgeTop,bottomedge:BOARD_SKIN.frame.edgeBottom,leftedge:BOARD_SKIN.frame.edgeLeft,rightedge:BOARD_SKIN.frame.edgeRight};
  if(view.data.piece)sources.loot0=CHARACTER_MEDIA[view.data.piece.type].piece;
  let images;try{images=Object.fromEntries(await Promise.all(Object.entries(sources).map(async([key,src])=>[key,await wdImage078(src)])));}catch{if(revision===wdPaint078)toast('WD画面の素材を読めなかった。保存済みの成果は維持しているよ。');return;}
  if(revision!==wdPaint078||modalMode!==view.mode||!stage.isConnected)return;
  Object.assign(stage.style,{width:W+'px',height:H+'px',left:(viewport.clientWidth-W*k)/2+'px',top:(viewport.clientHeight-H*k)/2+'px',transform:`scale(${k})`});
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');const crops={wd:WD_MEDIA078.crop};
  if(images.loot0){const b=CHARACTER_MEDIA[view.data.piece.type].pieceBounds?.bounds;if(b)crops.loot0=[b[0]*images.loot0.naturalWidth,b[1]*images.loot0.naturalHeight,(b[2]-b[0])*images.loot0.naturalWidth,(b[3]-b[1])*images.loot0.naturalHeight];}
  const ui=RoyalUI.view(canvas,P?'P':'L',images,crops,{dpr:Math.min(2,devicePixelRatio||1)});drawWDScene078(ui,view.key,view.data);stage.replaceChildren(canvas);
  if(view.key==='Return'&&view.data.lootHTML){const loot=document.createElement('div');loot.className='rewards wd-loot78';Object.assign(loot.style,{left:(P?41:446)+'px',top:(P?591:245)+'px',width:(P?308:312)+'px',height:'68px'});loot.setAttribute('aria-label','探索で新規獲得した全手駒');loot.innerHTML=view.data.lootHTML;stage.append(loot);}
  for(const hit of ui.report().hits){const button=document.createElement('button'),[x,y,w,h]=hit.box,hh=Math.max(h,44/k);Object.assign(button.style,{left:x+'px',top:y+(h-hh)/2+'px',width:w+'px',height:hh+'px'});button.className='wd-hit78';button.setAttribute('aria-label',hit.label);button.dataset.wdAction=hit.id;button.id=hit.id==='library'?'resultLibrary79':hit.id==='formation'?'retryBtn':hit.id==='next'?'floorNext':hit.id==='return'?'floorReturn':'floorManage';button.onclick=()=>view.actions(hit.id);stage.append(button);}
  stage.dataset.scene=view.key;stage.dataset.scale=k;stage.dataset.gain=view.data.gain||0;stage.dataset.total=view.data.total;
}
window.addEventListener('resize',()=>{if(modal.classList.contains('wd-reward-modal'))requestAnimationFrame(paintWD078);});

function wdRankNotice078(){const r=state.player.pendingRewards||[];return r.length?`Rank.${r[0].rank-1} → ${r.at(-1).rank} · 結晶 ＋${r.reduce((n,x)=>n+x.crystals,0).toLocaleString('ja-JP')} EXP${r.some(x=>x.type)?' · 旧付与手駒 '+r.filter(x=>x.type).length+'体':''}`:'';}
