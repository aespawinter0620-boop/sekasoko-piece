// HOME presentation and device preferences are independent of owned pieces and exploration.
const HOME_CONFIG=Object.freeze({guideType:'theo',guideKey:'sekasoko-piece.ui.home-guide.v1',backgroundKey:'sekasoko-piece.ui.home-background.v1',backgrounds:Object.freeze({A:{name:'月夜の古城',src:'assets/home/home_bg_a_v01.webp'},C:{name:'暖炉の私室',src:'assets/home/home_bg_c_v01.webp'},D:{name:'星空の回廊',src:'assets/home/home_bg_d_v01.webp'},E:{name:'奈落を望むテラス',src:'assets/home/home_bg_e_v01.webp'}})});
const HOME_GUIDES091=Object.freeze({theo:'assets/home/ver091/theo.webp',colette:'assets/home/ver091/colette.webp',luca:'assets/home/ver091/luca.webp',noela:'assets/home/ver091/noela.webp',viola:'assets/home/ver091/viola.webp',miel:'assets/home/ver091/miel.webp',archeterna:CHARACTER_MEDIA.archeterna.art});
const HOME_GUIDE_DATA=null; // HOME_GUIDE_DATA
let homeBackground='A',homeGuideSelected091='theo',homePreview091=null,homeVisit091=null,homeImages091={},homeImagesPromise091=null,homeDrawEpoch091=0,homeNextSignature091=0;
let homeGuidePromise=null,homeGuideData=null,homeGuideDraw=null,homeRaf=0,homeLastMs=0,homeTime=0,homeContact=-1;
try{const saved=localStorage.getItem(HOME_CONFIG.backgroundKey);if(Object.hasOwn(HOME_CONFIG.backgrounds,saved))homeBackground=saved;}catch{}
try{const saved=localStorage.getItem(HOME_CONFIG.guideKey);if(Object.hasOwn(HOME_GUIDES091,saved))homeGuideSelected091=saved;}catch{}
const homeNow091=()=>performance.now()/1000;
const activeHomeGuide091=()=>homePreview091??homeGuideSelected091;
const guideMeta091=id=>HomeMotion444.guides[id];
function homeDispatch091(event){if(homeVisit091)return homeVisit091.dispatch(event,homeNow091());return false;}
function loadHomeImages091(){
 if(!homeImagesPromise091)homeImagesPromise091=Promise.all(Object.entries(HOME_GUIDES091).map(async([id,src])=>{try{const img=await wdImage078(src);homeImages091[id]=img;}catch{}})).then(()=>homeImages091);
 return homeImagesPromise091;
}
let homeFitFrame=0,homeFitSignature='';
function fitHome(){
 if(!homeVisible||$('homeSurface').hidden)return;
 const viewport=$('homeViewport'),r=viewport.getBoundingClientRect(),surface=$('homeSurface').getBoundingClientRect();if(r.width<=0||r.height<=0||surface.width<=0||surface.height<=0)return;
 const wide=r.width>r.height,w=wide?844:390,h=wide?390:844,scale=Math.min(r.width/w,r.height/h),scene=$('homeScene');
 const signature=[r.x,r.y,r.width,r.height,surface.x,surface.y,surface.width,surface.height].join(':');
 if(signature===homeFitSignature&&scene.classList.contains('wide')===wide){placeHomeGuide091();return;}
 homeFitSignature=signature;scene.classList.toggle('wide',wide);scene.classList.toggle('tall',!wide);
 scene.style.setProperty('--home-width',w+'px');scene.style.setProperty('--home-height',h+'px');scene.style.setProperty('--home-scale',scale);updateLibraryHome079();
 const left=r.left+(r.width-w*scale)/2,top=r.top+(r.height-h*scale)/2;
 for(const[key,value]of Object.entries({left:(surface.left-left)/scale,top:(surface.top-top)/scale,width:surface.width/scale,height:surface.height/scale}))scene.style.setProperty('--home-shade-'+key,value+'px');
 homeDispatch091({type:'layout',orientation:wide?'L':'P',level:0,bottom:0});placeHomeGuide091();paintHomePicker091();
}
function queueHomeFit(){if(!homeVisible||homeFitFrame)return;homeFitFrame=requestAnimationFrame(()=>{homeFitFrame=0;fitHome();});}
function setHomeBackground(key,persist=true){homeBackground=Object.hasOwn(HOME_CONFIG.backgrounds,key)?key:'A';$('homeScene').dataset.bg=homeBackground;$('homeSurface').dataset.bg=homeBackground;$('homeBackground').src=HOME_CONFIG.backgrounds[homeBackground].src;homeDispatch091({type:'background',background:homeBackground});if(persist)try{localStorage.setItem(HOME_CONFIG.backgroundKey,homeBackground);}catch{toast('背景は今回の起動中だけ変更するよ。');}}
function stopHomeGuide(){if(homeRaf)cancelAnimationFrame(homeRaf);homeRaf=0;homeLastMs=0;homeDrawEpoch091++;}
function placeHomeGuide091(){
 const id=activeHomeGuide091(),meta=guideMeta091(id),legacy=id==='archeterna',wide=$('homeScene').classList.contains('wide'),img=$('homeGuideArt');
 $('homeScene').dataset.guide=id;$('homeGuideTitle').textContent=meta.title;$('homeGuideName').textContent=meta.name;img.alt=meta.name;
 if(img.dataset.guide!==id){img.dataset.guide=id;img.src=HOME_GUIDES091[id];}
 img.style.cssText='';if(!legacy){const[cx,top,height]=meta[wide?'L':'P'];Object.assign(img.style,{left:cx+'px',top:top+'px',height:height+'px'});}
 // The accepted Luca portrait preview moves only the name, leaving his map tube visible.
 const name=$('homeGuideName').parentElement;name.style.cssText='';if(id==='luca'&&homePreview091!==null&&!wide)Object.assign(name.style,{left:'160px',width:'201px'});
 $('homeGuideCanvas').hidden=true;let drawn=false;
 if(!legacy&&homeVisit091&&homeImages091[id]){
  const cv=$('homeGuideStage091'),dpr=Math.min(2,devicePixelRatio||1),W=wide?844:390,H=wide?390:844;
  if(cv.width!==W*dpr||cv.height!==H*dpr){cv.width=W*dpr;cv.height=H*dpr;}
  try{const ctx=cv.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
   if(reducedMotion||homePreview091!==null||!overlay.hidden||document.hidden){const image=homeVisit091.still(id),p=HomeMotion444.guideLayout(id,{orientation:wide?'L':'P'});ctx.drawImage(image,p.x,p.y,p.width,p.height);}else homeVisit091.draw(ctx,homeNow091());
   drawn=true;cv.dataset.ready='true';
  }catch{}
 }
 $('homeGuideStage091').hidden=!drawn;img.hidden=drawn;
}
function homeGuideFrame(ms){
 homeRaf=0;if(!homeVisible||!overlay.hidden||document.hidden||homePreview091!==null)return;
 const dt=homeLastMs?Math.min(.1,(ms-homeLastMs)/1000):0;homeLastMs=ms;homeTime=(homeTime+dt)%8;
 if(activeHomeGuide091()==='archeterna'){
  if(homeContact>=0){homeContact+=dt;if(homeContact>2.7)homeContact=-1;}
  if(homeGuideData)try{homeGuideDraw(homeGuideData,homeTime,0,true,null,false,homeContact>=0?{contact:homeContact}:null);$('homeGuideCanvas').hidden=false;$('homeGuideArt').hidden=true;}catch{homeGuideData=null;placeHomeGuide091();}
 }else{
  const now=homeNow091();if(!reducedMotion&&now>=homeNextSignature091){homeDispatch091({type:'signature'});homeNextSignature091=now+8.4;}placeHomeGuide091();
 }
 if(!reducedMotion)homeRaf=requestAnimationFrame(homeGuideFrame);
}
function syncHomeGuide(){
 stopHomeGuide();if(!homeVisible)return;
 if(!overlay.hidden||document.hidden){homeDispatch091({type:'menu'});placeHomeGuide091();return;}
 if(homeVisit091?.state().mode==='menu'){homeDispatch091({type:'resume'});homeNextSignature091=homeNow091()+8.4;}
 placeHomeGuide091();if(homePreview091!==null)return;
 if(activeHomeGuide091()==='archeterna'){
  if(homeGuideData){homeRaf=requestAnimationFrame(homeGuideFrame);return;}
  if(!homeGuidePromise)homeGuidePromise=(async()=>{const data=JSON.parse(JSON.stringify(HOME_GUIDE_DATA));for(const layer of data.layers){const img=new Image();img.src=layer.src;await img.decode();layer.img=img;}const cv=$('homeGuideCanvas'),dpr=Math.min(2,devicePixelRatio||1);cv.width=820*dpr;cv.height=940*dpr;homeGuideDraw=homeGuideRenderer(cv.getContext('2d'));homeGuideData=data;syncHomeGuide();})().catch(()=>{homeGuidePromise=null;placeHomeGuide091();});
  return;
 }
 if(!homeVisit091){const epoch=homeDrawEpoch091;loadHomeImages091().then(()=>{if(!homeVisible||homeVisit091||epoch!==homeDrawEpoch091)return;homeVisit091=HomeMotion444.createGuideController({art:id=>homeImages091[id],guide:homeGuideSelected091,orientation:$('homeScene').classList.contains('wide')?'L':'P',level:0,background:homeBackground,startTime:homeNow091()});if(homePreview091!==null)homeDispatch091({type:'preview',id:homePreview091});syncHomeGuide();paintHomePicker091();});}
 else homeRaf=requestAnimationFrame(homeGuideFrame);
}
function showHome(){
 if(Sekasoko.Items.active(state)||busy||Storage.readFailed()||Engine.acquisitionPending(state)||state.rankFusionResult?.pending)return false;
 if(!homeVisible){homeDispatch091({type:'leave'});homeVisit091=null;homePreview091=null;homeContact=-1;homeNextSignature091=homeNow091()+2.6;}
 stopFloorTimer();closeFlyouts();homeVisible=true;homeModalReturn=false;overlay.hidden=true;modalMode='';parkSettingsControls();document.body.style.overflow='';document.body.classList.add('home-active');$('app').inert=true;$('homeSurface').hidden=false;setHomeBackground(homeBackground,false);fitHome();queueViewportRefresh(true);syncHomeGuide();updateLibraryHome079();return true;
}
function leaveHome(){closeHomePicker091(false);homeDispatch091({type:'leave'});homeVisit091=null;homeModalReturn=false;homeVisible=false;if(homeFitFrame)cancelAnimationFrame(homeFitFrame);homeFitFrame=0;stopHomeGuide();$('homeSurface').hidden=true;document.body.classList.remove('home-active');$('app').inert=false;fitBattleLayout();}
function openHomeModal(action){
 if(!homeVisible||busy)return;
 if(action==='guide'){openHomePicker091();return;}
 homeDispatch091({type:'menu'});homeModalReturn=true;stopHomeGuide();
 if(action==='codex')openLibrary079();else if(action==='summon')openSummon080();else if(action==='shop')openShop081();else if(action==='training')showDevelopment090('training');else if(action==='awakening')showDevelopment090('awakening');else if(action==='fusion')showRankFusion();else if(action==='showcase')showShowcase('owned');else if(action==='settings')showSettings();
}
function homeExplore(){if(!homeVisible||busy)return;leaveHome();if(['clear','defeat','returned'].includes(state.phase)&&state.expeditionResult?.acknowledged){resetRun();return;}if(state.phase==='preparation')showFormation();else if(['victory','defeat','clear','returned'].includes(state.phase))showResult();else{render();if(state.phase==='enemy')scheduleEnemy();}}
function homeBackgroundOptions(){return `<section class="management-card home-background-settings"><h3>HOME背景</h3><label>背景<select id="homeBackgroundSelect">${Object.entries(HOME_CONFIG.backgrounds).map(([id,b])=>`<option value="${id}" ${homeBackground===id?'selected':''}>${b.name}</option>`).join('')}</select></label></section>`;}
function paintHomePicker091(){
 if(homePreview091===null)return;const grid=$('homeGuideCandidates091');grid.replaceChildren();
 for(const id of Object.keys(HOME_GUIDES091)){
  const m=guideMeta091(id),b=document.createElement('button');b.type='button';b.dataset.homeGuide=id;b.setAttribute('aria-pressed',String(id===homePreview091));b.innerHTML=`<canvas aria-hidden="true"></canvas><span>${m.name}</span><small>${id===homeGuideSelected091?'設定中':id===homePreview091?'プレビュー':'選択'}</small>`;
  const cv=b.querySelector('canvas'),image=id==='archeterna'?homeImages091[id]:homeVisit091?.still(id)||homeImages091[id];cv.width=cv.height=120;
  if(image){const ctx=cv.getContext('2d'),[fx,fy,fd]=m.face,k=(image.naturalHeight||image.height)/512;ctx.drawImage(image,(fx-fd/2)*k,(fy-fd/2)*k,fd*k,fd*k,0,0,120,120);}
  b.onclick=()=>{homeDispatch091({type:'preview',id});homePreview091=id;stopHomeGuide();placeHomeGuide091();paintHomePicker091();};grid.append(b);
 }
}
function openHomePicker091(){
 if(homePreview091!==null)return;homeDispatch091({type:'preview',id:homeGuideSelected091});homePreview091=homeGuideSelected091;stopHomeGuide();
 $('homeGuidePicker091').hidden=false;$('homeScene').classList.add('guide-picking091');for(const e of $('homeScene').querySelectorAll('[data-home-action]'))e.inert=true;placeHomeGuide091();paintHomePicker091();$('homeGuideCancel091').focus();
 loadHomeImages091().then(()=>{if(homePreview091!==null)paintHomePicker091();});
}
function closeHomePicker091(commit){
 if(homePreview091===null)return;
 if(commit){homeDispatch091({type:'commit'});homeGuideSelected091=homePreview091;try{localStorage.setItem(HOME_CONFIG.guideKey,homeGuideSelected091);}catch{toast('ガイドは今回の起動中だけ変更するよ。');}}
 else homeDispatch091({type:'cancel'});
 homePreview091=null;homeContact=-1;homeNextSignature091=homeNow091()+8.4;$('homeGuidePicker091').hidden=true;$('homeScene').classList.remove('guide-picking091');for(const e of $('homeScene').querySelectorAll('[data-home-action]'))e.inert=false;syncHomeGuide();$('homeScene').querySelector('[data-home-action="guide"]').focus();
}
$('homeGuidePicker091').addEventListener('click',e=>e.stopPropagation());
$('homeGuideCancel091').onclick=()=>closeHomePicker091(false);$('homeGuideConfirm091').onclick=()=>closeHomePicker091(true);
$('homeSurface').addEventListener('click',event=>{if(homePreview091!==null)return;const action=event.target.closest('[data-home-action]')?.dataset.homeAction;if(action){event.stopPropagation();homeDispatch091({type:'interrupt'});if(action==='explore')homeExplore();else openHomeModal(action);return;}if(homeVisible&&overlay.hidden){if(activeHomeGuide091()==='archeterna')homeContact=0;else homeDispatch091({type:'tap'});syncHomeGuide();}});
$('homeSurface').addEventListener('keydown',e=>{if(homePreview091===null)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeHomePicker091(false);}else if(e.key==='Tab'){const es=[...$('homeGuidePicker091').querySelectorAll('button')],a=es[0],z=es.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
$('homeMenuBtn').onclick=()=>{if(!Sekasoko.Items.active(state)&&!busy&&state.phase!=='enemy'&&overlay.hidden)showHome();};
new MutationObserver(syncHomeGuide).observe(overlay,{attributes:true,attributeFilter:['hidden']});new ResizeObserver(queueHomeFit).observe($('homeViewport'));
document.addEventListener('visibilitychange',()=>{syncHomeGuide();if(!document.hidden&&homeVisible)queueViewportRefresh(true);});window.addEventListener('pageshow',()=>{if(homeVisible)queueViewportRefresh(true);});
