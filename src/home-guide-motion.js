// TASK-00444 · classic browser script, same public API as runtime/index.mjs
;(function(){
"use strict";
// catalog.mjs
const mod0 = (() => {

// TASK-00444. Art is supplied independently. P/L: [centerX, top, height] in logical stage units.
// Face and protection use the TASK-00436 grid, 512 normalized units high.
// Parts use original pixels. Event keys use local action seconds.
function lock(o){
 for(const x of Object.values(o))if(x && typeof x==='object')lock(x);
 return Object.freeze(o);
}
const stages=lock({P:[390,844],L:[844,390]});
const timing=lock({idle:4.8,signature:2.4,tap:1.2,blink:[.32,.398,.423,.54]});
const guides=lock({
  "theo": {
    "name": "セオドール",
    "title": "旅路の記録官",
    "P": [130,67,776],
    "L": [176,52,500],
    "face": [168,57,91],
    "safe": [
      [136,21,61,69],
      [123,116,52,56],
      [192,146,51,87]
    ],
    "size": [1024,1536],
    "art": "TASK-00431_Theodore_Art_v01.png",
    "sha256": "2300c1b49610fa2662f39e4ca40aba741367d9455e46697510cad8f1ea73a347",
    "motion": "TASK-00439_Theodore_v02",
    "signature": "本日の一手",
    "description": "駒をすっと差し出す",
    "tap": "目を合わせて微笑む",
    "source": "theo.mjs",
    "parts": {
      "knightGlove": [295,341,241,223],
      "translation": [4,-7],
      "sleeveFalloffY": [485,552]
    },
    "events": {
      "offer": [0.3,1.14,1.61,2.35]
    }
  },
  "colette": {
    "name": "コレット",
    "title": "帰還を待つ侍女",
    "P": [139,69,764],
    "L": [171,52,536],
    "face": [155,65,108],
    "safe": [
      [115,21,87,86],
      [85,155,165,65]
    ],
    "size": [1024,1536],
    "art": "TASK-00431_Colette_Art_v01.png",
    "sha256": "60da3f65c765e1f9703f574b5dbbf73e182df530e3ca5563b61f53aef2eb8d53",
    "motion": "TASK-00439_Colette_v01",
    "signature": "お連れさまの分",
    "description": "小さなカップの取っ手を整える",
    "tap": "うれしそうに微笑む",
    "source": "colette/index.mjs",
    "parts": {
      "handleAndThumb": [621,521,104,67],
      "handlePivot": [633,551],
      "thumbPivot": [694,535]
    },
    "events": {
      "reach": [0.28,0.85,1.55,2.23],
      "turn": [0.82,1.18,1.21,1.58]
    }
  },
  "luca": {
    "name": "リュカ",
    "title": "星図の案内人",
    "P": [112,67,764],
    "L": [166,54,416],
    "face": [189,56,88],
    "safe": [
      [160,22,62,63],
      [214,67,46,66],
      [139,175,39,107]
    ],
    "size": [1024,1536],
    "art": "TASK-00432_Luca_Art_v01.png",
    "sha256": "6d7d4e0acfc9a326a877ab70281b0b9277534ca584834d21cd830472445a10d5",
    "motion": "TASK-00440_Luca_v01",
    "signature": "未知への方角",
    "description": "針の動きを見届け、文字盤を傾ける",
    "tap": "片眉を上げる",
    "source": "compass/index.mjs",
    "parts": {
      "brassAndGlove": [619,170,222,346],
      "dialPivot": [700.15,319],
      "wrist": [703,406]
    },
    "events": {
      "swing": [0.13,0.378,0.615,0.79,0.95],
      "tilt": [0.929,1.519,1.705,2.308]
    }
  },
  "noela": {
    "name": "ノエラ",
    "title": "窓辺の灯守",
    "P": [181,70,840],
    "L": [183,51,620],
    "face": [171,62,99],
    "safe": [
      [130,22,79,80],
      [92,54,58,103]
    ],
    "size": [1024,1536],
    "art": "TASK-00432_Noela_Art_v01.png",
    "sha256": "1ae100373f9f2ba8feb11f70802583441263bf91b8adf9bf67b1e7685529ef17",
    "motion": "TASK-00440_Noela_v01",
    "signature": "消えない灯",
    "description": "揺れる灯を手でかばう",
    "tap": "こちらを見て微笑む",
    "source": "home.mjs",
    "parts": {
      "flame": [362,317,36,59],
      "flamePivot": [380.7,368.4],
      "palm": [339,371,138,104],
      "wrist": [464,451]
    },
    "events": {
      "flicker": [0.08,0.395,0.54,1.071],
      "shield": [0.31,1.088,1.505,2.304]
    }
  },
  "viola": {
    "name": "ヴィオラ",
    "title": "夜番の監督官",
    "P": [177,69,856],
    "L": [185,53,629],
    "face": [160,61,94],
    "safe": [
      [123,21,74,86],
      [67,60,69,88]
    ],
    "size": [1024,1536],
    "art": "TASK-00433_Viola_Art_v01.png",
    "sha256": "875ffcf42737049fa9a9197e19651d4fd4b4c73707d0f55901989d8deba8307b",
    "motion": "TASK-00441_Viola_v02",
    "signature": "検食です",
    "description": "口元の菓子くずをぬぐう",
    "tap": "目が合って一瞬固まる",
    "source": "viola/index.mjs",
    "parts": {
      "crumbs": [500,244,16,20],
      "skin": [514,244,5,21],
      "sourceSleeve": [287,415,75,173],
      "sourceFingers": [276,340,42,62],
      "sourcePalm": [287,365,60,87],
      "elbow": [589,550],
      "wipedSec": 1.225
    },
    "events": {
      "arm": [0.35,1.12,1.35,2.2],
      "wipe": [1.165,1.225]
    }
  },
  "miel": {
    "name": "ミエル",
    "title": "夜食係",
    "P": [115,69,837],
    "L": [162,54,551],
    "face": [172,63,114],
    "safe": [
      [124,18,95,99],
      [144,98,40,50],
      [183,148,71,58]
    ],
    "size": [1024,1536],
    "art": "TASK-00433_Miel_Art_v02.png",
    "sha256": "5a6e14761bd026344b7fa6f13fcc8895445c564670b8078de374629955c917f7",
    "motion": "TASK-00441_Miel_v02",
    "signature": "二人だけの秘密",
    "description": "口元に指を寄せ、ウインクする",
    "tap": "いたずらっぽく微笑む",
    "source": "home.mjs",
    "parts": {
      "cheekL": [487.8,254.2],
      "cheekR": [544.7,231.8],
      "contact": [508,299],
      "fingerRangeX": [380,540],
      "fingerRangeY": [310,511]
    },
    "events": {
      "wink": [1.14,1.246,1.493,1.669]
    }
  },
  "archeterna": {
    "name": "アルシェテルナ",
    "title": "始祖の吸血姫",
    "P": [142,74.57777777777778,912.8444444444444],
    "L": [316,-7.022222222222222,753.0444444444445],
    "face": [224,61,96],
    "safe": [],
    "external": true,
    "size": [1500,1720],
    "protectedStage": {
      "P": [45,113,152,133],
      "L": [234,24,127,111]
    }
  }
});
const backgrounds=lock({
  "a": {
    "name": "月夜の古城",
    "focus": [0.57,0.27]
  },
  "c": {
    "name": "暖炉の私室",
    "focus": [0.62,0.48]
  },
  "d": {
    "name": "星空の回廊",
    "focus": [0.6,0.48]
  },
  "e": {
    "name": "奈落を望むテラス",
    "focus": [0.5,0.5]
  }
});
return Object.freeze({stages,timing,guides,backgrounds});
})();

// theo.mjs
const mod1 = (() => {

// Isolate the offered knight and the glove from the stationary jacket.
// Coordinates are pixels in the approved 1024 x 1536 Theodore art.
// Only a translation is applied to the knight and palm. The residual
// wrist translation decays across the embroidered sleeve towards the elbow.
const theoStep=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
function prepareTheo(art,g,C){
 const left=295,top=341,w=241,h=223
 const canvas=C(w,h)
 let c=canvas.getContext('2d',{willReadFrequently:true})
 c.translate(-left,-top)
 c.drawImage(art,0,0)
 const source=c.getImageData(0,0,w,h),pixels=source.data
 c.clearRect(left,top,w,h)
 // Under the horse the exposed lapel piping follows the same line.
 const coat=c.createLinearGradient(420,390,429,500)
 coat.addColorStop(0,'#252231');coat.addColorStop(.65,'#252332');coat.addColorStop(1,'#171722')
 c.fillStyle=coat;c.fillRect(left,top,w,h)
 c.save();c.beginPath();c.moveTo(422,363);c.quadraticCurveTo(439,380,454,400);c.bezierCurveTo(471,422,476,449,499,480)
 c.strokeStyle='#0f1019';c.lineWidth=7.6;c.stroke()
 c.strokeStyle='#765335';c.lineWidth=3.75;c.stroke()
 c.strokeStyle='#bd9970';c.lineWidth=1.23;c.stroke();c.restore()
 const behind=c.getImageData(0,0,w,h).data
 c.clearRect(left,top,w,h)
 c.fillStyle='white'
 c.fill(new Path2D('M297 427H376Q394 424 407 426C421 426 431 438 439 444Q437 440 445 435L448 432L444 428Q443 425 446.6 423L444 420Q441 409 454 400L456.6 394L449 394L444 400L436 398Q431 393 436 388L442 383L453 370Q449 360 457 362L458 362Q463 358 465 366C483 367 485 383 483 400L482 410L483 415L479 417L481 423L479 424L481 428L478 431L486 440L486 445C500 435 513 438 513 448Q508 458 491 470Q476 486 450 496L432 498L420 553H295Z'))
 const mask=c.getImageData(0,0,w,h).data,output=g.createImageData(w,h),baseAlpha=mask.slice()
 // The bridle crosses a gold seam. Protect the seam while moving
 // the nose, preserving the knight's original eye and bevels.
 for(let y=372;y<406;y++)for(let x=430;x<462;x++){
  const p=((y-top)*w+(x-left))*4+3
  let u=0
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)
   u=Math.max(u,mask[p+(dy*w+dx)*4])
  baseAlpha[p]=u
 }
 for(let y=375;y<405;y++)for(let x=430;x<462;x++){
  const p=((y-top)*w+(x-left))*4+3
  if(Math.abs(x-(440+.78*(y-382)))<4.2)mask[p]*=theoStep(pixels[p-2],76,135)
 }
 const zones=[]
 for(let j=3;j<h-2;j++){
  const y=j+top+.5
  for(let i=5;i<w-2;i++){
   const x=left+i+.5,z=(j*w+i)*4
   // Stay entirely within the sleeve silhouette, keeping the lapel,
   // shoulders, torso and book at their unmodified input positions.
   const weight=theoStep(x,300,385)*(1-theoStep(y,485,552))*
     (1-(1-theoStep(y,400,427))*(1-theoStep(x,417,432)))
   if(weight<=0)continue
   if(x>517||y<350||!mask[z+3]&&(x<425&&y<397||x>436&&y>497||x>495&&y<425))continue
   const type=(x<427&&y>=397)?1:0
   zones.push({i,j,z,weight,type})
  }
 }
 return function present(strength){
  const X=4*strength,Y=-7*strength,O=output.data
  O.set(pixels)
  for(const {i,j,z,weight,type} of zones){
   let x=i-X*weight,y=j-Y*weight
   const l=Math.floor(x),u=Math.floor(y),dx=x-l,dy=y-u
   let p=4*(u*w+l),q=p+4,r=p+4*w,s=r+4
   const f0=(1-dx)*(1-dy),f1=dx*(1-dy),f2=(1-dx)*dy,f3=dx*dy
   const cover=type?1:(f0*mask[p+3]+f1*mask[q+3]+f2*mask[r+3]+f3*mask[s+3])/255
   const old=type?1:baseAlpha[z+3]/255
   if(!cover&&!old) continue
   const across=type?1:theoStep(strength,0,.21)
   for(let k=0;k<3;k++){
    const v=f0*pixels[p+k]+f1*pixels[q+k]+f2*pixels[r+k]+f3*pixels[s+k]
    const back=old*behind[z+k]+(1-old)*pixels[z+k]
    O[z+k]=pixels[z+k]*(1-across)+(v*cover+back*(1-cover))*across
   }
  }
  g.putImageData(output,left,top)
 }
}
function createTheo(art,C){
 let present
 return function(g,a,t,clock){
  if(a!==1||!(t>.30&&t<2.35))return
  const strength=theoStep(t,.30,1.14)*(1-theoStep(t,1.61,2.35))
  if(!present)present=prepareTheo(art,g,C)
  present(strength)
 }
}
return Object.freeze({createTheo});
})();

// faces/atlas.mjs
const mod2 = (() => {

// Eyelid anchors are [x, upper lash, lower waterline]. Brow and mouth
// anchors are paired endpoints. 'aim' follows the object in the source Art.
const atlas={
 theo:{
  lids:[
   [[481,175,175],[485,174,177],[490,173.1,179],[495,173.2,179.5],[500,174.7,179.8],[504.4,179.3,179.3]],
   [[527,184.4,184.4],[531,182,185.8],[535,181.6,187.7],[540,182.5,187.6],[544,184.4,187],[548.5,188,188]]],
  brows:[[476,163,514,169],[525,175,551,174]],lips:[485.2,219.4,528.4,227.9],aim:[-1.86,2.55],scale:.84},
 colette:{
  lids:[
   [[420.2,220,220],[424,216.8,220.2],[429,212.6,220],[435,210.8,218],[441,211.1,216.4],[445.7,212,214.5],[448,214,214]],
   [[474.6,205.2,205.2],[479,199.2,203.7],[484,196.5,202.7],[490,194.7,201.7],[496,194.2,199.5],[501.6,195.5,195.5]]],
  brows:[[411,204,444,193],[462,188,491,178]],lips:[457,256.5,495.4,244.5],aim:[.12,3.94]},
 luca:{
  lids:[
   [[549.5,167.8,167.8],[553,168.1,171.5],[558,169,173.3],[563,169.9,174.1],[567,171.5,174.8],[570.4,174.7,174.7]],
   [[591,180.5,180.5],[595,178,181],[599.2,177.9,182.7],[604.6,178.5,183.6],[609,179.6,183.6],[612.2,181.3,181.3]]],
  brows:[[549,158,575,167.7],[590,175,617,170.3]],lips:[556.2,211.5,588,217.5],aim:[2.72,2.2],scale:.84},
 noela:{
  lids:[
   [[462.5,203.7,203.7],[466,200.3,204.7],[471,196.1,204.5],[476,194.3,203],[481,193.8,201.3],[486,194,199.8],[491,197.8,197.8]],
   [[518.3,188.4,188.4],[522,180.7,186.8],[526,177.4,186],[531,176.2,185.6],[536,175.9,184.2],[540.4,176.2,180.7],[543.7,176.3,176.3]]],
  brows:[[459,187,482,179],[506,171,520,166]],lips:[501,236.4,534.7,225.2],aim:[-3.15,3.4]},
 viola:{
  lids:[
   [[438.4,214.6,214.6],[442.7,211.9,217.1],[448,209.1,217.9],[453,208.4,217.5],[458,208.7,216.3],[463,211.3,214.4],[467,214,214]],
   [[494,208.5,208.5],[498,202,206.5],[503,198.6,207.4],[508.5,197.2,207.3],[514,196.8,205.8],[519,197.8,202],[523.1,199.3,199.3]]],
  brows:[[424,199,464,197],[487,194,525,182]],lips:[472.2,256.4,502.3,252],aim:[-4.48,2.4]},
 miel:{
  lids:[
   [[470.4,239.1,239.1],[474.2,236.5,241],[478,233.4,242.1],[483.4,231.3,241.6],[488.7,231.4,239.7],[492,232.4,237.8],[496.5,235.8,235.8]],
   [[521,222,222],[525,214.6,219],[529,211.5,219.5],[534,209.2,219.3],[539,207.6,217.4],[544,207.6,212],[546.6,207.4,207.4]]],
  brows:[[467,221,485,220],[505,208,537,189]],lips:[507.9,271.3,543.6,253.8],aim:[1.1,.75]}
};
return Object.freeze({atlas});
})();

// faces/index.mjs
const mod3 = (() => {
const {atlas} = mod2;
// TASK-00439–00441. Local facial performance: the host supplies an intact Art.
// Distances in original source pixels. All times are seconds.



const {max,min,sqrt,abs,ceil,floor,hypot}=Math;
const lerp=(a,b,k)=>a+(b-a)*k;
const unit=v=>max(0,min(1,v));
function fade(t,a,b){const v=unit((t-a)/(b-a));return v*v*(3-2*v)}
const bell=(t,l,a,b,r)=>fade(t,l,a)*(1-fade(t,b,r));
// Eyes precede the hand. They take the shortest path back to the player.
function pose(id,clock,action,t){
 const active=action===1&&t>0&&t<2.4,tap=action===2&&t>0&&t<1.2;
 const blink=action===0?bell(clock%4.8,.32,.398,.423,.54):0;
 // Miel already smiles in the approved Art. Keep that smile, her direct
 // gaze, both brows and the whole open eye exactly as drawn. Only the
 // closing lid and soft cheek colour participate in the gesture.
 if(id==='miel')return {
   blink,wink:active?bell(t,1.14,1.246,1.493,1.669):0,
   warm:tap?.84*bell(t,.035,.405,.723,1.193):active?.34*bell(t,.913,1.376,1.657,2.19):0,
   smile:0,look:0,wide:0,raise:0
 };
 const wink=0;
 const look=active?bell(t,.108,.399,1.449,1.9):0;
 let smile=0,raise=0,wide=0,warm=0;
 if(tap){
   const a=bell(t,.018,.315,.69,1.19);
   switch(id){
    case 'theo':smile=.82*a;warm=.18*a;break;
    case 'colette':smile=a;warm=.52*a;break;
    case 'luca':raise=a;smile=.37*a;break;
    case 'noela':smile=.88*a;warm=.42*a;break;
    case 'viola':wide=bell(t,.01,.135,.435,.894);warm=bell(t,.28,.545,.78,1.185)*.48;break;

   }
 }else if(active){
   const end=bell(t,1.31,1.91,2.04,2.364);
   switch(id){
    case 'colette':smile=.4*end;break;
    case 'noela':smile=.56*end;break;
    case 'luca':raise=.23*end;break;
    case 'viola':wide=.33*bell(t,.2,.45,.77,1.16);break;

   }
 }
 return {blink,wink,look,smile,raise,wide,warm};
}
function bounds(nodes,x){
 const last=nodes.length-1;
 if(x<=nodes[0][0])return nodes[0].slice(1);
 if(x>=nodes[last][0])return nodes[last].slice(1);
 let i=1;
 while(i<last&&x>nodes[i][0])i++;
 const a=nodes[i-1],b=nodes[i],prev=nodes[max(0,i-2)],next=nodes[min(last,i+1)];
 const width=b[0]-a[0],u=(x-a[0])/width,k=1-u;
 function interpolate(j){
   const dl=(b[j]-prev[j])/(b[0]-prev[0]),dr=(next[j]-a[j])/(next[0]-a[0]);
   return lerp(a[j],b[j],u*u*(3-2*u))+width*(u*k*k*dl-u*u*k*dr);
 }
 return [interpolate(1),interpolate(2)];
}

// Work in an oriented eye frame. Pull back only the iris within the two
// moving edges. The original dark lash and crease move with the upper lid.
function compile(ctx,def,createCanvas){
 const points=[...def.lids.flat(),def.lips.slice(0,2),def.lips.slice(2),...def.brows.flatMap(s=>[s.slice(0,2),s.slice(2)])];
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const x0=floor(min(...xs))-17,y0=floor(min(...ys))-18,w=ceil(max(...xs))-x0+17,h=ceil(max(...ys))-y0+19;
 const raw=ctx.getImageData(x0,y0,w,h).data;
 const buffer=createCanvas(w,h),b=buffer.getContext('2d'),image=b.createImageData(w,h);
 const eyeList=def.lids.map((nodes,idx)=>{
   const [x1,y1]=nodes[0],[x2,y2]=nodes.at(-1);
   const len=hypot(x2-x1,y2-y1),s=(y2-y1)/len,c=(x2-x1)/len;
   const [bx,by,tx,ty]=def.brows[idx];
   const width=tx-bx;
   const thickness=max(...nodes.map(p=>p[2]-p[1]));
   const scale=(def.scale||1);
   const data=[];
   for(let v=0;v<h;v++)for(let u=0;u<w;u++){
    const x=x0+u+.5,y=y0+v+.5;
    if(x<min(x1,bx)-8||x>max(x2,tx)+8||y>max(y1,y2)+thickness+15)continue;
    const [top,bot]=bounds(nodes,x);
    const q=(x-x1)/(x2-x1),center=1-abs(2*q-1)**2;
    const edge=fade(q,-.13,.27)*(1-fade(q,.73,1.14));
    const iris=fade(q,.02,.19)*(1-fade(q,.81,.98));
    const browX=(x-bx)/width;
    const browY=(y-lerp(by,ty,browX))/scale;
    const brow=fade(browX,-.22,.17)*(1-fade(browX,.83,1.22))*(1-fade(abs(browY),3.1,9.2));
    if(brow+edge<=0)continue;
    data.push({x,y,top,bot,q,center,edge,iris,brow,i:(v*w+u)*4});
   }
   return {idx,scale,s,c,nodes,data};
 });
 const [ax,ay,bx,by]=def.lips,span=hypot(bx-ax,by-ay),L=span/2;
 const c=(bx-ax)/span,s=(by-ay)/span,lip=[];
 for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const x=x0+u+.5,y=y0+v+.5;
   const ex=x-(ax+bx)/2,ey=y-(ay+by)/2;
   const r=(ex*c+ey*s)/L,z=(-ex*s+ey*c)/L;
   const fall=(1-fade(abs(r),.94,1.47))*(1-fade(abs(z),.13,.85));
   if(fall>.001)lip.push({i:(v*w+u)*4,x,y,r,fall});
 }
 function sample(i,x,y,a){
   const xx=x-x0-.5,yy=y-y0-.5;
   const ix=floor(xx),iy=floor(yy),fx=xx-ix,fy=yy-iy;
   const start=(iy*w+ix)*4,below=start+w*4;
   const out=image.data;
   for(let j=0;j<3;j++){
    const p=start+j,q=below+j;
    out[i+j]=lerp(lerp(raw[p],raw[p+4],fx),lerp(raw[q],raw[q+4],fx),fy);
   }
   out[i+3]=min(raw[i+3],raw[start+3],raw[start+7],raw[below+3],raw[below+7])>205?255*unit(a):0;
 }


 return (ctx,p,id)=>{
  image.data.fill(0);
  const {blink,wink,look,raise,wide,smile,warm}=p;
  for(const {idx,scale,nodes,data,s,c} of eyeList){
   const shut=max(blink,idx===0?wink:0);
   const lift=(idx===1?raise*3.45:raise*-.64)+wide*1.87+smile*.67;
   const glance=look;
   const squeeze=smile*.92;
   const sub=scale*(glance*2.04-wide*1.5+squeeze*.44);
   const shift=scale*(-squeeze*1.18+wide*.58-glance*.2);
   const dx=(def.aim[0]+(idx===0?.35:-.35))*glance;
   const dy=def.aim[1]*glance;
   if(!shut&&!lift&&!glance&&!squeeze)continue;
   for(const {x,y,top,bot,q,edge,iris,brow,i} of data){
    const gap=max(0,bot-top);
    const close=shut*(1-fade(q,1,1.08))*fade(q,-.08,0);
    const up=lerp(sub*edge,gap*.79+.31*scale*edge,close);
    const low=lerp(shift*edge,-gap*.21-.13*scale*edge,close);
    const line=top+up,base=bot+low;
    const f=fade(y,line-.09,max(line+.09,base+.06));
    const upper=up*fade(y,top-8*scale,line-1.45*scale);
    const lower=low*(1-fade(y,base+1,base+8*scale));
    let px=x,py=y-lerp(upper,lower,f)+lift*brow*(1-fade(y,top-6.5,top-1));
    const inside=iris*fade(y,line-.58,line+.94)*(1-fade(y,base-1.35,base+.67))*(1-fade(close,.44,.77));
    if(inside>0){
     let [a,b]=bounds(nodes,x-dx);
     const v=lerp(y, max(a+.32,min(b-.31,y-dy)),unit(look*4+close*1.8+wide));
     px=lerp(px,x-dx,inside);
     py=lerp(py,v,inside);
    }
    let alpha=unit((abs(py-y)+abs(px-x))*3.05);
    if(alpha>.001){
     sample(i,px,py,alpha);
     if(close>.075) {
      const z=y-line;
      const opacity=fade(close,.075,.98);
      const stroke=fade(z,-1.38*scale,-.5*scale)*(1-fade(z,.52*scale,1.65*scale))*fade(q,-.01,.13)*(1-fade(q,.875,1.01));
      const shadow=(id==='miel'?fade(y,top-7.7,top-4.1):fade(y,top-6*scale,top-2.5*scale))*(1-fade(z,-2.2*scale,-.72*scale));
      const mix=fade(close,.08,.87)*(id==='miel'?fade(q,-.038,.115)*(1-fade(q,.884,1.038)):fade(q,-.02,.19)*(1-fade(q,.81,1.02)))*shadow;
      const lash=opacity*stroke;
      const D=image.data, src=(floor(top-6.5*scale-y0)*w+floor(x-x0))*4;
      for(let ch=0;ch<3;ch++){
        let skin=0;
        for(let k=-3;k<4;k++)for(let m=-1;m<=1;m++)skin+=raw[src+4*(k+w*m)+ch]/21;
        if(id==='miel'){
          // Soft penumbra on the moving lid. A broader sample avoids
          // pulling bright lash highlights vertically through the fold.
          const mid=idx===0?483:534;
          const p=idx===0?223:201;
          let average=0;
          for(let a=-4;a<=4;a++)for(let d=-1;d<=1;d++)average+=raw[((p+d-y0)*w+mid+a-x0)*4+ch]/27;
          skin=lerp(skin,average,.58);
          skin*=.89+.12*fade(z,-10,-6)-.16*fade(z,-5,-1);
        }else skin*=.84+.145*fade(z,-8.2,-2.1);
        D[i+ch]=lerp(lerp(D[i+ch],skin,mix),[45,21,21][ch],lash*.94);
      }
      D[i+3]=max(D[i+3],255*lash,255*mix);
     }
    }
   }
  }
  if(smile>.001){
   for(const {i,x,y,r,fall} of lip){
    const twist=id==='luca'?(1+.46*r):1;
    const z=smile*fall,spread=min(1,abs(r)),stretch=r*.98*z;
    const lift=(min(1.08,spread**1.7)*2.67*twist-.2)*z;
    const sx=-stretch*c-lift*s,sy=-stretch*s+lift*c;
    if(abs(sx)+abs(sy)>.001)sample(i,x+sx,y+sy,unit((abs(sx)+abs(sy))*4.65));
   }
  }
  b.putImageData(image,0,0);ctx.drawImage(buffer,x0,y0);
  if(warm>.002 && id==='miel'){
   // Local ellipse axes follow the two cheeks. Their upper limits sit
   // below the lower lashes and their lower limits clear the lips.
   for(const [x,y,a] of [[487.8,254.2,-.343],[544.7,231.8,-.44]]){
     ctx.save();
     ctx.translate(x,y);ctx.rotate(a);ctx.scale(15.2,7.9);
     const skin=ctx.createRadialGradient(0,0,0,0,0,1);
     skin.addColorStop(0,'#fd5359');skin.addColorStop(.48,'#fa48547f');skin.addColorStop(1,'#fb546200');
     ctx.globalAlpha*=.41*warm;ctx.fillStyle=skin;
     ctx.fillRect(-1,-1,2,2);ctx.restore();
   }
  }else if(warm>.002){
   for(const lid of def.lids){
    const [u,top,bot]=lid[lid.length>>1];
    ctx.save();ctx.translate(u,bot+9);ctx.rotate(Math.atan2(s,c));ctx.scale(L*1.07,L*.53);
    let color=ctx.createRadialGradient(0,0,0,0,0,1);
    color.addColorStop(0,'#f85f5c');color.addColorStop(1,'#fc5f5900');
    ctx.globalAlpha*=.36*warm;ctx.fillStyle=color;ctx.fillRect(-1,-1,2,2);ctx.restore();
   }
  }
 }
}
function createFace(id,art,createCanvas){
 const def=atlas[id];
 if(!def)throw new Error("Unknown HOME guide "+id);
 const c=createCanvas(1024,1536),ctx=c.getContext('2d');ctx.drawImage(art,0,0);
 const draw=compile(ctx,def,createCanvas);
 return (g,clock,action=0,t=0)=>{
  const p=pose(id,clock,action,t);
  if(p.blink||p.look||p.smile||p.raise||p.warm||p.wink||p.wide)draw(g,p,id);
 };
}
return Object.freeze({createFace});
})();

