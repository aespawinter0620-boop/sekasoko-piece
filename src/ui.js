/* UI adapter: no rule data here. All actions go through the pure Engine. */
(() => {
'use strict';
// UI_ICONS_SOURCE
let { ENEMY_RANK_UNLOCKS, characterKey, characterInfo, ROYAL_FORMS, BOARD_SKIN, MASTER, CHARACTER_MEDIA, SKILLS, SKILL_LOADOUTS, SKILL_VISUALS, SKILL_EFFECT_TYPES, SKILL_PRESENTATION, ARMY_RULES, Engine, Storage, Growth, Awakening, RankFusion, OwnedData, PlayerProgress, Acquisition, Library:Library079, Shop:Shop081, Items:Items089 } = globalThis.Sekasoko;
function bindRules096(){
  ({ ENEMY_RANK_UNLOCKS, characterKey, characterInfo, ROYAL_FORMS, BOARD_SKIN, MASTER, CHARACTER_MEDIA, SKILLS, SKILL_LOADOUTS, SKILL_VISUALS, SKILL_EFFECT_TYPES, SKILL_PRESENTATION, ARMY_RULES, Engine, Storage, Growth, Awakening, RankFusion, OwnedData, PlayerProgress, Acquisition, Library:Library079, Shop:Shop081, Items:Items089 }=globalThis.Sekasoko);
}
const $ = id => document.getElementById(id);
// Device names cannot identify the affected iOS builds. Keep this workaround opt-in.
const hudCorrection=window.HudCorrection;
let hudCorrectionLevel=hudCorrection.level,hudReady0891=false;
function syncHudCorrection(){
  hudCorrectionLevel=hudCorrection.level;
  const button=$('hudCorrectionBtn');button.hidden=!hudCorrection.iosHome();
  button.setAttribute('aria-pressed',String(hudCorrectionLevel>0));
  button.textContent=`全画面の縦位置補正：${hudCorrectionLevel?`Lv.${hudCorrectionLevel}（＋${hudCorrectionLevel*10}px）`:'OFF（＋0px）'}`;
  hudCorrection.refresh();
  if(hudReady0891)requestAnimationFrame(()=>{fitBattleLayout();paintRoyalFrame();});
}
syncHudCorrection();
window.addEventListener('hudcorrectionchange',syncHudCorrection);
$('hudCorrectionBtn').addEventListener('click',()=>{
  if(!hudCorrection.setLevel((hudCorrection.level+1)%11))toast('位置補正は今回の起動中だけ適用するよ。端末の保存設定を確認してね。');
});
const mediaOptions=(value,kind)=>{const type=characterKey(value);return [...new Set(kind==='handFace'?['face','piece']:kind==='face'?['face','art','piece']:kind==='attack'?['attack','art','piece']:kind==='art'?['art','piece']:['piece'])].filter(role=>CHARACTER_MEDIA[type]?.[role]).map(role=>({role,src:CHARACTER_MEDIA[type][role]}));};
const characterHTML=(value,kind='piece')=>{
  const type=characterKey(value),media=mediaOptions(type,kind)[0];
  return media?`<img class="character-image ${kind}" data-character-type="${type}" data-media-kind="${kind}" data-media-index="0" data-media-asset="${media.role}" src="${media.src}" alt="" draggable="false">`:Icon.pawn();
};
const faceHTML=type=>characterHTML(type,'face');
const handFaceHTML=type=>characterHTML(type,'handFace');
document.addEventListener('error',event=>{
  const img=event.target;if(!(img instanceof HTMLImageElement)||!img.dataset.characterType)return;
  const type=img.dataset.characterType,index=Number(img.dataset.mediaIndex)+1,option=mediaOptions(type,img.dataset.mediaKind)[index];
  if(option){img.dataset.mediaIndex=index;img.dataset.mediaAsset=option.role;img.src=option.src;}
  else {const fallback=document.createElement('span');fallback.innerHTML=Icon.pawn();img.replaceWith(fallback.firstElementChild);}
  queueMicrotask(()=>{fitShowcaseFigures();fitShowcaseGallery();});
},true);
const skillEffectsKey='sekasoko-piece.ui.skill-effects.v1';
let skillEffectsMode='normal',activeSkillFinish=null,skipClickUntil=0;
try{const saved=localStorage.getItem(skillEffectsKey);if(Object.hasOwn(SKILL_PRESENTATION,saved))skillEffectsMode=saved;}catch{}
function syncSkillEffectsSetting(){ $('skillEffectsBtn').textContent=`技・抽選演出：${{normal:'通常',fast:'高速',off:'OFF'}[skillEffectsMode]}`; }
$('skillEffectsBtn').onclick=()=>{skillEffectsMode={normal:'fast',fast:'off',off:'normal'}[skillEffectsMode];try{localStorage.setItem(skillEffectsKey,skillEffectsMode);}catch{toast('技演出設定は今回の起動中だけ適用するよ。');}syncSkillEffectsSetting();if(skillEffectsMode==='off')clearSupportEye095();};
syncSkillEffectsSetting();
const battleSpeedKey='sekasoko-piece.ui.battle-speed.v1';
let battleSpeed=1;
try{const saved=Number(localStorage.getItem(battleSpeedKey));if([1,1.5,2].includes(saved))battleSpeed=saved;}catch{}
function syncBattleSpeedSetting(){$('battleSpeedBtn').textContent=`戦闘速度：×${battleSpeed}`;}
$('battleSpeedBtn').onclick=()=>{battleSpeed=battleSpeed===1?1.5:battleSpeed===1.5?2:1;try{localStorage.setItem(battleSpeedKey,String(battleSpeed));}catch{toast('戦闘速度は今回の起動中だけ適用するよ。');}syncBattleSpeedSetting();};
syncBattleSpeedSetting();
document.addEventListener('click',event=>{if(performance.now()<skipClickUntil){event.preventDefault();event.stopImmediatePropagation();}},true);
window.addEventListener('pagehide',()=>{activeSkillFinish?.();clearSupportEye095();});
window.addEventListener('pageshow',()=>clearSupportEye095());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&presentationContext){
    presentationContext.skipVisual=true;
    activeSkillFinish?.();
    for(const animation of activeAnimations)animation.cancel();
  }
  clearSupportEye095();});
const namedBadge=type=>MASTER[type]?.named?'<span class="named-label">NAMED</span>':'';
const rankText=p=>p?.type==='king'?'KING':Growth.rank(p);
const starText=p=>p?.type==='king'?'覚醒対象外':`★${Growth.stars(p)}`;
// Shared five-position stars; the numeric stage stays available to assistive tech.
const starHTML=p=>{
  if(p?.type==='king')return '覚醒対象外';
  const stage=p?.awakening===0?0:Growth.stars(p);if(!stage)return '';
  const count=(stage-1)%5+1,tier=stage<=5?'silver':'gold';
  return `<span class="awakening-stars" data-tier="${tier}" aria-label="実覚醒★${stage}・${tier==='silver'?'銀':'金'}星${count}個"><span aria-hidden="true">${'<em>★</em>'.repeat(count)}</span><small aria-hidden="true">${stage}</small></span>`;
};
const tacticalInfo=piece=>piece?Engine.statusEffects(state,piece.id).map(e=>`${e.name}${e.role==='source'&&e.targetId?'（付与元）':''}${e.remaining==null?(e.detail?`（${e.detail}）`:'（隣接中）'):` 残り${e.remaining}${e.kind==='bleed'?'回の自軍終了処理':['roar','wingBlessing','champagneCall','schoolBroadcast','lateHabit','morningPractice'].includes(e.kind)?'自軍ターン':'敵軍ターン'}`}`).join(' ／ '):'';
const tacticalHTML=piece=>piece?Engine.statusEffects(state,piece.id).map(e=>Icon.effect(e,11)+Icon.escape(`${e.name}${e.role==='source'&&e.targetId?'（付与元）':''}${e.remaining==null?(e.detail?'（'+e.detail+'）':'（隣接中）'):' 残り'+e.remaining+(['roar','wingBlessing','champagneCall','schoolBroadcast','lateHabit','morningPractice'].includes(e.kind)?'自軍ターン':'敵軍ターン')}`)).join(' ／ '):'';
const mirrorInfo=piece=>piece&&Engine.passivesFor(piece).some(p=>p.id==='meikyoShisui'||p.id==='mirror096')?`🪞${Engine.buffStacks(piece)} · 回避率 ${Math.round(Engine.evasionChance(piece,state)*100)}%`:'';
const board = $('board'), pieceLayer = $('pieceLayer'), cells = $('cells'), overlay = $('overlay'), modal = $('modal');
const names = ['はじまりの回廊','苔むした階段','忘れられた門','薄明の広間','石像の庭','残響の迷宮','深緑の祭壇','竜影の回廊','世界の継ぎ目','底へ続く扉'];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let collection;
function initialState() {
  const saved = Storage.load();bindRules096();
  collection = saved?.collection || Engine.createCollection();
  return saved?.exploration || Engine.createRun(collection, true);
}
let state = initialState(), selectedId = null, busy = false, generation = 0;
let selectedHandId = null;
let homeVisible=false,homeModalReturn=false;
let modalMode = '', returnFocus = null, toastTimer;
let floorTimer=null,floorGeneration=0,stockDetailId=null,battleDevelopmentReturn=null;
let pairSelection=[];
let rescueTargetId=null;
const pairTargeting=()=>attackMode&&attackKind==='ultimate'&&!!(Engine.skillInfo(state,selectedId).ultimate?.pairAllies||Engine.skillInfo(state,selectedId).ultimate?.pairEnemies);
let attackMode = false, attackKind = 'attack', ambushDestination=null, areaPreviewStamp=null, skillCenter=null;
const previewStamp=()=>JSON.stringify([selectedId,state.phase,state.totalActions,state.turn,state.units,state.hands,state.tacticalEffects]);
const areaPreview=()=>attackMode&&attackKind==='ultimate'&&!!Engine.skillInfo(state,selectedId).ultimate?.area;
const centerTargeting=()=>attackMode&&attackKind==='ultimate'&&!!Engine.skillInfo(state,selectedId).ultimate?.centerRange;
let saveWarningShown = false;
function saveState() {
  collection ||= Engine.createCollection();
  const saved = Storage.save(collection, state);if(saved&&Engine!==Sekasoko.Engine){bindRules096();toast('探索の結果を確定し、VER.104へ移行したよ。');}
  if (!saved && !saveWarningShown) {
    saveWarningShown = true;
    toast('自動保存できなかった。保存設定を確認してね。読めないデータは設定→データ管理の確認操作から初期化できるよ。');
  }
  return saved;
}
// A presentation preference, separate from collection / expedition saves.
const landscapePortraitKey='sekasoko-piece.ui.landscape-portrait-mode.v1';
let landscapePortraitMode='art';
try{const value=localStorage.getItem(landscapePortraitKey);if(['art','face'].includes(value))landscapePortraitMode=value;}catch{}
function toggleStatusPortrait(event){
  if(portraitView||!selected())return;
  event?.preventDefault();event?.stopPropagation();landscapePortraitMode=landscapePortraitMode==='art'?'face':'art';
  try{localStorage.setItem(landscapePortraitKey,landscapePortraitMode);}catch{toast('画像表示の設定は今回の起動中だけ適用するよ。');}
  paintInspector();
}
const unitElements = new Map();
const orientationMedia = matchMedia('(orientation: portrait)');
let portraitView = orientationMedia.matches, projectionRevision = 0, presentationContext = null;
const activeAnimations = new Set();
let supportEye095=null;
// Pure display projection; battle coordinates always remain 7 × 5.
const Display = Object.freeze({
  toDisplay: ({x,y}, portrait=false) => portrait ? {col:y,row:6-x} : {col:x,row:y},
  fromDisplay: ({col,row}, portrait=false) => portrait ? {x:6-row,y:col} : {x:col,y:row},
  dimensions: (portrait=false) => portrait ? {cols:5,rows:7} : {cols:7,rows:5}
});
Object.defineProperty(globalThis.Sekasoko,'display',{value:Display,enumerable:true});
const viewportSignature = () => {
  const vv=window.visualViewport,root=document.documentElement;
  return [orientationMedia.matches,innerWidth,innerHeight,root.clientWidth,root.clientHeight,
    vv?.width,vv?.height,vv?.offsetLeft,vv?.offsetTop,vv?.pageLeft,vv?.pageTop,vv?.scale,scrollX,scrollY].join(':');
};
let lastViewportSignature = viewportSignature();
function displayPosition(point, anchorX=0, anchorY=0) {
  const {col,row}=Display.toDisplay(point,portraitView), {cols,rows}=Display.dimensions(portraitView);
  return {left:`${(col+anchorX)/cols*100}%`,top:`${(row+anchorY)/rows*100}%`};
}
function displayLabel(point) {
  const {col,row}=Display.toDisplay(point,portraitView);
  return `${col+1}列 ${row+1}行`;
}
function placeUnit(el, point) {
  const {col,row}=Display.toDisplay(point,portraitView);
  Object.assign(el.style,displayPosition(point));
  el.dataset.col=col;el.dataset.row=row;el.dataset.x=point.x;el.dataset.y=point.y;
}
function paintProjection() {
  const {cols,rows}=Display.dimensions(portraitView);
  board.style.setProperty('--columns',cols);board.style.setProperty('--rows',rows);
  board.dataset.orientation=portraitView?'portrait':'landscape';
  board.setAttribute('aria-label',`${cols}列 ${rows}行の戦闘盤面`);
  const ordered=[...cells.children];
  for(const cell of ordered) {
    const point={x:+cell.dataset.x,y:+cell.dataset.y}, {col,row}=Display.toDisplay(point,portraitView);
    cell.dataset.col=col;cell.dataset.row=row;cell.dataset.camp=point.x<3?'player':point.x>3?'enemy':'neutral';
    cell.style.gridColumn=col+1;cell.style.gridRow=row+1;
    cell.classList.toggle('edge-east',col===cols-1);cell.classList.toggle('edge-south',row===rows-1);
    cell.classList.toggle('is-dark',(col+row)%2===1);
    cell.innerHTML=row===0?`<span class="coord" aria-hidden="true">${col+1}</span>`:'';
  }
  ordered.sort((a,b)=>(+a.dataset.row*cols + +a.dataset.col)-(+b.dataset.row*cols + +b.dataset.col));
  cells.append(...ordered);
}
// Presentation dimensions are independent of board rules and selected-piece content.
const BOARD_VIEW=Object.freeze({
  portrait:Object.freeze({tray:52,outerX:18,outerY:16,status:120})
});
// Deterministic 040.1 portrait-battle reference, even on the first landscape load.
// Neutral portrait safe areas; actual safe areas constrain the final common scale below.
function portraitReference() {
  const short=Math.min(innerWidth,innerHeight),long=Math.max(innerWidth,innerHeight),v=BOARD_VIEW.portrait;
  const top=short<=370?6:8; // Reference only: HUD correction remains portrait-only.
  const width=short-8,height=long-top-6;
  const b=Math.max(20,Math.min(width-2*v.outerX-14,(height-v.status-4-2*v.outerY-2*v.tray-14)*50/63));
  return {board:b,outerWidth:b+14+2*v.outerX,outerHeight:b*63/50+14+2*v.tray+2*v.outerY};
}
let landscapeGeometry=null;
let fittingBattle0903=false,battleHeadOffset0903=0;
function fitBattleLayout() {
 if(fittingBattle0903)return;fittingBattle0903=true;
 const root=document.querySelector('.battle-layout'),app=$('app'),hud=$('hud');
 try{
  // Take an OFF baseline for this phase/selection, never the previous corrected frame.
  app.style.removeProperty('padding-top');root.style.removeProperty('height');hud.style.removeProperty('margin-bottom');
  if(hudCorrection.phonePortrait()||root.dataset.hudReclaimed!==undefined)root.style.setProperty('--hud-surface-shift','0px');battleHeadOffset0903=0;
  fitBattleGeometry0903();paintRoyalFrame();
  if(!hudCorrection.phonePortrait()){delete root.dataset.hudReclaimed;return;}
  const d=hudCorrection.diagnostics(),need=d.requested,limit=d.bottom-d.safe,off=root.getBoundingClientRect(),pad=parseFloat(getComputedStyle(app).paddingTop)||0;
  const hr=hud.getBoundingClientRect(),face=$('statusImageFrame').getBoundingClientRect(),head=$('inspector').querySelector('.panel-head').getBoundingClientRect(),scroll=$('inspectorScroll').getBoundingClientRect(),stats=$('inspectorBody').querySelector('.stats')?.getBoundingClientRect();
  const offBottom=battleForegroundBottom0903(),slack=Math.max(0,limit-offBottom);
  // Reuse the HUD's flow row before consuming bottom slack. The gold frame, Face,
  // cells and trays retain their OFF dimensions; only existing inner text space is used.
  const row=hr.height+(parseFloat(getComputedStyle($('commandRegion')).rowGap)||0);
  const textSlack=stats?Math.max(0,scroll.bottom-stats.bottom):Math.max(0,scroll.height-44);
  const capacity=Math.max(0,Math.min(row,face.top-hr.bottom-2,head.top-hr.bottom-2+textSlack));
  const band=Math.min(need,Math.floor(capacity+.001)),actual=Math.min(need,band+Math.floor(slack+.001));
  app.style.paddingTop=(pad+actual)+'px';root.style.height=(off.height-band)+'px';hud.style.marginBottom=-band+'px';
  battleHeadOffset0903=Math.max(0,hr.bottom+band+2-head.top);
  fitBattleGeometry0903(off.height,band);paintRoyalFrame();
  Object.assign(root.dataset,{hudShift:String(actual),hudRequested:String(need),hudShortage:String(need-actual),hudOffBottom:String(offBottom),hudViewportBottom:String(d.bottom),hudSafeBottom:String(d.safe),hudReclaimed:String(band),hudLimitReason:actual<need?'fixed-dimensions-and-safe-bottom':'requested'});
  placeCaptureNotice();
 }finally{fittingBattle0903=false;}
}
function battleForegroundBottom0903(){
 const nodes=['hud','inspector','enemyTray','playerTray','portraitControlsSlot','menuBtn'].map($).filter(Boolean);
 const bottoms=nodes.filter(el=>hudCorrection.visible(el)&&(el.id!=='portraitControlsSlot'||[...el.children].some(hudCorrection.visible))).map(el=>el.getBoundingClientRect().bottom);
 const frame=boardFrameVisibleRect();if(frame)bottoms.push(frame.bottom);return Math.max(...bottoms);
}
function fitBattleGeometry0903(baselineHeight=null,reclaimed=0) {
  const root=document.querySelector('.battle-layout'),rect=root.getBoundingClientRect(),w=rect.width,h=baselineHeight??rect.height;
  const portrait=orientationMedia.matches,view=BOARD_VIEW.portrait,frame=14,gap=4,controls=['player','enemy'].includes(state.phase)?0:52;
  let bw,bh,aw,ah,arenaW,arenaH,scale=1,tray=view.tray;
  const reference=portraitReference();
  if(portrait){bh=Math.max(20,Math.min((w-2*view.outerX-frame)*63/50,h-view.status-controls-(controls?2:1)*gap-2*view.outerY-2*view.tray-frame));bw=bh*50/63;aw=bw+frame;ah=bh+frame+2*view.tray;arenaW=w;arenaH=ah+2*view.outerY;}
  else{
    scale=Math.max(0,Math.min(w/reference.outerHeight,h/reference.outerWidth));
    bw=reference.board*63/50*scale;bh=reference.board*scale;tray=view.tray*scale;
    aw=(reference.board*63/50+frame+2*view.tray)*scale;ah=(reference.board+frame)*scale;
    arenaW=reference.outerHeight*scale;arenaH=h;
  }
  landscapeGeometry=portrait?null:{...reference,scale};
  Object.assign($('boardAssembly').dataset,{referenceBoard:String(reference.board),geometryScale:String(scale),referenceOuterWidth:String(reference.outerWidth),referenceOuterHeight:String(reference.outerHeight)});
  // No status-width reservation: a cramped residual uses the existing tray + modal/menu access.
  const compact=!portrait&&w-arenaW-gap<80,compactChanged=document.body.classList.contains('compact-landscape')!==compact;
  document.body.classList.toggle('compact-landscape',compact);
  if($('hud').parentElement!==(compact?$('compactHud'):$('commandRegion'))){
    (compact?$('compactHud'):$('commandRegion')).prepend($('hud'));
    (compact?$('compactHud'):$('inspector').querySelector('.status-tools')).append($('statusDevelopment'));
  }
  const vars={'--assembly-width':aw+'px','--assembly-height':ah+'px','--arena-width':arenaW+'px','--arena-height':arenaH+'px','--tray-size':tray+'px','--rotated-wrap-inset':7*scale+'px','--rotated-tray-inset':3*scale+'px','--status-min':(portrait?Math.max(0,view.status-reclaimed):0)+'px','--landscape-info-height':Math.max(62,Math.min(94,h*.21))+'px','--command-left':(rect.left+(portrait||compact?0:arenaW+gap))+'px','--command-width':(portrait||compact?w:Math.max(0,w-arenaW-gap))+'px','--command-offset-bottom':Math.max(0,innerHeight-rect.bottom)+'px'};
  for(const [key,value]of Object.entries(vars))document.documentElement.style.setProperty(key,value);
  if(compactChanged)syncPrimaryControls();
}
for(const role of ['floor','emblem','tray'])if(BOARD_SKIN[role]){document.documentElement.style.setProperty('--skin-'+role,`url("${BOARD_SKIN[role]}")`);document.documentElement.dataset['skin'+role[0].toUpperCase()+role.slice(1)]='on';}
// One approved v2 outer ring for the entire assembly; interiors and two dividers are independent.
const decorationLayer=document.createElement('div');decorationLayer.className='board-decoration-layer';decorationLayer.setAttribute('aria-hidden','true');$('boardAssembly').prepend(decorationLayer);
let royalFrameSignature='';
function paintRoyalFrame(){
  const assembly=$('boardAssembly'),r=assembly.getBoundingClientRect(),b=document.querySelector('.board-wrap').getBoundingClientRect(),portrait=orientationMedia.matches;
  if(!r.width||!r.height)return;
  const signature=[portrait,r.width,r.height,b.x-r.x,b.y-r.y,b.width,b.height,landscapeGeometry?.scale].join(':');if(signature===royalFrameSignature){fitStatusFrame();return;}royalFrameSignature=signature;
  const view=BOARD_VIEW.portrait,skin=BOARD_SKIN.frame;
  // Reserve existing bleed, never resize cells to match the reference artwork's aspect ratio.
  const scale=Math.min(view.outerX/76,view.outerY/52)*(portrait?1:landscapeGeometry.scale),side=76*scale,end=52*scale;
  const width=(portrait?r.width:r.height)+2*side,height=(portrait?r.height:r.width)+2*end,cw=260*scale,ch=350*scale;
  const image=(role,x,y,w,h)=>`<image data-skin-part="${role}" href="${skin[role]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
  const corner=(role,x,y)=>image(role,x,y,cw,ch);
  const edgeHeight=height-2*ch,center=264*scale,cap=(edgeHeight-center)/2;
  const sideEdge=(role,x)=>[0,1,2].map(i=>`<svg x="${x}" y="${ch+(i===0?0:i===1?cap:cap+center)}" width="${side}" height="${i===1?center:cap}" viewBox="0 ${i===0?0:i===1?260:524} 76 ${i===1?264:260}" preserveAspectRatio="none" overflow="hidden">${image(role,0,0,76,784)}</svg>`).join('');
  // Opaque source interior fragments are covered by the live Floor/Tray layers. Only corner jewels overhang into tray margins.
  const jewel=145*scale,innerWidth=width-2*side,innerHeight=height-2*end;
  const mask=`<defs><mask id="royal-v2-ring" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}"><rect width="${width}" height="${height}" fill="white"/><rect x="${side}" y="${end}" width="${innerWidth}" height="${innerHeight}" fill="black"/>${[[0,0],[width-jewel,0],[0,height-jewel],[width-jewel,height-jewel]].map(([x,y])=>`<rect x="${x}" y="${y}" width="${jewel}" height="${jewel}" fill="white"/>`).join('')}</mask></defs>`;
  const parts=corner('cornerTL',0,0)+corner('cornerTR',width-cw,0)+corner('cornerBL',0,height-ch)+corner('cornerBR',width-cw,height-ch)+image('edgeTop',cw,0,width-2*cw,end)+image('edgeBottom',cw,height-end,width-2*cw,end)+sideEdge('edgeLeft',0)+sideEdge('edgeRight',width-side);
  const outerWidth=portrait?width:height,outerHeight=portrait?height:width,transform=portrait?'':`translate(0 ${width}) rotate(-90)`;
  const thickness=19*scale,divider=(which,x,y,length)=>`<svg class="royal-divider ${which}" style="left:${x}px;top:${y}px;width:${portrait?length:thickness}px;height:${portrait?thickness:length}px" viewBox="0 0 ${portrait?length:thickness} ${portrait?thickness:length}"><g transform="${portrait?(which==='second'?`translate(0 ${thickness}) scale(1 -1)`:''):(which==='second'?`translate(${thickness} 0) scale(-1 1) `:'')+`translate(0 ${length}) rotate(-90)`}">${image('divider',0,0,length,thickness)}</g></svg>`;
  const bx=b.left-r.left,by=b.top-r.top,boardRect=board.getBoundingClientRect(),gx=(b.width-boardRect.width)/4,gy=(b.height-boardRect.height)/4;
  decorationLayer.innerHTML=`<svg class="royal-outer-frame" style="left:${-(portrait?side:end)}px;top:${-(portrait?end:side)}px;width:${outerWidth}px;height:${outerHeight}px" viewBox="0 0 ${outerWidth} ${outerHeight}">${mask}<g transform="${transform}"><g mask="url(#royal-v2-ring)">${parts}</g></g></svg>`+
    (portrait?divider('first',0,by+gy-thickness/2,r.width)+divider('second',0,by+b.height-gy-thickness/2,r.width):divider('first',bx+gx-thickness/2,0,r.height)+divider('second',bx+b.width-gx-thickness/2,0,r.height));
  fitStatusFrame();
}
// Painted extrema of the approved v2 corner/edge alpha, before rotation, in source pixels.
// The board's canvas includes transparent margins; use the masked ring's visible bounds.
function boardFrameVisibleRect(){
  const r=decorationLayer.querySelector('.royal-outer-frame')?.getBoundingClientRect();if(!r)return null;
  const portrait=orientationMedia.matches,q=18/76*(portrait?1:(landscapeGeometry?.scale??1));
  return portrait?{left:r.left+13*q,right:r.right-11*q,top:r.top,bottom:r.bottom-14*q}:
    {left:r.left,right:r.right-14*q,top:r.top+11*q,bottom:r.bottom-13*q};
}
function statusGoldSVG(w,h,id){
  const q=Math.max(0,Math.min(.16,w/800,h/1000)),W=w+24*q,H=h+14*q,side=76*q,end=52*q,cw=260*q,ch=350*q,skin=BOARD_SKIN.frame;
  const img=(role,x,y,width,height)=>`<image data-ui-material="${role}" href="${skin[role]}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none"/>`;
  const center=264*q,cap=(H-2*ch-center)/2;
  const edge=(role,x)=>[0,1,2].map(i=>`<svg x="${x}" y="${ch+(i===0?0:i===1?cap:cap+center)}" width="${side}" height="${i===1?center:cap}" viewBox="0 ${i===0?0:i===1?260:524} 76 ${i===1?264:260}" preserveAspectRatio="none" overflow="hidden">${img(role,0,0,76,784)}</svg>`).join('');
  const jewel=145*q,mask=`<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="white"/><rect x="${side}" y="${end}" width="${W-2*side}" height="${H-2*end}" fill="black"/>${[[0,0],[W-jewel,0],[0,H-jewel],[W-jewel,H-jewel]].map(([x,y])=>`<rect x="${x}" y="${y}" width="${jewel}" height="${jewel}" fill="white"/>`).join('')}</mask></defs>`;
  return `<svg class="ui-gold-frame" viewBox="${13*q} 0 ${w} ${h}" aria-hidden="true">${mask}<g mask="url(#${id})">${img('cornerTL',0,0,cw,ch)+img('cornerTR',W-cw,0,cw,ch)+img('cornerBL',0,H-ch,cw,ch)+img('cornerBR',W-cw,H-ch,cw,ch)+img('edgeTop',cw,0,W-2*cw,end)+img('edgeBottom',cw,H-end,W-2*cw,end)+edge('edgeLeft',0)+edge('edgeRight',W-side)}</g></svg>`;
}
function dividerFrame(w,h){
  const t=2.5,src=BOARD_SKIN.frame.divider,im=(x,y,width,height,transform='')=>`<image data-ui-material="divider" href="${src}" x="${x}" y="${y}" width="${width}" height="${height}" transform="${transform}" preserveAspectRatio="none"/>`;
  return `<svg class="ui-divider-frame" viewBox="0 0 ${w} ${h}" aria-hidden="true">${im(0,0,w,t)+im(0,h-t,w,t)+im(0,-t,h,t,'translate('+t+' 0) rotate(90)')+im(0,0,h,t,'translate('+w+' 0) rotate(90)')}</svg>`;
}
function paintUiFrame(el,w,h,kind){
  const signature=[w,h,kind].join(':');if(el.dataset.frameSignature===signature)return;el.dataset.frameSignature=signature;
  el.innerHTML=kind==='gold'?statusGoldSVG(w,h,'status-gold-mask'):dividerFrame(w,h);
}

