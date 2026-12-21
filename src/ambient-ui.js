// Adopted gestures are a foreground-only layer; they never read/write a transaction or RNG.
let ambient091=null;
const ambientAllowed091=()=>!reducedMotion&&skillEffectsMode!=='off';
function ambientDetach091(){if(!ambient091)return;cancelAnimationFrame(ambient091.raf);ambient091.raf=0;ambient091.binding=null;}
function ambientLeave091(role){if(!ambient091||role&&ambient091.role!==role)return;ambientDetach091();ambient091.play.event(performance.now()/1000,'leave');ambient091.actor?.dispose();ambient091=null;}
function ambientEnter091(role){ambientLeave091();const now=performance.now()/1000;ambient091={role,play:SisterMotion443.createController(role),start:now,next:now+6.4,alternate:0,entered:false,suspended:false,mode:null,actor:null,image:null,binding:null,raf:0,lastEvent:'idle'};}
function ambientEvent091(type,detail={},at=performance.now()/1000){const a=ambient091;if(!a)return false;const accepted=a.play.event(at,type,detail);if(accepted||['input','unreserve','legacy','resume','cancel','pending'].includes(type))a.lastEvent=type;return accepted;}
function ambientLegacy091(){if(!ambient091||ambient091.suspended)return;ambientEvent091('legacy');ambient091.suspended=true;ambientDetach091();}
function ambientMode091(role,mode){
 const a=ambient091;if(!a||a.role!==role)return;const previous=a.mode;a.mode=mode;
 const allowed=role==='meltya'?['main','items','held'].includes(mode):mode==='main';
 if(!allowed){ambientLegacy091();return;}
 if(a.suspended){ambientEvent091('resume');a.suspended=false;a.next=performance.now()/1000+6.4;}
 if(role==='meltya'&&['main','items'].includes(previous)&&['main','items'].includes(mode)&&previous!==mode)ambientEvent091('shelfChanged',{changed:true});
}
function ambientDraw091(role,ui,image,frame){
 const a=ambient091,mode=role==='meltya'?shopView081.mode:summonView080.mode;
 const allowed=role==='meltya'?['main','items','held'].includes(mode)&&!(mode==='items'&&itemShop089.confirm):mode==='main';
 if(!a||a.role!==role||!ambientAllowed091()||!allowed){if(a?.role===role&&!allowed)ambientLegacy091();return false;}
 if(a.suspended){ambientEvent091('resume');a.suspended=false;a.next=performance.now()/1000+6.4;}
 const stage=$('commerceStage80');if(!stage)return false;
 try{
  if(a.image!==image){a.actor?.dispose();a.actor=SisterMotion443.createActor(role,image);a.image=image;}
  let cv=stage.querySelector('[data-ambient-actor]');if(!cv){cv=document.createElement('canvas');cv.dataset.ambientActor=role;cv.setAttribute('aria-hidden','true');stage.prepend(cv);}
  const dpr=ui.c.canvas.width/ui.W;cv.width=ui.c.canvas.width;cv.height=ui.c.canvas.height;const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);
  a.binding={cv,ctx,frame,W:ui.W,H:ui.H,stage};
  if(!a.entered){if(role==='luminaria')ambientEvent091('entered');a.entered=true;}
  ambientFrame091(performance.now());return true;
 }catch{ambientDetach091();stage.querySelector('[data-ambient-actor]')?.remove();return false;}
}
function ambientFrame091(ms){
 const a=ambient091;if(!a)return;cancelAnimationFrame(a.raf);a.raf=0;const b=a.binding;
 if(!b||!b.cv.isConnected||document.hidden||!ambientAllowed091())return;
 const now=performance.now()/1000;if(now>=a.next){const key=a.role==='meltya'?'polish':a.alternate%2?'wander':'imitate';if(ambientEvent091('idle',{key},now)){a.alternate++;a.next=now+8.4;}}
 try{const pose=a.play.sample(now,now-a.start);b.ctx.clearRect(0,0,b.W,b.H);if(pose)a.actor.draw(b.ctx,b.frame,pose,{resolution:1});b.stage.dataset.ambientActor=a.role;b.stage.dataset.ambientEvent=a.lastEvent;b.stage.dataset.ambientClip=pose?.action||'idle';}catch{ambientDetach091();return;}
 a.raf=requestAnimationFrame(ambientFrame091);
}
modal.addEventListener('click',e=>{
 if(!ambient091)return;const id=e.target.closest('[data-library-action]')?.dataset.libraryAction;
 if(ambient091.role==='meltya'&&(id==='hold'||id==='items-tab'||id==='item-home'&&shopView081.mode==='items'))return;
 ambientEvent091('input');
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)ambientLegacy091();else if(modalMode.startsWith('shop'))paintShop081();else if(modalMode.startsWith('summon'))paintSummon080();});