// compass/index.mjs
const mod4 = (() => {

// Luca, TASK-00440. All samples are local to the existing 1024 × 1536 Art.
function createCompass(art,C){
 const L=619,T=170,W=222,H=346;
 const Cx=700.15-L,Cy=319.0-T,wx=703-L,wy=406-T;
 const {cos,sin,abs,sqrt,min,max,PI}=Math;
 function smooth(v,a,b){const p=Math.min(1,Math.max(0,(v-a)/(b-a)));return p*p*(3-2*p)}
 let rendering;
 function setup(ctx){
  const canvas=()=>C(W,H);
  let draw=canvas(),d=draw.getContext('2d',{willReadFrequently:true});
  d.drawImage(art,L,T,W,H,0,0,W,H);
  const raw=d.getImageData(0,0,W,H);
  const frame=d.createImageData(W,H),O=frame.data;
  // Remove the stationary copy of the needle. The rose is sampled from its
  // neighbouring brass and ivory points. No second star or extra ticks.
  const V=raw.data;
  const base = d.createImageData(W,H);
  base.data.set(V);
  const thin=d.createImageData(W,H),A=thin.data;
  const radial=PI*.5,alongX=.587,alongY=-.809;
  for(let y=110;y<=187;y++)for(let x=43;x<=120;x++){
   const i=4*(y*W+x),u=x+.5-Cx,v=y+.5-Cy,
     a=u*alongX+v*alongY,b=v*alongX-u*alongY,
     r=sqrt(u*u+v*v),D=abs(a);
   if(r>38)continue;
   // The nickel edge includes its own narrow cast shadow.
   const edge=7.05-.195*D,shaft=1-smooth(abs(b-.15),edge-.7,edge+.53);
   const hub=1-smooth(r,5.5,6.6);
   const mask=max(hub,shaft*(1-smooth(D,34.2,36.9)));
   if(mask){
    A[i]=V[i];A[i+1]=V[i+1];A[i+2]=V[i+2];A[i+3]=mask*255;
   }
   const erase=max(1-smooth(r,6.6,7.3),(1-smooth(abs(b-1.03),edge+1.87,edge+3.22))*(1-smooth(D,35.5,37.6)));
   if(!erase)continue;
   const turn=b*a<0?-radial:radial;
   const tx=Cx+cos(turn)*u-sin(turn)*v-.5,ty=Cy+sin(turn)*u+cos(turn)*v-.5;
   const qx=tx|0,qy=ty|0,X=tx-qx,Y=ty-qy;
   let k=4*(qy*W+qx);
   for(let ch=0;ch<3;ch++,k++){
    const s=(V[k]*(1-X)+V[k+4]*X)*(1-Y)+(V[k+W*4]*(1-X)+V[k+W*4+4]*X)*Y;
    const clean=smooth(abs(a),4.5,9.8);
    const ink=[87,60,51][ch]+(s-[87,60,51][ch])*clean;
    base.data[i+ch]=V[i+ch]+(ink-V[i+ch])*erase;
   }
  }
  const hand=canvas(),h=hand.getContext('2d');
  h.putImageData(thin,0,0);
  // Cache the anchors of the wrist, elbow and the side of the coat.
  const weights=new Float32Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)weights[y*W+x]=smooth(x+L,621,644)*(1-smooth(y+T,378,501))*smooth(y+T,183,211);
  const loupe=canvas(),lg=loupe.getContext('2d');
  function dial(angle,f,shine){
   d.putImageData(base,0,0);
   d.save();d.translate(Cx,Cy);d.rotate(angle);d.translate(-Cx,-Cy);
   d.shadowOffsetX=1.2;d.shadowOffsetY=1.2;d.shadowBlur=1.55;
   d.shadowColor='rgba(40,28,10,0.37)';
   d.drawImage(hand,0,0);d.restore();
   if(f>0){
    d.globalAlpha=f;d.drawImage(loupe,0,0);d.globalAlpha=1;
   }
   if(shine>0&&shine<1){
    d.save();d.translate(Cx,Cy);d.beginPath();d.ellipse(0,0,39,38,0,0,Math.PI*2);d.clip();
    d.rotate(.42);const x=110*shine-55;
    const band=d.createLinearGradient(x-16,0,x+14,0);
    band.addColorStop(0,'#fff4d300');band.addColorStop(.45,'#fffde641');band.addColorStop(.64,'#fffffc35');band.addColorStop(1,'#fff5e300');
    d.fillStyle=band;d.fillRect(-48,-48,96,96);d.restore();
   }
   return d.getImageData(0,0,W,H).data;
  }
  lg.putImageData(raw,0,0);
  function show(c,t){
   // A brief lag and two decreasing overshoots precede the presentation.
   const swing=17*smooth(t,.13,.378)-26*smooth(t,.378,.615)+12*smooth(t,.615,.79)-3*smooth(t,.79,.95);
   const open=smooth(t,.929,1.519),close=smooth(t,1.705,2.308),tip=open-close;
   if(!swing&&!tip)return;
   const S=dial(swing*PI/180,1-smooth(abs(swing),.05,2.3),smooth(t,1.065,1.65));
   if(!tip){
    c.save();c.beginPath();c.arc(Cx+L,Cy+T,38.4,0,Math.PI*2);c.clip();c.drawImage(draw,36,106,90,90,L+36,T+106,90,90);c.restore();
    return;
   }
   // Project a shallow forward tilt, restoring the oblique dial towards a
   // circle. Knuckles follow the bezel and the cuff blends into the elbow.
   const a=.101*tip,cs=cos(a),sn=sin(a);
   for(let y=0;y<H;y++){
    const ey=y-wy,stretch=1+.074*tip*(1-smooth(ey,-62,15));
    for(let x=0;x<W;x++){
     const k=y*W+x,i=4*k,w=weights[k];
     if(w===0){O[i]=V[i];O[i+1]=V[i+1];O[i+2]=V[i+2];O[i+3]=V[i+3];continue}
     const ex=x-wx;
     const px=ex+1.5*tip,py=ey+4.6*tip;
     const palm=1+.028*tip*(1-smooth(ey,-11,37));
     const u=x+w*((px*cs+py*sn)/palm-ex),v=y+w*((py*cs-px*sn)/stretch-ey);
     if(u<0||v<0||u>=W-1||v>=H-1){O[i+3]=0;continue}
     const X=u|0,Y=v|0,b=4*(Y*W+X),e=b+W*4,fx=u-X,fy=v-Y;
     const f0=(1-fx)*(1-fy)*S[b+3],f1=fx*(1-fy)*S[b+7],f2=(1-fx)*fy*S[e+3],f3=fx*fy*S[e+7];
     const alpha=f0+f1+f2+f3;
     // Shoulder cloth stays on the torso as the brass rim passes in front.
     // Only a narrow part of the neighbouring lapel becomes uncovered.
     if(x<76&&y>88&&y<197){
      const u0=u+L,v0=v+T;
      const dx=u0-700.3,dy=v0-321.4;
      const rim=sqrt(dx*dx+dy*dy);
      const jewel=sqrt((u0-651.2)**2+(v0-322.5)**2);
      const collar=smooth(rim,47.7,49.9)*smooth(jewel,5.2,6.85)*
        (1-smooth(v0,342,352))*smooth(v0,270,284)*(1-smooth(u0,673,676));
      if(collar>.001){
       const x0=x+L,y0=y+T;
       const a=smooth(x0,636,642);
       const h0=x0-(x0-636)*a*.895;
       const v1=y0-(x0-h0)*.367;
       const dx0=h0-L,dy0=v1-T;
       const k0=4*((dy0|0)*W+(dx0|0)),k1=k0+W*4;
       const f=dx0-(dx0|0),g=dy0-(dy0|0);
       const uA=V[k0+3]*(1-f)*(1-g),uB=V[k0+7]*f*(1-g),uC=V[k1+3]*(1-f)*g,uD=V[k1+7]*f*g;
       const mix=collar*smooth(tip,0,.14),m=1-mix;
       const aout=m*alpha+mix*(uA+uB+uC+uD);O[i+3]=aout;
       if(aout>.1)for(let j=0;j<3;j++)
         O[i+j]=((V[k0+j]*uA+V[k0+4+j]*uB+V[k1+j]*uC+V[k1+4+j]*uD)*mix+
                 (S[b+j]*f0+S[b+4+j]*f1+S[e+j]*f2+S[e+4+j]*f3)*m)/aout;
       continue;
      }
     }
     O[i+3]=alpha;
     if(alpha>.1)for(let j=0;j<3;j++)O[i+j]=(S[b+j]*f0+S[b+4+j]*f1+S[e+j]*f2+S[e+4+j]*f3)/alpha;
    }
   }
   // Replacing the transparent section also clears the old lid silhouette.
   // Keep the left portion of the face outside this patch.
   d.putImageData(frame,0,0);
   c.save();c.beginPath();c.moveTo(652,T);c.lineTo(L+W,T);
   c.lineTo(L+W,T+H);c.lineTo(L,T+H);c.lineTo(L,253);c.lineTo(652,220);c.closePath();
   c.clip();c.clearRect(L,T,W,H);c.drawImage(draw,L,T);c.restore();
  }
  rendering=show;
 }
 return function paint(ctx,action,t){
  if(action!==1||t<=.13||t>=2.31)return;
  if(!rendering)setup(ctx);
  rendering(ctx,t);
 };
}
return Object.freeze({createCompass});
})();