function fitMajorStats0891(){
 const el=$('inspectorBody').querySelector('.stats');if(!el)return;
 if(!orientationMedia.matches){el.style.removeProperty('--major-stat-size');return;}
 el.style.setProperty('--major-stat-size','11px');
 const available=el.clientWidth;if(!available)return;
 for(let i=0;i<8&&el.scrollWidth>available;i++){const size=parseFloat(getComputedStyle(el).fontSize);el.style.setProperty('--major-stat-size',Math.max(1,size*available/el.scrollWidth-.05)+'px');}
}
function applyHudShift0891(){
 if(fittingBattle0903)return;
 if(hudCorrection.phonePortrait()){fitBattleLayout();return;}
 const root=document.querySelector('.battle-layout'),html=document.documentElement;
 hudCorrection.register(root,()=>{
  const nodes=['hud','inspector','enemyTray','playerTray','portraitControlsSlot','menuBtn'].map($).filter(Boolean);
  const bottoms=nodes.filter(el=>hudCorrection.visible(el)&&(el.id!=='portraitControlsSlot'||[...el.children].some(hudCorrection.visible))).map(el=>el.getBoundingClientRect().bottom);
  const frame=boardFrameVisibleRect();if(frame)bottoms.push(frame.bottom);
  return Math.max(...bottoms);
 },()=>{const r=root.getBoundingClientRect();html.style.setProperty('--command-offset-bottom',Math.max(0,innerHeight-r.bottom)+'px');placeCaptureNotice();});
 hudCorrection.update();
}

