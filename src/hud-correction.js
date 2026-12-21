// Device-only foreground positioning, shared by the independent loader and game.
(()=>{
'use strict';
window.HudCorrection?.destroy();
const key='sekasoko-piece.ui.hud-position-correction.v1',html=document.documentElement;
const iphone=/iPhone/.test(navigator.userAgent);
const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=matchMedia('(display-mode: standalone)'),portrait=matchMedia('(orientation: portrait)');
const parse=v=>v==='on'?2:/^(?:[0-9]|10)$/.test(v||'')?Number(v):0;
let level=0,frame=0,observer,resizeObserver,probe,dead=false;
try{const saved=localStorage.getItem(key);level=saved===null&&iphone?3:parse(saved);}catch{}
const roots=new Map,groups=new Map,backgrounds=new Map;let battleLayout=null,battleSignature='';
const iosHome=()=>ios&&(navigator.standalone===true||standalone.matches);
const phonePortrait=()=>iphone&&iosHome()&&portrait.matches;
const requested=()=>iosHome()&&portrait.matches?level*10:0;
const visible=el=>{if(!el?.isConnected||!el.getClientRects().length||getComputedStyle(el).visibility==='hidden')return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0;};
const put=(el,k,v)=>{if(el.style.getPropertyValue(k)!==v)el.style.setProperty(k,v);};
function sync(){html.classList.toggle('ios-home-app',iosHome());html.classList.toggle('hud-position-corrected',requested()>0);put(html,'--hud-correction-extra',requested()+'px');const v=window.visualViewport;put(html,'--hud-viewport-top',(v?.offsetTop||0)+'px');put(html,'--hud-viewport-height',(v?.height||innerHeight)+'px');}
function refresh(){if(!dead&&!frame)frame=requestAnimationFrame(()=>{frame=0;update();});}
function register(el,bottom,after,scale){if(!el)return;const old=roots.get(el);roots.set(el,{bottom:bottom||(()=>el.getBoundingClientRect().bottom),after,scale,shift:old?.shift||0});if(!el.hasAttribute('data-hud-surface'))el.setAttribute('data-hud-surface','');resizeObserver?.observe(el);refresh();}
function group(owner,nodes,measure,scale){groups.set(owner,{nodes,measure,scale,shift:groups.get(owner)?.shift||0});refresh();}
function bounds(){const v=window.visualViewport;const bottom=v?v.offsetTop+v.height:innerHeight;return{bottom,safe:probe?probe.getBoundingClientRect().height:0};}
function choose(bottom,current,limit,need){const off=bottom-current,space=Math.max(0,limit-off);return{off,space,shift:Math.max(0,Math.min(need,Math.floor(space+.001))) };}
function diagnostics(el,q,b,need){for(const[k,v]of Object.entries({hudShift:q.shift,hudRequested:need,hudOffBottom:q.off,hudViewportBottom:b.bottom,hudSafeBottom:b.safe,hudLimitReason:q.shift<need?'foreground-bottom':'requested'}))if(el.dataset[k]!==String(v))el.dataset[k]=String(v);}
function update(){
 if(dead)return;sync();const need=requested(),b=bounds(),limit=b.bottom-b.safe;
 const signature=[level,phonePortrait(),innerWidth,innerHeight,b.bottom,b.safe].join(':');
 if(battleLayout&&signature!==battleSignature){battleSignature=signature;battleLayout();}
 const modal=document.querySelector('#modal:not(.commerce-modal):not(.library-modal):not(.wd-reward-modal):not(.showcase-modal)');
 if(need&&visible(modal)){
  // Measure the OFF layout synchronously; only the list's scroll viewport changes.
  html.classList.remove('hud-position-corrected');const r=modal.getBoundingClientRect(),offTop=r.top,parent=modal.parentElement,pr=parent.getBoundingClientRect(),pad=parseFloat(getComputedStyle(parent).paddingTop)||0;
  put(modal,'--hud-modal-top',Math.max(0,offTop-pr.top-pad)+'px');put(modal,'--hud-modal-height',Math.max(44,limit-offTop-need-12)+'px');html.classList.add('hud-position-corrected');
 }

 for(const[el,r]of roots){if(!el.isConnected){roots.delete(el);resizeObserver?.unobserve(el);continue;}
  if((el.id==='toast'&&el.classList.contains('capture-notice')&&el.style.top)||!visible(el)||[...roots.keys()].some(p=>p!==el&&p.contains(el))){put(el,'--hud-surface-shift','0px');r.shift=0;continue;}
  if(el.matches('.battle-layout')&&phonePortrait()){r.shift=0;put(el,'--hud-surface-shift','0px');continue;}
  const q=choose(r.bottom(),r.shift,limit,need);r.shift=q.shift;const k=r.scale?.()||1;
  put(el,'--hud-surface-shift',q.shift/k+'px');diagnostics(el,q,b,need);r.after?.();
 }
 for(const[owner,r]of groups){if(!owner.isConnected){groups.delete(owner);continue;}if(!visible(owner))continue;
  const nodes=r.nodes.filter(visible);if(!nodes.length)continue;
  const bottom=r.measure?r.measure():Math.max(...nodes.map(n=>n.getBoundingClientRect().bottom));
  const q=choose(bottom,r.shift,limit,need),k=r.scale?.()||1;r.shift=q.shift;
  for(const n of r.nodes){if(!n.hasAttribute('data-hud-surface'))n.setAttribute('data-hud-surface','');put(n,'--hud-surface-shift',q.shift/k+'px');}
  diagnostics(owner,q,b,need);
 }
 for(const[stage,bg]of backgrounds){if(!stage.isConnected){bg.canvas.remove();backgrounds.delete(stage);continue;}for(const k of ['left','top','width','height','transform','transformOrigin'])if(bg.canvas.style[k]!==stage.style[k])bg.canvas.style[k]=stage.style[k];}
}
function scan(){
 if(!document.body)return;
 if(!probe){probe=document.createElement('i');probe.className='hud-safe-probe';probe.setAttribute('aria-hidden','true');document.body.append(probe);}
 const home=document.getElementById('homeScene');if(home){
  const nodes=[...home.children].filter(n=>!n.matches('.shade,.veil,svg'));
  const previous=groups.get(home);if(!previous||previous.nodes.length!==nodes.length||previous.nodes.some((n,i)=>n!==nodes[i]))group(home,nodes,()=>{const ns=[...home.querySelectorAll('button,.brand,.name,.opts')].filter(visible);return Math.max(...ns.map(n=>n.getBoundingClientRect().bottom));},()=>home.getBoundingClientRect().width/home.offsetWidth);
 }
 for(const sel of ['#boot','#modal:not(.commerce-modal):not(.library-modal):not(.wd-reward-modal):not(.showcase-modal)','#menuPanel','#logPanel','#toast','#wantedNotice79'])for(const el of document.querySelectorAll(sel))if(!roots.has(el))register(el);
 const modal=document.getElementById('modal');if(modal&&modal.matches('.commerce-modal,.library-modal,.wd-reward-modal,.showcase-modal')&&roots.has(modal)){roots.delete(modal);resizeObserver?.unobserve(modal);modal.removeAttribute('data-hud-surface');put(modal,'--hud-surface-shift','0px');}
 // Capture flight/notice, damage numbers and board effects use already shifted live
 // board/tray rectangles. Their viewport coordinates must not be shifted a second time.

 refresh();
}
function canvasLayer(canvas,W,H,dpr){
 const stage=canvas.parentElement;if(!stage?.matches('#commerceStage80,#libraryStage79,#wdStage78'))return null;
 let bg=backgrounds.get(stage);if(!bg){const plane=document.createElement('canvas');plane.className='hud-canvas-background';plane.setAttribute('aria-hidden','true');stage.before(plane);bg={canvas:plane,bottom:H};backgrounds.set(stage,bg);}
 bg.canvas.width=canvas.width;bg.canvas.height=canvas.height;bg.context=bg.canvas.getContext('2d');bg.context.scale(dpr,dpr);
 register(stage,()=>{const r=stage.getBoundingClientRect(),k=r.width/W,dom=[...stage.children].filter(n=>n!==canvas&&!n.hasAttribute('data-ambient-actor')&&visible(n)).map(n=>n.getBoundingClientRect().bottom);return Math.max(r.top+bg.bottom*k,...dom);});refresh();return bg;
}
const events=['resize','orientationchange','pageshow','focus'];for(const e of events)window.addEventListener(e,refresh);window.visualViewport?.addEventListener('resize',refresh);window.visualViewport?.addEventListener('scroll',refresh);standalone.addEventListener('change',refresh);portrait.addEventListener('change',refresh);
function start(){if(dead)return;scan();resizeObserver=new ResizeObserver(refresh);for(const el of roots.keys())resizeObserver.observe(el);observer=new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||['hidden','class'].includes(r.attributeName)))scan();else refresh();});observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class']});document.addEventListener('load',refresh,true);update();}
window.HudCorrection={get level(){return level;},iosDevice:ios,iosHome,phonePortrait,layout(fn){battleLayout=fn;battleSignature='';refresh();},parse,visible,register,group,canvas:canvasLayer,refresh,update,diagnostics:()=>({requested:requested(),...bounds()}),setLevel(value){level=Math.max(0,Math.min(10,Math.trunc(value)||0));let saved=true;try{localStorage.setItem(key,String(level));}catch{saved=false;}sync();window.dispatchEvent(new Event('hudcorrectionchange'));update();return saved;},destroy(){dead=true;cancelAnimationFrame(frame);observer?.disconnect();resizeObserver?.disconnect();for(const e of events)window.removeEventListener(e,refresh);window.visualViewport?.removeEventListener('resize',refresh);window.visualViewport?.removeEventListener('scroll',refresh);standalone.removeEventListener('change',refresh);portrait.removeEventListener('change',refresh);document.removeEventListener('load',refresh,true);}};
sync();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