// colette/index.mjs
const mod5 = (() => {

// TASK-00439 · 《お連れさまの分》
// Original 1024 × 1536 Art coordinates. The tray, tea surfaces and both
// porcelain bodies stay rigid while the small handle turns under her thumb.
const clamp=x=>Math.max(0,Math.min(1,x))
const ramp=(t,a,b)=>{const s=clamp((t-a)/(b-a));return s*s*(3-2*s)}
const draw=(g,d,c,w=0)=>{
 const p=new Path2D(d)
 if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
 else{g.fillStyle=c;g.fill(p)}
}
const linear=(g,a,b,x,y,stops)=>{
 let grad=g.createLinearGradient(a,b,x,y)
 stops.forEach((s,i)=>grad.addColorStop(i/(stops.length-1),s));return grad
}

const handle='M633 552.5 Q639 548.4 643 549.7 C655 549 654 563 639 568.7 L627 574.6Q625 575.2 627 571 Q631 567.4 637 565 C648 561 648 552.5 641.1 554 Q638 554.2 637.2 560Q636 561.7 632.9 560 Z'
const thumb='M682.1 546 C680 539 685 531.6 692 530.4 C701.3 528.8 708.1 535.6 705 546 Q702.3 551.1 703.7 557.6 Q704.3 566.2 701.3 571.7 C698.6 577.8 688.5 576.9 687.2 571.4 Q685.5 566.4 687.5 555 Q683.3 550 682.1 546 Z'
function restoreHand(g){
 // The thin area at the tray rim first seen as the thumb lifts.
 g.save()
 draw(g,'M684 539L697 535L705 541L703 557L704 568L699 578L689 580L686 564Z',
  linear(g,692,536,705,567,['#f2b89e','#ecab8b','#e49875','#a65539','#38160f']))
 draw(g,'M688 566L699 555L705 569L699 579L691 581L687 580Z',
  linear(g,697,557,702,571,['#c97550','#77351f','#271209']))
 draw(g,'M681 546C696 552 704 570 692 583L687 580L684 555Z',
  linear(g,686,571,701,564,['#a07760','#ae8579','#805448','#3e2316','#201007']))
 draw(g,'M685 577Q696 570 688 554L685.7 565Z','#8e6756')
 draw(g,'M681 547 C694 559 696 571 685 577','#603526',1.8)
 draw(g,'M681 547 C694 559 696 571 685 577','#eacfb5',.85)
 draw(g,'M682 546 Q708 565 689 581','#61382c',2.5)
 draw(g,'M682 546 Q708 565 689 581',linear(g,692,550,694,579,['#e1ba9c','#8d6855','#bf8e6a','#fff5e8']),1)
 draw(g,'M693 568Q693 572 687 576','#ffdab999',.86)
 g.restore()
}
function behindHandle(g,art){
 draw(g,'M634 557L636 552L640 548L650 550L652 563L643 570L630 567L633 562Z',linear(g,639,551,640,569,['#775844','#54403c','#503c3a','#594643','#675455']))
 draw(g,'M641 547L651 551','#9d795b',1.16)
 g.save();g.clip(new Path2D('M632 566L641 566L644 571L637 575L626 577Q625 573 632 566Z'));g.translate(1221,0);g.scale(-1,1);g.drawImage(art,0,0);g.restore()
}
function createColette(art,C){
 let tip,rim,back,plate,web
 return function paint(g,action,t){
  if(action!==1||t<=.25||t>=2.31)return
  if(!tip){
   function cut(d){
    let tmp=C(104,67),c=tmp.getContext('2d');c.translate(-621,-521)
    c.save();c.clip(new Path2D(d));c.drawImage(art,0,0);c.restore();c.resetTransform();return tmp
   }
   tip=cut(thumb);rim=cut(handle);web=C(104,67)
   back=C(104,67);let b=back.getContext('2d');b.translate(-621,-521)
   restoreHand(b)
   plate=C(104,67)
   let j=plate.getContext('2d')
   j.translate(-621,-521)
   behindHandle(j,art)
   // Feather the saddle so the thumb stays continuous with the palm.
   let z=tip.getContext("2d"),u=z.getImageData(0,0,104,67)
   for(let row=0;row<67;++row)for(let col=0;col<104;++col){
    let o=4*(row*104+col)
    u.data[o+3]*=ramp(row,13,25)
   }
   z.putImageData(u,0,0)
  }
  const reach=ramp(t,.28,.85)*(1-ramp(t,1.55,2.23))
  const lift=ramp(t,.25,.81)*(1-ramp(t,1.56,2.31))
  const turn=ramp(t,.82,1.18)*(1-ramp(t,1.21,1.58))
  const cover=ramp(t,.25,.34)*(1-ramp(t,2.17,2.30))
  const high=Math.sin(Math.PI*lift)
  const x=694-10.1*reach-6.25*turn,y=535-3*high+1.65*reach+4.3*turn
  const angle=1.135*reach-.122*turn+.21*high
  g.save()
  g.globalAlpha*=cover
  g.drawImage(back,621,521)
  if(turn>.001){
  g.save();g.drawImage(plate,621,521)
  // Yaw of the handle about its top and bottom attachment points.
  g.save()
  g.translate(633,551);g.transform(1-.25*turn,.345*turn,-.081*turn,1+.112*turn,0,0)
  g.translate(-633,-551)
  g.shadowColor='#28170c5a';g.shadowOffsetY=1.25;g.shadowBlur=1.6
  g.drawImage(rim,621,521)
  g.restore();g.restore()}
  // Thumb saddle and web. The rest of the fingers continue holding the rim.
  g.save()
  const bx=x-.8,by=y+4
  const lx=bx-Math.sin(angle)*12,ly=by+Math.cos(angle)*12
  const sx=Math.cos(angle)*10,sy=Math.sin(angle)*10
  const w=web.getContext('2d')
  w.save();w.clearRect(0,0,104,67);w.translate(-621,-521)
  draw(w,'M711 535Q698 524 '+(bx+1)+' '+(by-8)+' Q'+(bx-8)+' '+(by-7)+' '+(lx-sx)+' '+(ly-sy)+' L'+(lx+.8*sx)+' '+(ly+.8*sy)+' Q690 545 708 563Z',
    linear(w,688,by-8,691,by+15,['#f4c6b2','#fac2a9','#efaf92','#e69c7f','#b87151']))
  w.restore()
  const webImg=w.getImageData(0,0,104,67)
  for(let col=60;col<104;++col){
   for(let row=0;row<67;++row)webImg.data[4*(row*104+col)+3]*=(1-ramp(col,71,84))*(1-ramp(row,26,37))
  }
  w.putImageData(webImg,0,0)
  g.drawImage(web,621,521)
  g.translate(x,y)
  g.rotate(angle)
  g.scale(1,1+.06*reach)
  g.translate(-694,-535)
  g.shadowColor='#3b160e7d';g.shadowOffsetY=2+3*high;g.shadowBlur=3+2.5*high
  g.drawImage(tip,621,521)
  g.restore()
  g.restore()
 }
}
return Object.freeze({createColette});
})();

