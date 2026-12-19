// Adopted presentation-only timing. No RNG, ownership or persistence access.
const SummonTiming387=(()=>{
// No rendering, DOM, input, timer, random number, payment or grant.
const cues = Object.freeze({
 normal:  Object.freeze({name:"通常",   start:0,   duration:6.1, eclipse:null, launch:2.42, reveal:3.65}),
 rainbow: Object.freeze({name:"S虹",    start:6.1, duration:6.8, eclipse:1.28, launch:2.65, reveal:4.15}),
 rise:    Object.freeze({name:"昇格",   start:12.9,duration:10,  eclipse:5.48, launch:5.96, reveal:7.36}),
 duet:    Object.freeze({name:"姉妹共演",start:22.9,duration:7.9, eclipse:2.34, launch:3.78, reveal:5.14})
});
const a=(t,l,r)=>{const x=Math.max(0,Math.min(1,(t-l)/(r-l)));return x*x*(3-2*x)};
const gate=(t,l,r,u,z)=>a(t,l,r)*(1-a(t,u,z));
const pulse=(t,l,m,r)=>gate(t,l,m,m,r);
const layout=dir=>{if(dir!=="P"&&dir!=="L")throw RangeError("P or L");return dir};
// One instance per single summon. A new draw, if any, belongs solely to the caller.
function sequence(kind,fixedResult){
 if(!Object.hasOwn(cues,kind)||fixedResult==null)throw TypeError("kind or result");
 const {duration,eclipse:m,launch:l,reveal:r}=cues[kind];
 const up=kind==="rise", duet=kind==="duet", S=m!==null;
 let done=false;
 return function frame(dir,t,skip=false){
  layout(dir);
  if(!Number.isFinite(t)||t<0)throw RangeError("seconds");
  done=done||skip===true||t>=duration;
  const base={kind,dir,done,result:fixedResult};
  if(done)return {...base,at:duration,stillAt:(Math.round(duration*100)-20)/100,
   art:1,caption:1,quote:null,actors:null,fx:null};
  const clock=up&&t>3.35?Math.max(3.35,t-.42):t;
  const alpha=1-a(t,r-.57,r-.06),entry=duet?a(clock,1.57,2.46):0;
  const lift=gate(clock,1.23,1.57,2.99,3.31);
  const flash=up?pulse(t,4.13,4.39,4.93):0;
  const speech=up?gate(t,4.27,4.60,5.94,6.32):0;
  const charge=gate(clock,.65,1.28,2.9,3.32)+.9*pulse(clock,.74,.94,1.25)+.93*pulse(clock,1.59,1.93,2.43);
  const actors=alpha>.001?{
   alpha,
   luminaria:{clock:clock<.12?clock+6.28:clock-.12,elapsed:clock<.9?null:clock-.9,
    blinkOverride:up&&t>=3.35?gate(t,3.78,3.99,4.11,4.39):null},
   meltya:entry>.0001?{clock:.01+Math.max(0,clock-2.28),alpha:entry}:null,
   orrery:{angle:2*Math.PI*(a(clock,1.17,3.35)+(up?a(t,5.26,6.54):0)),
    dx:-14*lift,dy:-12*lift,charge,flash,orbit:gate(clock,1.32,1.91,4.92,6),
    spectrum:S?a(t,m+.13,m+.87):0,
    pulse:Math.max(flash,pulse(clock,.72,.94,1.25),pulse(clock,1.61,1.9,2.29),pulse(clock,l,l+.47,l+1))},
   wd:{travel:a(clock,.09,.93),alpha:a(clock,0,.16)*(1-a(clock,.76,.93))},
   entryLight:duet?gate(clock,1.57,1.97,2.26,2.96):0,
   palmLink:duet?gate(clock,1.89,2.54,3.70,4.22):0
  }:null;
  return {...base,at:t,clock,hold:up&&t>=3.35&&t<3.77,actors,
   quote:speech?{alpha:speech,text:"……まだ、運命は決まっていませんよ。"}:null,
   fx:{
    lower:!S||up?gate(clock,1.43,2.07,up?3.30:3,up?3.90:3.53):0,
    eclipse:S?gate(t,m,m+.93,r+.12,r+1.15):0,
    sky:S?a(t,m,m+.93):0, moonRays:S?gate(t,m+.22,m+.83,l+.63,l+1.2):0,
    cast:gate(t-l,0,.22,.76,1.04),travel:a(t-l,0,.84),
    pillar:a(t,l+.36,l+1.05)*(1-.61*a(t,r+.11,r+.89)),
    flash:pulse(t,r-.54,r-.015,r+.46)
   },art:t<r-.1?0:a(t,r-.12,r+.62),caption:a(t,r+.24,r+.72)};
 };
}
// Optional connection to the adopted TASK-00368 runtime. No edits to its poses.
function poses(at,frame){
 const p=frame.actors;if(!p)return null;
 const {clock,elapsed,blinkOverride}=p.luminaria;
 const luminaria={...at("luminaria",clock,elapsed)};
 if(blinkOverride!==null)luminaria.blink=blinkOverride;
 return {luminaria,meltya:p.meltya?at("meltya",p.meltya.clock):null};
}

return {cues,sequence,poses};})();
const SummonResult387=(()=>{
// TASK-00387 • stand-alone motion check. No drawing or game transactions.
// Call only with pre-settled entries. This adapter has no pool, inventory or WD access.
function presentation(entries) {
 if(!Array.isArray(entries)||![1,10].includes(entries.length))throw RangeError('single or ten');
 const ordered=Object.freeze(Array.from(entries,(item,index)=>{
  if(!item||typeof item!=='object')throw TypeError('missing result');
  return Object.freeze({...item,slot:index+1});
 }));
 const single=ordered.length===1;
 const target=single?'single':'ten';
 let scene='motion',selected=0;
 function finish(){
  if(scene==='motion')scene=target;
 }
 function view(){
  const playing=scene==='motion';
  return Object.freeze({scene,playing,skipEnabled:playing,balanceVisible:!playing,
   selected,results:playing?null:ordered,detail:scene==='inspect'||scene==='tenDetail'?ordered[selected-1]:null});
 }
 function open(slot){
  if(scene!==target||!Number.isInteger(slot)||slot<1||slot>ordered.length)return false;
  selected=slot;scene=single?'inspect':'tenDetail';return true;
 }
 function back(){
  if(!['inspect','tenDetail'].includes(scene))return false;
  scene=target;return true;
 }
 return Object.freeze({view,open,back,finish,skip:finish});
}


return {presentation};})();
const ShopTiming393=(()=>{
// TASK-00393 v01, motion only. Host supplies elapsed seconds and TASK-00368.
const cues=Object.freeze({
 FE:Object.freeze({from:'F',to:'E',start:0,duration:8.20,smile:3.50,release:5.17}),
 AS:Object.freeze({from:'A',to:'S',start:8.20,duration:9,smile:3.98,release:5.65})
});
const smooth=(t,l,r)=>{const x=Math.min(1,Math.max(0,(t-l)/(r-l)));return x*x*(3-2*x)};
const band=(t,l,r,u,z)=>smooth(t,l,r)*(1-smooth(t,u,z));
function timing(id,seconds){
 if(!Object.hasOwn(cues,id)||!Number.isFinite(seconds)||seconds<0)throw RangeError('FE/AS and nonnegative seconds required');
 const {duration,smile,release}=cues[id],t=Math.min(seconds,duration);
 const offset=smile-3.5,q=t-offset,z=t-release;
 return {id,t,done:t>=duration,
  wd:{emissionAge:t-.18,fade:1-smooth(q,2.06,2.42)},
  gold:band(q,1.43,2.40,2.56,3.40),flash:band(q,2.17,2.61,2.61,3.17),
  ring:id==='AS'?band(t,1.63,2.39,2.94,3.3):0,
  background:smooth(q,2.26,3.11),
  push:.057*band(t,.08,2.27+offset,smile-.74,release+.29),
  focus:band(t,smile-.70,smile+.37,smile+.88,release+.12),
  actor:{clock:t+2.64-smile+5.6,elapsed:t<smile?null:t-smile},
  unlock:{visible:z>=0,age:Math.max(0,z),glow:band(z,.02,.42,.61,1.59),
   rank:smooth(z,.19,.52),title:smooth(z,.40,.79),message:smooth(z,.65,.99)}};
}
function project(frame,layout){
 const {push,focus}=frame,{stage:[w,h],video:[cx,foot,height],camera:[tx,ty,zoom]}=layout;
 const s=height/1383,bx=cx-512*s,by=foot-1460*s,k=1+push+(zoom-1)*focus;
 const shift=(len,target,center)=>Math.min(0,Math.max(len-k*len,-push*len/2+focus*(target-center*zoom)));
 const x=shift(w,tx,bx+422*s),y=shift(h,ty,by+214*s);
 return {camera:{x,y,k},meltya:{x:x+k*bx,y:y+k*by,s:s*k},guideTarget:layout.guide};
}
const pose=(at,frame)=>at('meltya',frame.actor.clock,frame.actor.elapsed);


return {cues,timing,project,pose};})();
const ShopGuide393=(()=>{
// The original camera, timing and 00368 pose remain owned by v01.
function blend(a,b,t){return a+(b-a)*t}
function ramp(t){
 const u=Math.max(0,Math.min(1,t));return u*u*(3-2*u);
}
function settle(api,id,layout,seconds){
 const {smile,release}=api.cues[id];
 const state=api.timing(id,seconds);
 const original=api.project(state,layout);
 const {video,guide}=layout;
 if(video.every((v,i)=>v===guide[i])||seconds<=smile+.88)return original;
 // Start at the end of the existing close shot. Stop at the guide anchor.
 const start=smile+.88;
 const u=ramp((seconds-start)/(release-start));
 const [cx,foot,height]=guide, s=height/1383;
 const x=cx-512*s,y=foot-1460*s;
 // Retain the original starting velocity. The residual video movement decays to zero.
 const p=original.meltya;
 return {...original,meltya:{x:blend(p.x,x,u),y:blend(p.y,y,u),s:blend(p.s,s,u)}};
}

return {settle};})();
const SHOP_LAYOUT393={"P":{"stage":[390,844],"video":[107.5,703,465],"guide":[107.5,565,426],"guidePanel":[12,579,366,251],"camera":[128,227,2.046],"wd":[195,730],"goldOrigin":[272,375],"flash":[272,376]},"L":{"stage":[844,390],"video":[231,372,317],"guide":[231,372,317],"guidePanel":[487,75,334,288],"camera":[310,141,3.34],"wd":[649,169],"goldOrigin":[393,209],"flash":[393,205]}};