function fitStatusFrame(){
  const visible=boardFrameVisibleRect();if(!visible)return;
  const portrait=orientationMedia.matches,compact=document.body.classList.contains('compact-landscape'),root=document.querySelector('.battle-layout'),region=$('commandRegion'),inspector=$('inspector'),frame=$('statusFrame'),slot=$('portraitControlsSlot');
  if(compact){if(slot.parentElement!==root)root.append(slot);return;}
  const r=root.getBoundingClientRect(),parent=portrait?inspector:region;
  if(frame.parentElement!==parent)parent.prepend(frame);
  if(portrait){
    if(slot.parentElement!==root)root.append(slot);
    region.style.cssText='';inspector.style.width=(visible.right-visible.left)+'px';
    inspector.style.marginLeft=(visible.left-region.getBoundingClientRect().left)+'px';
  }else{
    if(slot.parentElement!==region)region.append(slot);
    inspector.style.width='';inspector.style.marginLeft='';
    const w=Math.max(0,r.width-parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--arena-width'))-4),h=visible.bottom-visible.top,pad=Math.max(6,65*Math.min(.16,w/800,h/1000)+2);
    Object.assign(region.style,{left:(r.width-w)+'px',top:(visible.top-r.top)+'px',width:w+'px',height:h+'px',padding:pad+'px'});
    for(const [key,value]of Object.entries({'--command-left':region.getBoundingClientRect().left+pad+'px','--command-width':Math.max(0,w-2*pad)+'px','--command-offset-bottom':Math.max(0,innerHeight-visible.bottom+pad)+'px'}))document.documentElement.style.setProperty(key,value);
  }
  const target=parent.getBoundingClientRect();paintUiFrame(frame,target.width,target.height,'gold');
  const b=inspector.getBoundingClientRect(),q=Math.min(.16,b.width/800,b.height/1000),pad=portrait?Math.max(6,65*q+2):0;
  const image=$('statusImageFrame'),info=$('statusInfoFrame');let x,y,w,h,ix,iy,iw,ih;
  if(portrait){w=h=Math.max(0,Math.min(b.height-2*pad,(b.width-2*pad-8)*.46));x=pad;y=(b.height-h)/2;ix=x+w+8;iy=pad+24+battleHeadOffset0903;iw=Math.max(0,b.width-ix-pad);ih=Math.max(0,b.height-iy-pad);}
  else{const infoH=Math.min(Math.max(70,b.height*.34),148,b.height*.55);x=y=0;w=b.width;h=Math.max(0,b.height-infoH-6);ix=0;iy=h+6;iw=b.width;ih=infoH;}
  Object.assign(image.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  Object.assign(info.style,{left:ix+'px',top:iy+'px',width:iw+'px',height:ih+'px'});
  Object.assign($('inspectorScroll').style,{left:ix+'px',top:iy+'px',width:iw+'px',height:ih+'px'});
  inspector.style.setProperty('--status-head-left',(portrait?ix:0)+'px');inspector.style.setProperty('--status-head-top',(portrait?pad+battleHeadOffset0903:iy+2)+'px');
  // Inner ornaments removed; the independent outer gold perimeter stays unchanged.
  fitNormalPortrait();fitMajorStats0891();applyHudShift0891();
}
new ResizeObserver(fitStatusFrame).observe($('inspector'));
new ResizeObserver(paintRoyalFrame).observe($('boardAssembly'));
// Keep safe-area size changes synchronous; defer viewport event bursts only.
new ResizeObserver(fitBattleLayout).observe(document.querySelector('.battle-layout'));
function refreshPresentation(forceLayout=false) {
  if(homeVisible)fitHome();
  const signature=viewportSignature();
  // A settled viewport can have the same dimensions but newer safe-area/layout geometry.
  if(signature===lastViewportSignature) {
    if(forceLayout){fitBattleLayout();paintRoyalFrame();}
    return;
  }
  lastViewportSignature=signature;portraitView=orientationMedia.matches;projectionRevision++;clearSupportEye095();
  activeSkillFinish?.();
  // Engine.act has already committed. Reconcile only presentation, never actions or AI.
  if(presentationContext)presentationContext.skipVisual=true;
  for(const animation of activeAnimations)animation.cancel();
  pieceLayer.querySelectorAll('.floating-damage,.passive-cue').forEach(el=>el.remove());
  // Reparent controls before measuring their fixed-position layout.
  syncPrimaryControls();fitBattleLayout();paintRoyalFrame();paintProjection();paintUnits();paintHands();paintInspector();paintHighlights();fitShowcaseFigures();fitShowcaseGallery();
}
let viewportFrame=0,viewportSettleTimer=0,forceViewportLayout=false,viewportRotationPending=false;
function queueViewportRefresh(forceLayout=false,settle=true) {
  forceViewportLayout ||= forceLayout;
  if(!viewportFrame)viewportFrame=requestAnimationFrame(()=>{
    viewportFrame=0;const force=forceViewportLayout;forceViewportLayout=false;
    refreshPresentation(force);
  });
  if(!settle)return;
  clearTimeout(viewportSettleTimer);
  viewportSettleTimer=setTimeout(()=>{
    viewportSettleTimer=0;
    const focused=document.activeElement,vv=window.visualViewport;
    const editing=focused?.matches('input,textarea,select')||focused?.isContentEditable;
    // The page itself is non-scrolling. Only correct an observed document scroll
    // after standalone rotation; keep dialog/tray scroll and keyboard/pinch intact.
    if(viewportRotationPending&&hudCorrection.iosHome()
      &&!editing&&Math.abs((vv?.scale||1)-1)<.001&&(scrollX!==0||scrollY!==0)) {
      window.scrollTo(0,0);
    }
    viewportRotationPending=false;
    queueViewportRefresh(true,false);
  },180);
}
const onViewportChange=()=>queueViewportRefresh();
const onOrientationChange=()=>{viewportRotationPending=true;queueViewportRefresh(true);};
window.addEventListener('resize',onViewportChange);
window.addEventListener('orientationchange',onOrientationChange);
orientationMedia.addEventListener('change',onOrientationChange);
window.visualViewport?.addEventListener('resize',onViewportChange);
window.visualViewport?.addEventListener('scroll',onViewportChange);
window.addEventListener('scroll',()=>queueViewportRefresh(false,false),{passive:true});
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const find = id => state.units.find(u => u.id === id);
const hands = side => state.hands?.[side] || [];
const findHand = id => [...hands('player'),...hands('enemy')].find(u=>u.id===id);
const selectedHand = () => findHand(selectedHandId);
const selected = () => find(selectedId) || selectedHand();
const deploySquares = () => selectedHandId ? Engine.deploymentSquares(state,selectedHandId) : [];
function placeCaptureNotice(){const el=$('toast');if(!el.classList.contains('capture-notice'))return;const box=$('statusImageFrame').getBoundingClientRect();if(!selected()&&box.width>0&&box.height>48){const width=Math.min(innerHeight>=innerWidth?178:245,box.width-12);Object.assign(el.style,{left:`${box.right-width-6}px`,top:`${box.bottom-58}px`,right:'auto',bottom:'auto',width:`${width}px`,transform:'none'});}else for(const key of ['left','top','right','bottom','width','transform'])el.style[key]='';}
function toast(message, rank = '',capture=null) {
  $('toast').dataset.rank=rank;
  const el=$('toast');el.classList.toggle('capture-notice',!!capture);for(const key of ['left','top','right','bottom','width','transform'])el.style[key]='';
  el.innerHTML=capture?`<span class="capture-face">${handFaceHTML(capture.unitType)}</span><span class="capture-copy"><b class="capture-name" title="${Icon.escape(MASTER[capture.unitType].name)}">${Icon.escape(MASTER[capture.unitType].name)}</b><span>${Icon.escape(message.replace(MASTER[capture.unitType].name,'').trim())}</span></span>`:Icon.text(message);el.classList.add('show');requestAnimationFrame(placeCaptureNotice);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2300);
}
function closeFlyouts() {
  for (const name of ['menu','log']) {
    $(name+'Panel').hidden=true;
    $(name+'Btn').setAttribute('aria-expanded','false');
  }
}
function toggleFlyout(name) {
  if(!overlay.hidden)return;
  const opening=$(name+'Panel').hidden;
  closeFlyouts();
  if(opening) {
    if(name==='menu'){$('menuSummary').textContent=`世界深度 ${state.floor}F · Rank.${state.player.rank} · 所有 ${state.roster.length+1}体 · ${Storage.readFailed()?'元データ保護中':saveWarningShown?'保存設定を確認':'自動保存'}`;$('manageBtn').disabled=busy||!Engine.developmentAvailable(state);}
    $(name+'Panel').hidden=false;
    $(name+'Btn').setAttribute('aria-expanded','true');
    $(name==='menu'?'closeMenuBtn':'closeLogBtn').focus();
  }
}
function parkSettingsControls(){for(const id of ["settingsControls","dataControls"]){const node=$(id);if(node)$("settingsDepot").append(node);}}
function openModal(mode, html) {
  stopSummon080();stopShop081();modal.classList.remove('wd-reward-modal','library-modal','commerce-modal');
  parkSettingsControls();
  stopFloorTimer();
  if(!['training','awakening','awakeningConfirm'].includes(mode))battleDevelopmentReturn=null;
  rememberShowcasePosition();showcaseView.cancelPress?.();
  if (overlay.hidden) {
    const source=document.activeElement;
    returnFocus=source?.closest('#menuPanel')?$('menuBtn'):source?.closest('#logPanel')?$('menuBtn'):source;
  }
  showcaseResizeObserver.disconnect();restoreFormationActions();
  closeFlyouts();
  clearTimeout(toastTimer);$('toast').classList.remove('show');
  modal.classList.toggle('management-modal',['training','awakening','awakeningConfirm','settings','dataManagement','backupPreview','clearSave','showcaseActions'].includes(mode));
  modal.classList.toggle('development090',['development','awakening','awakeningConfirm'].includes(mode));modal.classList.toggle('formation-list090',false);modalMode = mode;modal.classList.toggle('starter-modal',mode==='initialChoice');modal.classList.toggle('training-modal',mode==='training');modal.classList.toggle('showcase-modal',['formation','collection','catalog','ownedPiece','catalogPiece'].includes(mode));modal.classList.toggle('showcase-detail',['ownedPiece','catalogPiece'].includes(mode)); modal.classList.toggle('formation-modal', mode === 'formation'); modal.classList.toggle('piece-modal',['piece','ownedPiece','initialDetails'].includes(mode)); modal.classList.toggle('collection-modal',['collection','rankFusion'].includes(mode));modal.classList.toggle('acquisition-modal',['acquisition','acquisitionAbandon'].includes(mode)); modal.innerHTML = html; overlay.hidden = false;
  document.body.style.overflow = 'hidden'; syncPrimaryControls();paintTrayCommands();modal.focus();
}
function closeModal() {
  if(modalMode.startsWith('shop')){closeShop081();return;}
  if(modalMode.startsWith('summon')){closeSummon080();return;}
  if(modalMode.startsWith('library')){backLibrary079();return;}
  if(homeModalReturn&&homeVisible&&!Storage.readFailed()){showcaseResizeObserver.disconnect();restoreFormationActions();parkSettingsControls();overlay.hidden=true;modalMode='';document.body.style.overflow='';homeModalReturn=false;fitHome();queueViewportRefresh(true);syncHomeGuide();return;}

  if(Engine.initialChoicePending(state)&&['initialChoice','loadError'].includes(modalMode))return;
  if(Engine.initialChoicePending(state)&&modalMode==='initialDetails'){showInitialChoice();return;}
  if(state.phase==='victory'&&state.floorFlow?.stage==='management'){showFloorResult();return;}
  stopFloorTimer();
  showcaseResizeObserver.disconnect();restoreFormationActions();
  parkSettingsControls();
  overlay.hidden = true; modalMode = ''; document.body.style.overflow = '';
  syncPrimaryControls();paintTrayCommands();
  if (returnFocus && returnFocus.isConnected) returnFocus.focus();
}
function phaseLabel() {
  if (busy) return '行動中…';
  return {preparation:'出撃準備',placement:'配置中',player:'味方ターン',enemy:'敵ターン',victory:'階層クリア',defeat:'王が倒れた',clear:`${state.floor}F 踏破！`,returned:'帰還'}[state.phase];
}
for (let y=0;y<5;y++) for (let x=0;x<7;x++) {
  const cell = document.createElement('button');
  cell.className = 'cell'; cell.dataset.x = x; cell.dataset.y = y;
  cell.addEventListener('click', () => {
    const point=Display.fromDisplay({col:+cell.dataset.col,row:+cell.dataset.row},portraitView);
    cellTap(point.x,point.y);
  });
  cells.appendChild(cell);
}
function currentTargets(u) {
  if(ambushDestination)return Engine.ambushTargets(state,u.id,ambushDestination.x,ambushDestination.y);
  return centerTargeting()?(skillCenter?Engine.skillTargets(state,u.id,attackKind,skillCenter):[]):attackMode&&attackKind==='ultimate'?Engine.skillTargets(state,u.id,attackKind):Engine.targets(state,u.id);
}
// Shared explanatory diagram; it never reads or changes battle targeting.
function skillRangeHTML(skill){
  if(skill?.column088)return '<p>縦表示の横1列・論理x固定の5マス。空列も選択可。水域化し味方の毒・出血・魅了のみ解除。</p>';
  if(skill?.waterCross088&&!Sekasoko.legacy095)return '<p>中心と上下左右の敵が対象。味方は巻き込まない。</p>';
  if(skill?.waterCross088)return '<p>敵単体を中心とする十字5マス。発動前の水域は所有側を問わず300%、通常マスは150%。対象をタップすると確認。</p>';
  if(skill?.waterRescue088)return '<p>味方→自軍水域の空きマス。距離不問、足止めや前借りの解除・自力移動特性の起動なし。</p>';
  if(skill?.column087)return '<p>論理盤面の縦1列。敵のいる列のマスを選び、もう一度必殺で確定。</p>';
  if(skill?.gaugeSwap087)return '<p>距離3以内の味方→敵の順に選択し、通常ゲージを同時交換。保管ゲージは維持。</p>';
  if(skill?.id!=='petalStorm')return '';
  const cells=Array.from({length:25},(_,i)=>{const x=i%5-2,y=Math.floor(i/5)-2,kind=x===0&&y===0?'origin':Math.abs(x)===Math.abs(y)?'attack':'empty';return `<span data-range-cell="${kind}">${kind==='origin'?'自':kind==='attack'?'×':'·'}</span>`;}).join('');
  return `<figure class="skill-range-diagram"><div class="skill-range-grid" role="img" aria-label="花吹雪の最大攻撃範囲。中央が自身。斜め4方向の1・2マス目、計8マスが攻撃範囲。"><div class="skill-range-cells" aria-hidden="true">${cells}</div></div><figcaption><span class="skill-range-legend"><span><b data-range-cell="origin">自</b> 自身</span><span><b data-range-cell="attack">×</b> 攻撃範囲</span></span><small>最大範囲（盤端による欠けを除く）</small></figcaption></figure>`;
}
function skillsHTML(u,withRole=true) {
  if(!u)return '';const info=Engine.skillInfo(state,u.id).ultimate||SKILLS[SKILL_LOADOUTS[characterKey(u)]?.ultimate];
  const royal=u.type==='king'&&!u.kingType077?`<div class="skill-description"><b>神族王の必殺</b>${(u.side==='enemy'?['devilsWhisper','luciferDescent','catastrophe']:['revelation','valkyrieDescent','ragnarok']).map(id=>`<p><b>${SKILLS[id].name}</b>：${SKILLS[id].description}</p>`).join('')}</div>`:'';
  const role=roleKey098(u);
  return info?(role&&withRole?roleHTML098(u,'detail'):'')+royal+`<div class="skill-description"><b>${info.name}</b><p>${info.description}<br>必殺ゲージ ${Engine.gauge(u)}/5 · ${info.reason||(selectedHand()?'再出撃後に発動判定':'条件を満たすと発動可能')}</p>${skillRangeHTML(info)}</div>`:'<p>必殺技：未設定</p>';
}
function configureSkillButton(button,kind,info,canUse) {
  button.firstChild.textContent=info?.name||'未設定';button.disabled=!canUse||!info?.usable;
  button.querySelector('small').textContent=info?info.reason||'ゲージ5で発動':'未設定';
  button.title=info?.description||'技は未設定';
}
function paintPieceCommands() {
  pieceLayer.querySelectorAll('.unit-commands').forEach(el=>el.remove());
  for(const u of state.units){const el=unitElements.get(u.id);if(!el)continue;
    const info=Engine.skillInfo(state,u.id).ultimate,hasUltimate=!!info;
    let meter=el.querySelector('.ultimate-meter');
    if(hasUltimate&&!meter){meter=document.createElement('span');meter.className='ultimate-meter';meter.setAttribute('aria-hidden','true');meter.innerHTML='<i></i>'.repeat(5);el.querySelector('.token').append(meter);}
    if(meter){meter.hidden=!hasUltimate;meter.classList.toggle('max',Engine.gauge(u)===5);[...meter.children].forEach((part,i)=>part.classList.toggle('filled',i<Engine.gauge(u)));}

    el.classList.toggle('ultimate-ready',!!info?.usable);el.dataset.gauge=Engine.gauge(u);
  }
  const u=selected();if(!u||itemPane089||selectedHand()||u.side!=='player'||state.phase!=='player'||busy||!overlay.hidden)return;
  const info=Engine.skillInfo(state,u.id).ultimate;if(!info?.usable&&u.type!=='king')return;
  const group=document.createElement('div');group.className='unit-commands';group.dataset.commandUnitId=u.id;Object.assign(group.style,displayPosition(u));
  if(info?.usable||u.type==='king'){
    const button=document.createElement('button');button.id='pieceUltimateBtn';button.className='unit-command ultimate-command';button.textContent=rescueTargetId?'移動先':pairTargeting()?(pairSelection.length===2?'発動':`${pairSelection.length}/2`):areaPreview()||centerTargeting()&&skillCenter?'発動':centerTargeting()?((info.column087||info.column088)?'列':info.lineRange?'方向':'中心'):'必殺';button.setAttribute('aria-pressed',String(areaPreview()||centerTargeting()||pairTargeting()));button.setAttribute('aria-label',info?`${info.name}${(info.pairAllies||info.pairEnemies)?(pairSelection.length===2?'を発動確定':`の交換対象を2体選択・現在${pairSelection.length}体`):info.centerRange?(skillCenter?'を発動確定':info.lineRange?'の方向を選択':'の中心マスを選択'):info.area?(areaPreview()?'を発動確定':'の範囲を確認'):'を発動'}`:'必殺技未設定');button.disabled=!info?.usable;button.title=info?`${info.name} · ${info.reason||'発動可能'}`:'必殺技未設定';
    button.addEventListener('click',e=>{e.stopPropagation();startUltimate();});group.append(button);
  }
  pieceLayer.append(group);
}
function startUltimate() {
  const u=selected(),info=u&&Engine.skillInfo(state,u.id).ultimate;
  if(busy||!overlay.hidden||u?.side!=='player'||!info?.usable)return;
  if(info.handRecall){const targets=Engine.skillTargets(state,u.id);openModal('soulRecall',`<div class="eyebrow">霊魂の導き</div><h2 id="modalTitle">取り戻す手駒を選択</h2><div class="collection-grid">${targets.map(t=>`<button class="collection-card" data-recall-id="${t.id}">${faceHTML(t.type)} ${characterInfo(t).name}<small>個体 #${t.id}</small></button>`).join('')}</div><button id="cancelRecall">取消</button>`);$('cancelRecall').onclick=closeModal;modal.querySelectorAll('[data-recall-id]').forEach(b=>b.onclick=()=>{closeModal();doAction({type:'ultimate',unitId:u.id,targetId:b.dataset.recallId});});return;}
  if(info.pairAllies||info.pairEnemies){
    if(pairTargeting()&&pairSelection.length===2){doAction({type:'ultimate',unitId:u.id,targetIds:pairSelection.slice()});return;}
    if(!pairTargeting()){pairSelection=[];attackKind='ultimate';attackMode=true;ambushDestination=null;areaPreviewStamp=previewStamp();render();}else toast('光る交換対象を2体選んでね。');return;
  }
  if(info.centerRange){if(centerTargeting()&&skillCenter){doAction({type:'ultimate',unitId:u.id,...skillCenter});return;}attackKind='ultimate';attackMode=true;skillCenter=null;areaPreviewStamp=previewStamp();render();return;}
  if(info.area){
    if(!Engine.skillTargets(state,u.id).length)return;
    if(areaPreview()){areaPreviewStamp=null;doAction({type:'ultimate',unitId:u.id});return;}
    attackKind='ultimate';attackMode=true;areaPreviewStamp=previewStamp();render();return;
  }
  if(!info.range){doAction({type:'ultimate',unitId:u.id});return;}
  if(!Engine.skillTargets(state,u.id).length)return;
  attackKind='ultimate';attackMode=true;render();
}
function paintHighlights() {
  paintPieceCommands();requestAnimationFrame(placeCaptureNotice);
  const u = selected();
  const inHand=!!selectedHand();
  const canAct = u && !itemChoice089 && !inHand && u.side === 'player' && state.phase === 'player' && !busy;
  const placing=state.phase==='placement';
  const moves = placing&&u?.side==='player'?Engine.placementSquares(state,u.id):canAct&&!(attackMode&&['unique','ultimate'].includes(attackKind))?Engine.moves(state,u.id):[];
  const targets = canAct ? currentTargets(u) : [];
  const aimingSkill=canAct&&attackMode&&attackKind==='ultimate'?Engine.skillInfo(state,u.id).ultimate:null;
  const deployments=!busy&&state.phase==='player'?deploySquares():[],centers=canAct&&centerTargeting()?Engine.skillCenters(state,u.id):[],cross=canAct&&centerTargeting()&&skillCenter?Engine.skillArea(state,u.id,skillCenter):[];
  for (const c of cells.children) {
    const x=+c.dataset.x, y=+c.dataset.y;
    const move = moves.some(m=>m.x===x&&m.y===y)||!!rescueTargetId&&Engine.skillLandings(state,u?.id,rescueTargetId).some(m=>m.x===x&&m.y===y), target = targets.some(t=>t.x===x&&t.y===y);
    const deployment=deployments.some(p=>p.x===x&&p.y===y),area=cross.some(p=>p.x===x&&p.y===y)||canAct&&areaPreview()&&Math.abs(u.x-x)+Math.abs(u.y-y)>=1&&Math.abs(u.x-x)+Math.abs(u.y-y)<=(Engine.skillInfo(state,u.id).ultimate.square?2:Engine.skillInfo(state,u.id).ultimate.area)&&(!Engine.skillInfo(state,u.id).ultimate.square||Math.max(Math.abs(u.x-x),Math.abs(u.y-y))<=1);
    c.classList.toggle('ultimate-center-option',centers.some(p=>p.x===x&&p.y===y));c.classList.toggle('ultimate-center-selected',!!skillCenter&&centerTargeting()&&skillCenter.x===x&&skillCenter.y===y||pairTargeting()&&state.units.some(p=>p.x===x&&p.y===y&&pairSelection.includes(p.id)));
    for(const side of ['player','enemy'])c.classList.toggle('breath-warning-'+side,(state.breaths073||[]).some(e=>e.side===side&&e.cells.some(p=>p.x===x&&p.y===y)));
    c.classList.toggle('ultimate-area',!!area);
    c.classList.toggle('ultimate-target',attackMode&&attackKind==='ultimate'&&target);c.classList.toggle('ultimate-ally-target',attackMode&&attackKind==='ultimate'&&target&&targets.find(t=>t.x===x&&t.y===y)?.side===u?.side);c.classList.toggle('ambush-destination',!!ambushDestination&&ambushDestination.x===x&&ambushDestination.y===y);
    c.classList.toggle('placement-zone',placing&&x<3);c.classList.toggle('legal',move||deployment);c.classList.toggle('deployable',deployment); c.classList.toggle('attackable',target);
    c.classList.toggle('selected',!!u&&u.x===x&&u.y===y);
    const water=Engine.waterAt(state,x,y);let waterLayer=c.querySelector('.terrain-water');if(water&&!waterLayer){waterLayer=document.createElement('span');waterLayer.className='terrain-water';waterLayer.setAttribute('aria-hidden','true');c.append(waterLayer);}if(waterLayer){waterLayer.hidden=!water;if(water){waterLayer.dataset.side=water.side;waterLayer.textContent=water.side==='player'?'水・味':'水・敵';}}c.dataset.terrain=water?'water':'';c.title=water?`水域・${water.side==='player'?'味方':'敵'}所有／残り${Engine.waterRemaining(state,water)}所有側ターン`:'';
    c.disabled = busy || !['player','placement'].includes(state.phase);
    c.setAttribute('aria-label',`${displayLabel({x,y})}${c.title?' '+c.title:''}${(state.breaths073||[]).some(e=>e.cells.some(p=>p.x===x&&p.y===y))?' 灼熱の息吹・予告範囲':''}${move?' 移動可能':''}${c.classList.contains('ultimate-center-option')?' 必殺中心候補':''}${c.classList.contains('ultimate-center-selected')?' 選択中の中心':''}${area?' 必殺範囲':''}${target?' 攻撃可能':''}${deployment?' 手駒を出撃可能':''}`);
  }
  for (const [id,el] of unitElements) {
    const piece=find(id);
    el.classList.toggle('is-selected',id===selectedId);el.classList.toggle('is-pair-selected',pairTargeting()&&pairSelection.includes(id));
    el.classList.toggle('is-target',targets.some(t=>t.id===id));el.classList.toggle('is-ultimate-target',attackMode&&attackKind==='ultimate'&&targets.some(t=>t.id===id));
    el.classList.toggle('is-ultimate-ally-target',attackMode&&attackKind==='ultimate'&&targets.some(t=>t.id===id&&t.side===u?.side));
    el.disabled=busy || !['player','enemy','placement'].includes(state.phase) || (placing&&piece?.side==='enemy');
    el.setAttribute('aria-pressed',id===selectedId||pairTargeting()&&pairSelection.includes(id)?'true':'false');
    el.classList.toggle('chosen-center098',!!skillCenter&&centerTargeting()&&piece?.x===skillCenter.x&&piece?.y===skillCenter.y);
    const guide=showMatchup098(el,u,targets.find(t=>t.id===id),aimingSkill);
    if (piece) el.setAttribute('aria-label',`${piece.side==='player'?'味方':'敵'}の${characterInfo(piece).name} ${Sekasoko.roleLabels096[roleKey098(piece)]||''} ${guide}${piece.type==='king'?'（王）':''} ランク${rankText(piece)} ${starText(piece)} HP ${piece.hp}/${piece.maxHp} ${displayLabel(piece)}${SKILL_LOADOUTS[piece.type]?.ultimate?` 必殺ゲージ ${Engine.gauge(piece)}/5`:''}${targets.some(t=>t.id===id)?attackMode&&attackKind==='ultimate'&&piece.side===u?.side?' 必殺対象・味方巻込／強化対象':' 攻撃可能':''}`);
  }
}
function handButton(u,side,expanded=false) {
  const m=characterInfo(u),button=document.createElement('button');
  button.className='hand-piece';button.dataset.handId=u.id;button.dataset.handSide=side;button.dataset.rank=Growth.rank(u);
  const restriction=Engine.deploymentBlockReason(state,u);button.classList.toggle('is-deploy-blocked',!!restriction);button.title=restriction;
  button.classList.toggle('is-hand-selected',u.id===selectedHandId);
  button.setAttribute('aria-pressed',String(u.id===selectedHandId));
  button.setAttribute('aria-label',`${side==='player'?'味方':'敵'}の捕獲手駒 ${m.name} ${Sekasoko.roleLabels096[roleKey098(u)]||''} 個体${u.id} ${Growth.rank(u)}ランク Lv.${Growth.level(u)} ${starText(u)} ${u.handKind==='stock'?'◆ 探索ストック 残HP':'捕獲 出撃時HP'}${u.handKind==='stock'?u.hp:u.maxHp} ゲージ${Engine.gauge(u)}/5${side==='enemy'?' 確認のみ':''}${restriction?' '+restriction:''}`);
  button.innerHTML=`<span class="hand-icon" aria-hidden="true">${handFaceHTML(u.type)}</span>${expanded?'':roleHTML098(u)}<span class="hand-name">${m.name}</span>${expanded?roleHTML098(u,'label'):''}<span class="hand-kind" aria-hidden="true">${u.handKind==='stock'?'◆':'捕'}</span><small>${starHTML(u)} ${expanded?`Lv.${Growth.level(u)}<br>HP `:''}${u.handKind==='stock'?u.hp:u.maxHp}/${u.maxHp} ◇${Engine.gauge(u)}/5</small><span class="hand-id">#${u.id}${restriction?` · ${restriction}`:''}</span>`;
  button.disabled=busy||state.phase!=='player';
  button.onclick=()=>{if(expanded)closeModal();handTap(u.id);};return button;
}
function paintTrayCommands(){
  const u=find(selectedId),context=!!u&&u.side==='player'&&u.hp>0&&!selectedHandId&&['player','enemy'].includes(state.phase);
  $('playerTray').classList.toggle('has-commands',context);$('trayCommands').hidden=!context;if(!context)return;
  const available=!busy&&overlay.hidden&&state.phase==='player',id=Engine.playerOwnedId(state,u),develop=!!id&&Engine.canDevelop(state,id);
  const training=available&&develop&&(state.crystals||0)>0;
  const awakening=u.type!=='king'&&develop&&Engine.awakeningPreview(state,id,[]).ok&&state.roster.some(p=>p.id!==id&&p.type===u.type&&!Engine.materialError(state,p.id,'awakening'));
  const controls=[['trayHands','駒台 '+hands('player').length,available,available?'手駒一覧':'操作待ち'],['trayTrain','強化',training,!available?'操作待ち':!develop?'所有・育成対象外':!state.crystals?'結晶なし':'ターンなし'],['trayAwaken','覚醒',available&&awakening,!available?'操作待ち':u.type==='king'?'王は不可':!develop?'所有・育成対象外':!awakening?'合法素材なし':'ターンなし'],['trayItems','アイテム',available,available?'ターンなし':'操作待ち'],['trayWait','待機',available&&Engine.canWait(state,u.id),available?'1行動':'操作待ち']];
  for(const [key,label,enabled,reason]of controls){const b=$(key);b.disabled=!enabled;b.innerHTML=`<b>${label}</b><small>${reason}</small>`;b.title=label+'：'+reason;b.classList.toggle('is-legal',enabled&&['trayTrain','trayAwaken'].includes(key));}
}
$('trayItems').onclick=openItems089;$('trayHands').onclick=()=>{closeItems089();cancelSelection();};$('trayTrain').onclick=()=>openStatusDevelopment('training');$('trayAwaken').onclick=()=>openStatusDevelopment('awakening');
$('trayWait').onclick=()=>{const u=find(selectedId);if(!busy&&overlay.hidden&&u&&Engine.canWait(state,u.id))doAction({type:'wait',unitId:u.id});};
function paintHands() {
  for(const side of ['player','enemy']) {
    const list=$(side+'HandList'),left=list.scrollLeft,top=list.scrollTop,pieces=hands(side);
    $(side+'HandCount').textContent=pieces.length;
    $(side+'HandExpand').disabled=busy;
    const fragment=document.createDocumentFragment();
    for(const u of pieces)fragment.append(handButton(u,side));
    if(!pieces.length){const empty=document.createElement('span');empty.className='hand-empty';empty.textContent='捕獲手駒なし';fragment.append(empty);}
    list.replaceChildren(fragment);list.scrollLeft=left;list.scrollTop=top;
  }
  paintTrayCommands();paintItems089();
}
function suppressScrollTap(list) {
  let gesture=null;
  list.addEventListener('pointerdown',event=>{gesture={x:event.clientX,y:event.clientY,left:list.scrollLeft,top:list.scrollTop,moved:false};},{passive:true});
  list.addEventListener('pointermove',event=>{if(gesture&&(Math.abs(event.clientX-gesture.x)>8||Math.abs(event.clientY-gesture.y)>8))gesture.moved=true;},{passive:true});
  list.addEventListener('pointercancel',()=>{if(gesture)gesture.moved=true;},{passive:true});
  list.addEventListener('click',event=>{if(event.detail&&gesture&&(gesture.moved||Math.abs(list.scrollLeft-gesture.left)>6||Math.abs(list.scrollTop-gesture.top)>6)){event.preventDefault();event.stopImmediatePropagation();}},true);
}
for(const side of ['player','enemy']) {
  suppressScrollTap($(side+'HandList'));
  $(side+'HandExpand').onclick=()=>{
    openModal('hands',`<div class="modal-title"><h2 id="modalTitle">${side==='player'?'味方':'敵'}の駒台 · ${hands(side).length}体</h2><button id="closeHandsBtn">閉じる</button></div><p>${side==='player'?'個体を選んで、空きマスへ出撃。':'敵の手駒は確認のみ。'}</p><div class="hand-expanded" id="expandedHands"></div>`);
    const list=$('expandedHands');for(const u of hands(side)){list.append(handButton(u,side,true));const id=Engine.playerOwnedId(state,u);if(side==='player'&&state.phase==='player'&&Engine.stockWaiting(state,id)){const detail=document.createElement('button');detail.className='stock-develop';detail.textContent='◆ '+characterInfo(u).name+' #'+id+' · 育成・覚醒';detail.dataset.stockDetail=id;detail.onclick=()=>showStockDetails(id);list.append(detail);}}
    if(!hands(side).length)list.textContent='捕獲手駒なし';
    suppressScrollTap(list);$('closeHandsBtn').onclick=closeModal;
  };
}
function handTap(id) {
  if(busy||!overlay.hidden||state.phase!=='player'||!findHand(id))return;
  selectedId=null;attackMode=false;selectedHandId=selectedHandId===id?null:id;render();
}
const crests096=Object.freeze({
  attacker:'assets/roles/attacker.png',tank:'assets/roles/tank.png',shooter:'assets/roles/shooter.png',
  magician:'assets/roles/magician.png',healer:'assets/roles/healer.png',king:'assets/roles/king.png'
});
const roleNotes098=Object.freeze({
  attacker:'《強襲》隣接した敵に与えるダメージが50%増える。',
  tank:'《守護》上下左右の味方をかばう。かばった時も味方の《治癒》を受けられる。',
  shooter:'《援護》支援攻撃のとき、射程が1マス伸びる。',
  magician:'《魔力蓄積》自軍ターンごとにATK＋30%。攻撃を終えると解除。',
  healer:'《治癒》被弾して生き残った上下左右の味方を自身のATK分回復。肩代わりも対象。',
  king:'仲間がいなくなると降臨する。'
});
function roleKey098(value){
  return characterKey(value)==='king'&&!Sekasoko.legacy095?'king':characterInfo(value)?.role;
}
function roleHTML098(value,mode='icon'){
  const role=roleKey098(value);
  if(!role)return '';
  const name=Sekasoko.roleLabels096[role],note=role==='king'&&characterKey(value)==='valkyrie'?'《ラグナロク》で盤上の敵全員を攻撃できる。':roleNotes098[role];
  const icon=`<img class="role-icon098" src="${crests096[role]}" alt="${mode==='icon'?name:''}" draggable="false">`;
  if(mode==='icon')return icon;
  return `<span class="role-line098 ${mode}">${icon}<b>${name}</b>${mode==='detail'?'<span>'+note+'</span>':''}</span>`;
}
function skillBrief098(value){
  const key=characterKey(value),skill=SKILLS[SKILL_LOADOUTS[key]?.ultimate]||SKILLS[showcaseSkillKeys(value)?.[0]];
  const personal=Engine.passivesFor(value).filter(p=>!['supportAttack','stoneWall','mana','treatment','assault','supportRange'].includes(p.id));
  const brief=(kind,s)=>{
    const first=s.description?.split('。')[0]||'';
    return `<div><b>${kind}　${s.name}</b> ${first.length<=36?first:first.slice(0,34)+'…'}</div>`;
  };
  return '<div class="ability-brief098">'+(skill?brief('必殺',skill):'')+personal.map(s=>brief('特性',s)).join('')+'</div>';
}
function showMatchup098(el,actor,target,skill){
  const match=target&&Engine.attackMatchup(state,actor,target,skill);
  let badge=el.querySelector('.matchup098');
  if(!match||match.percent===100&&!match.guarded){badge?.remove();return '';}
  if(!badge){
    badge=document.createElement('span');
    badge.className='matchup098';badge.setAttribute('aria-hidden','true');
    el.querySelector('.token').append(badge);
  }
  const type=match.percent===150?'有利':match.percent===50?'不利':'等倍';
  badge.dataset.factor=match.percent;
  badge.textContent=(match.guarded?'守護・':'')+type+' ×'+match.percent/100;
  return badge.textContent;
}
function paintBoardHp(el,hp,maxHp){
  const label=el.querySelector('.hp span');
  label.textContent=hp+' / '+maxHp;
  // Budget for two tabular numbers, spaces and slash inside the actual bar.
  label.style.setProperty('--hp-em',String((String(hp).length+String(maxHp).length)*.57+.89));
  el.querySelector('.hp-track i').style.width=Math.min(100,Math.max(0,hp/maxHp*100))+'%';
}
function paintRole096(el,m){
  if(el.dataset.role===(m.role||''))return;
  el.dataset.role=m.role||'';
  const crest=el.querySelector('.crest096');
  if(m.role){
    crest.src=crests096[m.role];
    crest.alt=Sekasoko.roleLabels096[m.role];
  }else crest.removeAttribute('src');
  crest.hidden=!m.role;
}
function paintUnits() {
  const alive = new Set(state.units.map(u=>u.id));
  for (const [id,el] of unitElements) if (!alive.has(id)) { el.remove();unitElements.delete(id); }
  for (const u of state.units) {
    let el = unitElements.get(u.id);
    const m=characterInfo(u);
    if (!el) {
      el=document.createElement('button'); el.className=`unit ${u.side} ${u.type==='king'?'king':''}`;
      el.dataset.unitId=u.id;
      el.innerHTML=`<span class="rank-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="king-label" aria-hidden="true">KING</span><span class="token"><span class="faction-band" aria-hidden="true"></span><span class="emoji" aria-hidden="true">${characterHTML(u)}</span><span class="buff-badge" hidden></span><span class="unit-awakening" aria-hidden="true"></span><img class="crest096" alt="" hidden draggable="false"><span class="hp-track"><i></i></span><span class="hp"><span></span></span></span>`;
      el.dataset.characterKey=characterKey(u);
      el.addEventListener('click',()=>unitTap(u.id)); pieceLayer.appendChild(el);unitElements.set(u.id,el);
    }
    if(el.dataset.characterKey!==characterKey(u)){el.querySelector('.emoji').innerHTML=characterHTML(u);el.dataset.characterKey=characterKey(u);}
    // Both player royal forms share the crest without changing their combat role.
    paintRole096(el,u.type==='king'&&u.side==='player'&&!u.kingType077?{role:'king'}:m);
    el.querySelector('.unit-awakening').innerHTML=u.type==='king'?'':starHTML(u);
    el.classList.toggle('player',u.side==='player');el.classList.toggle('enemy',u.side==='enemy');
    el.dataset.rank=Growth.rank(u);el.classList.toggle('has-figure',!!CHARACTER_MEDIA[characterKey(u)]?.piece);
    placeUnit(el,u);
    const badge=el.querySelector('.buff-badge'),effects=Engine.statusEffects(state,u.id).filter(e=>!(e.id?.startsWith('BUF-')&&e.role==='source'&&e.targetId&&e.targetId!==u.id));badge.hidden=!mirrorInfo(u)&&!effects.length;badge.replaceChildren();
    const labels=[...(mirrorInfo(u)?[{html:Icon.mark('mirror',12)+Engine.buffStacks(u),kind:'mirror'}]:[]),...effects.map(e=>({html:Icon.effect(e,12)+(e.stacks??(e.remaining==null?'':e.remaining)),kind:e.kind||''}))];
    for(const label of labels){const span=document.createElement('span');span.className='effect-'+label.kind;span.innerHTML=label.html;badge.append(span);}badge.title=tacticalInfo(u);
    paintBoardHp(el,u.hp,u.maxHp);
  }
}
const portraitBounds=new Map();
function fitNormalPortrait() {
  const portrait=$('normalPortrait'),content=portrait?.querySelector('.portrait-content');
  if(!portrait||!content||!selected())return;
  if(portraitView||landscapePortraitMode==='face'){
    const b=portrait.getBoundingClientRect(),side=Math.max(0,Math.min(b.width,b.height));
    Object.assign(content.style,{inset:'auto',left:(b.width-side)/2+'px',top:(b.height-side)/2+'px',width:side+'px',height:side+'px',fontSize:content.querySelector('img')?'':side*.75+'px',lineHeight:'1'});return;
  }
  const image=content.querySelector('img'),box=portrait.getBoundingClientRect();
  let sourceWidth,sourceHeight,bounds;
  if(image) {
    if(!image.complete||!image.naturalWidth){image.addEventListener('load',fitNormalPortrait,{once:true});return;}
    sourceWidth=image.naturalWidth;sourceHeight=image.naturalHeight;
    const registered=CHARACTER_MEDIA[characterKey(selected())]?.heroBounds?.[image.dataset.mediaAsset];
    bounds=registered?{left:registered.bounds[0],top:registered.bounds[1],right:registered.bounds[2],bottom:registered.bounds[3]}:portraitBounds.get(image.src);
    if(!bounds) {
      const canvas=document.createElement('canvas');canvas.width=sourceWidth;canvas.height=sourceHeight;
      const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);
      const pixels=context.getImageData(0,0,sourceWidth,sourceHeight).data;
      let left=sourceWidth,top=sourceHeight,right=0,bottom=0;
      for(let y=0;y<sourceHeight;y++)for(let x=0;x<sourceWidth;x++)if(pixels[(y*sourceWidth+x)*4+3]>16){left=Math.min(left,x);right=Math.max(right,x+1);top=Math.min(top,y);bottom=Math.max(bottom,y+1);}
      bounds=bottom?{left:left/sourceWidth,right:right/sourceWidth,top:top/sourceHeight,bottom:bottom/sourceHeight}:{left:0,right:1,top:0,bottom:1};
      portraitBounds.set(image.src,bounds);
    }
  } else {
    content.style.fontSize='inherit';
    // Rotation can lay out the shell before the new Art/glyph node is painted.
    const glyph=content.querySelector('.portrait-glyph');if(!glyph)return;
    const rect=glyph.getBoundingClientRect();
    sourceWidth=rect.width;sourceHeight=rect.height;bounds={left:0,right:1,top:0,bottom:1};
  }
  if(!sourceWidth||!sourceHeight||!box.width||!box.height)return;
  const visibleHeight=(bounds.bottom-bounds.top)*sourceHeight;
  const visibleWidth=(bounds.right-bounds.left)*sourceWidth;
  const scale=Math.min(box.width/visibleWidth,box.height/visibleHeight);
  const width=sourceWidth*scale,height=sourceHeight*scale;
  Object.assign(content.style,{inset:'auto',left:`${(box.width-visibleWidth*scale)/2-bounds.left*width}px`,top:`${box.height-bounds.bottom*height}px`,width:`${width}px`,height:`${height}px`});
  if(!image)content.style.fontSize=`${parseFloat(getComputedStyle(portrait).fontSize)*scale}px`;
}
function paintInspector() {
  const u=selected(), ally=u?.side==='player',inHand=!!selectedHand();
  const info=u?(inHand?{baseAtk:Growth.stats(u).atk,atk:Growth.stats(u).atk,bonusAtk:0,knightIds:[],guardId:null,guardIds:[],passives:Engine.passivesFor(u)}:Engine.combatInfo(state,u.id)):null;
  const oldDetail=$('inspectorBody').querySelector('.status-copy');
  const detailScroll=u&&oldDetail?.dataset.detailId===u.id?$('inspectorScroll').scrollTop:0;
  $('selectedMark').textContent=u?`${ally?'味方':'敵'}${inHand?'手駒':''} · ${rankText(u)}`:'未選択';
  $('detailsBtn').disabled=!u||busy||state.phase!=='player';
  const developmentId=u&&Engine.playerOwnedId(state,u),develop=!!developmentId&&!busy&&state.phase==='player'&&Engine.canDevelop(state,developmentId);
  $('statusTrain').hidden=true;$('statusAwaken').hidden=true;
  $('statusTrain').disabled=!develop;$('statusAwaken').disabled=!develop||u?.type==='king';
  $('inspectorBody').classList.toggle('unselected',!u);
  $('inspectorBody').setAttribute('aria-hidden',u?'false':'true');
  const m=u?characterInfo(u):null;
  const ultimate=u?(Engine.skillInfo(state,u.id).ultimate||SKILLS[SKILL_LOADOUTS[characterKey(u)]?.ultimate]):null;
  const stat=(label,value,wide=false)=>`<div class="stat ${wide?'wide':''}">${label}<b>${value}</b></div>`;
  const guard=info?.guardId?find(info.guardId):null;
  const hp=u?(inHand&&u.handKind!=='stock'?u.maxHp:u.hp):0;
  const passiveText=info?.passives.length?`<div class="passive-chips">${info.passives.map(p=>`<button class="passive-chip" data-passive="${p.id}" ${busy||state.phase!=='player'?'disabled':''}>${p.name}</button>`).join('')}</div>`:'';
  const attackText=info?`<span class="effective-atk">${info.atk}</span><small class="atk-breakdown">基礎 ${info.baseAtk} ＋ ${info.bonusAtk}</small>`:'—';
  $('normalPortrait').hidden=!u;
  $('normalPortrait').classList.toggle('empty',!u);
  const faceMode=portraitView||landscapePortraitMode==='face';
  $('normalPortrait').classList.toggle('is-face',faceMode);$('normalPortrait').dataset.mode=faceMode?'face':'art';
  $('normalPortrait').setAttribute('aria-hidden',u?'false':'true');$('normalPortrait').setAttribute('role',portraitView?'img':'button');$('normalPortrait').tabIndex=portraitView?-1:0;
  $('normalPortrait').setAttribute('aria-label',u?`${characterInfo(u).name} ${faceMode?'Face':'Art'}${portraitView?'':' · タップで画像切替'}`:'未選択');
  $('statusImageFrame').classList.toggle('empty',!u);$('statusInfoFrame').dataset.empty=String(!u);
  $('normalPortrait').innerHTML=`<span class="portrait-content">${m?(faceMode?faceHTML(u):CHARACTER_MEDIA[characterKey(u)]?.art?characterHTML(u,'art'):`<span class="portrait-glyph">${Icon.pawn()}</span>`):'♟'}</span>${!portraitView&&u?'<span class="image-toggle" aria-hidden="true">⇄</span>':''}`;
  $('inspectorBody').innerHTML=`<div class="status-copy" data-detail-id="${u?.id||''}" tabindex="${u?'0':'-1'}" role="region" aria-label="能力とパッシブ。詳細ボタンでも確認できる"><div class="identity"><h2 class="unit-title ${u?'':'status-empty'}">${m?m.name:'手駒を選択'}</h2>${u?`<div class="unit-meta">${roleHTML098(u,'label')}<span class="rank-label" data-rank="${Growth.rank(u)}">${rankText(u)}</span><span>Lv.${Growth.level(u)} · ${starHTML(u)}</span>${m.placeholder?'<span class="placeholder-label">仮アイコン</span>':''}<span class="status-side">${ally?'味方':'敵'}${inHand?'手駒':''}</span></div>`:''}<span class="hp-overview">${inHand?'出撃時 ':''}HP ${hp}/${u?.maxHp||'—'}</span><div class="side-tag ${u?.side||''}">${u?(ally?'YOUR COMPANION':'DEPTHS ENEMY'):'PIECE CHRONICLES'}</div></div><div class="stats">${stat('HP',u?`${hp} <small>/ ${u.maxHp}</small>`:'— <small>/ —</small>',true)}<div class="health-line"><i style="width:${u?hp/u.maxHp*100:0}%"></i></div>${stat('ATK',attackText)}${stat('MOV',m?(u&&!inHand&&state.units.some(p=>p.id===u.id)?Engine.movementRange(state,u):m.move):'—')}${stat('RNG',m?(u&&!inHand?Engine.normalRange069(state,u):m.range):'—')}</div>${passiveText}${u?`<div class="status-skill">${ultimate?`<button id="statusSkillInfoBtn" class="skill-name-button" title="必殺技の説明" aria-label="${ultimate.name}の説明">必殺 · ${ultimate.name} <small>${Engine.gauge(u)}/5</small></button>`:'<span class="skill-unset">必殺 · 未設定</span>'}</div>`:''}<div class="protection-info" id="protectionInfo">${inHand?'再出撃は満HP。捕獲手駒内ではパッシブは発動しない。':guard?`肩代わり：${characterInfo(guard).name}が肩代わり <span>HP ${guard.hp}／${guard.maxHp}</span>`:'守護：保護なし'}</div><div class="passive-info" id="passiveInfo">${info?.knightIds.length?`<p class="inspiration-info">鼓舞：隣接する鼓舞持ち ${info.knightIds.length}体で強化中</p>`:""}${mirrorInfo(u)||tacticalInfo(u)?`<p class="buff-status">${[Icon.text(mirrorInfo(u),11),tacticalHTML(u)].filter(Boolean).join(' ／ ')}</p>`:''}</div></div>`;
  $('inspectorScroll').scrollTop=detailScroll;
  fitStatusFrame();
  if($('statusSkillInfoBtn'))$('statusSkillInfoBtn').onclick=showStatusSkillDescription;
  $('inspectorBody').querySelectorAll('[data-passive]').forEach(button=>button.addEventListener('click',()=>showPassiveDescription(button.dataset.passive)));
  const actingAlly=ally&&!inHand;
  const canAttack=actingAlly&&!busy&&state.phase==='player'&&Engine.targets(state,u.id).length>0;
  $('skillActions').classList.toggle('inactive',!actingAlly);
  $('skillActions').setAttribute('aria-hidden',actingAlly?'false':'true');
  $('skillActions').inert=!actingAlly;
  $('normalAttackBtn').disabled=!canAttack;
  $('normalAttackBtn').setAttribute('aria-pressed',attackMode&&attackKind==='attack'?'true':'false');
  const skills=u?Engine.skillInfo(state,u.id):{};
  configureSkillButton($('uniqueSkillBtn'),'unique',skills.unique,actingAlly&&!busy&&state.phase==='player');
  configureSkillButton($('ultimateSkillBtn'),'ultimate',skills.ultimate,actingAlly&&!busy&&state.phase==='player');
  $('ultimateSkillBtn').setAttribute('aria-pressed',attackMode&&attackKind==='ultimate'?'true':'false');
  $('normalAttackBtn').querySelector('small').textContent=canAttack?'射程内の敵を選択':'射程内に敵がいない';
  $('cancelAttackBtn').hidden=!attackMode;
  $('inspector').classList.toggle('target-mode',attackMode);
  board.dataset.attackMode=attackMode?'true':'false';
}

function render(skipUnits=false) {
  if(areaPreviewStamp&&areaPreviewStamp!==previewStamp()){attackMode=false;areaPreviewStamp=null;}
  if(!attackMode){areaPreviewStamp=null;skillCenter=null;pairSelection=[];rescueTargetId=null;}
  if (!find(selectedId)) {selectedId=null;attackMode=false;ambushDestination=null;}
  if(state.phase!=='player')ambushDestination=null;
  if(itemPane089&&(state.phase!=='player'||selected()?.side!=='player'||homeVisible))closeItems089();
  if(!findHand(selectedHandId))selectedHandId=null;
  $('floorNum').textContent=state.floor;
  $('turnNum').textContent=`TURN ${String(state.turn).padStart(2,'0')}`;
  $('phaseBadge').textContent=phaseLabel();$('phaseBadge').classList.toggle('enemy',state.phase==='enemy');
  const placing=state.phase==='placement';
  board.dataset.phase=state.phase;
  $('commandRegion').classList.toggle('is-placement',placing);
  $('waitBtn').textContent=placing?'戦闘開始':'待機';$('waitBtn').setAttribute('aria-label',placing?'配置を確定して戦闘開始':'待機');
  syncPrimaryControls();
  $('waitBtn').disabled=busy||!['player','placement'].includes(state.phase);
  $('homeMenuBtn').disabled=busy||state.phase==='enemy'||Sekasoko.Items.active(state);$('settingsBtn').disabled=busy||state.phase==='enemy';$('restartBtn').disabled=busy||state.phase==='enemy';$('clearSaveBtn').disabled=busy||state.phase==='enemy';
  const u=selected();
  $('boardHint').dataset.mode=attackMode?'attack':'normal';
  $('boardHint').textContent=busy?'一手の行方を見届けよう。':state.phase==='enemy'?'敵が次の一手を考えている…':state.phase==='placement'?'駒を選択 → 自陣の空きマスへ。味方をタップで交換。':state.phase==='preparation'?'所有駒から軍団を編成して出撃しよう。':state.phase!=='player'?'この階層の戦いは決着した。':selectedHand()?(u.side==='enemy'?(Engine.deploymentBlockReason(state,u)||'敵の捕獲手駒を確認中。'):Engine.deploymentBlockReason(state,u)||(deploySquares().length?'光る空きマスへ出撃。1ターンを使う。':'空きマスがないため、今は出撃できない。')):pairTargeting()?`${Engine.skillInfo(state,u?.id).ultimate?.gaugeSwap087?'味方→敵の順にゲージの異なる2体':'交換する対象を2体'}を選択（${pairSelection.length}/2）。再タップで解除、2体選択後「発動」で確定。`:ambushDestination?(currentTargets(u).length?'赤い敵で移動して攻撃 ／ 同じ青マスで移動のみ。':'同じ青マスをもう一度タップして移動のみ確定。'):centerTargeting()?(skillCenter?`${Engine.skillInfo(state,u.id).ultimate.fan?'扇状3列':Engine.skillInfo(state,u.id).ultimate.lineRange?'直線4マス':Engine.skillInfo(state,u.id).ultimate.square?'3×3':'十字'}：範囲 ／ 紫：合法敵。同じ候補か「発動」で確定。`:`黄金の候補マスを選んで${Engine.skillInfo(state,u.id).ultimate.fan?'扇状3列':Engine.skillInfo(state,u.id).ultimate.lineRange?'直線4マス':Engine.skillInfo(state,u.id).ultimate.square?'3×3':'十字'}範囲を確認。方向／中心は論理座標で維持。`):areaPreview()?(Engine.skillInfo(state,u.id).ultimate.allEnemies?'全体必殺：紫の合法敵が対象。盤内の「発動」で確定。':'薄紫：範囲 ／ 紫：合法対象。盤内の「発動」で確定。'):attackMode?(['ultimate'].includes(attackKind)?Engine.skillInfo(state,u?.id).ultimate?.id==='ancestralRite'?'赤：敵／青：味方。対象確認後に発動。直接撃破した駒だけ吸収。':`光る対象をタップして${Engine.skillInfo(state,u?.id)[attackKind]?.name||'技'}。`:'赤い敵をタップして攻撃。'):u?(u.side==='enemy'?'敵の能力を確認中。':'青マスで移動先を仮選択 ／ 赤い敵を直接攻撃。'):'';
  $('logList').innerHTML=state.log.map(text=>`<li>${Icon.text(text.replaceAll('手番','ターン').replaceAll('支援攻撃','支援'),13)}</li>`).join('');
  if(!skipUnits) paintUnits(); paintHands();paintInspector();paintHighlights();paintWantedUnits079();notifyWanted079();
}
function placeSelected(x,y) {
  const result=Engine.placeUnit(state,selectedId,x,y);
  if(!result.ok){toast(result.error);return;}
  saveState();render();
}
function cancelSelection(){closeItems089();selectedId=null;selectedHandId=null;attackMode=false;ambushDestination=null;render();}
function selectSkillCenter(x,y) {
  if(!Engine.skillCenters(state,selectedId).some(p=>p.x===x&&p.y===y)){cancelSelection();return;}
  if(skillCenter?.x===x&&skillCenter?.y===y){doAction({type:'ultimate',unitId:selectedId,x,y});return;}
  skillCenter={x,y};render();
}
function confirmWater088(actor,target){
  const preview=Engine.waterSkillPreview(state,actor.id,target.id),cross=Array.from({length:9},(_,i)=>`<span>${i===4?'中':[1,3,5,7].includes(i)?'×':'·'}</span>`).join('');
  openModal('waterConfirm088',`<h2 id="modalTitle">ディーププレッシャー</h2><div class="water-cross-preview" aria-label="中心と上下左右の十字5マス">${cross}</div><p>${Sekasoko.legacy095?'この十字全体を自軍水域に変えてから攻撃。倍率は発動前の各元対象マスで固定するよ。':'敵に各ATK200%。次の敵軍ターン終了まで支援を封じる。'}</p><ul>${preview.map(t=>`<li>${Icon.escape(characterInfo(find(t.id)).name)}：${t.multiplier*100}%・補正前 ${Math.floor(t.raw)}</li>`).join('')}</ul><p>${Sekasoko.legacy095?'通常150%／自軍・敵軍水域300%。守護先で倍率は変わらず、軽減と回避は攻撃時に判定。':'相性、軽減、回避は守護後の被弾者ごとに判定。'}</p><div class="modal-actions"><button id="waterCancel088" class="quiet">対象選択に戻る</button><button id="waterConfirm088" class="primary">発動</button></div>`);
  $('waterCancel088').onclick=()=>{closeModal();render();};$('waterConfirm088').onclick=()=>{closeModal();doAction({type:'ultimate',unitId:actor.id,targetId:target.id});};
}
function confirmAncestralRite0842(actor,target) {
  const friendly=actor.side===target.side;
  openModal('ancestralConfirm0842',`<div class="eyebrow">ULTIMATE SKILL</div><h2 id="modalTitle">《始祖たる所以》の対象を確認</h2><p class="${friendly?'save-error':''}"><b>${friendly?'味方を攻撃する':'敵を攻撃する'}：${Icon.escape(characterInfo(target).name)}</b><br>HP ${target.hp} / ${target.maxHp}</p><p>ATK100%の初撃と、毎回独立70%の追撃。回避・軽減・割込があるため、撃破や能力吸収は保証されないよ。守護などで実際の受け手が変わることがある。自身・自軍王は肩代わりしても吸収しない。</p><p>この必殺で直接倒した駒だけ、捕獲・駒台復帰・獲得候補から除外。対象最大HPの15%／ATKの50%を個体ごとに切り捨てて吸収し、この戦闘限り。${friendly?'<b>味方を失う危険がある。</b>':''}永久所有駒は今回の探索中だけ出撃不可になり、次の新規探索で復帰するよ。後から出血で倒れた場合は通常の処理になる。</p><div class="modal-actions"><button id="ancestralCancel0842" class="quiet">対象選択に戻る</button><button id="ancestralConfirm0842" class="${friendly?'danger':'primary'}">この対象へ発動</button></div>`);
  $('ancestralCancel0842').onclick=()=>{closeModal();render();};
  $('ancestralConfirm0842').onclick=()=>{
    const valid=state.phase==='player'&&selectedId===actor.id&&Engine.skillTargets(state,actor.id).some(p=>p.id===target.id);
    closeModal();if(!valid){render();toast('対象が変わったので、もう一度選んでね。');return;}
    doAction({type:'ultimate',unitId:actor.id,targetId:target.id});
  };
}
function unitTap(id) {
  if(itemChoice089){
    if(busy||!overlay.hidden||state.phase!=='player')return;
    const allyItem=!['damage','gravity','revive'].includes(ItemMaster089[itemChoice089].effect);
    if(Engine.itemTargets(state,itemChoice089,allyItem?id:selectedId).some(p=>p.id===id)){
      if(allyItem)selectedId=id;
      itemTarget089=id;render();
    }
    return;
  }
  if(state.phase==='placement'){
    if(busy||!overlay.hidden)return;const target=find(id);if(!target||target.side!=='player')return;
    if(selectedId&&selectedId!==id){placeSelected(target.x,target.y);return;}
    selectedId=selectedId===id?null:id;selectedHandId=null;attackMode=false;ambushDestination=null;render();return;
  }
  if(busy||!overlay.hidden||state.phase!=='player')return;
  const actor=selected(),target=find(id);if(!target)return;
  if(pairTargeting()){
    if(!currentTargets(actor).some(p=>p.id===id)){toast('交換可能な対象を選んでね。');return;}
    if(Engine.skillInfo(state,actor.id).ultimate?.gaugeSwap087){const a=pairSelection[0]&&find(pairSelection[0]);if(target.side===actor.side){pairSelection=pairSelection[0]===id?[]:[id];}else if(a&&Engine.gauge(a)!==Engine.gauge(target)){pairSelection=[a.id,id];}else toast('味方→敵の順で、ゲージが異なる2体を選んでね。');render();return;}
    if(pairSelection.includes(id))pairSelection=pairSelection.filter(p=>p!==id);else if(pairSelection.length<2)pairSelection.push(id);else pairSelection=[pairSelection[0],id];
    render();return;
  }
  if(centerTargeting()){selectSkillCenter(target.x,target.y);return;}
  if(attackMode&&attackKind==='ultimate'){
    if(areaPreview()){if(currentTargets(actor).some(t=>t.id===target.id))return;attackMode=false;selectedId=target.side==='player'&&target.id!==actor.id?target.id:null;render();return;}
    if(actor&&currentTargets(actor).some(t=>t.id===id)&&Engine.skillInfo(state,actor.id).ultimate?.rescue){rescueTargetId=id;render();toast('光る空きマスを選んで移動。');return;}
    if(actor&&currentTargets(actor).some(t=>t.id===id)){if(Engine.skillInfo(state,actor.id).ultimate?.id==='ancestralRite')confirmAncestralRite0842(actor,target);else if(Engine.skillInfo(state,actor.id).ultimate?.waterCross088)confirmWater088(actor,target);else doAction({type:'ultimate',unitId:actor.id,targetId:id});return;}
    attackMode=false;ambushDestination=null;selectedHandId=null;selectedId=target.side==='player'&&target.id!==actor?.id?target.id:null;render();return;
  }
  if(actor?.side==='player'&&target.side==='enemy'&&currentTargets(actor).some(t=>t.id===id)){
    doAction(ambushDestination?{type:'ambush',unitId:actor.id,targetId:id,...ambushDestination}:{type:'attack',unitId:actor.id,targetId:id});return;
  }
  selectedHandId=null;attackMode=false;ambushDestination=null;selectedId=selectedId===id?null:id;render();
}
function cellTap(x,y) {
  if(itemChoice089){
    const target=state.units.find(u=>u.x===x&&u.y===y);
    if(target)unitTap(target.id);
    return;
  }
  if(state.phase==='placement'){
    if(busy||!overlay.hidden)return;const target=state.units.find(u=>u.x===x&&u.y===y);
    if(target?.id===selectedId){selectedId=null;render();return;}if(selectedId){placeSelected(x,y);return;}if(target?.side==='player')unitTap(target.id);return;
  }
  if(busy||!overlay.hidden||state.phase!=='player')return;
  if(rescueTargetId&&attackMode&&attackKind==='ultimate'){if(Engine.skillLandings(state,selectedId,rescueTargetId).some(p=>p.x===x&&p.y===y)){doAction({type:'ultimate',unitId:selectedId,targetId:rescueTargetId,x,y});return;}const t=state.units.find(p=>p.x===x&&p.y===y);if(t)unitTap(t.id);else cancelSelection();return;}
  if(centerTargeting()){selectSkillCenter(x,y);return;}
  if(areaPreview()){const actor=selected(),d=Math.abs(actor.x-x)+Math.abs(actor.y-y);if(d>=1&&d<=Engine.skillInfo(state,actor.id).ultimate.area){if(Engine.skillInfo(state,actor.id).ultimate.allEnemies)return;const target=state.units.find(u=>u.x===x&&u.y===y);if(target?.side==='player')unitTap(target.id);return;}cancelSelection();return;}
  if(attackMode&&attackKind==='ultimate'){const target=state.units.find(u=>u.x===x&&u.y===y);if(target){unitTap(target.id);return;}cancelSelection();return;}
  const occupied=state.units.find(u=>u.x===x&&u.y===y),hand=selectedHand();
  if(hand?.side==='player'){if(!occupied&&deploySquares().some(p=>p.x===x&&p.y===y))doAction({type:'deploy',unitId:hand.id,x,y});else cancelSelection();return;}
  if(occupied){unitTap(occupied.id);return;}
  const actor=selected();
  if(actor?.side==='player'&&Engine.moves(state,actor.id).some(m=>m.x===x&&m.y===y)){
    if(Engine.canAmbush(state,actor.id)&&(!ambushDestination||ambushDestination.x!==x||ambushDestination.y!==y)){ambushDestination={x,y};render();return;}
    doAction({type:'move',unitId:actor.id,x,y});return;
  }
  cancelSelection();
}
document.addEventListener('click',event=>{
  if(busy||!overlay.hidden||state.phase!=='player'||(!selectedId&&!selectedHandId))return;
  if(homeVisible)return;
  // 再描画でタップした子要素が外れても、元のボタンや盤面を判定する。
  if(event.composedPath().some(node=>node.matches?.('button,a,input,select,textarea,#board,#inspector,.hand-list,#menuPanel,#logPanel,#itemRail089,#itemPreview089')))return;
  cancelSelection();
});
const preloadedSkillMedia=new Set();
function preloadSkillMedia(type,visual,kind) {
  const roles=kind==='unique'?[visual.images.face]:[visual.images.intro,visual.images.action];if(visual.type==='merge')roles.push('piece');
  for(const role of roles){const src=mediaOptions(type,role)[0]?.src;if(!src||preloadedSkillMedia.has(src))continue;preloadedSkillMedia.add(src);const img=new Image();img.onload=img.onerror=()=>{};img.src=src;}
}
function skillScreenPoint(id,context) {
  const point=id==='skill-center'?context.targetPoint:context.positions.get(id);if(!point)return{x:innerWidth/2,y:innerHeight/2};
  const {col,row}=Display.toDisplay(point,portraitView),{cols,rows}=Display.dimensions(portraitView),rect=board.getBoundingClientRect();
  return{x:rect.left+(col+.5)/cols*rect.width,y:rect.top+(row+.5)/rows*rect.height};
}
function fitSkillHeroPair(layer,type,actionType=type) {
  const heroes=[...layer.querySelectorAll('.skill-hero')],caption=layer.querySelector('.skill-caption');
  if(heroes.length!==2||!layer.isConnected)return;
  const root=layer.getBoundingClientRect();
  if(!portraitView)caption.style.maxWidth='38%';
  const text=caption.getBoundingClientRect(),captionShift=Number(layer.dataset.hudShift)||0;
  for(const hero of heroes) {
    if(portraitView)hero.style.bottom=`${root.bottom-(text.top-captionShift)+12}px`;
    else {hero.style.left=`${text.right-root.left+12}px`;hero.style.right='3%';hero.style.bottom='3%';}
  }
  const frames=heroes.map(hero=>{
    const img=hero.querySelector('img');if(!img)return null;
    const registered=CHARACTER_MEDIA[characterKey(hero.classList.contains('action')?actionType:type)]?.heroBounds?.[img.dataset.mediaAsset];
    if(registered)return {hero,img,...registered};
    return img.naturalWidth?{hero,img,width:img.naturalWidth,height:img.naturalHeight,bounds:[0,0,1,1]}:null;
  });
  if(frames.some(frame=>!frame))return;
  const box=heroes[0].getBoundingClientRect();
  const visibleHeight=Math.min(box.height,...frames.map(f=>box.width/((f.bounds[2]-f.bounds[0])*f.width/((f.bounds[3]-f.bounds[1])*f.height))));
  for(const f of frames) {
    const [left,top,right,bottom]=f.bounds,scale=visibleHeight/((bottom-top)*f.height),width=f.width*scale,height=f.height*scale;
    Object.assign(f.img.style,{position:'absolute',width:`${width}px`,height:`${height}px`,left:`${(box.width-(right-left)*width)/2-left*width}px`,top:`${box.height-bottom*height}px`,maxWidth:'none',maxHeight:'none'});
  }
}
async function playSkillPresentation(event,context) {
  const actor=context.actor,actionActor=SKILLS[event.skillId]?.effect==='descent'?(find(actor?.id)||actor):actor,kind=SKILLS[event.skillId]?.kind,visual=SKILL_VISUALS[event.skillId];
  if(!actor||!visual||!kind||!canAnimate(context)||skillEffectsMode==='off')return false;
  const duration=SKILL_PRESENTATION[skillEffectsMode][kind],type=SKILL_EFFECT_TYPES.includes(visual.type)?visual.type:'magic';
  preloadSkillMedia(actor,visual,kind);
  const from=skillScreenPoint(actor.id,context),to=skillScreenPoint(context.targetPoint?'skill-center':context.targetId||actor.id,context);
  const layer=document.createElement('div');layer.id='skillPresentation';layer.className=`skill-presentation ${kind} variant-${visual.variant}`;layer.dataset.stage='intro';layer.dataset.effect=type;layer.dataset.skillId=event.skillId;layer.tabIndex=0;layer.setAttribute('role','button');layer.setAttribute('aria-label',`${characterInfo(actor).name}、${event.name}。タップで演出をスキップ`);
  for(const [key,value]of Object.entries({'--fx-color':visual.color,'--effect-time':`${duration*(kind==='unique'?.2:.5)}ms`,'--from-x':`${from.x}px`,'--from-y':`${from.y}px`,'--target-x':`${to.x}px`,'--target-y':`${to.y}px`}))layer.style.setProperty(key,value);
  const caption=`<div class="skill-caption"><small>${kind==='unique'?'UNIQUE SKILL':'ULTIMATE SKILL'}</small><span>${characterInfo(actor).name}</span><h2>${event.name}</h2></div>`;
  layer.innerHTML=kind==='unique'?`<div class="unique-strip"><div class="skill-face">${characterHTML(actor,visual.images.face)}</div>${caption}</div>`:`<div class="skill-hero intro">${characterHTML(actor,visual.images.intro)}</div><div class="skill-hero action">${characterHTML(actionActor,visual.images.action)}</div>${caption}`;
  layer.insertAdjacentHTML('beforeend',`<div class="skill-flash"></div><div class="skill-board-fx fx-${type}"><span>${Icon.skill(event.skillId,visual.glyph)}</span><i></i><i></i><i></i></div>${type==='merge'?`<div class="skill-flying-piece">${characterHTML(actor,'piece')}</div>`:''}<small class="skill-skip-label">タップでスキップ</small>`);
  document.body.append(layer);fitSkillHeroPair(layer,actor,actionActor);
  hudCorrection.group(layer,[...layer.children].filter(el=>el.matches(".unique-strip,.skill-hero,.skill-caption,.skill-skip-label")));
  layer.querySelectorAll('.skill-hero img').forEach(img=>img.addEventListener('load',()=>fitSkillHeroPair(layer,actor,actionActor)));
  layer.focus({preventScroll:true});
  await new Promise(resolve=>{
    let settled=false,stageTimer,endTimer;
    const finish=()=>{if(settled)return;settled=true;clearTimeout(stageTimer);clearTimeout(endTimer);layer.remove();if(activeSkillFinish===finish)activeSkillFinish=null;resolve();};
    activeSkillFinish=finish;
    const skip=event=>{event.preventDefault();event.stopImmediatePropagation();context.skillSkipped=true;skipClickUntil=performance.now()+400;finish();};
    layer.addEventListener('pointerdown',skip);layer.addEventListener('click',skip);
    layer.addEventListener('keydown',event=>{if(['Enter',' ','Escape'].includes(event.key))skip(event);});
    stageTimer=setTimeout(()=>{if(layer.isConnected){layer.dataset.stage='effect';for(const e of context.displacements||[])for(const move of e.moves){const el=unitElements.get(move.unitId);if(el)playVisual(el,[displayPosition(move.from),displayPosition(move.to)],{duration:Math.min(280,duration/2),easing:'ease-out',fill:'forwards'},context).then(complete=>{if(complete){placeUnit(el,move.to);context.positions.set(move.unitId,move.to);}});}}},duration*(kind==='unique'?.8:.5));
    endTimer=setTimeout(finish,duration);
  });
  return !context.skillSkipped&&canAnimate(context);
}
async function showSkillDamage(events,context) {
  const clock=events.findIndex(e=>e.type==='reaperXIII');
  const combat=clock<0?events:events.slice(0,clock);
  const start=combat.findIndex(e=>e.type==='attack'&&e.followUp);
  const body=start<0?combat:combat.slice(0,start);
  const count=body.filter(e=>e.type==='attack').length;
  context.skillHits=true;context.hitIndex=0;context.hitDelay=Math.max(8,Math.min(160,1000/Math.max(1,count)))*(skillEffectsMode==='fast'?.5:1);
  let resume=null,timer;
  const skip=event=>{event?.preventDefault();event?.stopImmediatePropagation();clearSupportEye095();context.skipVisual=true;context.skillSkipped=true;skipClickUntil=performance.now()+400;for(const animation of activeAnimations)animation.cancel();clearTimeout(timer);resume?.();};
  const key=event=>{if(['Enter',' ','Escape'].includes(event.key))skip(event);};
  context.pauseHit=()=>new Promise(resolve=>{resume=resolve;timer=setTimeout(()=>{resume=null;resolve();},context.hitDelay);});
  document.addEventListener('pointerdown',skip,true);document.addEventListener('keydown',key,true);activeSkillFinish=skip;
  try {
    await animateEvents(body,context);
    // Show the existing per-participant combo and eye cut-in at battle speed.
    if(start>=0){context.skillHits=false;await animateEvents(combat.slice(start),context);}
  }
  finally {document.removeEventListener('pointerdown',skip,true);document.removeEventListener('keydown',key,true);if(activeSkillFinish===skip)activeSkillFinish=null;clearTimeout(timer);context.skillHits=false;context.skillEventsHandled=true;}
  if(clock>=0)await animateEvents(events.slice(clock),context);
  context.skipVisual=true;
}

function canAnimate(context) {
  return !context.skipVisual && context.revision===projectionRevision && context.generation===generation;
}
async function playVisual(element, frames, options, context) {
  if(!element?.isConnected||!canAnimate(context))return false;
  const animation=element.animate(frames,options);
  activeAnimations.add(animation);
  try {
    await animation.finished;
    return canAnimate(context)&&element.isConnected;
  } catch(error) {
    // Layout changes cancel WAAPI promises. Continue later nonvisual events exactly once.
    if(error.name!=='AbortError')console.error(error);
    return false;
  } finally {
    activeAnimations.delete(animation);animation.cancel();
  }
}
function playCaptureVisuals(events,context) {
  const duration={normal:350,fast:175,off:0}[skillEffectsMode];
  if(!duration||context.generation!==generation||context.revision!==projectionRevision||context.skillSkipped)return Promise.resolve();
  const captures=events.filter(e=>e.type==='capture');if(!captures.length)return Promise.resolve();
  const layer=document.createElement('div');layer.className='capture-effects';layer.setAttribute('aria-label','捕獲演出。タップでスキップ');document.body.append(layer);
  const animations=[],glowing=new Set();let finish;
  const done=new Promise(resolve=>finish=resolve);
  const stop=()=>{for(const animation of animations)animation.cancel();finish();};
  layer.onpointerdown=event=>{event.preventDefault();event.stopPropagation();context.skipVisual=true;clearSupportEye095();skipClickUntil=performance.now()+400;stop();};
  const rect=board.getBoundingClientRect(),dims=Display.dimensions(portraitView);
  for(const e of captures){
    const point=context.positions.get(e.unitId);if(!point)continue;
    const p=Display.toDisplay(point,portraitView),tray=$(e.side+'Tray'),list=$(e.side+'HandList');
    const icon=[...list.querySelectorAll('[data-hand-id]')].find(b=>b.dataset.handId===e.unitId),tr=tray.getBoundingClientRect(),ir=icon?.getBoundingClientRect();
    const visible=ir&&ir.left>=tr.left&&ir.right<=tr.right&&ir.top>=tr.top&&ir.bottom<=tr.bottom;
    const target=visible?ir:$(e.side+'HandExpand').getBoundingClientRect();
    const x=rect.left+(p.col+.5)*rect.width/dims.cols,y=rect.top+(p.row+.5)*rect.height/dims.rows;
    const flight=document.createElement('span');flight.className='capture-flight';flight.innerHTML=`<span class="hand-icon">${handFaceHTML(e.unitType)}</span>`;Object.assign(flight.style,{left:x-19+'px',top:y-19+'px'});layer.append(flight);
    for(const el of [tray,icon].filter(Boolean)){glowing.add(el);el.classList.add('is-capture-glow');}
    const animation=flight.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${reducedMotion?0:target.left+target.width/2-x}px,${reducedMotion?0:target.top+target.height/2-y}px) scale(.35)`,opacity:0}],{duration,easing:'ease-in',fill:'forwards'});
    activeAnimations.add(animation);animations.push(animation);
  }
  Promise.all(animations.map(a=>a.finished.catch(()=>{}))).then(finish);
  return done.finally(()=>{for(const a of animations)activeAnimations.delete(a);for(const el of glowing)el.classList.remove('is-capture-glow');layer.remove();});
}
// Unlock the bell on a user gesture. Its playback never gates turn progression.
let reaperAudio;
function primeReaperBell(){
  if(skillEffectsMode==='off'||reaperAudio?.state==='running'||!state.units.some(p=>characterKey(p)==='grimReaper'))return;
  try{
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    reaperAudio??=new Audio();
    if(reaperAudio.state==='suspended')reaperAudio.resume().catch(()=>{});
  }catch{}
}
document.addEventListener('pointerdown',primeReaperBell,true);
document.addEventListener('keydown',primeReaperBell,true);
function tollReaperBell(){
  const audio=reaperAudio;
  if(audio?.state!=='running')return;
  try{
    // Inharmonic partials of a single struck bell, with faster decay at the rim.
    const t=audio.currentTime,output=audio.createGain();
    output.connect(audio.destination);
    for(const [hz,level,decay] of [[174,.12,2.6],[350,.09,2.3],[419,.055,1.7],[526,.045,1.45],[696,.075,1.64],[922,.032,1],[1460,.024,.52],[2133,.012,.16]]){
      const partial=audio.createOscillator(),amp=audio.createGain();
      partial.frequency.value=hz;
      amp.gain.setValueAtTime(0,t);
      amp.gain.linearRampToValueAtTime(level,t+.009);
      amp.gain.exponentialRampToValueAtTime(.0001,t+decay);
      partial.connect(amp).connect(output);
      partial.start(t);partial.stop(t+decay);
    }
    return ()=>output.gain.setTargetAtTime(0,audio.currentTime,.028);
  }catch{}
}
function reaperDial(){
  const marks=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  const ticks=Array.from({length:60},(_,i)=>`<path transform="rotate(${6*i})" d="M0 -168v${i%5?5:12}" stroke-width="${i%5?1.1:3}"/>`).join('');
  const hours=marks.map((n,i)=>`<g transform="rotate(${i*30})">
    <path d="M0 -199l7 12-7 12-7-12Z M0 -117Q-9 -70 -31 -116Q-28 -63 0 -35Q28 -63 31 -116Q9 -70 0 -117Z" stroke-width=".9"/>
    <text x="0" y="-130" text-anchor="middle" stroke="none" fill="#ffe2a1" font-size="23">${n}</text>
  </g>`).join('');
  return `<svg viewBox="-202 -202 404 404" aria-hidden="true" fill="none" stroke="#e7ba68">
    <circle r="184" stroke-width="3"/><circle r="178"/><circle r="171" stroke-width="2"/>
    <circle r="120"/><circle r="115"/><circle r="98" stroke-dasharray="1 4"/>
    <circle r="48"/><circle r="52"/>${ticks}${hours}
    <g fill="#fadc94" stroke="#ffedbe">
      <path d="M0 29l-5-16 3-96-5-8 7-22 7 22-5 8 3 96Z" transform="rotate(30)"/>
      <path class="reaper-minute" d="M0 36l-4-12 2-128-4-10 6-20 6 20-4 10 2 128Z"/>
      <circle r="10" fill="#721328" stroke-width="3"/>
    </g></svg>`;
}
async function showReaperClock(e,context){
  const duration={normal:2600,fast:1300,off:0}[skillEffectsMode];
  if(!duration||reducedMotion||document.hidden||context.skillSkipped||!canAnimate(context))return;
  const rect=board.getBoundingClientRect(),{col,row}=Display.toDisplay(e,portraitView),{cols,rows}=Display.dimensions(portraitView);
  const size=rect.height/rows,x=rect.left+(col+.5)*rect.width/cols,y=rect.top+(row+.5)*size;
  const layer=document.createElement('div');
  layer.className='reaper-clock';
  layer.style.setProperty('--reaper-time',duration+'ms');
  layer.innerHTML=`<div class="reaper-sky"><div class="reaper-dial">${reaperDial()}</div></div>
    <div class="reaper-title">死神のⅩⅢ 発動</div>
    <div class="reaper-target"><span>ⅩⅢ</span></div>`;
  const mark=layer.querySelector('.reaper-target');
  mark.dataset.target=e.targetId;
  Object.assign(mark.style,{left:x+'px',top:y+'px',width:size+'px'});
  layer.style.setProperty('--reaper-focus',`${size*.49}px at ${x}px ${y}px`);
  mark.firstElementChild.style.bottom=Math.min(size*.91,y-Math.max(36,Math.min(innerWidth,innerHeight)*.095)-size/2)+'px';
  if(y>innerHeight*.74)layer.classList.add('reaper-title-top');
  document.body.append(layer);
  const mute=tollReaperBell();
  await new Promise(resolve=>{
    const finish=event=>{
      if(event){event.preventDefault();event.stopImmediatePropagation();skipClickUntil=performance.now()+400;}
      clearTimeout(timer);layer.remove();document.removeEventListener('keydown',key,true);
      if(event||document.hidden)mute?.();
      if(activeSkillFinish===finish)activeSkillFinish=null;
      resolve();
    };
    const key=event=>{if(['Enter',' ','Escape'].includes(event.key))finish(event);};
    const timer=setTimeout(finish,duration);
    activeSkillFinish=finish;
    layer.addEventListener('pointerdown',finish);
    layer.addEventListener('click',finish);
    document.addEventListener('keydown',key,true);
  });
}


async function animateEvents(events, context) {
  const speed=context.skillHits?1:(context.battleSpeed||battleSpeed);
  const lastSupport=events.findLast(e=>e.type==='attack'&&e.followUp);
  const battleVisual=(el,frames,options,ctx)=>playVisual(el,frames,{...options,duration:options.duration/speed},ctx);
  for(const e of events) {
    if(context.generation!==generation)return;
    if(e.type==='reaperXIII'){clearSupportEye095();await showReaperClock(e,context);continue;}
    if(e.type==='transform'){
      // Reconcile only this figure; later attack/death events still need their original DOM nodes.
      const figure={...e.before,divineForm:'ascended'},el=unitElements.get(e.unitId);
      if(el&&e.before){el.querySelector('.emoji').innerHTML=characterHTML(figure);el.dataset.characterKey=characterKey(figure);}
      if(e.automatic&&e.before&&!context.skillSkipped){
        const automatic={...context,actor:e.before,targetId:e.unitId,targetPoint:null,skipVisual:false};
        await playSkillPresentation({skillId:e.skillId,name:SKILLS[e.skillId].name},automatic);
      }
      continue;
    }
    if(e.type==='annihilate'){toast(`${MASTER[e.unitType].name}は${e.reason==='ancestralRite'?'必殺の直接撃破':'終焉技'}で消滅（捕獲・獲得抽選なし）`);continue;}
    if(e.type==='ancestralAbsorb'){toast(`戦闘中：最大HP・現在HP＋${e.hp}／ATK＋${e.atk}`);continue;}
    if(e.type==='consume'){paintUnits();continue;}
    if(e.type==='skill'){if(!context.skillAction)toast(`《${e.name}》発動`);continue;}
    if(e.type==='capture') {
      if(context.skillHits){const flight=playCaptureVisuals([e],context);context.captureVisuals=Promise.all([context.captureVisuals,flight]);}
      else context.captureVisuals??=playCaptureVisuals(events,context);
      toast(`${['S','A'].includes(e.rank)?'✦ ':''}${e.rank}ランク ${e.side==='player'?'捕獲！':'敵が捕獲！'} ${MASTER[e.unitType].name}${e.newlyOwned?' · 永続所有が確定':'（戦闘中の手駒）'}`,e.rank,e);
      continue;
    }
    if(e.type==='captureFailed'){toast(`捕獲失敗 · ${e.rank} ${MASTER[e.unitType].name}（${Math.round(e.chance*100)}%）は戦闘から消失。`);continue;}
    if(!canAnimate(context)){clearSupportEye095();continue;}
    if(e.type==='deploy') {
      const unit=find(e.unitId);if(!unit)continue;
      paintUnits();paintHighlights();const el=unitElements.get(e.unitId);if(!el)continue;
      board.dataset.animation='deploy';
      await battleVisual(el,[{opacity:0,transform:'translateY(-9px) scale(.7)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:reducedMotion?1:190,easing:'ease-out'},context);
    }
    if(e.type==='guard'&&context.skillHits){const point=context.positions.get(e.unitId);if(point){const cue=showPassiveCue(e.name||'守護',point);setTimeout(()=>cue.remove(),160);}continue;}
    if(e.type==='guard') {
      const guardian=unitElements.get(e.unitId),point=context.positions.get(e.unitId);
      if(!guardian||!point)continue;
      board.dataset.animation='guard';
      const cue=showPassiveCue(e.name||'守護',point);
      cue.dataset.sourceId=e.unitId;cue.dataset.effect='guard';
      try {
        await battleVisual(guardian.querySelector('.token'),[{filter:'brightness(1)'},{filter:'brightness(1.8) drop-shadow(0 0 8px #cce5c0)'},{filter:'brightness(1)'}],{duration:reducedMotion?1:context.guardDuration},context);
      } finally {cue.remove();}
    }
    if(e.type==='displace') {
      board.dataset.animation='displace';
      await Promise.all(e.moves.map(async move=>{
        const el=unitElements.get(move.unitId);if(!el)return;
        const complete=await battleVisual(el,[displayPosition(move.from),displayPosition(move.to)],{duration:reducedMotion?1:280,easing:'ease-out',fill:'forwards'},context);
        if(complete){placeUnit(el,move.to);context.positions.set(move.unitId,move.to);}
      }));
    }
    if(e.type==='move') {
      const el=unitElements.get(e.unitId);if(!el)continue;
      board.dataset.animation='move';
      const complete=await battleVisual(el,[e.from,...e.path].map(point=>displayPosition(point)),{duration:reducedMotion?1:Math.max(240,e.path.length*145),easing:'ease-in-out',fill:'forwards'},context);
      // A canceled old projection must never overwrite the reconciled position.
      if(complete){placeUnit(el,e.to);context.positions.set(e.unitId,e.to);}
    }
    if(e.type==='heal'){
      const point=context.positions.get(e.targetId),target=unitElements.get(e.targetId);
      if(point){const cue=document.createElement('span');cue.className='floating-damage healing';cue.textContent='＋'+e.amount;Object.assign(cue.style,displayPosition(point,.5,.35));pieceLayer.append(cue);setTimeout(()=>cue.remove(),700);}
      if(target)paintBoardHp(target,e.hpAfter,e.maxHp||context.maxHp.get(e.targetId));continue;
    }
    if(e.type==='statusDamage'){
      const point=context.positions.get(e.targetId),target=unitElements.get(e.targetId);
      if(point){const damage=document.createElement('span');damage.className='floating-damage status-damage '+e.kind;damage.dataset.recipientId=e.targetId;damage.dataset.originalTargetId=e.targetId;damage.innerHTML=Icon.glyph(({poison:'☠',charm:'♡',bleed:'🩸',reflection:'◇'}[e.kind]||'✦'),16)+' −'+e.damage;Object.assign(damage.style,displayPosition(point,.5,.35));pieceLayer.append(damage);setTimeout(()=>damage.remove(),700);}
      if(target)paintBoardHp(target,e.hpAfter,e.maxHp||context.maxHp.get(e.targetId));
      if(context.skillHits)await context.pauseHit();else if(target)await battleVisual(target.querySelector('.token'),[{filter:'brightness(1.5)'},{filter:'brightness(1)'}],{duration:reducedMotion?1:170},context);
      continue;
    }
    if(e.type==='attack'&&context.skillHits){
      const point=context.positions.get(e.targetId),target=unitElements.get(e.targetId);
      if(point){const damage=document.createElement('span');damage.className='floating-damage';damage.dataset.recipientId=e.targetId;damage.dataset.originalTargetId=e.originalTargetId||e.targetId;damage.dataset.hitIndex=context.hitIndex++;damage.textContent=e.dodged?'回避':e.damage===0?'0':`−${e.damage}`;Object.assign(damage.style,displayPosition(point,.5,.35));pieceLayer.append(damage);setTimeout(()=>damage.remove(),700);}
      if(target)paintBoardHp(target,e.hpAfter,e.maxHp||context.maxHp.get(e.targetId));
      await context.pauseHit();continue;
    }
    if(e.type==='attack') {
      const attacker=unitElements.get(e.unitId),target=unitElements.get(e.targetId);
      if(!attacker||!target)continue;
      board.dataset.animation=e.followUp?'support':'attack';
      const actorPoint=context.positions.get(e.unitId),targetPoint=context.positions.get(e.targetId);
      if(!actorPoint||!targetPoint)continue;
      const aimPoint=context.positions.get(e.originalTargetId)||targetPoint;
      const a=Display.toDisplay(actorPoint,portraitView),t=Display.toDisplay(aimPoint,portraitView);
      const {cols,rows}=Display.dimensions(portraitView),rect=board.getBoundingClientRect();
      const dx=(t.col-a.col)/cols*rect.width,dy=(t.row-a.row)/rows*rect.height,dist=Math.hypot(dx,dy)||1;
      if(e.followUp&&e.supportFirstHit){
        if(supportEye095?.until)await holdSupport104(context);
        if(!canAnimate(context))continue;
        showSupportEye100(e,speed,context);
      }
      const cue=e.counter?showPassiveCue(e.reaction==='mikiri'?'見切':'反撃',actorPoint):null;
      if(cue){cue.dataset.sourceId=e.unitId;cue.dataset.effect='counter';}
      let complete;
      try {
        complete=await battleVisual(attacker.querySelector('.token'),[{transform:'translate(0,0)'},{transform:`translate(${dx/dist*15}px,${dy/dist*15}px) scale(1.06)`},{transform:'translate(0,0)'}],{duration:reducedMotion?1:e.followUp?context.supportDuration:220,easing:'ease-out'},context);
      } finally {if(!e.followUp)cue?.remove();}
      if(!complete||!target.isConnected)continue;
      const damage=document.createElement('span');damage.className='floating-damage';damage.textContent=e.dodged?'回避':`−${e.damage}`;
      damage.dataset.recipientId=e.targetId;damage.dataset.originalTargetId=e.originalTargetId||e.targetId;
      Object.assign(damage.style,displayPosition(targetPoint,.5,.35));pieceLayer.appendChild(damage);
      const hp=e.hpAfter??find(e.targetId)?.hp??0;
      paintBoardHp(target,hp,e.maxHp||context.maxHp.get(e.targetId));
      if(!e.dodged)await battleVisual(target.querySelector('.token'),[{transform:'translateX(0)',filter:'brightness(2)'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(0)',filter:'brightness(1)'}],{duration:reducedMotion?1:e.followUp?100:220},context);
      setTimeout(()=>damage.remove(),700);
      if(e===lastSupport&&supportEye095?.until){
        await holdSupport104(context,400/speed);
        clearSupportEye095();
      }
    }
    if(e.type==='death'&&context.skillHits){unitElements.get(e.unitId)?.remove();unitElements.delete(e.unitId);continue;}
    if(e.type==='death') {
      const el=unitElements.get(e.unitId),point=context.positions.get(e.unitId);
      if(el&&point) {
        board.dataset.animation='death';placeUnit(el,point);
        const complete=await battleVisual(el,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.7) translateY(-10px)'}],{duration:reducedMotion?1:context.deathDuration,fill:'forwards'},context);
        if(complete){el.remove();unitElements.delete(e.unitId);}
      }
    }
  }
}

// Each participant owns one interval, including the time spent on all their hits.
function holdSupport104(context,after=0){
  const chain=supportEye095;
  if(!chain?.until||chain.context!==context||!canAnimate(context))return;
  const ms=Math.max(0,chain.until-performance.now())+after;
  if(!ms)return;
  return new Promise(resolve=>{
    const finish=()=>{clearTimeout(timer);chain.finish=null;resolve();};
    const timer=setTimeout(finish,ms);
    chain.finish=finish;
  });
}
function clearSupportEye095(){
  supportEye095?.finish?.();
  supportEye095?.skip?.abort();
  supportEye095?.layer.remove();
  supportEye095=null;
}
function showSupportEye100(event,speed,context){
  if(!event.followUp||!event.supportFirstHit||event.counter||event.reaction||!canAnimate(context)||
     context.skillSkipped||document.hidden)return;
  const n=event.supportNumber,actor=unitElements.get(event.unitId),src=CHARACTER_MEDIA[actor?.dataset.characterKey]?.face;
  if(!Number.isInteger(n)||n<1)return;
  if(supportEye095?.context!==context){
    clearSupportEye095();
    const layer=document.createElement('div');
    layer.className='support-chain100';layer.setAttribute('aria-hidden','true');
    layer.dataset.side=actor.classList.contains('enemy')?'enemy':'player';
    document.body.append(layer);
    supportEye095={context,layer,rows:[],last:0};
  }
  const chain=supportEye095,index=(n-1)%6;
  if(n<=chain.last)return;
  chain.last=n;
  const score=document.createElement('div');
  score.className='support-score100';score.dataset.sourceId=event.unitId;score.dataset.effect='support';
  score.append(document.createElement('b'),document.createElement('span'));
  score.firstChild.textContent=n+' HIT';score.lastChild.textContent=event.supportPercent+'%';
  if(chain.score)chain.score.replaceWith(score);else chain.layer.append(score);
  chain.score=score;
  // Keep the existing numerical feedback even when cut-ins are disabled.
  if(!src||skillEffectsMode==='off'||reducedMotion)return;
  const row=document.createElement('div'),img=document.createElement('img');
  row.className='support-eye095';row.style.gridRow=String(index+1);row.dataset.sourceId=event.unitId;
  row.style.setProperty('--enter-ms',(skillEffectsMode==='fast'?60:180)/speed+'ms');
  chain.until=skillEffectsMode==='normal'?performance.now()+400/speed:0;
  if(chain.until&&!chain.skip&&!context.skillAction){
    // Skill chains already have the skip handlers installed by showSkillDamage.
    chain.skip=new AbortController();
    const skip=ev=>{
      if(ev.type==='keydown'&&!['Enter',' ','Escape'].includes(ev.key))return;
      ev.preventDefault();ev.stopImmediatePropagation();skipClickUntil=performance.now()+400;
      context.skipVisual=context.skillSkipped=true;
      clearSupportEye095();
      for(const animation of activeAnimations)animation.cancel();
    };
    for(const type of ['pointerdown','keydown'])document.addEventListener(type,skip,{capture:true,signal:chain.skip.signal});
  }
  img.alt='';img.draggable=false;img.src=src;row.append(img);
  if(chain.rows[index])chain.rows[index].replaceWith(row);else chain.layer.append(row);
  chain.rows[index]=row;
}
function showPassiveCue(text,point) {
  const cue=document.createElement('span');cue.className='passive-cue';cue.innerHTML=Icon.text(text,13);
  Object.assign(cue.style,displayPosition(point,.5,.25));pieceLayer.appendChild(cue);return cue;
}

async function presentAutomaticDescents(events=[]) {
  if(!events.some(e=>e.type==='transform'&&e.automatic))return;
  const token=generation,previous=busy;busy=true;render();
  const context={generation:token,revision:projectionRevision,skipVisual:false,positions:new Map(state.units.map(u=>[u.id,{x:u.x,y:u.y}])),maxHp:new Map(state.units.map(u=>[u.id,u.maxHp]))};
  try{await animateEvents(events.filter(e=>e.type==='transform'),context);}
  finally{if(token===generation){busy=previous;render();}}
}

async function doAction(action) {
  if(homeVisible||busy||!['player','enemy'].includes(state.phase))return;
  const token=generation;
  const context={generation:token,revision:projectionRevision,skipVisual:false,positions:new Map(state.units.map(u=>[u.id,{x:u.x,y:u.y}])),maxHp:new Map(state.units.map(u=>[u.id,u.maxHp])),actor:state.units.find(u=>u.id===action.unitId)?{...state.units.find(u=>u.id===action.unitId)}:null,targetId:action.targetId,targetPoint:action.type==='ultimate'&&Number.isInteger(action.x)&&Number.isInteger(action.y)?{x:action.x,y:action.y}:null};
  const result=commitExplorationChange(()=>Engine.act(state,action));
  if(!result)return;
  // Saved atomically before presentation.
  // Bound added presentation time as more passives fire; combat still resolves in the engine once.
  context.battleSpeed=battleSpeed;context.supportDuration=150;
  context.guardDuration=Math.max(25,Math.min(90,220/Math.max(1,result.events.filter(e=>e.type==='guard').length)));
  context.deathDuration=Math.max(45,Math.min(230,460/Math.max(1,result.events.filter(e=>e.type==='death').length)));
  presentationContext=context;attackMode=false;ambushDestination=null;selectedId=null;selectedHandId=null;busy=true;render(true);
  try {
    const skill=result.events.find(e=>e.type==='skill');
    if(skill){context.displacements=result.events.filter(e=>e.type==='displace');context.skillAction=true;const shown=await playSkillPresentation(skill,context);if(shown)await showSkillDamage(result.events,context);context.skipVisual=true;}
    if(!context.skillEventsHandled)await animateEvents(result.events,context);
    clearSupportEye095();
    await context.captureVisuals;
  } catch(error) {console.error(error);}
  finally {clearSupportEye095();if(presentationContext===context)presentationContext=null;delete board.dataset.animation;}
  if(token!==generation)return;
  busy=false;selectedId=null;selectedHandId=null;render();
  if(['victory','defeat','clear'].includes(state.phase)) {await sleep(reducedMotion?1:300);showResult();}
  else if(state.phase==='enemy') scheduleEnemy();
}
async function scheduleEnemy() {
  const token=generation;
  await sleep(reducedMotion?30:620/battleSpeed);
  if(!homeVisible&&token===generation&&state.phase==='enemy'&&!busy)await doAction(Engine.chooseAI(state));
}
$('normalAttackBtn').addEventListener('click',()=>{
  const u=selected();
  if(busy||!overlay.hidden||state.phase!=='player'||u?.side!=='player'||!Engine.targets(state,u.id).length)return;
  attackKind='attack';attackMode=true;render();
});

$('ultimateSkillBtn').addEventListener('click',startUltimate);
$('cancelAttackBtn').addEventListener('click',()=>{attackMode=false;render();});
function restoreFormationActions() {
  const home=$('formationActions');
  if(!home)return;
  for(const id of ['returnHomeBtn','nextFloorBtn']) {
    const button=$(id);if(!button||button.parentElement!==$('portraitControls'))continue;
    button.textContent=button.dataset.originalLabel;
    home.insertBefore(button,id==='returnHomeBtn'?$('trainBtn'):null);
  }
}
function syncPrimaryControls() {
  restoreFormationActions();
  const placing=state.phase==='placement',victory=state.phase==='victory';
  const inBattle=['player','enemy'].includes(state.phase),compact=document.body.classList.contains('compact-landscape'),bar=$('portraitControls'),header=$('utilityActions');
  const victoryCommands=victory&&modalMode==='formation'&&!overlay.hidden&&!modal.classList.contains('showcase-modal');
  document.body.classList.toggle('victory-commands',victoryCommands);
  const barParent=victoryCommands?document.body:compact?$('menuPanel'):$('portraitControlsSlot');
  if(bar.parentElement!==barParent)barParent.append(bar);
  const place=(id,parent,before=null)=>{const button=$(id);if(button.parentElement!==parent)parent.insertBefore(button,before);};
  for(const id of ['uniqueSkillBtn','ultimateSkillBtn']){place(id,$('skillActions'));$(id).hidden=true;}
  place('waitBtn',bar);place('menuBtn',inBattle||compact?header:bar);
  const layoutChanged=document.body.classList.contains('in-board-commands')!==inBattle;
  document.body.classList.toggle('in-board-commands',inBattle);bar.hidden=inBattle;
  $('menuBtn').textContent=inBattle||compact?'☰':'メニュー';$('menuBtn').setAttribute('aria-label','メニュー');
  place('logBtn',$('menuOptions'),$('helpBtn'));
  $('waitBtn').hidden=victory||inBattle;$('menuBtn').hidden=victory;
  $('autoPlaceBtn').hidden=!placing;$('autoPlaceBtn').disabled=busy;
  for(const id of ['uniqueSkillBtn','ultimateSkillBtn'])$(id).hidden=true;
  $('logBtn').textContent='戦闘ログ';$('logBtn').setAttribute('aria-label','戦闘ログ');
  if(victoryCommands)for(const [id,label]of [['returnHomeBtn','帰還'],['nextFloorBtn','次の階層へ']]) {
    const button=$(id);if(!button)continue;
    button.dataset.originalLabel=button.textContent;bar.append(button);button.textContent=label;
  }  if(layoutChanged)fitBattleLayout();
}

function autoPlace() {
  if(busy||!overlay.hidden||state.phase!=='placement')return;
  const result=Engine.autoPlacement(state);if(!result.ok){toast(result.error);return;}
  selectedId=null;selectedHandId=null;saveState();render();toast('従来の自動配置に戻した。');
}
$('autoPlaceBtn').addEventListener('click',autoPlace);
new ResizeObserver(fitNormalPortrait).observe($('normalPortrait'));
for(const name of ['menu','log']) {
  $(name+'Btn').addEventListener('click',()=>{
    toggleFlyout(name);
  });
  $('close'+(name==='menu'?'Menu':'Log')+'Btn').addEventListener('click',()=>{
    closeFlyouts();$('menuBtn').focus();
  });
}
document.addEventListener('click',event=>{
  if(!event.target.closest('.flyout,#menuBtn,#logBtn'))closeFlyouts();
});
$('waitBtn').addEventListener('click',async()=>{
  if(state.phase==='placement') {
    if(busy||!overlay.hidden)return;
    const result=commitExplorationChange(()=>Engine.confirmPlacement(state));if(!result)return;
    closeFlyouts();
    clearTimeout(toastTimer);$('toast').classList.remove('show');
    selectedId=null;selectedHandId=null;attackMode=false;render();await presentAutomaticDescents(result.events);return;
  }
  return; // Battle wait is offered in the selected friendly piece's tray.
});
function rewardsHTML() {
  return state.lastRewards.length?state.lastRewards.map(type=>`<span class="loot-chip">${characterHTML(type)} ${MASTER[type].name} × 1</span>`).join(''):'<p>今回は新しい所有獲得なし。所有している手駒は保持されるよ。</p>';
}
function playerRankHTML() {
  const p=PlayerProgress.ensure(state),capacity=PlayerProgress.capacity(p.rank),next=PlayerProgress.nextUnlock(p.rank);
  return `<section class="player-rank-card" aria-label="プレイヤーランク"><div><span class="eyebrow">PLAYER RANK</span><strong>Rank.${p.rank}</strong><span class="player-exp">EXP ${p.exp} / ${PlayerProgress.required(p.rank)}</span></div><progress value="${p.exp}" max="${PlayerProgress.required(p.rank)}" aria-label="プレイヤーEXP"></progress><p>初期編成上限 <b>${capacity}体</b>（王を含む） · ${next?`次の枠はRank.${next}`:'最大12体解放済み'}<br>永久獲得抽選 <b>${Acquisition.attempts(p.rank)}回</b> · ${Acquisition.nextUnlock(p.rank)?`次の抽選権はRank.${Acquisition.nextUnlock(p.rank)}`:'抽選権は最大5回'}<br>獲得率ボーナス ＋${Acquisition.bonus(p.rank).toLocaleString('ja-JP',{maximumFractionDigits:2})}ポイント（ランク別上限・覚醒換算前）<br>勝利結晶 ＋${p.rank-1}%${Engine.formationLimit(state)!==capacity?` · この探索は${Engine.formationLimit(state)}体まで。新しい枠は次回から。`:''}</p></section>`;
}
function rankRewardsHTML() {
  const rewards=state.player?.pendingRewards||[];if(!rewards.length)return '';
  const legacy=rewards.filter(r=>r.type);
  return `<section id="rankRewards" class="rank-rewards" aria-label="ランクアップ報酬"><span class="eyebrow">RANK UP · REWARDS RECEIVED</span><h3>Rank.${rewards[0].rank-1} → ${rewards.at(-1).rank}</h3><p>経験の結晶 ＋${rewards.reduce((sum,r)=>sum+r.crystals,0)} EXP${legacy.length?` · 旧版で獲得済みの手駒 ${legacy.length}体`:''}</p>${legacy.length?`<div class="rank-reward-items">${legacy.map(r=>`<span class="rank-gift">${handFaceHTML(r.type)} ${MASTER[r.type].name}</span>`).join('')}</div>`:''}<p>編成枠・抽選権の解放はプレイヤーRankに応じて更新。新しい手駒は勝利後の獲得抽選で迎えよう。</p></section>`;
}
function acknowledgeRankRewards() {
  const panel=$('rankRewards');if(!panel)return;
  const token=generation,ranks=new Set(state.player.pendingRewards.map(r=>r.rank));
  requestAnimationFrame(()=>{if(token!==generation||!panel.isConnected)return;state.player.pendingRewards=state.player.pendingRewards.filter(r=>!ranks.has(r.rank));saveState();});
}
let acquisitionSelectedId=null,acquisitionPresenting=false;
const acquisitionPercent=chance=>(chance*100).toLocaleString('ja-JP',{maximumFractionDigits:2})+'%';
function showAcquisition() {
  const q=state.acquisition;if(!q||!Engine.acquisitionPending(state)){showResult();return;}
  const pending=q.pendingResult!=null?q.results[q.pendingResult]:null;
  if(pending?.revealed&&q.destination){showAcquisitionDestination();return;}
  const candidates=q.candidates.slice().sort((a,b)=>Acquisition.ranks.indexOf(Growth.rank(a))-Acquisition.ranks.indexOf(Growth.rank(b))||Growth.stars(b)-Growth.stars(a)||Growth.level(b)-Growth.level(a)||a.unitId.localeCompare(b.unitId));
  if(!candidates.some(p=>p.unitId===acquisitionSelectedId&&!p.acquiredId))acquisitionSelectedId=candidates.find(p=>!p.acquiredId)?.unitId||null;
  const last=pending||q.results.at(-1),locked=!!pending||acquisitionPresenting;
  openModal('acquisition',`<div class="modal-title"><div><div class="eyebrow">ROYAL RECRUITMENT · ${state.floor}F VICTORY</div><h2 id="modalTitle">一体を選び、仲間へ。</h2><p>参照Rank.${q.referenceRank} · 残り抽選権 <b id="acquisitionRemaining">${q.remaining}</b> / ${q.total}回<br>成功・失敗とも1回消費。失敗した個体には再挑戦できる。</p></div></div><div class="acquisition-feedback ${pending?'is-revealing':''} ${last?.success?'is-success':'is-failure'}" role="status" aria-live="polite">${last?`${MASTER[q.candidates.find(p=>p.unitId===last.unitId).type].name} — ${last.success?'永久獲得成功！':'獲得失敗'}${!last.success&&q.remaining?' · 再挑戦できる':''}`:'戦闘中の捕獲は、この戦闘での手駒。永久所有はここで確定する。'}</div><div class="acquisition-grid">${candidates.map(p=>`<button class="acquisition-card ${p.acquiredId?'is-acquired':''}" data-acquisition-id="${p.unitId}" data-rank="${Growth.rank(p)}" aria-pressed="${p.unitId===acquisitionSelectedId}" ${locked||p.acquiredId?'disabled':''}><span class="hand-icon">${handFaceHTML(p.type)}</span><b>${roleHTML098(p)}${characterInfo(p).name}</b><span>${rankText(p)} · Lv.${Growth.level(p)} · ${starHTML(p)}</span><strong>${acquisitionPercent(p.chance)}</strong><small>#${p.unitId} · ${p.acquiredId?'獲得済み':last?.unitId===p.unitId&&!last.success?'失敗・再挑戦可能':'未獲得'}</small></button>`).join('')}</div><div class="modal-actions"><button id="abandonAcquisitionBtn" ${locked?'disabled':''}>残りの抽選を放棄</button><button id="acquireBtn" class="primary" ${locked||!acquisitionSelectedId||q.done?'disabled':''}>選択した個体の獲得抽選</button></div>`);
  modal.querySelectorAll('[data-acquisition-id]').forEach(button=>button.onclick=()=>{if(acquisitionPresenting)return;acquisitionSelectedId=button.dataset.acquisitionId;showAcquisition();});
  $('acquireBtn').onclick=()=>{
    if(acquisitionPresenting)return;
    const result=commitExplorationChange(()=>Engine.acquire(state,acquisitionSelectedId));if(!result)return;
    render();showAcquisition();
  };
  $('abandonAcquisitionBtn').onclick=()=>{
    if(acquisitionPresenting)return;
    openModal('acquisitionAbandon',`<div class="eyebrow">END RECRUITMENT</div><h2 id="modalTitle">残り${q.remaining}回の抽選を放棄する？</h2><p>未獲得の捕獲手駒は引き継がれない。抽選権は次の階層へ繰り越せない。</p><div class="modal-actions"><button id="cancelAcquisitionAbandon">抽選へ戻る</button><button id="confirmAcquisitionAbandon" class="primary">放棄して進む</button></div>`);
    $('cancelAcquisitionAbandon').onclick=showAcquisition;
    $('confirmAcquisitionAbandon').onclick=()=>{const result=Engine.abandonAcquisition(state);if(!result.ok){toast(result.error);return;}saveState();render();showResult();};
  };
  if(pending&&!acquisitionPresenting) {
    acquisitionPresenting=true;busy=true;
    const token=generation,duration={normal:1500,fast:750,off:0}[skillEffectsMode];
    modal.style.setProperty('--acquisition-duration',duration+'ms');
    sleep(duration).then(()=>{if(token!==generation)return;const saved=commitExplorationChange(()=>{state.acquisition.results[state.acquisition.pendingResult].revealed=true;if(state.acquisition.destination)return {ok:true};return Engine.acknowledgeAcquisition(state);});acquisitionPresenting=false;busy=false;render();if(!saved)return;if(state.acquisition.destination)showAcquisitionDestination();else if(state.acquisition.done)showResult();else showAcquisition();});
  }
}
// WD_UI_SOURCE
// EXPEDITION_UI_SOURCE
// SHOWCASE_SOURCE
// LIBRARY_UI_SOURCE
// SUMMON_UI_SOURCE
// SHOP_UI_SOURCE
// DEVELOPMENT_UI_SOURCE
let initialChoices=[],initialStartMode="";
function initialChoiceAllowed(type){return initialChoices.length<ARMY_RULES.initialChoiceCount&&(!MASTER[type].named||!initialChoices.includes(type));}
function selectInitialChoice(type){if(!initialChoiceAllowed(type))return;initialChoices.push(type);showInitialChoice();}
function showInitialDetails(type){
  const p={type,level:1,awakening:1},m=characterInfo(p),stats=Growth.stats(p),skill=SKILLS[SKILL_LOADOUTS[type]?.ultimate];
  openModal('initialDetails',`<div class="piece-detail"><div class="detail-gallery">${characterHTML(p,'art')}</div><div class="detail-copy"><div class="eyebrow">FIRST COMPANION · No.${m.number}</div><h2 id="modalTitle">${m.name} ${namedBadge(type)}</h2>${roleHTML098(p,'detail')}<p>${rankText(p)} · Lv.1 · ${starHTML(p)}</p><div class="detail-stats"><span>HP<b>${stats.hp}</b></span><span>ATK<b>${stats.atk}</b></span><span>MOV<b>${m.move}</b></span><span>RNG<b>${m.range}</b></span></div>${skillBrief098(p)}${passiveDetailsHTML(p)}${skill?`<details><summary>必殺 · ${skill.name}</summary><p>${skill.description}</p>${skillRangeHTML(skill)}</details>`:'<p>必殺未設定</p>'}<div class="modal-actions"><button id="initialDetailsBack">選択へ戻る</button><button id="initialDetailsAdd" class="primary" ${initialChoiceAllowed(type)?'':'disabled'}>この手駒を選ぶ</button></div></div></div>`);
  $('initialDetailsBack').onclick=showInitialChoice;$('initialDetailsAdd').hidden=!initialStartMode;$('initialDetailsAdd').onclick=()=>selectInitialChoice(type);
}
function finishInitialChoice0861(mode){
  if(busy||(mode==='test'&&initialChoices.length!==2))return;
  busy=true;const r=commitExplorationChange(()=>Engine.completeInitialChoice(state,initialChoices,mode));busy=false;
  if(!r){showInitialChoice();return;}
  if(mode==='normal'){leaveHome();closeModal();render();showFormation();return;}
  const placement=commitExplorationChange(()=>Engine.preparePlacement(state));if(placement)leaveHome();closeModal();render();if(!placement)showFormation();
}
function showInitialChoice(){
  if(Storage.readFailed()){
    openModal('loadError',`<div class="eyebrow">SAVE DATA PROTECTED</div><h2 id="modalTitle">保存データを読み込めなかった</h2><p>元の保存データは保持しているよ。新規データとして上書きせず、再読込を試してね。全初期化はメニュー→設定→データ管理の確認操作から行える。</p><div class="modal-actions"><button id="retryLoad">再読込</button><button id="loadBackupBtn">バックアップから復元</button><button id="loadErrorMenu">メニュー</button></div>`);
    $('loadBackupBtn').onclick=()=>showBackupData084(showInitialChoice);$('retryLoad').onclick=()=>location.reload();$('loadErrorMenu').onclick=event=>{event.stopPropagation();modalMode='';closeModal();$('menuBtn').click();};return;
  }
  if(!initialStartMode){
    const types=['knight','archer','hamster','pebble'];
    openModal('initialChoice',`<div class="starter-header"><div class="eyebrow">YOUR FIRST COMPANIONS</div><h2 id="modalTitle">最初の仲間と、世界の底へ。</h2><p>通常スタートはFランク4体を各1体永久所有。全員Lv.1・EXP0・★1。王＋セオ・カヤ・ソル＆ルナ・コロの計5体で出撃できるよ。ソル＆ルナは2人で1駒。</p></div><div class="starter-candidates">${types.map(type=>`<article class="collection-card initial-starter-card"><span class="initial-starter-face">${faceHTML(type)}</span><b>${roleHTML098(type)}${MASTER[type].name}</b><span>F · Lv.1 · ★1</span><button data-start-info="${type}">性能・特性・必殺を見る</button></article>`).join('')}</div><div class="starter-footer"><button id="initialRestoreBackup" class="quiet">バックアップから復元</button><button id="initialTestMode" class="quiet">テスト用・2体を自由選択</button><button id="initialNormalBegin" class="primary">通常スタート</button></div>`);
    $('initialNormalBegin').onclick=()=>finishInitialChoice0861('normal');$('initialTestMode').onclick=()=>{initialStartMode='test';showInitialChoice();};$('initialRestoreBackup').onclick=()=>showBackupData084(showInitialChoice);modal.querySelectorAll('[data-start-info]').forEach(b=>b.onclick=()=>showInitialDetails(b.dataset.startInfo));return;
  }
  const selected=Array.from({length:ARMY_RULES.initialChoiceCount},(_,i)=>{const type=initialChoices[i];return `<button data-initial-remove="${i}" ${type?'':'disabled'}>${type?`${faceHTML(type)}<span>${MASTER[type].name}<small>選択を解除</small></span>`:`手駒 ${i+1} を選択`}</button>`;}).join('');
  const candidates=Engine.initialCandidates();
  openModal('initialChoice',`<div class="starter-header"><div class="eyebrow">YOUR FIRST COMPANIONS</div><h2 id="modalTitle">お気に入りの2体と、世界の底へ。</h2><p>王は固定。実装済み全${candidates.length}種類から選べる。通常種は同種2体も可、同種NAMEDは1体まで。</p><div class="starter-selected" aria-label="選択した手駒2枠">${selected}</div></div><div class="starter-candidates">${candidates.map(type=>{const p={type,level:1,awakening:1},m=characterInfo(p),stats=Growth.stats(p),skill=SKILLS[SKILL_LOADOUTS[type]?.ultimate];return `<article class="collection-card"><button data-initial-type="${type}" class="starter-pick" ${initialChoiceAllowed(type)?'':'disabled'}>${faceHTML(type)}<b>${roleHTML098(p)}${m.name}</b><span>${rankText(p)} ${m.named?'NAMED':''} · Lv.1 · ${starHTML(p)}</span><small>HP ${stats.hp} · ATK ${stats.atk}<br>MOV ${m.move} · RNG ${m.range}</small></button><button class="quiet starter-info" data-initial-info="${type}">性能・特性・必殺を見る</button><small>${Engine.passivesFor(type).map(p=>p.name).join('・')}<br>必殺：${skill?.name||'未設定'}</small></article>`;}).join('')}</div><div class="starter-footer"><button id="initialMethodBack" class="quiet">開始方法へ戻る</button><button id="initialRestoreBackup" class="quiet">バックアップから復元</button><span role="status" id="initialChoiceCount">${initialChoices.length} / 2体を選択</span><button id="initialChoiceBegin" class="primary" ${initialChoices.length===2?'':'disabled'}>この2体で開始</button></div>`);
  modal.querySelectorAll('[data-initial-type]').forEach(b=>b.onclick=()=>selectInitialChoice(b.dataset.initialType));modal.querySelectorAll('[data-initial-info]').forEach(b=>b.onclick=()=>showInitialDetails(b.dataset.initialInfo));modal.querySelectorAll('[data-initial-remove]').forEach(b=>b.onclick=()=>{initialChoices.splice(Number(b.dataset.initialRemove),1);showInitialChoice();});
  $('initialMethodBack').onclick=()=>{initialStartMode='';showInitialChoice();};$('initialRestoreBackup').onclick=()=>showBackupData084(showInitialChoice);$('initialChoiceBegin').onclick=()=>finishInitialChoice0861('test');
}

function showFormation(){if(Engine.initialChoicePending(state)){showInitialChoice();return;}if(Engine.acquisitionPending(state)){showAcquisition();return;}showShowcase('owned',false,true);}
function showTraining(ownedId=null,backTo=null) {
  if(ownedId===null&&homeVisible){showDevelopment090('training');return;}
  if(!Engine.developmentAvailable(state)&&!(typeof ownedId==='string'&&Engine.canDevelop(state,ownedId)))return;
  const direct=typeof ownedId==='string',owned=direct?[ownedPiece(ownedId)].filter(Boolean):[state.king,...state.roster],balance=state.crystals||0;
  if(!owned.length)return;
  openModal('training',`<div class="training-header"><button id="backToFormationBtn">編成へ戻る</button><div class="eyebrow">GROW YOUR COMPANION</div><h2 id="modalTitle">Lv強化</h2></div><div class="training-scroll"><div id="trainingIdentity" class="management-card"></div><p class="management-card">経験の結晶 残高 <b id="trainingBalance">${balance}</b> EXP · 1結晶＝1EXP</p><div class="training-fields"><label>育てる個体<select id="trainingPieceSelect" aria-label="育てる個体"></select></label><label>投入EXP<input id="trainingAmount" aria-label="投入EXP" type="number" inputmode="numeric" min="1" step="1" max="${balance}" value="${Math.min(100,balance)}"></label><button id="trainingMaxBtn" ${balance?'':'disabled'}>MAX</button></div><p id="trainingAfterBalance" class="management-card" aria-live="polite"></p><div id="trainingPreview" class="growth-comparison" aria-live="polite"></div><div class="modal-actions"><button id="confirmTrainingBtn" class="primary" ${balance?'':'disabled'}>結晶を投入</button></div></div><div class="training-footer"><button id="trainingBottomBackBtn">戻る</button></div>`);
  for(const piece of owned) {
    const option=document.createElement('option');option.value=piece.id;
    option.textContent=`${characterInfo(piece).name} #${piece.id} · Lv.${Growth.level(piece)} · ${starText(piece)} · ${rankText(piece)} · EXP ${piece.exp||0}/${Growth.required(piece)}`;
    $('trainingPieceSelect').appendChild(option);
  }
  function preview() {
    const piece=owned.find(p=>p.id===$('trainingPieceSelect').value),amount=Number($('trainingAmount').value);
    const valid=!!piece&&Engine.canDevelop(state,piece.id)&&Number.isSafeInteger(amount)&&amount>0&&amount<=(state.crystals||0);
    $('trainingPieceSelect').disabled=direct;
    $('trainingIdentity').innerHTML=`<span class="management-face">${faceHTML(piece)}</span><div><b>${characterInfo(piece).name} #${piece.id}</b>${roleHTML098(piece,'detail')}<br>${rankText(piece)} · Lv.${Growth.level(piece)} · ${starHTML(piece)}<br>現在EXP ${piece.exp||0}/${Growth.required(piece)}</div>`;
    $('trainingAfterBalance').textContent=`投入後の残高：${valid?(state.crystals||0)-amount:state.crystals||0} EXP`;
    $('confirmTrainingBtn').textContent=valid?`${amount} EXPで強化する`:'投入EXPを確認してね';
    $('confirmTrainingBtn').disabled=!valid;
    const future={...piece};if(valid)Growth.addEXP(future,amount);
    const live=state.phase==='player'&&Engine.developmentUnit(state,piece.id),health=live?{hp:live.hp,maxHp:live.maxHp,unavailable:false}:Engine.expeditionStatus(state,piece.id);
    const before=live?Engine.battleStats(live):Growth.stats(piece),after=live?Engine.battleStats({...live,level:future.level,exp:future.exp}):Growth.stats(future);
    $('trainingPreview').innerHTML=`<h3>強化前 → 強化後</h3><div class="comparison-grid"><div>Lv.<b>${Growth.level(piece)} → ${Growth.level(future)}</b></div><div>最大HP<b>${before.hp} → ${after.hp}</b></div><div>ATK<b>${before.atk} → ${after.atk}</b></div></div><p>現在HP ${health.hp} → ${health.unavailable?0:health.hp+after.hp-before.hp}${health.unavailable?'（この探索では出撃不可）':''}<br>EXP ${piece.exp||0}/${Growth.required(piece)} → ${future.exp||0}/${Growth.required(future)}<br>最大HPの増加分のみ現在HPに加算・ターン消費なし</p>`;
  }
  $('trainingPieceSelect').addEventListener('change',preview);$('trainingAmount').addEventListener('input',preview);
  $('trainingMaxBtn').addEventListener('click',()=>{$('trainingAmount').value=balance;preview();});
  if(direct)$('backToFormationBtn').textContent=battleDevelopmentReturn?'ステータスへ戻る':'個体詳細へ戻る';
  const returnFromTraining=()=>backTo?backTo():showFormation();
  $('backToFormationBtn').addEventListener('click',returnFromTraining);
  $('trainingBottomBackBtn').addEventListener('click',returnFromTraining);
  $('confirmTrainingBtn').addEventListener('click',async()=>{
    if(busy||$('confirmTrainingBtn').disabled)return;
    const id=$('trainingPieceSelect').value,amount=Number($('trainingAmount').value);
    if(direct&&id!==ownedId)return;
    busy=true;$('confirmTrainingBtn').disabled=true;
    const result=commitExplorationChange(()=>Engine.train(state,id,amount));
    if(!result){busy=false;showTraining(direct?ownedId:null,backTo);return;}
    await presentAutomaticDescents(result.events);busy=false;render();
    if(backTo){backTo();return;}showTraining(direct?ownedId:null,backTo);$('trainingPieceSelect').value=id;$('trainingPieceSelect').dispatchEvent(new Event('change'));
  });
  preview();
}

// Collection navigation keeps its own filters and draws at most one page of cards.
const collectionPageSize=24;
const freshCollectionView=()=>({mode:'individual',role:'',listFilter:'all',query:'',sort:'rank',direction:'desc',rank:'',species:'',favorite:false,formation:false,isNew:false,type:null,page:0});
let collectionView=freshCollectionView();
const ownedPiece=id=>id===state.kingId?state.king:state.roster.find(p=>p.id===id);
const speciesName=code=>code==='RPR'?'死神族（RPR）':code==='THF'?'宝盗族（THF）':code==='YOK'?'妖怪族（YOK）':code==='AQU'?'水棲族（AQU）':code==='GAM'?'賭博族（GAM）':code==='WRA'?'屍霊族（WRA）':code==='DMI'?'亜人族（DMI）':code==='TIM'?'時空族（TIM）':code==='SHD'?'盾姫族（SHD）':code==='VAM'?'吸血族（VAM）':code==='INS'?'昆虫族（INS）':code==='IDL'?'偶像族（IDL）':code==='PSN'?'毒属（PSN）':code==='BOV'?'牛娘属（BOV）':code==='DIV'?'神族（DIV）':code==='HUM'?'人間（HUM）':code==='GOL'?'ゴーレム（GOL）':code==='BST'?'獣（BST）':code==='DEM'?'魔族（DEM）':code==='UND'?'不死族（UND）':code==='DRG'?'竜族（DRG）':code==='UNSET'?'未設定':code;
const passiveDetailsHTML=type=>Engine.passivesFor(type).map(p=>`<details class="passive-description"><summary><b>${p.name}</b></summary><p>${p.description}</p></details>`).join('')||'<p>パッシブなし</p>';

function collectionEntries() {
  const v=collectionView,formation=new Set([state.kingId,...state.formation]),query=v.query.trim().normalize('NFKC').toLocaleLowerCase('ja');
  let rows=[state.king,...state.roster].filter(p=>(!v.role||roleKey098(p)===v.role)&&(!v.type||p.type===v.type)&&(!v.rank||Growth.rank(p)===v.rank)&&(!v.species||OwnedData.species(p.type)===v.species)&&(!v.favorite||p.favorite)&&(!v.formation||formation.has(p.id))&&(!v.isNew||p.isNew)&&(v.listFilter!=='chosen'||formation.has(p.id))&&(v.listFilter!=='reserve'||!formation.has(p.id))&&(!query||characterInfo(p).name.normalize('NFKC').toLocaleLowerCase('ja').includes(query)));
  if(v.mode==='group') {
    const groups=new Map();
    for(const p of rows){const g=groups.get(p.type);if(!g)groups.set(p.type,{representative:p,count:1});else{g.count++;if(Growth.level(p)>Growth.level(g.representative))g.representative=p;}}
    rows=[...groups.values()].map(g=>({...g.representative,id:undefined,displayId:g.representative.id,count:g.count}));
  }
  const value=p=>({rank:p.type==='king'?11:Growth.coefficients[Growth.rank(p)],level:Growth.level(p),...Growth.stats(p),move:characterInfo(p).move,range:characterInfo(p).range,acquiredOrder:p.acquiredOrder})[v.sort];
  const direction=v.direction==='asc'?1:-1,values=new Map(rows.map(p=>[p,value(p)]));
  rows.sort((a,b)=>(v.sort==='species'?Sekasoko.speciesCompare(a,b):direction*(values.get(a)-values.get(b)))||Growth.level(b)-Growth.level(a)||(a.acquiredOrder-b.acquiredOrder));
  return rows;
}

function showCollection(reset=false){showShowcase(reset?'owned':showcaseView.tab,reset,false,reset);}
// Persist destructive ownership changes atomically; failed writes restore both in-memory copies.
function applyOwnedChange(change) {
  const snapshot=JSON.stringify({state,collection}),result=change();
  if(!result.ok){toast(result.error);return null;}
  if(saveState())return result;
  const previous=JSON.parse(snapshot);state=Engine.restoreRun(previous.state);collection=previous.collection;render();
  toast('保存できなかったため、素材消費と変更を取り消したよ。');return null;
}
function showRankFusion(rank='F',chosen=[]) {
  if(busy||!Engine.developmentAvailable(state))return;
  const eligible=state.roster.filter(p=>Growth.rank(p)===rank&&!Engine.materialError(state,p.id)).sort(fusionSort090==='species'?Sekasoko.speciesCompare:()=>0);let page=0;
  const pages=Math.max(1,Math.ceil(eligible.length/24));
  openModal('rankFusion',`<div class="modal-title"><div><div class="eyebrow">ROYAL RANK FUSION</div><h2 id="modalTitle">ランクアップ合成</h2><p>同ランクの所有駒を10体分以上消費し、1ランク上の実装済み種別を均等抽選。100%獲得。</p></div><button id="fusionBack" class="quiet">手駒管理へ</button></div><div class="fusion-toolbar"><label>素材ランク <select id="fusionRank">${RankFusion.ranks.slice(0,-1).map(r=>`<option ${r===rank?'selected':''}>${r}</option>`).join('')}</select></label><label>並べ替え<select id="fusionSort090"><option value="default">既存順</option><option value="species" ${fusionSort090==='species'?'selected':''}>種族順</option></select></label><button id="fusionAuto">低Lv優先で自動選択</button><button id="fusionClear">選択解除</button></div><p>★1〜10は実★数と同じ1〜10体分。★5×2体または★10×1体で必要10体分。王・S・保護中・編成中・敵に奪われた個体は素材不可。<br><strong>EXP・覚醒は継承しない。獲得はLv.1・EXP0・★1。超過素材は消滅。</strong></p><div id="fusionPreview" class="awakening-preview" role="status" aria-live="polite"></div><div id="fusionMaterials" class="awakening-materials"></div><div class="collection-pagination"><button id="fusionPrevious">前へ</button><span id="fusionPage"></span><button id="fusionNext">次へ</button></div><div class="modal-actions"><button id="fusionConfirm" class="primary">消費内容を確認</button></div>`);
  function refresh(){
    const result=Engine.fusionPreview(state,rank,chosen);
    $('fusionPreview').textContent=result.ok?`選択${chosen.length}体 · 合計${result.total} / 必要10体分 → ${result.toRank}ランク1体\n超過消滅 ${result.discarded}体分 · EXP継承なし\n${result.types.length?'獲得候補：'+result.types.map(t=>MASTER[t].name).join('、'):'上位ランクに実装済み候補がないため実行不可'}`:result.error;
    $('fusionMaterials').innerHTML=eligible.slice(page*24,(page+1)*24).map(p=>`<button data-fusion-material="${p.id}" aria-pressed="${chosen.includes(p.id)}">${handFaceHTML(p.type)} ${roleHTML098(p)}${characterInfo(p).name} #${p.id}<br>Lv.${Growth.level(p)} · ${starHTML(p)} · EXP ${p.exp||0} · ${Awakening.value(p)}体分</button>`).join('')||'<p>このランクに消費できる控え個体がいないよ。</p>';
    $('fusionPage').textContent=`${page+1} / ${pages}`;$('fusionPrevious').disabled=page===0;$('fusionNext').disabled=page===pages-1;$('fusionConfirm').disabled=!result.ok||!result.ready;
  }
  $('fusionMaterials').onclick=event=>{const id=event.target.closest('[data-fusion-material]')?.dataset.fusionMaterial;if(!id)return;chosen=chosen.includes(id)?chosen.filter(x=>x!==id):[...chosen,id];refresh();};
  $('fusionRank').onchange=event=>showRankFusion(event.target.value);$('fusionSort090').onchange=e=>{fusionSort090=e.target.value;showRankFusion(rank,chosen);};
  $('fusionAuto').onclick=()=>{chosen=Engine.fusionAutoSelect(state,rank);refresh();};$('fusionClear').onclick=()=>{chosen=[];refresh();};
  for(const [id,step]of [['fusionPrevious',-1],['fusionNext',1]])$(id).onclick=()=>{page+=step;refresh();};
  $('fusionBack').textContent=homeVisible?'HOMEへ戻る':'手駒管理へ';$('fusionBack').onclick=()=>homeVisible?closeModal():showCollection();
  $('fusionConfirm').onclick=()=>{
    const result=Engine.fusionPreview(state,rank,chosen);if(!result.ok||!result.ready){toast(result.error||'素材と獲得候補を確認してね。');return;}
    const materials=chosen.map(id=>ownedPiece(id));
    openModal('rankFusionConfirm',`<div class="eyebrow">CONFIRM PERMANENT CONSUMPTION</div><h2 id="modalTitle">${chosen.length}体を消費して合成する？</h2><p>${rank} → ${result.toRank}ランク1体を100%獲得。<br>合計${result.total}体分 / 必要10体分。<strong>超過${result.discarded}体分は消滅、繰り越しなし。</strong><br><strong>素材EXPは継承しない。</strong> 新規ID・NEW・Lv.1・EXP0・★1・基礎最大HP満タン。自動で編成には加えない。</p><ul class="fusion-consumed">${materials.map(p=>`<li>${characterInfo(p).name} #${p.id} · Lv.${Growth.level(p)} · ${starHTML(p)} · ${Awakening.value(p)}体分 · 失う累積EXP ${Growth.totalEXP(p)}</li>`).join('')}</ul><p>素材個体は永久に消費する。既存の覚醒では従来どおり素材EXPを継承するよ。</p><div class="modal-actions"><button id="fusionCancel">選択へ戻る</button><button id="fusionApply" class="primary">確認して合成する</button></div>`);
    $('fusionCancel').onclick=()=>showRankFusion(rank,chosen);
    $('fusionApply').onclick=()=>{if(busy)return;busy=true;$('fusionApply').disabled=true;const done=applyOwnedChange(()=>Engine.fuseRank(state,rank,chosen,true));busy=false;if(!done){showRankFusion(rank,chosen);return;}render();showRankFusionResult();};
  };
  refresh();
}
let fusionPresenting=false;
function showRankFusionResult(){
  const result=state.rankFusionResult;if(!result)return;
  const pending=result.pending;
  openModal('rankFusionResult',`<div class="eyebrow">ROYAL RANK FUSION · PERMANENTLY ACQUIRED</div><h2 id="modalTitle">新しい手駒を獲得！</h2><div class="fusion-reward acquisition-feedback is-success ${pending?'is-revealing':''}" role="status"><span class="hand-icon">${handFaceHTML(result.type)}</span><h3>${MASTER[result.type].name} ${namedBadge(result.type)}</h3><p>${result.toRank}ランク · NEW · #${result.rosterId}<br>Lv.1 · EXP0 · ${starHTML({type:result.type,awakening:1})} · HP ${MASTER[result.type].hp}<br>素材${result.materialIds.length}体／${result.total}体分を消費 · 超過${result.discarded}体分消滅<br>素材EXP・覚醒の継承なし。手駒管理から編成できる。</p></div><div class="modal-actions"><button id="fusionResultBack" class="primary" ${pending?'disabled':''}>手駒管理へ</button></div>`);
  $('fusionResultBack').textContent=homeVisible||state.expeditionParty?.ended?'HOMEへ戻る':'手駒管理へ';$('fusionResultBack').onclick=()=>homeVisible?closeModal():state.expeditionParty?.ended&&state.expeditionResult?.acknowledged?showHome():showCollection();
  if(pending&&!fusionPresenting){
    fusionPresenting=true;busy=true;const token=generation,duration=SKILL_PRESENTATION[skillEffectsMode].ultimate;
    modal.style.setProperty('--acquisition-duration',duration+'ms');
    sleep(duration).then(()=>{if(token!==generation)return;state.rankFusionResult.pending=false;saveState();fusionPresenting=false;busy=false;render();showRankFusionResult();});
  }
}

function showAwakeningLegacy(baseId,chosen=[],backTo=null) {
  const base=ownedPiece(baseId),preview=Engine.awakeningPreview(state,baseId,chosen);
  if(!preview.ok){toast(preview.error);return;}
  const eligible=state.roster.filter(p=>p.type===base.type&&p.id!==baseId&&!Engine.materialError(state,p.id,'awakening'));
  const pages=Math.max(1,Math.ceil(eligible.length/24));let page=0;
  openModal('awakening',`<div class="eyebrow">AWAKEN YOUR COMPANION</div><h2 id="modalTitle">${MASTER[base.type].name}の覚醒</h2><p class="management-card"><span class="management-face">${faceHTML(base)}</span>残るベース個体 #${baseId} · ${starHTML(base)} · Lv.${Growth.level(base)}<br>同種の★1素材1体で1段階。★10は本体込み10体。王・異種・お気に入り・ロック・編成中の個体は素材にできないよ。</p><div id="awakeningPreview" class="awakening-preview"></div><div id="awakeningMaterials" class="awakening-materials"></div><div class="collection-pagination"><button id="awakePrev">前へ</button><span id="awakePage"></span><button id="awakeNext">次へ</button></div><div class="modal-actions"><button id="awakeBack">${backTo?'ステータスへ戻る':'個体詳細へ戻る'}</button><button id="awakeConfirm" class="primary">素材を確認</button></div>`);
  function refresh() {
    const result=Engine.awakeningPreview(state,baseId,chosen);
    if(!result.ok){toast(result.error);return;}
    const needed=Growth.stars(base)>=10?0:Awakening.thresholds[Growth.stars(base)]-Awakening.value(base),selectedValue=chosen.reduce((n,id)=>n+Awakening.value(ownedPiece(id)),0);
    $('awakeningPreview').innerHTML=`<h3>覚醒前 → 覚醒後</h3><p>選択 ${chosen.length}体（${selectedValue}体分）／次段階に必要 ${needed}体分<br>${starHTML(base)} → ${starHTML(result.future)} · 合計${result.total}体分 · 次段階へ繰越${result.carry}体分${result.discarded?`<br><strong>注意：★10超過分${result.discarded}体分は失われる</strong>`:''}</p><div class="comparison-grid"><div>Lv.<b>${Growth.level(base)} → ${Growth.level(result.future)}</b></div><div>最大HP<b>${result.before.hp} → ${result.after.hp}</b></div><div>ATK<b>${result.before.atk} → ${result.after.atk}</b></div></div><p>継承EXP ＋${result.inheritedEXP}<br>EXP ${base.exp||0}/${Growth.required(base)} → ${result.future.exp||0}/${Growth.required(result.future)}<br>実★数＝本体込みの体数。★4＋★3＝★7。消費は次の最終確認後。</p>`;
    $('awakeningMaterials').innerHTML=eligible.slice(page*24,(page+1)*24).map(p=>`<button data-awake-material="${p.id}" aria-pressed="${chosen.includes(p.id)}">${faceHTML(p)} #${p.id} · ${starHTML(p)} · Lv.${Growth.level(p)}<br>${Awakening.value(p)}体分 · 累積EXP ${Growth.totalEXP(p)}${Engine.stockOwned(state,p.id)?' · ◆探索ストック':''}</button>`).join('')||'<p>消費できる同種の控え個体がいないよ。</p>';
    $('awakePage').textContent=`${page+1} / ${pages}`;$('awakePrev').disabled=page===0;$('awakeNext').disabled=page===pages-1;$('awakeConfirm').disabled=!chosen.length;
  }
  $('awakeningMaterials').onclick=event=>{const id=event.target.closest('[data-awake-material]')?.dataset.awakeMaterial;if(!id)return;chosen=chosen.includes(id)?chosen.filter(x=>x!==id):[...chosen,id];refresh();};
  for(const [id,step]of [['awakePrev',-1],['awakeNext',1]])$(id).onclick=()=>{page+=step;refresh();};
  $('awakeBack').onclick=()=>backTo?backTo():showOwnedDetails(baseId);
  $('awakeConfirm').onclick=()=>{
    const result=Engine.awakeningPreview(state,baseId,chosen);if(!result.ok){toast(result.error);return;}
    openModal('awakeningConfirm',`<div class="eyebrow">CONFIRM MATERIAL CONSUMPTION</div><h2 id="modalTitle">${chosen.length}体を消費して覚醒する？</h2><p>ベース #${baseId} · ${starHTML(base)} → ${starHTML(result.future)}<br>素材ID：${chosen.join('、')}<br>選択 ${chosen.length}体 · 合計 ${result.total}体分 · 次段階へ繰越 ${result.carry}体分<br>Lv.${Growth.level(base)} → Lv.${Growth.level(result.future)} · EXP ${base.exp||0}/${Growth.required(base)} → ${result.future.exp||0}/${Growth.required(result.future)}<br>継承EXP ${result.inheritedEXP} · HP ${result.before.hp} → ${result.after.hp} · ATK ${result.before.atk} → ${result.after.atk}<br>素材個体は永久所有から削除され、元に戻せないよ。${result.discarded?`<br><strong>★10上限を超える${result.discarded}体分は失われる。</strong>`:''}</p><div class="modal-actions"><button id="awakeCancel">選択へ戻る</button><button id="awakeApply" class="primary">確認して消費する</button></div>`);
    $('awakeCancel').onclick=()=>showAwakening(baseId,chosen,backTo);
    $('awakeApply').onclick=async()=>{if(busy||$('awakeApply').disabled)return;busy=true;$('awakeApply').disabled=true;const done=commitExplorationChange(()=>Engine.awaken(state,baseId,chosen,true));busy=false;if(!done){showAwakening(baseId,chosen,backTo);return;}await presentAutomaticDescents(done.events);render();if(backTo)backTo();else showOwnedDetails(baseId);modal.classList.add('awakening-glow');setTimeout(()=>modal.classList.remove('awakening-glow'),500);toast(`★${done.from} → ★${done.to} · HP ${done.before.hp} → ${done.after.hp} · ATK ${done.before.atk} → ${done.after.atk}`);};
  };
  refresh();
}

function showOwnedDetails(id){if(homeVisible&&!Engine.developmentAvailable(state)){const p=ownedPiece(id);if(!p)return;openModal('homeOwnedReadOnly',`<h2 id="modalTitle">${characterInfo(p).name}</h2>${roleHTML098(p,'detail')}${skillBrief098(p)}<div class="guide-current">${characterHTML(p,'art')}</div><p>個体 #${p.id} · Lv.${Growth.level(p)} · ${starHTML(p)}</p>${passiveDetailsHTML(p)}<button id="homeOwnedBack">SHOWCASEへ戻る</button>`);$('homeOwnedBack').onclick=()=>showShowcase('owned');return;}if(state.phase==='player'){showStockDetails(id);return;}let p=ownedPiece(id);if(!p||busy||!Engine.developmentAvailable(state))return;if(p.isNew){p.isNew=false;saveState();p=ownedPiece(id);}showcaseView.selectedId=id;showShowcaseDetails(p);}
function confirmReturn() {
  if(busy||state.phase!=='victory')return;
  openModal('return',`<div class="eyebrow">RETURN WITH YOUR COMPANIONS</div><h2 id="modalTitle">成果を持ち帰って帰還する？</h2><p>この探索を終え、結果を確認してHOMEへ戻るよ。所有駒・経験値・経験の結晶はすべて保持。帰還ペナルティはない。</p><div class="modal-actions"><button id="cancelReturnBtn">探索を続ける</button><button id="confirmReturnBtn" class="primary">帰還を確定</button></div>`);
  $('cancelReturnBtn').addEventListener('click',showFormation);
  $('confirmReturnBtn').addEventListener('click',()=>{
    const result=commitExplorationChange(()=>Engine.returnHome(state));if(!result)return;
    render();showResult();
  });
}
function showResult() {
  if(Engine.acquisitionPending(state)){showAcquisition();return;}
  if(state.phase==='victory') {if(state.floorFlow?.stage==='management')showFormation();else showFloorResult();return;}
  if(!['clear','defeat','returned'].includes(state.phase))return;
  const result=state.expeditionResult;
  if(!result)return;
  if(result.acknowledged){showHome();return;}
  const won=result.reason==='clear',returned=result.reason==='return';
  const rankOrder=['S','A','B','C','D','E','F'];
  const acquired=result.acquired.slice().sort((a,b)=>rankOrder.indexOf(Growth.rank(a))-rankOrder.indexOf(Growth.rank(b))||MASTER[a.type].name.localeCompare(MASTER[b.type].name,'ja')||a.id.localeCompare(b.id));
  const loot=acquired.map(p=>`<span class="loot-chip">${characterHTML(p.type)} ${characterInfo(p).name} · ${rankText(p)} · Lv.${Growth.level(p)} <small>#${p.id}</small></span>`).join('');
  const wd=result.wd||Sekasoko.Economy.run(state),e=Sekasoko.Economy.ensure(state),piece=acquired[0];
  const data={total:wd.earned||0,balance:e.wd,rights:wdRights078(),rankNotice:wdRankNotice078(),reason:`終了理由：${won?`${state.floor}F踏破`:returned?'途中帰還':'敗北'}`,endingTitle:won?'世界の底へ、最初の一歩。':returned?'仲間と成果を持ち帰った。':'王は倒れた。でも、また潜れる。',stats:[['到達世界深度',result.maxDepth+'F'],['突破階層数',result.clearedFloors+'階'],['新規獲得手駒数',acquired.length+'体'],['経験の結晶・総獲得量',result.crystalsEarned+' EXP'],['敵撃破数',result.enemyKills+'体'],['合計Lv上昇数','＋'+result.levelUps]],piece:piece?{...piece,asset:'loot0',name:characterInfo(piece).name,rank:rankText(piece)}:null,piecesCount:acquired.length,lootHTML:loot,keptText:`返還 ${state.lastReturns?.length||0}体 · 所有・EXP・結晶を保持`};
  showWDScene078('ending','Return',data,id=>{if(id==='library'){openLibrary079();return;}if(commitExplorationChange(()=>Engine.acknowledgeExpeditionResult(state)))showHome();},rankRewardsHTML()+`${state.itemsRun089?.lastDrop?.floor===state.floor&&state.itemsRun089.lastDrop.id?'<p>アイテム獲得：'+Sekasoko.ITEM_MASTER[state.itemsRun089.lastDrop.id].name+' ×1</p>':''}${loot?'':'新規獲得なし'}<p>成果は反映済み。報酬の再付与はない。新規探索は解放済みの開始地点から全回復・復帰して開始。</p>`);
  acknowledgeRankRewards();

}
function resetRun() {
  if(!saveState())return;generation++;busy=false;attackMode=false;selectedId=null;selectedHandId=null;state=Engine.createRun(collection,true);
  for(const el of unitElements.values())el.remove();unitElements.clear();
  board.querySelectorAll('.floating-damage,.passive-cue').forEach(el=>el.remove());
  saveState();closeModal();render();if(homeVisible)showHome();else showFormation();
}
function showPassiveDescription(id) {
  if(busy||!overlay.hidden||state.phase!=='player')return;
  const p=Engine.passivesFor(selected()).find(p=>p.id===id);if(!p)return;
  openModal('passive',`<div class="eyebrow">PASSIVE</div><h2 id="modalTitle">${p.name}</h2><p class="passive-effect">${p.description}</p><div class="modal-actions"><button class="primary" id="backFromPassiveBtn">ステータスへ戻る</button></div>`);
  $('backFromPassiveBtn').addEventListener('click',closeModal);
}
function showPieceDetails() {
  const u=selected();if(!u||busy||state.phase!=='player'||!overlay.hidden)return;
  const owner=ownedPiece(Engine.playerOwnedId(state,u));if(owner?.isNew){owner.isNew=false;saveState();}
  const m=characterInfo(u),inHand=!!selectedHand();
  const info=inHand?{atk:Growth.stats(u).atk,bonusAtk:0,knightIds:[],guardId:null}:Engine.combatInfo(state,u.id);
  const guard=info.guardId?find(info.guardId):null;
  const passives=passiveDetailsHTML(u);
  const developmentId=Engine.playerOwnedId(state,u),develop=Engine.canDevelop(state,developmentId);
  openModal('piece',`<div class="piece-detail"><div class="detail-gallery" aria-label="${m.name}の全身表示">${characterHTML(u,'art')}<span class="gallery-caption">${m.number?`No.${m.number} · `:''}${rankText(u)}</span></div><div class="detail-copy"><div class="modal-title"><div><div class="eyebrow">${u.side==='player'?'味方':'敵'}${inHand?'の捕獲手駒':'の盤上駒'}</div><h2 id="modalTitle">${m.name} ${namedBadge(characterKey(u))}</h2>${roleHTML098(u,'detail')}<p class="detail-id">個体 #${u.id} · ${u.originSide==='player'?'元の所有手駒':'今回の敵出自'}</p></div><button class="icon-btn" id="closeDetailsBtn" aria-label="駒の詳細を閉じる">×</button></div><p class="buff-status">${[Icon.text(mirrorInfo(u),11),tacticalHTML(u)].filter(Boolean).join(' ／ ')}</p><p class="growth-detail">Lv.${Growth.level(u)} · ${starHTML(u)} · ランク ${rankText(u)} · EXP ${u.exp||0} / ${Growth.required(u)}</p><p class="capture-rate">${u.side==='enemy'?u.type==='king'?'王は捕獲対象外':`適用捕獲率 ${Math.round(Engine.captureChance(state,u,'player')*100)}%`:''}</p><div class="detail-stats"><span>${inHand?'出撃時 ':''}HP<b>${inHand?u.maxHp:u.hp} / ${u.maxHp}</b></span><span>ATK<b class="detail-effective-atk">${info.atk}</b><small>Lv ATK ${Growth.stats(u).atk}${u.battleBonus?.atk?` ＋ 合体 ${u.battleBonus.atk}`:''} ＋ ${info.bonusAtk}</small></span><span>MOV<b>${m.move}</b></span><span>RNG<b>${m.range}</b></span></div>${skillBrief098(u)}<div class="protection-info">${inHand?'再出撃は満HP。手駒内のパッシブは発動せず、出撃直後から有効。':guard?`肩代わり：${characterInfo(guard).name} #${guard.id} が肩代わり（HP ${guard.hp} / ${guard.maxHp}）`:'守護：保護なし'}</div><div class="passive-info">${info.knightIds.length?`<p>鼓舞：隣接する鼓舞持ち${info.knightIds.length}体で強化中。</p>`:''}${passives}<details class="ability-full098"><summary>必殺の詳細</summary>${skillsHTML(u,false)}</details></div>${inHand&&Engine.deploymentBlockReason(state,u)?`<p class="formation-warning">${Engine.deploymentBlockReason(state,u)}</p>`:''}${inHand?'<p>味方の手駒を選んで、光る空きマスへ出撃。敵陣も選べる。戦闘中の人数上限はない。</p>':''}<div class="modal-actions"><button class="primary" id="backFromDetailsBtn">盤面へ戻る</button>${develop?`<button id="boardTrain">Lv強化</button><button id="boardAwaken" ${u.type==='king'?'disabled':''}>覚醒</button>`:''}</div></div></div>`);
  $('closeDetailsBtn').addEventListener('click',closeModal);$('backFromDetailsBtn').addEventListener('click',closeModal);
  if(develop){const back=()=>{closeModal();render();showPieceDetails();};$('boardTrain').onclick=()=>showTraining(developmentId,back);$('boardAwaken').onclick=()=>showAwakening(developmentId,[],back);}

}
function openStatusDevelopment(kind){
  const u=selected(),id=u&&Engine.playerOwnedId(state,u);
  if(!overlay.hidden||busy||state.phase!=='player'||!id||!Engine.canDevelop(state,id)||kind==='awakening'&&u.type==='king')return;
  const boardId=selectedId;const back=()=>{battleDevelopmentReturn=null;const live=find(boardId);selectedId=live?.side==='player'&&live.hp>0?boardId:null;selectedHandId=null;closeModal();render();};battleDevelopmentReturn=back;
  if(kind==='training')showTraining(id,back);else showAwakening(id,[],back);
}
$('statusTrain').onclick=()=>openStatusDevelopment('training');$('statusAwaken').onclick=()=>openStatusDevelopment('awakening');
$('detailsBtn').addEventListener('click',()=>{const p=selectedHand(),id=p&&Engine.playerOwnedId(state,p);if(id&&Engine.stockWaiting(state,id))showStockDetails(id);else showPieceDetails();});
$('debugBtn').onclick=showDebugSettings;
$('normalPortrait').addEventListener('click',toggleStatusPortrait);
$('normalPortrait').addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key))toggleStatusPortrait(event);});
function showStatusSkillDescription(){
  const u=selected();if(!u||!overlay.hidden)return;
  const info=Engine.skillInfo(state,u.id).ultimate||SKILLS[SKILL_LOADOUTS[characterKey(u)]?.ultimate];if(!info)return;
  openModal('passive',`<div class="eyebrow">ULTIMATE SKILL</div><h2 id="modalTitle">${info.name}</h2>${skillsHTML(u)}<div class="modal-actions"><button class="primary" id="backFromPassiveBtn">ステータスへ戻る</button></div>`);
  $('backFromPassiveBtn').onclick=closeModal;
}
function showRules() {
  const passiveRules=[...Engine.passivesFor('king').map(p=>`女神像を含む通常駒「${p.name}」（降臨王は除外）：${p.description}`),...Object.keys(MASTER).flatMap(type=>Engine.passivesFor(type).filter(p=>p.id!=='supportAttack').map(p=>`${MASTER[type].name}「${p.name}」：${p.description}`))].join("<br>");
  openModal('rules',`<div class="modal-title"><div><div class="eyebrow">HOW TO PLAY · VER.104</div><h2 id="modalTitle">一手ずつ、仲間と底へ。</h2><p class="enemy-rank-unlocks">通常敵ランク解禁：${Object.entries(ENEMY_RANK_UNLOCKS).map(([rank,floor])=>`${rank} ${floor}F`).join(" ／ ")}。DEBUG設定は解禁制限の対象外。</p></div><button class="icon-btn" id="closeRulesBtn" aria-label="遊び方を閉じる">×</button></div><div class="rules-grid"><section><h3>01 · 動く、攻める、待つ。</h3><p>戦闘前は自陣15マスで王も自由配置。駒を選んで空きマスへ、味方へ重ねると交換。自動配置・戦闘開始は縦では下部、横では右下から。戦闘中のメニューは小型HUDへ。必殺は選択した味方のマス内、待機・強化・覚醒は味方選択時の駒台で操作。ログはメニュー内。<br>戦闘中は味方の駒 → 青いマスで移動。<br>味方の駒 → 赤い敵で攻撃。<br>青マスで移動先を仮選択。赤い敵で移動＋通常攻撃、同じ青マスの再タップで移動のみを1行動で確定。その場からの通常攻撃も1行動。移動＋必殺や出撃直後の追加攻撃はできない。1体の行動後、敵と交代するよ。待機は王を含む全ての盤上駒で使える。範囲は上下左右の距離、移動は駒を通り抜けられない。遠距離攻撃は射線を遮られないよ。</p></section><section><h3>02 · 王を守って、手駒を集める。</h3><p>敵の王を倒せば勝利、味方の王が倒れたら敗北。王手・詰みはなし。<br>王以外は敵味方とも撃破で100%捕獲。王は捕獲不可。<br>戦闘中の捕獲では永久所有は確定しない。勝利後に味方側へ保持した未所有個体を選び、獲得抽選で成功すると永久所有になる。抽選権はRank1～24で1回、25・50・75・100で各1回増え最大5回。失敗後は残り権利で再挑戦できる。敗北は抽選なし。過去に確定した所有は失わない。同じ個体からの撃破EXPは戦闘中1回だけ。</p></section><section><h3>03 · 軍団を組んで、次の階層へ。</h3><p>初期編成は王込み5体。Rank.15から5ランクごとに1枠ずつ解放してRank.45で最大12体。解放は次の新規探索から。この探索は王込み${Engine.formationLimit(state)}体まで。<br>通常種は同種複数OK。NAMEDは同じ陣営の初期編成・盤上に同種1体まで。所有・捕獲・覚醒素材には個数制限なし。階層の間はHP・出撃可否を引き継ぎ、新規探索で全回復・復活。勝利後は帰還も選べる。捕獲手駒は同じ戦闘中にも再出撃できる。階層をまたぐ正式な編成とは別で、100Fを突破すれば探索クリア！</p></section><section><h3>04 · 試作版について。</h3><p>数値と敵編成は仮仕様。${Sekasoko.legacy099?'この探索は従来どおり敵が王込み'+(state.enemyFormationTotal0841??Engine.formationLimit(state))+'体で固定。次の新規探索から階層別。':''}敵は王込みで${!Sekasoko.legacy099&&state.phase!=='preparation'&&!state.enemyRules104?'この探索中は1Fは2体、2～4Fは3体、5～7Fは4体、8～9Fは5体':'1～5Fは2体、6～7Fは3体、8Fは4体、9Fは5体'}。10Fから6体、以後10階ごとに1体増え、70F以降は12体。1Fからランクを抽選し、そのランクのキャラを均等抽選するよ。10階層ごとに高ランクのウェイトが増える設計で、現行は100Fまで。<br>この端末に自動保存し、再起動すると続きから。所有駒は新しい探索にも引き継ぐ。探索外・階層間と、味方操作中の初期固定軍団・待機ストックは経験の結晶で育成できる。王はLv強化のみ。LvでHP・ATKが上がり、撃破EXPは同じ戦闘・個体の初回のみ。手動固有技は常時特性へ統合。通常・支援・反撃・見切の発動で必殺ゲージ+1、命中した受け手は各Hit+1（0ダメージも加算、回避はなし）。ゲージ5で必殺、探索内の同じ個体は階層・捕獲・再出撃でも保持する。${Sekasoko.legacy095?'旧探索はVER.095のまま。結果の確認後に新ルールへ移行。':'非王のHP・ATKはLvごとに基礎値の5%ずつ増加し、覚醒倍率を掛けてから切り捨て。アタッカー→マジシャン→タンク→シューター→アタッカーの順に有利。4職ともヒーラーに有利。有利150%、不利50%、その他100%。'}音は未実装。iPhoneの縦向き・横向きで遊べるよ。</p></section><section><h3>05 · 仲間と連携する。</h3><p>${passiveRules}<br>自動発動で追加のターンは使わない。鼓舞は加算後に切り捨て。支援から支援や肩代わりの連鎖は起きない。反撃は被ダメージ後に生存し射程内なら各特性に従って判定。反撃に支援は付かない。${Sekasoko.legacy095?'':'敵1体を攻撃する必殺だけ、攻撃後に味方が支援。範囲攻撃は対象外。全Hit・固有追撃・割り込み後に指定した敵が生き残れば、仲間が順に支援する。全体・複数対象の技は1体にしか当たらなくても支援なし。'}王が倒れたらその時点で決着。ステータスの「詳細」から、強化や保護も確認しよう。</p></section><section><h3>06 · 捕獲して、再出撃。</h3><p>味方の捕獲手駒を選び、光る空きマスへ。全35マスが対象で、敵陣や敵王の隣もOK。<br>再出撃だけで1行動、満HP。同じ陣営の同種NAMEDが盤上にいる場合は再出撃不可。出撃直後からパッシブが有効で、手駒内では発動しない。再捕獲でも同じ個体のまま。駒台は縦画面で横スクロール、横画面で縦スクロール。見出しから拡大一覧も開けるよ。</p></section></div><div class="divider"></div><div class="panel-head">CHARACTER MASTER · 全${Object.keys(MASTER).length}種類</div><table class="master-table"><thead><tr><th>手駒</th><th>HP</th><th>ATK</th><th>移動</th><th>射程</th></tr></thead><tbody>${Object.entries(MASTER).map(([type,m])=>`<tr><td>${characterHTML(type)} ${m.name}</td><td>${m.hp}</td><td>${m.atk}</td><td>${m.move}</td><td>${m.range}</td></tr>`).join('')}</tbody></table><div class="modal-actions"><button class="primary" id="backToBoardBtn">盤面に戻る →</button></div>`);
  $('closeRulesBtn').addEventListener('click',closeModal);$('backToBoardBtn').addEventListener('click',closeModal);
}
$('helpBtn').addEventListener('click',showRules);
$('restartBtn').addEventListener('click',()=>{
  if(busy||state.phase==='enemy')return;
  openModal('restart',`<div class="eyebrow">START A NEW JOURNEY</div><h2 id="modalTitle">新しい探索を始める？</h2><p>今の探索を終了し、新しい探索の出撃前へ戻るよ。所有した駒は残り、解放済みの開始地点を選べる。</p><div class="modal-actions"><button id="cancelRestartBtn" class="quiet">探索を続ける</button><button class="primary" id="confirmRestartBtn">最初から始める</button></div>`);
  $('cancelRestartBtn').addEventListener('click',closeModal);$('confirmRestartBtn').addEventListener('click',resetRun);
});
function showSettings(){
  if(busy||state.phase==='enemy')return;
  openModal('settings',`<div class="eyebrow">EXPEDITION SETTINGS</div><h2 id="modalTitle">設定</h2><p>表示・演出設定と保存データを管理する。</p><p>全画面の縦位置補正：iOSホーム画面からの縦向き起動で、起動・HOME・購入・召喚・育成・戦闘・通知に共用。未設定のiPhoneはLv.3（30px）、保存済みのOFF・各Lv.を優先。OFF→Lv.1〜10（10px刻み、最大100px）。iPhoneの戦闘画面は上端の余白を先に確保し、HUDの行と上部の空きを共用する。部品の寸法と下端の安全域を守れない補正量は抑える。</p><div id="settingsSlot" class="management-card"></div>${homeBackgroundOptions()}<div class="modal-actions"><button id="dataManagementBtn">データ管理</button><button id="settingsBack">盤面へ戻る</button></div>`);
  $('homeBackgroundSelect').onchange=e=>setHomeBackground(e.target.value);$('settingsBack').textContent=homeModalReturn?'HOMEへ戻る':'盤面へ戻る';$('settingsSlot').append($('settingsControls'));$('dataManagementBtn').onclick=showDataManagement;$('settingsBack').onclick=closeModal;
}
function showDataManagement(){showBackupData084(showSettings);}
// BACKUP_UI_SOURCE
$('manageBtn').onclick=()=>showFormation();$('settingsBtn').onclick=showSettings;$('resumeBtn').onclick=closeFlyouts;
$('clearSaveBtn').addEventListener('click',()=>{
  if(busy||state.phase==='enemy')return;
  openModal('clearSave',`<div class="eyebrow">SETTINGS / DATA MANAGEMENT / RESET</div><h2 id="modalTitle">全データ初期化</h2><section class="management-card reset-warning"><h3>取り消せない操作</h3><p>削除対象：永久所有の全手駒・個体Lv／EXP／覚醒・お気に入り／ロック／NEW・経験の結晶・プレイヤーRank／EXP・編成／配置・現在の探索・チェックポイント／到達記録・図鑑／獲得記録。</p><p>初期化後は王固定＋実装済み全候補から手駒2体の選択へ戻る。表示・演出・HUD補正の端末設定は保持。</p></section><label class="reset-input">実行する場合だけ「初期化」と入力<input id="resetConfirmation" autocomplete="off" placeholder="初期化" aria-label="初期化の確認入力"></label><div class="modal-actions"><button id="cancelClearSaveBtn">キャンセル・設定へ戻る</button><button class="danger" id="confirmClearSaveBtn" disabled>全データを初期化</button></div>`);
  $('resetConfirmation').oninput=()=>{$('confirmClearSaveBtn').disabled=$('resetConfirmation').value!=='初期化';};
  $('cancelClearSaveBtn').onclick=showSettings;
  $('confirmClearSaveBtn').addEventListener('click',()=>{
    if(busy||$('resetConfirmation').value!=='初期化'||$('confirmClearSaveBtn').disabled)return;
    busy=true;$('confirmClearSaveBtn').disabled=true;
    if(!Storage.clear()){busy=false;$('confirmClearSaveBtn').disabled=false;toast('保存データを削除できなかった。ブラウザーの保存設定を確認してね。');return;}
    bindRules096();collection=Engine.createCollection();state=Engine.createRun(collection,true);initialChoices=[];initialStartMode='';saveWarningShown=false;
    generation++;busy=false;attackMode=false;selectedId=null;selectedHandId=null;
    for(const el of unitElements.values())el.remove();unitElements.clear();
    board.querySelectorAll('.floating-damage,.passive-cue').forEach(el=>el.remove());
    saveState();closeModal();render();if(homeVisible)showHome();else showFormation();
  });
});
document.addEventListener('keydown',event=>{
  if(overlay.hidden) {
    if(event.key==='Escape') {
      if(!$('menuPanel').hidden||!$('logPanel').hidden) {
        const focus='menuBtn';closeFlyouts();$(focus).focus();
      } else if(attackMode) {attackMode=false;render();}
      else if(selectedHandId){selectedHandId=null;render();}
    }
    return;
  }
  if(event.key==='Escape'&&modalMode==='ancestralConfirm0842'){closeModal();render();return;}
  if(event.key==='Escape'&&['backupPreview','dataManagement'].includes(modalMode)){backupPending084=null;if(modalMode==='backupPreview')showBackupData084(backupBack084);else (backupBack084||showSettings)();return;}
  if(event.key==='Escape'&&modalMode.startsWith('shop')){closeShop081();return;}
  if(event.key==='Escape'&&modalMode.startsWith('summon')){closeSummon080();return;}
  if(event.key==='Escape'&&modalMode.startsWith('library')){backLibrary079();return;}
  if(event.key==='Escape'&&modalMode==='initialDetails'){showInitialChoice();return;}
  if(event.key==='Escape'&&['stockPiece','debug'].includes(modalMode)){closeModal();return;}
  if(event.key==='Escape'&&state.phase==='player'&&['training','awakening','awakeningConfirm'].includes(modalMode)){if(battleDevelopmentReturn)battleDevelopmentReturn();else showStockDetails(stockDetailId);return;}
  if(event.key==='Escape'&&modalMode==='acquisitionAbandon'){showAcquisition();return;}
  if(event.key==='Escape'&&modalMode==='return'){showFormation();return;}
  if(event.key==='Escape'&&['rankFusion','rankFusionConfirm','rankFusionResult'].includes(modalMode)){if(!busy)showCollection();return;}
  if(event.key==='Escape'&&['awakening','awakeningConfirm'].includes(modalMode)){showCollection();return;}
  if(event.key==='Escape'&&modalMode==='collection'){showFormation();return;}
  if(event.key==='Escape'&&['ownedPiece','catalogPiece','individualPicker','showcaseRank'].includes(modalMode)){returnToShowcase();return;}
  if(event.key==='Escape'&&['homeOwnedReadOnly','homeGuide','soulRecall','rules','restart','piece','clearSave','settings','dataManagement','showcaseActions','passive','hands'].includes(modalMode)) {closeModal();return;}
  if(event.key!=='Tab')return;
  const items=[...modal.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),[tabindex="0"]'),...(document.body.classList.contains('victory-commands')?[...$('portraitControls').querySelectorAll('button:not(:disabled):not([hidden])')]:[])].filter(el=>el.getClientRects().length);
  if(!items.length){event.preventDefault();return;}
  const first=items[0],last=items[items.length-1];
  if(event.shiftKey&&(document.activeElement===first||document.activeElement===modal)){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&(document.activeElement===last||document.activeElement===modal)){event.preventDefault();first.focus();}
});
// HOME_UI_SOURCE
hudCorrection.layout(fitBattleLayout);hudReady0891=true;fitBattleLayout();paintProjection();render();saveState();
resumeSavedGame084();
// Read-only snapshot allows reproducible QA without affecting gameplay.
if(state.balanceMigrationNotice){const notice=state.balanceMigrationNotice;delete state.balanceMigrationNotice;saveState();toast(notice);}
globalThis.Sekasoko.inspect = () => JSON.parse(JSON.stringify(state));
})();