// viola/index.mjs
const mod6 = (() => {

// TASK-00441 · Viola, left arm gesture. All visible texture is read from the supplied Art.
function createViola(art){
 const ease=(x,l,h)=>{x=Math.min(1,Math.max(0,(x-l)/(h-l)));return x*x*(3-2*x)};
 const clip=(c,d)=>{c.clip(new Path2D(d))};
 function sample(c,mask,box){
  c.save();clip(c,mask);const [x,y,w,h]=box;c.drawImage(art,x,y,w,h,x,y,w,h);c.restore();
 }
 // Upper surface of the hand, isolated free of the silver plate.
 const palm='M285 375Q303 366 330 383Q341 396 340 417L341 434L330 450L312 437Q312 409 304 404L286 391Z';
 const distal='M278.3 342.9Q277 341 281.2 343.5Q287 345 293 357Q300 373 315 383L310 398L286 359Q280 349 278.3 345Z';
 const fc='M302 428Q304 422 311 422L312 424L340 424L340 422Q350 428 351 446L355 492L359 532Q360 553 342 570Q329 589 316 572Q301 550 298 533L301 518Q292 506 293 486L300 452Z';
 function hand(c,flex){
  c.save();c.beginPath();c.moveTo(-162,-172);c.lineTo(64,-172);c.lineTo(20,0);c.quadraticCurveTo(0,7,-22,0);c.closePath();c.clip();
  c.save();c.beginPath();c.ellipse(0,-3,14,13,0,0,6.29);c.clip();c.drawImage(art,312,408,28,25,-14,-16,28,27);c.restore();
  c.save();c.translate(-326,-430);
  for(let i=3;i>=1;i--){
   c.save();c.translate(313-i*(1.55-.36*flex),384+i*(3.7-1.15*flex));
   c.rotate(-.25-i*(.052-.022*flex));c.scale(1.34,1.065-i*.097);c.translate(-310,-390);
   c.globalAlpha*=.96;
   sample(c,distal,[276,340,42,62]);c.restore();
  }
  sample(c,palm,[287,365,60,87]);
  c.save();c.translate(309,388);c.rotate(-.23);c.scale(1.31,1.19);c.translate(-309,-388);
  sample(c,distal,[276,340,42,62]);c.restore();
  c.restore();c.restore();
 }
 function fore(c,l){
  c.save();c.translate(-326,-430);
  const f=525,cut=430+Math.max(28,Math.min(107,l*.74)),k=(cut-430)/95;
  c.save();c.translate(326,cut);c.scale(1,(l+24-(cut-430))/(581-f));c.translate(-326,-f);
  c.beginPath();c.rect(275,f,130,105);c.clip();sample(c,fc,[287,415,75,173]);c.restore();
  c.save();c.translate(326,430);c.scale(1,k);c.translate(-326,-430);
  c.beginPath();c.rect(275,417,130,109);c.clip();sample(c,fc,[287,415,75,173]);c.restore();c.restore();
 }
 return function paint(ctx,action,t,clock,alreadyClean=false){
  const cleaned=alreadyClean ? 1 : action===1 ? ease(t,1.165,1.225) : 0;
  if(cleaned>0){
   // Keep the corner of the lip and cover both clusters through the chin-side shadow.
   ctx.save();ctx.globalAlpha*=cleaned;
   clip(ctx,'M501 249 Q501 244 506 244 Q513 244 513 251 L512 253 Q517 255 515 259 Q514 263 509 264 Q505 264 503 261 L500.5 259 L500.5 255 L502 253 L502 251 Z');
   ctx.drawImage(art,514,244,5,21,499,244,19,21);
   ctx.restore();
  }
  if(action!==1||t<=.35||t>=2.2)return;
  const rise=ease(t,.35,1.12),lower=ease(t,1.35,2.2),reach=rise*(1-lower);
  const brush=ease(t,1.115,1.35);
  const fx=562+23*brush,fy=338-6*brush;
  const ex=589,ey=550;
  const theta=3.66*(1-reach)+Math.atan2(fx-ex,ey-fy)*reach;
  const finish=ease(reach,.70,1);
  const fold=Math.exp(-Math.pow((theta-1.65)/.94,2));
  const spread=ease(theta,1.39,2.80);
  const l0=157+finish*(Math.hypot(fx-ex,ey-fy)-157);
  const wx=ex-11*fold-17*Math.exp(-Math.pow((theta-2.55)/.44,2))+(34+spread*51-42*Math.exp(-Math.pow((theta-2.10)/.44,2))-10*fold)*Math.sin(theta)+(fx-ex)*finish*.85,wy=ey-Math.cos(theta)*l0;
  const real=Math.atan2(wx-ex,ey-wy);const angle=real+.39*fold*Math.atan2(Math.sin(theta-real),Math.cos(theta-real));
  const l=Math.hypot(wx-ex,ey-wy);
  const roll=theta+.16+.45*spread-.12*brush*finish-.57*Math.exp(-Math.pow((theta-1.19)/.54,2))+.57*Math.exp(-Math.pow((theta-1.91)/.38,2));
  const flex=Math.exp(-Math.pow((theta-1.56)/.405,2));
  const drift=-.75*fold;
  const theta2=.6*angle+.4*(roll-.7);
  // Trim just the segment retreating from behind the waist.
  ctx.save();ctx.globalCompositeOperation='destination-out';ctx.globalAlpha*=ease(reach,.015,.09);
  ctx.fillStyle='#fff';ctx.fill(new Path2D('M532 581.5L554 551Q556 580 587 580Q617 580 624 554L623 589L563 635L551 606Z'));ctx.restore();
  ctx.save();
  if(theta>2.20)clip(ctx,'M551 476L920 476L920 880L800 880L695 820L636 800Q596 696 560 631L532 581Z');
  ctx.globalAlpha*=ease(reach,0,.084);
  // The forearm moves in front of the jacket only after rounding its silhouette.
  
  ctx.save();ctx.translate(wx,wy);ctx.rotate(angle);fore(ctx,l);ctx.restore();
  ctx.save();ctx.translate(wx+drift*Math.sin(theta2),wy-drift*Math.cos(theta2));ctx.rotate(roll);
  
  ctx.rotate(-.89);ctx.scale(1-.09*fold,1-.37*flex-.16*fold-.35*Math.exp(-Math.pow((theta-2.46)/.57,2)));ctx.rotate(.89);
  hand(ctx,fold);ctx.restore();
  ctx.restore()
 }
}
return Object.freeze({createViola});
})();

