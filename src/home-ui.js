// HOME is presentation state only. Ownership and exploration remain in Engine/Storage.
const HOME_CONFIG=Object.freeze({guideType:'archeterna',guideTitle:'始祖の吸血姫',guideName:'アルシェテルナ',backgroundKey:'sekasoko-piece.ui.home-background.v1',backgrounds:Object.freeze({A:{name:'月夜の古城',src:'assets/home/home_bg_a_v01.webp'},C:{name:'暖炉の私室',src:'assets/home/home_bg_c_v01.webp'},D:{name:'星空の回廊',src:'assets/home/home_bg_d_v01.webp'},E:{name:'奈落を望むテラス',src:'assets/home/home_bg_e_v01.webp'}})});
const HOME_GUIDE_DATA=null; // HOME_GUIDE_DATA
let homeBackground='A',homeGuidePromise=null,homeGuideData=null,homeGuideDraw=null,homeRaf=0,homeLastMs=0,homeTime=0,homeContact=-1;
try{const saved=localStorage.getItem(HOME_CONFIG.backgroundKey);if(Object.hasOwn(HOME_CONFIG.backgrounds,saved))homeBackground=saved;}catch{}
let homeFitFrame=0,homeFitSignature='';
function fitHome(){
  if(!homeVisible||$('homeSurface').hidden)return;
  const viewport=$('homeViewport'),r=viewport.getBoundingClientRect(),surface=$('homeSurface').getBoundingClientRect();
  if(r.width<=0||r.height<=0||surface.width<=0||surface.height<=0)return;
  const wide=r.width>r.height,w=wide?844:390,h=wide?390:844,scale=Math.min(r.width/w,r.height/h),scene=$('homeScene');
  const signature=[r.x,r.y,r.width,r.height,surface.x,surface.y,surface.width,surface.height].join(':');
  if(signature===homeFitSignature&&scene.classList.contains('wide')===wide)return;
  homeFitSignature=signature;scene.classList.toggle('wide',wide);scene.classList.toggle('tall',!wide);
  scene.style.setProperty('--home-width',w+'px');scene.style.setProperty('--home-height',h+'px');scene.style.setProperty('--home-scale',scale);
  updateLibraryHome079();
  // Extend both non-interactive shading planes through the letterbox and safe areas.
  const left=r.left+(r.width-w*scale)/2,top=r.top+(r.height-h*scale)/2;
  for(const [key,value] of Object.entries({left:(surface.left-left)/scale,top:(surface.top-top)/scale,width:surface.width/scale,height:surface.height/scale}))scene.style.setProperty('--home-shade-'+key,value+'px');
}
function queueHomeFit(){if(!homeVisible||homeFitFrame)return;homeFitFrame=requestAnimationFrame(()=>{homeFitFrame=0;fitHome();});}
function setHomeBackground(key,persist=true){homeBackground=Object.hasOwn(HOME_CONFIG.backgrounds,key)?key:'A';$('homeScene').dataset.bg=homeBackground;$('homeSurface').dataset.bg=homeBackground;$('homeBackground').src=HOME_CONFIG.backgrounds[homeBackground].src;if(persist)try{localStorage.setItem(HOME_CONFIG.backgroundKey,homeBackground);}catch{toast('背景は今回の起動中だけ変更するよ。');}}
function stopHomeGuide(){if(homeRaf)cancelAnimationFrame(homeRaf);homeRaf=0;homeLastMs=0;}
function homeGuideFrame(ms){homeRaf=0;if(!homeVisible||!overlay.hidden||document.hidden||!homeGuideData)return;const dt=homeLastMs?Math.min(.1,(ms-homeLastMs)/1000):0;homeLastMs=ms;homeTime=(homeTime+dt)%8;if(homeContact>=0){homeContact+=dt;if(homeContact>2.7)homeContact=-1;}try{homeGuideDraw(homeGuideData,homeTime,0,true,null,false,homeContact>=0?{contact:homeContact}:null);}catch{stopHomeGuide();$('homeGuideCanvas').hidden=true;$('homeGuideArt').hidden=false;homeGuideData=null;return;}if(!reducedMotion)homeRaf=requestAnimationFrame(homeGuideFrame);}
function syncHomeGuide(){stopHomeGuide();if(!homeVisible||!overlay.hidden||document.hidden)return;if(homeGuideData){homeRaf=requestAnimationFrame(homeGuideFrame);return;}if(HOME_CONFIG.guideType!=='archeterna')return;if(!homeGuidePromise)homeGuidePromise=(async()=>{const data=JSON.parse(JSON.stringify(HOME_GUIDE_DATA));for(const layer of data.layers){const img=new Image();img.src=layer.src;await img.decode();layer.img=img;}const cv=$('homeGuideCanvas'),dpr=Math.min(2,window.devicePixelRatio||1);cv.width=820*dpr;cv.height=940*dpr;homeGuideDraw=homeGuideRenderer(cv.getContext('2d'));homeGuideData=data;cv.hidden=false;cv.dataset.ready='true';$('homeGuideArt').hidden=true;syncHomeGuide();})().catch(()=>{homeGuidePromise=null;$('homeGuideCanvas').hidden=true;$('homeGuideArt').hidden=false;});}
function showHome(){if(busy||Storage.readFailed()||Engine.acquisitionPending(state)||state.rankFusionResult?.pending)return false;stopFloorTimer();closeFlyouts();homeVisible=true;homeModalReturn=false;overlay.hidden=true;modalMode='';parkSettingsControls();document.body.style.overflow='';document.body.classList.add('home-active');$('app').inert=true;$('homeSurface').hidden=false;$('homeGuideArt').src=CHARACTER_MEDIA[HOME_CONFIG.guideType]?.art||'';$('homeGuideTitle').textContent=HOME_CONFIG.guideTitle;$('homeGuideName').textContent=HOME_CONFIG.guideName;setHomeBackground(homeBackground,false);fitHome();queueViewportRefresh(true);syncHomeGuide();updateLibraryHome079();return true;}
function leaveHome(){homeModalReturn=false;homeVisible=false;if(homeFitFrame)cancelAnimationFrame(homeFitFrame);homeFitFrame=0;stopHomeGuide();$('homeSurface').hidden=true;document.body.classList.remove('home-active');$('app').inert=false;fitBattleLayout();}
function openHomeModal(action){if(!homeVisible||busy)return;homeModalReturn=true;stopHomeGuide();if(action==='codex')openLibrary079();else if(action==='summon')openSummon080();else if(action==='shop')openShop081();else if(action==='showcase')showShowcase('owned');else if(action==='settings')showSettings();else{openModal('homeGuide',`<div class="modal-title"><div><div class="eyebrow">HOME GUIDE</div><h2 id="modalTitle">現在の仮ガイド</h2></div></div><div class="guide-current">${characterHTML(HOME_CONFIG.guideType,'art')}<h3>${HOME_CONFIG.guideName}</h3></div><button id="homeGuideBack">HOMEへ戻る</button>`);$('homeGuideBack').onclick=closeModal;}}
function homeExplore(){if(!homeVisible||busy)return;leaveHome();if(['clear','defeat','returned'].includes(state.phase)&&state.expeditionResult?.acknowledged){resetRun();return;}if(state.phase==='preparation')showFormation();else if(['victory','defeat','clear','returned'].includes(state.phase))showResult();else{render();if(state.phase==='enemy')scheduleEnemy();}}
function homeBackgroundOptions(){return `<section class="management-card home-background-settings"><h3>HOME背景</h3><label>背景<select id="homeBackgroundSelect">${Object.entries(HOME_CONFIG.backgrounds).map(([id,b])=>`<option value="${id}" ${homeBackground===id?'selected':''}>${b.name}</option>`).join('')}</select></label></section>`;}
$('homeSurface').addEventListener('click',event=>{const action=event.target.closest('[data-home-action]')?.dataset.homeAction;if(action){event.stopPropagation();if(action==='explore')homeExplore();else openHomeModal(action);return;}if(homeVisible&&overlay.hidden){homeContact=0;syncHomeGuide();}});
$('homeMenuBtn').onclick=()=>{if(!busy&&state.phase!=='enemy'&&overlay.hidden)showHome();};
new MutationObserver(syncHomeGuide).observe(overlay,{attributes:true,attributeFilter:['hidden']});
new ResizeObserver(queueHomeFit).observe($('homeViewport'));
document.addEventListener('visibilitychange',()=>{syncHomeGuide();if(!document.hidden&&homeVisible)queueViewportRefresh(true);});
window.addEventListener('pageshow',()=>{if(homeVisible)queueViewportRefresh(true);});