// home.mjs
const mod7 = (() => {
const {createTheo} = mod1;
const {createFace} = mod3;
const {createCompass} = mod4;
const {createColette} = mod5;
const {createViola} = mod6;
const {sin,cos,exp,min,max,floor,abs,PI}=Math;
const sat=x=>min(1,max(0,x)),q=(x,l,r)=>{let v=sat((x-l)/(r-l));return v*v*(3-2*v)},b=(x,a,c,d,e)=>q(x,a,c)*(1-q(x,d,e));
const fill=(g,d,col)=>{g.fillStyle=col;g.fill(new Path2D(d))};
const ids=['theo','colette','luca','noela','viola','miel'];
const centers=[[514,178],[461,206],[579,175],[505,189],[481,207],[509,223]];
function lantern(art){
 const palm='M473 439Q470 451 460 463C446 454 442 450 430 447Q419 444 397 439Q391 434 382 431Q373 428 365 420Q351 405 345 401Q343 395 350 396Q355 391 365 397Q377 403 384 407Q410 415 423 408Q407 396 403 387Q403 379 409 381Q423 393 428 396Q454 407 458 425Z'
 const glass='M344.7 313L421 313L418 380.8L402 383.5L398 390L348 389Z';
 return function(g,a,t,clock){
   const u=a===1?b(t,.31,1.088,1.505,2.304):0,blow=a===1?b(t,.08,.395,.54,1.071):0;
   const omega=clock*2*PI/4.8,trem=sin(omega*8)*.38+sin(omega*11+.8)*.33+sin(omega*17)*.22;
   g.save();g.clip(new Path2D(glass));
   const flicker=1+.066*trem-.245*blow+.053*u;
   g.save();g.translate(380.7,368.4);g.transform(1,0,(.025*trem+.165*blow),flicker,0,0);
   g.translate(-380.7,-368.4);
   g.beginPath();g.ellipse(380,349,11,21,0,0,6.29);g.clip();g.drawImage(art,362,317,36,59,362,317,36,59);g.restore();
   if(blow>0){g.globalAlpha=blow*.34;fill(g,'M363 316H398V384H363Z','#512a19')}
   g.globalCompositeOperation='screen';g.globalAlpha=.13+.095*trem+.23*u;
   let v=g.createRadialGradient(380,354,1,380,354,41);v.addColorStop(0,'#ffffc4');v.addColorStop(.45,'#ff9323');v.addColorStop(1,'#ff650000');g.fillStyle=v;g.fillRect(340,310,85,93);g.restore();
   if(u<=0)return;
   // The top hand carries the weight. Only the other palm arcs in front of the glass.
   g.save();g.globalAlpha=q(u,0,.23);g.clip(new Path2D('M337 401L347 393L362 392L394 399L401 391L402 378L424 382L461 414L470 448L456 464L392 441L344 419Z'));
   g.drawImage(art,421,455,36,42,335,376,147,98);
   g.fillStyle='#17162c6a';g.fillRect(328,372,150,100);
   g.save();g.clip(new Path2D('M340 416L367 409L379 416L392 456H339Z'));g.drawImage(art,345,437,30,28,340,409,50,40);g.restore();
   g.drawImage(art,376,382,18,18,340,382,33,18);
   g.drawImage(art,392,377,10,23,398,377,14,23);
   g.restore();
   g.save();g.translate(464,451);g.rotate(.226*u);g.translate(-464,-451);
   g.clip(new Path2D(palm));g.drawImage(art,339,371,138,104,339,371,138,104);g.restore();
 }
}
function stageCurve(id,clock,a,t){
 const i=ids.indexOf(id),[fx,fy]=centers[i],task=a===1,reply=a===2;
 const hold=reply&&i===4?q(t,.01,.21)*(1-q(t,.28,.6)):0;
 const ang=(clock- (i===4&&reply? t*hold:0))*PI/2.4;
 const breath=sin(ang-.65)*.78+.18*sin(2*ang-.36),float=sin(ang+.27);
 const lean=task?b(t,.08,.552,1.265,1.98):0;
 const settle=task?b(t,1.14,1.679,1.826,2.398):0;
 const tap=reply?b(t,.02,.414,.611,1.198):0;
 const prod=task?b(t,.3,1.12,1.57,2.38):0;
 const ax=[-3,4.1,3.4,-6,-5.4,-2.9][i]*lean+[0,1,0,-.7,0,-2][i]*tap,ay=[4.15,4.5,3.5,4.1,2.2,2.3][i]*lean-[0.8,3.9,.3,.6,.8,1.3][i]*settle-(i===4?.84:2.7)*tap;
 const phaseOffset=i*.68;
 const shiftX=2.31*float+.44*sin(2*ang),shiftY=-3.23*breath;
 return function(x,y){
   let body=1-q(y,438,1010),head=1-q(y,fy+65,fy+155),neck=q(x,fx-150,fx-96)*(1-q(x,fx+98,fx+159));
   let face=head*neck;
   let dx=shiftX*body,dy=shiftY*body,extra=0;
   let hair=(1-q(y,fy+82,fy+163))*q(abs(x-fx),52,119);
   if(y<fy-46)hair*=q(y,fy-153,fy-40);
   const silk=q(y,576,924)*(1-q(y,1320,1456)),side=sat((abs(x-fx)-44)/181);
   let ripple=sin(ang-y*.004+phaseOffset)+.22*sin(2*ang-y*.001);
   dx+=hair*(2.3*ripple+.8*lean)+silk*ripple*(.18+side)*[1.1,3.15,2,3.38,3.52,3.82][i];
   dy+=hair*1.16*sin(ang-.15)+silk*side*1.53*sin(ang-y*.004+1);
   if(i===0){
     // The whole chest follows one vector, independent of knight and hand.
     // Hold the book and the coat together until the lower waist.
     const trunk=1-q(y,667,1220),tip=1-q(y,221,340);
     dx=trunk*shiftX*.52;dy=trunk*shiftY*.51;
     if(y<286)dx+=hair*ripple*.85;
     return [dx+tip*ax*.37,dy+tip*ay*.39]
   }else if(i===1){
     const tray=b(y,388,455,670,731)*b(x,211,300,792,837);
     dx=dx*(1-tray)+shiftX*.54*tray;dy=dy*(1-tray)+shiftY*.35*tray;
   }else if(i===2){
     const arm=q(x,626,647)*b(y,119,189,456,541);
     dx+=arm*(shiftX*.67-dx);dy+=arm*(shiftY*.55-dy);
     face*=1-arm;
   }else if(i===3){
     const lamp=b(x,203,273,433,490)*b(y,142,193,451,509);
     dx+=(shiftX*.6+1.44*sin(ang*2)-dx)*lamp;dy+=(shiftY*.42-dy)*lamp;
     face*=1-lamp;
   }else if(i===4){
     const plate=(1-q(x,365,400))*b(y,92,171,426,556);
     dx=dx*(1-plate)+shiftX*.57*plate;dy=dy*(1-plate)+shiftY*.6*plate;
     face*=1-plate;
   }else{
     // Miel's fingertip touches the lip in the source. Carry the whole face,
     // including the tangent at the fingertip, through a single rigid motion.
     const tin=b(x,496,561,752,851)*b(y,388,430,634,782);
     const upper=1-q(y,336,522),headTilt=(.0080*prod-.0058*tap);
     const c=cos(headTilt),s=sin(headTilt);
     const ox=x-508,oy=y-299;
     const rx=(1-c)*ox-s*oy,ry=s*ox+(1-c)*oy;
     const loose=q(abs(x-511),118,172)*(1-q(y,255,335));
     dx=shiftX*body*(1-.38*tin)+loose*ripple*1.46+silk*ripple*(.18+side)*3.82;
     dy=shiftY*body*(1-.47*tin)+loose*sin(ang-.15)*.9+silk*side*1.53*sin(ang-y*.004+1);
     dx+=upper*(rx+.45*ax);
     dy+=upper*(ry+.43*ay);
     // A very small wrist turn settles the knuckle without moving the lips.
     const finger=b(x,380,422,503,540)*b(y,310,353,406,511);
     return [dx+finger*prod*1.9,dy-finger*prod*1.32]
   }
   dx+=face*ax;dy+=face*ay;
   return [dx,dy]
 }
}
// Sample an inverse mesh using bilinear interpolation in premultiplied RGBA.
// Tapered zero motion at the hem anchors the shoes to the ground.
// The gutters are fully transparent in the six approved sources and all poses.
// Keep the output at full source size but transfer just the inner rectangle.
const gutters={theo:[224,800],colette:[48,976],luca:[176,864],noela:[112,912],viola:[144,880],miel:[112,912]};
function deform(src,dst,W,H,pose,xOffset,yOffset){
 const step=16,n=W/step,hh=H/step,dx=new Float32Array((n+1)*(hh+1)),dy=new Float32Array(dx.length),stride=W*4;
 let at=0;
 for(let j=0;j<=hh;j++)for(let i=0;i<=n;i++){
  const p=pose(xOffset+i*step,yOffset+j*step);dx[at]=p[0];dy[at++]=p[1];
 }
 const read=new Uint32Array(src.buffer,src.byteOffset,src.length/4),write=new Uint32Array(dst.buffer,dst.byteOffset,dst.length/4);
 for(let y=0;y<H;y++){
  let k=(y>>4)*(n+1),w=(y&15)/16;
  for(let c=0;c<W;c+=16,k++){
   const e=k+n+1;
   let u=dx[k]*(1-w)+w*dx[e],v=dy[k]*(1-w)+w*dy[e];
   const du=(dx[k+1]*(1-w)+w*dx[e+1]-u)/16,dv=(dy[k+1]*(1-w)+w*dy[e+1]-v)/16;
   if(abs(du)+abs(dv)+abs(u)+abs(v)<.00005){const ii=y*W+c;for(let j=ii;j<ii+16;j++)write[j]=read[j];continue}
   for(let x=c;x<c+16;x++,u+=du,v+=dv){
    const xx=x-u,yy=y-v,L=floor(xx),T=floor(yy),idx=y*W+x;
    if(L<0||T<0||L>=W-1||T>=H-1){write[idx]=0;continue}
    const z=T*W+L;
    if(!(read[z]|read[z+1]|read[z+W]|read[z+W+1])){write[idx]=0;continue}
    const xf=xx-L,yf=yy-T,l=z*4,r=l+4,b=l+stride,d=b+4;
    const a0=(1-xf)*(1-yf)*src[l+3],a1=xf*(1-yf)*src[r+3],a2=(1-xf)*yf*src[b+3],a3=xf*yf*src[d+3],a=a0+a1+a2+a3;
    const p=idx*4;dst[p+3]=a;
    if(a>.1){for(let j=0;j<3;j++)dst[p+j]=(a0*src[l+j]+a1*src[r+j]+a2*src[b+j]+a3*src[d+j])/a}else write[idx]=0
   }
  }
 }
}
function makeCanvas(w,h){
 if(typeof document==="undefined")return new OffscreenCanvas(w,h);
 const canvas=document.createElement("canvas");
 canvas.width=w;canvas.height=h;
 return canvas
}
function makeHome(id,art,C=makeCanvas,history={}){
 if(!ids.includes(id))throw new RangeError("Unknown guide");
 if((art?.naturalWidth||art?.width)!==1024||(art?.naturalHeight||art?.height)!==1536)
  throw new RangeError("Expected 1024 × 1536 guide Art");
 const face=createFace(id,art,C),part=({theo:createTheo,luca:createCompass,colette:createColette,viola:createViola,noela:lantern,})[id]?.(art,C);
 const [x,right]=gutters[id],y=32,w=right-x,h=1472;
 const c=C(1024,1536),g=c.getContext('2d',{willReadFrequently:true}),o=C(1024,1536),f=o.getContext('2d'),out=f.createImageData(w,h);
 return (clock,action,t)=>{
  g.clearRect(0,0,1024,1536);g.drawImage(art,0,0);face(g,clock,action,t);if(id==='viola'&&action===1&&t>=1.225)history.wiped=true;
  part?.(g,action,t,clock,!!history.wiped);
  deform(g.getImageData(x,y,w,h).data,out.data,w,h,stageCurve(id,clock,action,t),x,y);
  f.putImageData(out,x,y);return o;
 }
}
return Object.freeze({makeHome});
})();

// index.mjs
const mod8 = (() => {
const {guides,backgrounds,stages,timing} = mod0;
const {makeHome} = mod7;
const {createViola} = mod6;
// TASK-00444 / v02. The host supplies images, presentation and a monotonic clock.






const own=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
const ensureGuide=id=>{
 if(!own(guides,id))throw new RangeError('unknown guide: '+id);
 return id;
};
function ensureBackground(key){
 if(typeof key==="string")key=key.toLowerCase();
 if(!own(backgrounds,key))throw new RangeError('unknown background: '+key);
 return key;
}
function validateView(orientation,level,bottom){
 if(!own(stages,orientation)||!Number.isFinite(level)||level<0||level>10||
    !Number.isFinite(bottom)||bottom<0)throw new RangeError('invalid HOME viewport');
 return {orientation,level,bottom};
}

// All results are CSS design units. The caller fits the whole design uniformly.
// matrix maps source pixels to the foreground; screen insets are already included.
function guideLayout(id,{orientation='P',level=0,bottom=0}={}){
 validateView(orientation,level,bottom);
 const guide=guides[ensureGuide(id)],[W,H]=stages[orientation];
 const [cx,base,height]=guide[orientation],[iw,ih]=guide.size;
 const disp=orientation==='P'?Math.max(0,Math.min(level*10,48-bottom)):0;
 const s=height/ih,width=iw*s,x=cx-width/2,y=base+disp,k=height/512;
 const [fx,fy,fd]=guide.face;
 const face=[x+k*fx,y+k*fy,k*fd];
 const protect=guide.safe.map(([a,b,w,h])=>[x+k*a,y+k*b,k*w,k*h]);
 if(guide.protectedStage){
   const [a,b,w,h]=guide.protectedStage[orientation];
   protect.push([a,b+disp,w,h]);
 }
 return {id,orientation,W,H,x,y,width,height,cx,top:y,disp,s,face,protect,matrix:[s,0,0,s,x,y]};
}

function canvas(w,h){
 if(typeof document==='undefined')return new OffscreenCanvas(w,h);
 const el=document.createElement('canvas');
 el.width=w;el.height=h;
 return el;
}
const EPS=1e-10;
const code={idle:0,signature:1,tap:2};

// Host delivers only resolved input events. No hit tests, timers, DOM listeners,
// storage, network or automatic random choices run in this module.
function createGuideController({
 art,createCanvas=canvas,guide='theo',orientation='P',level=0,bottom=0,
 background='a',startTime=0
}={}){
 if(!Number.isFinite(startTime)||startTime<0)throw new RangeError('invalid startTime');
 if(!art||typeof createCanvas!=='function')throw new TypeError('art and canvas factory required');
 let view=validateView(orientation,level,bottom),bg=ensureBackground(background);
 let selected=ensureGuide(guide),candidate=null,mode='home',memory={wiped:false};
 let now=startTime,base=startTime,begin=startTime,action='idle',renderer=null;
 let cached=null,cleanStill=null;
 const active=()=>candidate??selected;
 function source(id){
   const image=typeof art==='function'?art(id):art[id];
   if(!image)throw new Error('Supply decoded Art for '+id);
   const [w,h]=guides[id].size;
   if((image.naturalWidth||image.width)!==w || (image.naturalHeight||image.height)!==h)
     throw new RangeError('Unexpected dimensions for '+id);
   return image;
 }
 function idle(){
   action='idle';begin=now;cached=null;
 }
 function advance(seconds){
   if(!Number.isFinite(seconds)||seconds<now)throw new RangeError('clock must be monotonic seconds');
   now=seconds;
   if(mode!=='home'||action==='idle')return;
   // Do this before interruption or completion. A dropped frame may span the wipe.
   const elapsed=now-begin;
   if(selected==='viola'&&action==='signature'&&elapsed+EPS>=guides.viola.parts.wipedSec)
      memory.wiped=true;
   if(elapsed+EPS>=timing[action])idle();
 }
 function state(){
   return {guide:selected,candidate,id:active(),mode,action,wiped:memory.wiped,
     background:bg,...view,seconds:now,clock:now-base,
     elapsed:action==='idle'?0:now-begin};
 }
 function dispatch(event,seconds){
   advance(seconds);
   switch(event.type){
     case 'open':
       if(mode!=='closed')return false;
       if(event.id!==undefined)selected=ensureGuide(event.id);
       candidate=null;memory={wiped:false};cleanStill=null;renderer=null;
       mode='home';base=now;idle();return true;
     case 'leave':
       if(mode==='closed')return false;
       candidate=null;mode='closed';renderer=null;cleanStill=null;idle();return true;
     case 'layout':
       view=validateView(event.orientation??view.orientation,event.level??view.level,event.bottom??view.bottom);
       return true;
     case 'background':
       bg=ensureBackground(event.background);return true;
   }
   if(mode==='closed')return false;
   switch(event.type){
     case 'preview':
       if(mode==='menu')return false;
       candidate=ensureGuide(event.id??selected);mode='preview';idle();return true;
     case 'commit':
       if(mode!=='preview')return false;
       if(selected!==candidate)renderer=null;
       selected=candidate;candidate=null;mode='home';base=now;idle();return true;
     case 'cancel':
       if(mode!=='preview')return false;
       candidate=null;mode='home';base=now;idle();return true;
     case 'menu':
       if(mode!=='home')return false;
       mode='menu';idle();return true;
     case 'resume':
       if(mode!=='menu')return false;
       mode='home';base=now;idle();return true;
     case 'interrupt':
       if(mode!=='home')return false;
       idle();return true;
     case 'tap':
     case 'signature':
       if(mode!=='home'||guides[selected].external||action==='tap'||
          (event.type==='signature'&&action!=='idle'))return false;
       begin=now;action=event.type;cached=null;return true;
     default: throw new RangeError('unknown HOME event: '+event.type);
   }
 }
 // Use the same state for guide picker thumbnails, background settings and
 // previews. A cached clean still lives only for this HOME visit.
 function still(id=active()){
   if(mode==='closed')return null;
   ensureGuide(id);
   if(id==='viola'&&memory.wiped){
     if(!cleanStill){
       const original=source(id);
       cleanStill=createCanvas(1024,1536);
       const ctx=cleanStill.getContext('2d');
       ctx.drawImage(original,0,0);
       createViola(original)(ctx,0,0,0,true);
     }
     return cleanStill;
   }
   return source(id);
 }
 function sample(seconds){
   advance(seconds);
   if(mode==='closed')return null;
   if(mode!=='home'||guides[selected].external)return still();
   if(cached&&cached.t===now)return cached.image;
   if(!renderer)renderer=makeHome(selected,source(selected),createCanvas,memory);
   const image=renderer(now-base,code[action],action==='idle'?0:now-begin);
   cached={t:now,image};
   return image;
 }
 const layout=()=>guideLayout(active(),view);
 function draw(ctx,seconds){
   const image=sample(seconds);
   if(!image)return null;
   const p=layout();
   ctx.drawImage(image,p.x,p.y,p.width,p.height);
   return p;
 }
 return Object.freeze({dispatch,sample,draw,state,still,layout});
}
return Object.freeze({makeHome:makeHome,guides:guides,backgrounds:backgrounds,stages:stages,timing:timing,faceAnchors:mod2.atlas,guideLayout,createGuideController});
})();
globalThis.HomeMotion444 = mod8;
})();
