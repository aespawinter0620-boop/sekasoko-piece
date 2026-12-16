// Adopted guide playback only; editor and other prototypes are excluded.
function homeGuideRenderer(ctx){
 const C=ctx,PI=Math.PI,T=PI*2,{sin,cos,pow,abs,max,min}=Math;
 let t,u,breath,sway,nod,lag,wind,blink,mood,look,lookY,p,extra;
 const ink='#352e52',line='#524368',gold='#eeb75f',light='#fff5bf',dark='#733d32';
 const cache=new Map;
 function path(d){if(typeof d!=='string')return d;if(!cache.has(d)){if(cache.size>650)cache.clear();cache.set(d,new Path2D(d))}return cache.get(d)}
 function paint(o,f,s,w=1.8){if(f){C.fillStyle=f;C.fill(o)}if(s){C.strokeStyle=s;C.lineWidth=w;C.stroke(o)}}
 function P(d,f,s,w){paint(path(d),f,s,w)}
 function E(x,y,a,b,f,s,w=1.8,r=0){let z=new Path2D();z.ellipse(x,y,a,b,r,0,T);paint(z,f,s,w)}
 function L(d,c,w=1.5){P(d,null,c,w)}
 function A(x,y,r,a,b,c,w=1.5){let z=new Path2D;z.arc(x,y,r,a,b);paint(z,null,c,w)}
 function gr(g,cs){cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
 const V=(y,b,...cs)=>gr(C.createLinearGradient(0,y,0,b),cs), H=(x,b,...cs)=>gr(C.createLinearGradient(x,0,b,0),cs),R=(x,y,r,...cs)=>gr(C.createRadialGradient(x,y,0,x,y,r),cs);
 function save(x=0,y=0,a=0){C.save();C.translate(x,y);if(a)C.rotate(a)}
 const end=()=>C.restore(), pivot=(x,y,a)=>{C.translate(x,y);C.rotate(a);C.translate(-x,-y)};
 function mirror(f){for(let side of [1,-1]){save();C.scale(side,1);f(side);end()}}
 function star(x,y,r,c,rx=.68){
  save(x,y);C.scale(rx*r,r);P('M0-1Q.06-.1 1 0Q.06 .1 0 1Q-.06 .1-1 0Q-.06-.1 0-1',c);end()
 }
 function jewel(x,y,r,a=0){
  save(x,y,a);C.scale(r/20,r/20);
  P('M0 -27L19 0L0 29L-19 0Z',V(-26,25,light,gold,dark,gold),dark,1.6);
  P('M0 -21L14 0L0 22L-14 0Z',V(-22,22,'#032443','#047baa','#8affff'),ink,1.5);
  P('M0 -20L-13 0L-5 5L5 -9Z','#58e6f1');P('M-5 5L0 21L13 0L4 6L6-9Z','#afffff82');
  star(-5,-5,6,'white');end()
 }
 let lining;
 function archeterna(pose,noSky,closeCamera) {
  const plate=i=>extra.layers[i].img,soft=extra.sweepVersion===2,withHair=soft||extra.sweepVersion===1;
  const sweepOn=withHair&&['all','sweep'].includes(pose?.id??extra.performance);
  const draped=soft&&sweepOn&&extra.drapeVersion===1;
  const original=plate(sweepOn?2:0),closed=plate(1);
  if(!original||!closed)return;
  const k=extra.layers[0],choice=extra.performance;
  const smooth=z=>{z=min(1,max(0,z));return z*z*(3-2*z)};
  const ramp=(z,a,b)=>smooth((z-a)/(b-a)),band=(z,a,b,c,d)=>ramp(z,a,b)*(1-ramp(z,c,d));
  const seq=pose?.id??choice, r=pose?.f??secondsInLoop(),all=seq==='all';
  function secondsInLoop(){return t*4/p.cycle}
  const F=seq==='fan'?r:all?(sweepOn?(r-3.57)*1.14:r-.72):-5;
  const W=pose?.wink??(seq==='wink'?r:all?r-(sweepOn?6.61:5.43):-5);
  const action=sweepOn?r:-5;
  const reach=band(action,.28,1.39,2.24,3.28),touch=band(action,1.15,1.49,1.84,2.22);
  const flick=band(action,1.39,2.08,2.15,2.73);
  const inclination=band(action,.65,1.47,2.05,3.06);
  const tuck=band(action,1.47,2.37,3.25,4.18);
  let spread=band(F,.24,1.12,2.49,3.42);
  let windup=band(F,0,.38,.38,1);
  let wink=band(W,.2,.325,.68,.95);
  const incline=band(F,.11,1.12,2.51,3.78),playful=band(W,0,.42,.7,1.36);
  let down=band(F,.024,.18,.27,.47);

  // Root motion follows breathing. Free ends trail each change in direction.
  const breeze=(lagScale=1,phase=0)=>{
   const l=lag*lagScale,a=u-l+phase;
   const turn=band(F,.23+l*.4,.97+l*.4,1.28+l*.4,2.16+l*.4)-.64*band(F,2.42+l*.43,3.26+l*.43,3.39+l*.43,4.3+l*.43);
   return (seq==='hair'?1.25:1)*p.hair*(.54*sin(a)+.35*sin(2*a+.68)+.19*sin(3*a-.9)+.33*turn+.21*playful);
  };
  const curl=breeze(),hairAngle=.048*curl;

  let z=0;
  for(let j=0;j<p.blinks;j++){
   let ph=j===0?.39: j+.39+.11*sin(7.71*j);
   let a=(t+6*p.cycle-ph*2*p.cycle/p.blinks)%(2*p.cycle);
   z=max(z,band(a,0,.076,.112,.235));
  }
  if(!sweepOn&&(all||seq==='wink')&&p.blinks>1)z=max(z,band(r,4.05,4.13,4.148,4.27),band(r,4.343,4.42,4.445,4.555));
  z=max(z*(1-max(incline,playful)),p.blinks?down:0);
  if(sweepOn&&soft)z=max(z*(1-inclination),p.blinks?band(action,1.5,1.616,1.68,1.856):0);
  else if(sweepOn)z=max(z*(1-inclination),.55*band(action,1.07,1.41,1.64,2.08),p.blinks?band(action,1.57,1.675,1.748,1.88):0);
  // Eye contact leads the tilt, then the cheeks and mouth catch up.
  const react=extra.contact===1;
  const when=pose?.contact??(react&&seq==='meet'?r-.45:-6);
  const attend=react?band(when,.025,.21,2.09,2.58):0;
  const tiltTo=react?band(when,.13,.71,1.71,2.53):0;
  const warm=react?band(when,.31,.95,1.57,2.31):0;
  const away=react&&seq==='meet'?1-attend:0;
  if(react&&when>=0&&when<2.69){
   z=max(z*(1-band(when,0,.18,2.34,2.69)),p.blinks?band(when,.92,1.11,1.29,1.55):0)
  }
  function glance(left){
   if(away<.001)return;
   const edge=left?'M495 158Q502 147 517.4 149.3Q507 162 495 158Z':'M546 135Q549 122 565 122.4Q558 136 546 135Z';
   save();clipPath(edge);
   const x=left?504:552,y=left?153:129;
   P(edge,V(y-6,y+7,'#653633','#c59185','#f2cec1','#c28f81'));
   C.translate(2.8*away,-.75*away);
   clipPath(left?'M495.5 156Q498 141 510.7 144Q513 158 502 159.5Q497 160 495.5 156Z':'M545 131Q546 120 557 120Q561 132 553 135Q547 137 545 131Z');
   drawPlate();end();
   save();C.globalAlpha=.49*away;L(left?'M494.5 158Q502 146 517.4 149.3':'M546 135Q549 121 565 122.4','#301619',.84);end()
  }
  function smile(){
   if(!warm)return;
   save();C.globalAlpha=warm;
   for(const [x,y] of [[508,174],[566,150]]){
    save(x,y,-.44);C.scale(1,.61);E(0,0,17,17,R(0,0,17,'#e6414937','#ef6d7519','#ef6d7500'));end()
   }
   end();
   // Lift the corners around separate anchors, keeping the teeth and nose still.
   for(const side of [-1,1]){
    save();
    const left=side<0;
    const x=left?542:549,y=left?186:182;
    pivot(x,y,(left?.146:-.148)*warm);
    clipPath(left?'M517 183L540 176L543 187L538 199L518 198Z':'M546 178L562 163L568 165L566 184L551 193L548 186Z');
    drawPlate();end()
   }
  }

  if(pose?.still)z=1;

  const drawPlate=(img=original)=>C.drawImage(img,0,0,1024,1536);
  function clipPath(d,even=false){C.clip(path(d),even?'evenodd':'nonzero')}
  function shine(x,y,strength,size,color){
   if(strength<.004)return;
   save(x,y);C.globalAlpha=min(strength,1);C.globalCompositeOperation='lighter';
   E(0,0,size*1.55,size*1.55,R(0,0,size*1.55,color,'#ff545000'));
   save(0,0,.15);star(0,0,size,'#ffeabe',.31);star(0,0,size*.26,'#fffad9',4.6);end();end()
  }
  function iris(left,shut){

   const near=left?'M483 140H524V172H483Z':'M539 109H573V145H539Z';
   if(shut>.001){
    save();clipPath(near);
    if(sweepOn||react){
     const amount=min(1,shut/.53);C.globalAlpha=amount;drawPlate(plate(8));
     if(shut>.53){C.globalAlpha=(shut-.53)/.47;drawPlate(closed)}
    }else if(shut>.96){drawPlate(closed)}else{
     // The lid follows the diagonal from inner to outer canthus.
     const y1=left?147+14*shut:125+10*shut;
     const y2=left?138.5+14.4*shut:110+22.1*shut;
     const q=new Path2D();
     if(left){q.moveTo(485,161);q.bezierCurveTo(495,y1,508,y2,521,150)}
     else{q.moveTo(543,138);q.bezierCurveTo(548,y1,559,y2,569,121)}
     save();let lid=new Path2D(q);lid.lineTo(left?524:575,105);lid.lineTo(left?480:532,105);lid.closePath();C.clip(lid);drawPlate(closed);end();
     C.globalAlpha=min(.94,shut*3.4,2.8*(1-shut));C.lineCap='round';paint(q,null,'#381723',2.15);
     C.globalAlpha=shut*shut*.64;drawPlate(closed)
    }
    end()
   }
  }
  // Sample other unoccluded locks from the same drawing for the lining exposed
  // by the prop. Cache two feathered, independent sections under the fringe.
  function backLocks(){
   if(!lining||lining.src!==original){
    function texture(paint,start,stop){
     const cv=typeof OffscreenCanvas==='function'?new OffscreenCanvas(171,216):typeof document!=='undefined'?document.createElement('canvas'):new C.canvas.constructor(171,216);
     cv.width=171;cv.height=216;
     const g=cv.getContext('2d');g.translate(-330,-89);
     g.save();paint(g);g.restore();
     g.resetTransform();g.globalCompositeOperation='destination-in';
     const fade=g.createLinearGradient(0,start-89,0,stop-89);
     for(const [i,v] of [[0,0],[.21,1],[.84,1],[1,0]])fade.addColorStop(i,'rgba(0,0,0,'+v+')');
     g.fillStyle=fade;g.fillRect(0,0,171,216);
     return cv
    }
    const core=texture(g=>{
     let f=g.createLinearGradient(398,166,467,197);
     for(const [l,c] of [[0,'#ba9991'],[.09,'#967980'],[.21,'#755e5f'],[.35,'#574849'],[.56,'#887071'],[.61,'#846966'],[.85,'#4b3638'],[1,'#493436']])f.addColorStop(l,c);
     g.clip(new Path2D('M413 113L456 111L473 137L475 158L472 177L471 188L483 216L458 260L428 265L392 286L376 287Q397 176 403 107Z'));g.fillStyle=f;g.fillRect(350,99,160,195);
     g.save();g.translate(436,194);g.transform(1.34,.3,-.08,2.46,0,0);g.translate(-399,-447);
     g.clip(new Path2D('M366 400L438 409L441 440L416 456L425 468L420 475L430 494L365 494Z'));
     g.globalAlpha=.56;g.drawImage(original,0,0);g.restore();
     for(let i=0;i<84;i++){
      let x=410+i*.86,off=sin(278.37*i),tip=x-31+14*cos(i*.085);
      g.beginPath();g.moveTo(x,125);g.bezierCurveTo(x-22+off*4,204,tip+28,214,tip-7,273);
      g.lineWidth=.96+off*.6;g.strokeStyle=off>0?'#22111625':'#fff1e419';g.stroke()
     }
    },105,285);
    const surface=texture(g=>{
     g.translate(405,137);g.transform(-1.36,.23,.11,1.07,0,0);g.translate(-596,-130);
     g.clip(new Path2D('M570 85L650 85L662 249L614 249L600 232L581 195L578 161L579 143Q579 125 570 106Z'));
     g.drawImage(original,0,0)
    },104,292);
    lining={src:original,core,surface}
   }
   save();clipPath('M318 91L450 94L474 138L474 172L473 183L484 214L457 224L459 251Q395 269 401 303L319 304Z');
   C.drawImage(lining.core,330,89);
   save();pivot(403,139,.027*breeze(.57));C.drawImage(lining.surface,330,89);end();end()
  }
  function flowingLocks(){
   function strand(x,y,a,b,c,d,X,Y,width,hue){
    let q=new Path2D();q.moveTo(x,y);q.bezierCurveTo(a,b,c,d,X,Y);q.bezierCurveTo(c+width*.31,d,a+width,b,x,y);q.closePath();paint(q,hue)
   }
   const l1=breeze(.56),l2=breeze(1.35),l3=breeze(1.8,.42);
   const warm=V(114,349,'#ffe0ca00','#fee9dd95','#fff1e577','#eccdb754','#fff7e8b0');
   const shade=V(148,374,'#84595800','#70505490','#aa868a70','#c3998d22');
   for(let j=0;j<7;j++){
    const f=j/6,w=2.6-f*.8,leave=l2*(7+f*4);
    strand(458-f*42,96+f*17,409+19*cos(f*10)-l1*6,185,414-f*48-leave,237,371+16*cos(f*10)-l3*10,286+j*4,w,j%2?shade:warm);
   }
   for(let i=0;i<3;i++){
    strand(391+i*4,232,387+i*4-11*l1,291,300+12*i-11*l2,312,371+6*i-l3*10,397-i*11,.93,warm);
   }
   if(!sweepOn)for(let j=0;j<4;j++){
    const d=breeze(.93+j*.17,.51)*12;
    strand(592+j*2,132,601+j*5+l1*5,187,651-j*8+d,254,574+j*5+l2*12,312+j*3,2.2-j*.29,j%2?shade:warm)
   }
  }
  // Collar and nape are temporarily exposed by the lift; cache an underlay
  // in design coordinates. The feathered mask ends inside the wrist folds.
  function nape(){
   if(!lining.nape){
    const cv=typeof OffscreenCanvas==='function'?new OffscreenCanvas(132,132):typeof document!=='undefined'?document.createElement('canvas'):new C.canvas.constructor(132,132);
    cv.width=132;cv.height=132;
    const g=cv.getContext('2d');g.translate(-430,-179);
    function grad(x,y,b,d,...colors){return gr(g.createLinearGradient(x,y,b,d),colors)}
    function fill(d,f){g.fillStyle=f;g.fill(path(d))}
    function thread(d,f,w){g.lineCap='round';g.lineWidth=w;g.strokeStyle=f;g.stroke(path(d))}
    g.save();
    const cover=path('M452 223Q469 208 485 200Q496 206 487 216Q510 218 519 229L524 239Q531 255 516 254Q525 267 525 279L492 282Q470 268 454 259Z');

    g.fillStyle=grad(461,225,524,217,'#553f42','#412d30','#574043','#463637','#452e30','#995f54','#b47d72');g.fillRect(438,190,118,114);
    for(let i=0;i<19;i++){
     let x=449+2.9*i;
     thread('M'+x+' 199q12 31 4 68',i%3?'#e8d7ce0f':'#11050b26',.9+sin(i*43)*.54)
    }
    fill('M500 198Q514 235 500 263L550 280L550 198Z',grad(510,206,521,251,'#91584e','#a06e64','#c28e82','#cc998d','#b58375'));
    fill('M441 266Q476 263 494 251Q514 260 546 277L540 300L438 300Z',grad(480,255,476,293,'#7e4846','#985e56','#9f6960','#b38072'));
    fill('M499 251Q512 259 540 264L540 292L489 286Z',grad(494,270,529,258,'#95645e','#ad776a','#bd8b7c','#c39287'));
    thread('M484 248Q510 261 533 267','#63271b5e',3.7);
    thread('M484 247Q510 260 533 266','#8c5933',1.45);
    for(let i=0;i<10;i++){
      let x=490+i*3.9,y=249.5+i*1.69;
      thread('M'+x+' '+y+'l1.4 .67','#e8c180b0',.98)
    }
    g.restore();
    // Shade only the space the glove occupied. Feather its moving contour
    // into the skin using a local matte, computed once per character.
    g.resetTransform();
    const shade=g.getImageData(0,0,132,132);
    g.clearRect(0,0,132,132);
    g.translate(-430,-179);g.lineJoin='round';g.strokeStyle='#fff';
    for(let i=15;i>=1;i--){
     g.globalAlpha=.052*(1-i/16)+.015;
     g.lineWidth=i*.76;g.stroke(cover)
    }
    g.fillStyle='#fff';g.globalAlpha=1;g.fill(cover);
    const mask=g.getImageData(0,0,132,132);
    g.resetTransform();
    let fields=mask.data,colors=shade.data;
    for(let j=0;j<3;j++){
     const copy=fields.slice();
     for(let i=132;i<132*131;i++){
      const a=i*4+3,k=528;
      fields[a]=(copy[a]*4+2*(copy[a-4]+copy[a+4]+copy[a-k]+copy[a+k])+copy[a-k-4]+copy[a-k+4]+copy[a+k-4]+copy[a+k+4])/16;
     }
    }
    for(let i=3;i<fields.length;i+=4)colors[i]=fields[i];
    g.putImageData(shade,0,0);lining.nape=cv
   }
   C.drawImage(lining.nape,430,179)
  }
  // The glove and fan share one wrist joint. The fingers work in wrist space,
  // with different contact times at each knuckle and a short release on return.
  function fan(){
   const m=spread;
   const lift=band(F,.15,1.04,2.5,3.44);
   const catchPin=band(F,.02,.27,.31,.77);
   const relax=band(F,2.42,2.77,2.8,3.25);
   const settle=band(F,3.06,3.39,3.45,3.91);
   const wrist=.17*lift-.031*catchPin-.021*settle;
   const turn=m*(1.575+.017*sin(F*5))-.029*windup;
   const pinX=470,pinY=242;
   nape();
   save();clipPath('M493 282Q506 277 522 277L524 288Q508 297 493 293Z');C.drawImage(original,482,270,46,32,482,270,46,32);end();
   save();pivot(506,284,wrist);
   // A single leaf rotates and pitches around the pin held in the glove.
   save(pinX,pinY);C.rotate(-wrist);C.transform(1+.22*m,-.223*m,0,1-.404*m,0,0);
   C.rotate(turn);C.translate(-pinX,-pinY);
   const silk='M348 259L336 256L331 166L383 155L390 155L402 151L411 148L440 146L458 150L468 152L473 155L472 210L457 225L459 244L420 248L377 254Z';
   P('M458 222L469 210L472 242L460 243Z','#431722');
   save();clipPath(silk);drawPlate();end();
   P('M459 224L472 209L473 242L460 244Z',H(456,472,'#af7343','#512b24','#dba765'));
   L('M459 240L472 242L471 155','#ce9457',1.02);
   E(471,241,2.7,2.7,'#f4ca87','#41211a',1);
   end();
   function satin(d){save();clipPath(d);C.drawImage(original,449,199,81,98,449,199,81,98);end()}
   {
    // Tension runs from the leading finger through the other fingers.
    const flex=(lag,hold,lead,tail)=>hold*band(F,.21+lag,.96+lag,2.47+lag,3.37+lag)-lead*catchPin-tail*relax+lead*settle;
    const index=flex(0,.257,.122,.078),center=flex(.045,.073,.06,.051);
    const ring=flex(.09,.132,.08,.079),little=flex(.14,.194,.098,.118);
    save();C.globalAlpha=.44;
    save(493,269,.62);C.scale(1,.46);
    E(0,0,44,44,R(0,0,44,'#340315','#50172200'));end();
    save(504,245,.34);C.scale(1,.66);
    E(0,0,25,25,R(0,0,25,'#300811','#3a1c1000'));end();end();
    // Inside of the pinching grip stays in contact with the brass hinge.
    P('M459 229L469 228Q471 234 478 236L476 250L460 254Z',H(458,478,'#600f22','#410c16','#320914'));
    save();pivot(463,231,index*.6);
    satin('M456 228L457 225Q465 215 472 211L477 217Q467 224 470 232L464 246L459 248Z');
    pivot(470,219,index*.4);
    satin('M460 222Q468 212 480 208Q487 201 487 209Q487 213 483 214L476 218L466 227Z');
    end();
    // Palm and fingers overlap at the knuckles. The far finger closes first.
    satin('M458 226Q462 229 469 228L470 233L481 238L497 245L500 250L513 259Q526 266 524 282Q523 284 524 286Q509 285 493 290L491 284L461 259L458 253Z');
    save();pivot(479,230,center);
    satin('M465 248L473 224Q483 218 492 221L500 222Q510 226 513 230Q515 234 509 233L493 231L484 236L471 252Z');end();
    save();pivot(488,233,ring);
    satin('M468 248L485 229Q488 225 496 228L508 232Q512 235 517 237Q517 242 511 240L502 239L479 255L469 254Z');end();
    save();pivot(497,236,little*.33);
    satin('M474 249L494 232Q501 227 509 235L508 242L501 240L487 254L478 255Z');
    pivot(505,237,little*.67);
    satin('M498 231Q504 230 509 236Q515 243 521 246Q518 253 506 246L502 241L497 239Z');end();
    satin('M460 251Q463 252 466 247L474 245L483 246L490 243L498 246L510 259L495 282L461 259Z')
   }
   end();
  }
  // Timed from first touch. The short roots travel with the skull. Free ends
  // trail the fingertips on the way out and fall after the elbow is at rest.
  // The wrist clears the cheek on its way up. The elbow slows before
  // the hand, then opens out as the fingertips release the strand.
  // The projected upper arm has its own length. Drive the sleeve from
  // its outward normal, not from the rotation of the foreground hand.
  function drapedArm(ex,ey,m,phase){
   const h=m*m, sx=665-11*h,sy=302-12*h;
   const len=Math.hypot(ex-sx,ey-sy),dx=(ex-sx)/len,dy=(ey-sy)/len;
   const angle=Math.atan2(dx,dy),tension=min(1,max(0,(angle-.086)/1.033));
   // The free cloth relaxes a fraction later than the edge on the arm.
   const trail=band(phase,1.99,2.32,2.51,3.37)-.55*band(phase,.53,1.07,1.24,1.51);
   const pull=tension+.052*trail;
   const onArm=(s,r)=>[sx+s*dx+r*dy,sy+s*dy-r*dx];
   const cap=onArm(11+11*tension,28),outer=onArm(len-5,25);
   const hem=onArm(75-20*tension,34-7*tension);
   const rim=onArm(11+11*tension,31);
   const ax=649-2*h,ay=255-6*h;
   const join=onArm(11+11*tension-(26-5*tension),28);
   const skin=new Path2D();
   skin.moveTo(605,262);skin.lineTo(612,253.1);
   skin.bezierCurveTo(628,256.5,633,ay,ax,ay);
   skin.bezierCurveTo(ax+29-9*tension,ay,...join,...cap);
   skin.bezierCurveTo(...onArm(len*.42,28),...onArm(len*.71,25.5),...outer);
   skin.quadraticCurveTo(...onArm(len+33,0),...onArm(len-2,-25));
   skin.bezierCurveTo(...onArm(len*.70,-27),...onArm(len*.48,-29),648,341-8*h);
   skin.lineTo(630,322);skin.lineTo(606,316);skin.closePath();
   save();C.clip(skin);
   const side=onArm(0,-32),lit=onArm(0,32);
   const shade=gr(C.createLinearGradient(...side,...lit),['#85504a','#b97f70','#dca38f','#edbca9','#e9b6a1','#d9a18e','#c79081']);
   C.fillStyle=shade;C.fillRect(595,235,204,274);
   // Flesh over the clavicle joins the painted chest below the neckline.
   const glow=R(ax-1,ay+19,74,'#e3b5a7','#e6bbac','#eabfb1f9','#ecbcae00');
   C.fillStyle=glow;C.fillRect(596,240,160,124);
   // Feather the original neckline into the moving shoulder. Stop the
   // sample above the cloth so the previous sleeve can never show through.
   if(!lining.collar){
    const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(52,70):typeof document!=='undefined'?document.createElement('canvas'):new C.canvas.constructor(52,70);
    canvas.width=52;canvas.height=70;
    const g=canvas.getContext('2d');
    g.drawImage(original,600,247,52,62,0,0,52,62);
    g.drawImage(original,600,307,52,2,0,62,52,8);
    g.globalCompositeOperation='destination-in';
    const fade=g.createLinearGradient(9,22,37,16);
    for(let [x,a] of [[0,1],[.25,.91],[.75,.15],[1,0]])fade.addColorStop(x,'rgba(0,0,0,'+a+')');
    g.fillStyle=fade;g.fillRect(0,0,52,70);
    lining.collar=canvas
   }
   E(ax+7,ay-1,52,26,R(ax+7,ay-4,28,'#fff6e9','#ffdece85','#ffdbb900'));
   const edge=new Path2D();edge.moveTo(612,253.1);
   edge.bezierCurveTo(628,256.5,633,ay,ax,ay);
   edge.bezierCurveTo(ax+29-9*tension,ay,...join,...cap);
   paint(edge,null,H(612,688,'#e7b7aa','#fff6ebda','#ffece2ae','#f4c8b827'),2.1);
   // Carry the clavicle highlight across the seam without moving the pendant.
   const clav=new Path2D();clav.moveTo(608,265);clav.quadraticCurveTo(623,262,ax,ay+2);
   paint(clav,null,H(611,648,'#fff4e000','#fff4e075','#fff0ec00'),2.5);
   save();C.translate(sx,sy);C.rotate(-angle);
   C.fillStyle=V(0,65,'#c7927c00','#8d494425','#4b1b2080','#531c1900');
   C.fillRect(-35,0,70,65);end();
   end();
   C.drawImage(lining.collar,600,247);
   // The long glove wraps around the elbow, behind the original forearm.
   save(ex,ey,-angle);
   const cuff=-min(52,len*.415);
   const glove=new Path2D();glove.moveTo(-27,cuff);
   glove.quadraticCurveTo(-2,cuff-12,27,cuff);
   glove.bezierCurveTo(26,cuff+13,34,3,21,17);
   glove.bezierCurveTo(9,30,-26,20,-26,4);glove.closePath();
   paint(glove,H(-27,28,'#360714','#680f21','#aa3044','#74152b','#4e0717','#7f1729'));
   C.clip(glove);
   for(let [v,col,w] of [[1,'#e37979a8',1.5],[4,'#3b061693',2],[7,'#eb827463',1.6],[13,'#28041275',3]]){
    const line=new Path2D();line.moveTo(-28,cuff+v);line.quadraticCurveTo(-2,cuff+v-12,28,cuff+v+v*.22);
    paint(line,null,col,w)
   }
   end();
   satinFold(rim,hem,pull,tension);
  }
  // Stitched neckline. The pair of control points at each station follows
  // the upper piping and lower fold respectively. The sternum stays fixed.
  function satinFold(rim,hem,pull,tension){
   if(!lining.satin){
    const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(150,86):typeof document!=='undefined'?document.createElement('canvas'):new C.canvas.constructor(150,86);
    canvas.width=150;canvas.height=86;const g=canvas.getContext('2d');
    for(let n of [2,3])g.drawImage(plate(n),570,298,150,86,0,0,150,86);
    lining.satin=canvas
   }
   const cuts=[
    [576,314.6,576,349.5,0,0],[597,313.8,597,350,0,0],
    [614,311.8,614,350.6,.04,.008],[627,310.7,627,351.3,.14,.045],
    [639,309.7,640,352,.275,.12],[649,308.7,651,353.2,.445,.235],
    [659,307.7,662,354.5,.638,.375],[669,307.1,673,356.5,.81,.54],
    [679,307.3,684,359.6,.93,.705],[688,308.4,694,363.2,.99,.86],
    [694,309.7,700,367,.998,.948],[697,312.5,705,371,1,1]
   ];
   const top=[],bottom=[];
   for(let [x,y,b,c,u,v] of cuts){
    // Only the unsupported folds lag. Both ends are constrained at all times.
    const slack=(pull-tension)*4;
    top.push([x+(rim[0]-697)*u*u,y+(rim[1]-312.5)*(u+slack*u*(1-u))]);
    bottom.push([b+(hem[0]-705)*v,c+(hem[1]-371)*(v+slack*v*(1-v))]);
   }
   function trace(p,pts,move){
    if(move)p.moveTo(...pts[0]);else p.lineTo(...pts[0]);
    for(let i=1;i<pts.length;i++){
     const a=pts[i-1],b=pts[i],before=pts[max(0,i-2)],after=pts[min(pts.length-1,i+1)];
     p.bezierCurveTo(a[0]+(b[0]-before[0])/6,a[1]+(b[1]-before[1])/6,b[0]-(after[0]-a[0])/6,b[1]-(after[1]-a[1])/6,...b)
    }
   }
   const outline=new Path2D(),upper=new Path2D(),lower=new Path2D();
   trace(upper,top,true);trace(lower,bottom,true);
   trace(outline,top,true);trace(outline,bottom.slice().reverse(),false);outline.closePath();
   // Wrap the original satin highlights over the changing cross sections.
   function panel(a,b,c,A,B,D){
    const ax=b[0]-a[0],ay=b[1]-a[1],bx=c[0]-a[0],by=c[1]-a[1];
    const det=ax*by-ay*bx;
    function axis(i){const u=B[i]-A[i],v=D[i]-A[i];return [(by*u-ay*v)/det,(ax*v-bx*u)/det]}
    const [xx,xy]=axis(0),[yx,yy]=axis(1);
    save();
    const clip=new Path2D(),cx=(A[0]+B[0]+D[0])/3,cy=(A[1]+B[1]+D[1])/3;
    for(const p of [A,B,D])clip.lineTo(cx+1.18*(p[0]-cx),cy+1.18*(p[1]-cy));
    clip.closePath();C.clip(clip);
    C.translate(...A);C.transform(xx,yx,xy,yy,0,0);C.translate(-a[0],-a[1]);
    C.drawImage(lining.satin,570,298);end()
   }
   const shade=H(596,674,'#1c030400','#26040955','#3c0a0f83');
   paint(lower,null,shade,3.2);
   save();C.clip(outline);paint(outline,'#680e1c');
   for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i],c=b.slice(2),d=a.slice(2);
    panel(a,b,c,top[i-1],top[i],bottom[i]);panel(a,c,d,top[i-1],bottom[i],bottom[i-1])
   }
   C.globalAlpha=.65*tension;
   paint(upper,null,H(602,689,'#ff989000','#ffada6af','#ffe7b9','#f3908a99'),3.4);
   paint(lower,null,H(609,688,'#30000a00','#29000a','#500611'),3);
   end();
  }
  function softArm(){
   const a=action, m=band(a,.27,1.47,1.99,3.34);
   const rise=band(a,.38,1.44,2.06,3.28);
   const away=band(a,1.44,2.08,2.16,2.93);
   const arc=4*m*(1-m);
   const release=band(a,1.84,2.49,2.59,3.23);
   const ex=680+56*m+13*arc+5*away+8*release;
   const ey=475-145*m*m+11*away;
   const wrist=-.83*(1-rise)+.375*arc+.006*away+.253*release;
   const flex=-.32*(1-rise)-.135*arc+.095*away-.01*release-.035*band(a,1.22,1.5,1.54,1.93);
   function cut(n,d){save();clipPath(d);drawPlate(plate(n));end()}
   if(draped){
    drapedArm(ex,ey,m,a);
    softHair();
   }
   else{
   const x=674,y=328,len=Math.hypot(ex-x,ey-y);
   save(x,y,Math.atan2(x-ex,ey-y));
   const skin=H(-28,28,'#864941','#c48372','#efbdaa','#f9ccb6','#ce937b');
   P('M-25 -8Q-20 16 -25 '+(len-12)+' Q-25 '+(len+21)+' 25 '+(len+2)+' Q28 '+(len-25)+' 27 -9Z',skin);
   const satin=H(-27,27,'#3d0d15','#7d172a','#ae384b','#651024','#400810','#852238');
   C.translate(0,len);
   P('M-26 -48Q-8 -61 26 -48L27 -1Q25 24 -8 22Q-25 19 -26 -2Z',satin);
   L('M-26 -48Q-8 -61 26 -48','#8a3940',1.6);
   L('M-26 -43Q-9 -56 25 -44','#ee92865e',1.2);
   L('M-22 -40Q5 -46 26 -35','#330a1566',2);
   end();
   save();pivot(639,316,-.07*m);
   cut(3,'M619 239H740V379Q684 357 620 349Z');end();
   // Round the rim of the shoulder where the underlying plate ends.
   save();pivot(639,316,-.07*m);
   P('M650 259Q656 255 665 256L669 260L649 262Z',V(255,262,'#fee2cd','#f4caba00'));end();
   }
   // The crease on the glove covers the hand pivot in every frame.
   save(ex,ey,wrist);C.translate(-736,-330);
   cut(5,'M612 190L652 178L741 248L800 305L794 382L711 369Q696 345 708 316Q686 284 666 253L621 205Z');
   save();pivot(632,192,flex);
   const openFinger=band(a,.66,1.39,1.58,2.05);
   const curlFinger=-.22+.228*openFinger+.073*band(a,2.08,2.55,2.69,3.3);
   save();pivot(616.8,132.7,curlFinger);
   cut(5,'M577 105H620L621 137.8L611 133L581 137Z');end();
   cut(5,'M615 125L695 80V178L655 194L612 208L547 207L550 130L599 132L611 133L614 134Z');end();
   end()
  }
  function softHair(){
   const a=action;
   const lead=band(a,1.45,2.05,2.15,2.84);
   const follow=band(a,1.59,2.19,2.28,3.28)-.14*band(a,3.1,3.37,3.39,3.87);
   const tip=band(a,1.72,2.32,2.41,3.42)-.17*band(a,3.22,3.53,3.58,4.03);
   save();pivot(531,204,headTurn*.62);pivot(560,92,-.091*lead-.089*follow-.035*tip+.017*breeze(1,.46));
   save();clipPath('M538 64L568 64Q599 149 608 226C610 275 594 303 561 310Q590 290 579 248Q562 229 570 196Q583 142 538 92Z');
   drawPlate(plate(6));end();
   const swayY=5*breeze(1.42,.6);
   const bow=3*follow,trail=15*tip-12*lead+swayY;
   for(let i=0;i<4;i++){
    const w=i*1.6;
    const strand=new Path2D();strand.moveTo(577+w,118);
    strand.bezierCurveTo(584+w,150,585+bow+w,173,595+bow+w,206);
    strand.bezierCurveTo(609+bow+w,255,597+trail+w,295,565+trail+w,309-i*.9);
    paint(strand,null,V(122,309,'#ffebdf11','#efe4d58a','#fce1ce66','#fef4e129'),i%2?.51:.85);
   }
   end()
  }

  function silverLock(){
   const rise=band(action,1.39,2.20,2.56,3.76);
   const release=band(action,3.52,3.83,3.91,4.32);
   const q=rise+.07*band(action,2.06,2.28,2.29,2.75)-.047*release-.10*band(action,2.30,2.61,2.81,3.32);
   const sw=.019*breeze(.9,.45);
   save();pivot(531,204,headTurn*(.28+.44*rise));pivot(560,92,-.81*min(.62,q)+sw);
   const fly=q>.61;
   if(fly)pivot(560,92,.81*.62+(1-q)*.98);
   save();
   if(!fly){
    const narrow=ramp(q,.02,.47),side=22*narrow;
    const edge=new Path2D;
    edge.moveTo(538,65);edge.lineTo(568,65);
    edge.bezierCurveTo(598,153,619-13*narrow,218,628-side,253);
    edge.bezierCurveTo(628-side,273,602-5*narrow,312,552+18*narrow,315);
    edge.bezierCurveTo(579+24*narrow,292,560+40*narrow,269,564+30*narrow,221);
    edge.bezierCurveTo(570+17*narrow,163,554,109,538,65);edge.closePath();C.clip(edge);
   }
   drawPlate(plate(fly?7:6));end();
   const tail=breeze(1.65)*4;
   if(fly){
    L('M574 99C628 113 612 183 686 154Q727 145 738 192','#ffded488',.67);
    L('M591 108Q617 122 631 160Q654 192 695 166','#e5c4ba88',.75);
   }else{
    const s=new Path2D();s.moveTo(579,121);s.bezierCurveTo(602,195,643+tail-40*q,277,573+tail,311);paint(s,null,'#fff1e2a0',.95);
   }
   end()
  }
  function brushArm(){
   // A three-key shoulder, elbow and wrist chain in portrait coordinates.
   // Each joint has its own travel time. Avoid superimposing arm silhouettes.
   const a=reach, phase=action;
   const approach=band(phase,.34,1.4,2.28,3.22);
   const outgoing=band(phase,1.32,1.46,1.6,1.92);
   if(a<.001){drawPlate(plate(3));return}
   function key(v,i,j,k){
    const x=v*2,m=x<1?i:j,n=x<1?j:k,dx=x<1?x:x-1;
    const d0=x<1?j-i:(k-i)/2,d1=x<1?(k-i)/2:k-j;
    return m+dx*(d0+dx*(3*(n-m)-2*d0-d1+dx*(d0+d1-2*(n-m))))
   }
   const eX=key(a,680,720,736),eY=key(a,475,432,330)-19*band(a,.62,.888,.9,1);
   const wX=key(approach,515,664,630)+17*flick-3*outgoing;
   const wY=key(approach,476,310,194)+2*flick-2*inclination-14*band(a,.61,.875,.9,1);
   const lean=Math.atan2(eY-304,eX-660)-Math.atan2(171,20);
   const ang=Math.atan2(wY-eY,wX-eX);
   const length=Math.hypot(wX-eX,wY-eY);
   function section(n,d){save();clipPath(d);drawPlate(plate(n));end()}
   // Upper arm meets the same shoulder in each of the atelier's drawings.
   const high=ramp(a,.53,.94);
   save(660,304,lean);
   const len=Math.hypot(eX-660,eY-304);
   C.rotate(-.1164);C.scale(1,len/171);
   if(a<.885)P('M-23 4C-17 42 -31 111 -26 171Q-3 208 27 171C26 111 30 88 28 13Z',H(-27,27,'#99594e','#d49683','#f1b9a8','#f1c4b1','#b97d6e'));
   if(a<.885)P('M-27 124Q-10 110 27 122L29 171Q8 208 -26 177Z',H(-28,26,'#49111a','#ac3444','#5e0a1c','#330712','#901e34'));
   if(a<.885)L('M-27 124Q-8 109 27 122','#a94549',1.4);end();
   if(a<.885){
    save();pivot(640,314,-.065*high);section(3,'M620 240H730V380C697 365 667 353 620 351Z');end();
    // Upward tension in the top fold of the sleeve follows the shoulder.
    if(high>.002){
     const y=308-high*32;
     const fold=new Path2D();fold.moveTo(602,313);
     fold.bezierCurveTo(654,313,652,y,692,y);
     fold.lineTo(692,y+35);fold.bezierCurveTo(663,y+34,654,353,602,353);fold.closePath();
     save();C.globalAlpha=high;
     paint(fold,H(602,692,'#640e1b00','#640e1b45','#720e1df3','#480914'));
     C.clip(fold);
     for(const i of [0,8,22,35]){
      const rim=new Path2D();rim.moveTo(602,313+i);rim.bezierCurveTo(654,313+i,652,y+i,692,y+i);
      paint(rim,null,i===0?H(602,677,'#ff9a9300','#f77a7f'):H(602,691,'#c94c5700','#c94c57ba'),1.8)
     }
     end()
    }
   }else{
    // On contact the upper arm settles; the wrist continues the brush.
    const roll=.086*flick-.024*outgoing;
    const flex=.185*band(phase,.98,1.1,1.12,1.31)+.18*band(phase,2.44,2.55,2.62,2.84);
    save();pivot(660,304,roll);
    // Unbroken cuff, elbow and upper arm at the ear. Leave the shoulder
    // attached and let the fingers travel tangentially to the temple.
    save();pivot(657,281,-.17*(1-a));
    C.translate(0,(1-a)*22);
    section(5,'M565 186L650 174L813 213L812 385L564 384Z');end();
    save();C.translate(0,(1-a)*22);pivot(632,192,-flex+.115*flick-.115*outgoing);
    section(5,'M546 75H694V177L656 194L612 208L553 208Z');end();end();
    return
   }
   // Transfer a single painted forearm to the live elbow and wrist.
   const pose=approach<.185?0:approach<.65?1:2;
   const [ex,ey,wx,wy,outline]=[
    [680,475,515,476,'M423 442L633 439L657 445Q679 444 697 452Q712 468 705 498L699 509H476L433 491Z'],
    [720,432,664,310,'M555 228L618 241L637 263L676 304L707 353L728 382L760 415L772 476H700L685 429L685 399Q676 363 658 327L639 311L622 302L607 291L554 308Z'],
    [736,330,630,194,'M566 103H660L661 187L733 262L786 310L789 370L714 366Q707 362 704 356Q693 335 706 316Q687 282 667 257L620 204L574 175Z']
   ][pose];
   const sourceAngle=Math.atan2(wy-ey,wx-ex),len0=Math.hypot(wx-ex,wy-ey);
   save(eX,eY,ang);C.scale(length/len0,1);C.rotate(-sourceAngle);C.translate(-ex,-ey);
   if(pose===2){
     const flex=.34*band(phase,.81,1.0,1.05,1.31)+.29*band(phase,2.44,2.55,2.62,2.84);
     save();clipPath('M560 184L624 186L650 174L792 232V387H560Z');section(5,outline);end();
     save();pivot(632,192,-flex-.091*flick);clipPath('M530 74H686V178L650 190L621 204L558 202Z');section(5,outline);end()
   }else section(3+pose,outline);
   end()
  }

  save(k.left,k.top);C.scale(k.scale,k.scale);
  // A small push-in only when the camera is already on the face.
  if(closeCamera){
   const push=1+.026*tiltTo+.034*incline+.065*playful+(soft?.004:.022)*inclination;
   C.translate(529,152);C.scale(push,push);C.translate(-529,-152);
  }
  // Lower body stays grounded. Rotation around the waist lifts the shoulders.
  save();clipPath('M462 497L540 487L632 491L632 522L920 560L1024 1536H0V554L405 554L428 522Z');drawPlate();end();
  const rot=(sway*.022+.009*windup-.013*incline+.014*playful);
  const lift=breath*3.3+1.9*incline-1.75*windup;
  save(0,-lift);pivot(525,502,rot);
  P('M455 128Q488 130 487 167L482 185L474 201L454 206Z',V(128,206,'#766266','#726064','#60474a','#503638'));
  save();
  clipPath('M0 0H1024V1536H0Z M290 151L396 150L412 145L435 142L475 148L475 207L457 226L460 247L371 258L355 266L300 266Z',true);
  const leftHair='M300 268L393 258Q415 253 447 251L440 263Q395 263 408 317L384 339Q378 349 400 363L392 391L404 400L430 400L445 423L454 441L428 456L458 484L470 503L411 551L300 545Z';
  P('M407 260L440 260L428 277L416 328L423 393L449 435L429 464L434 500L398 491L375 469L377 414L379 389L370 341Z',V(271,487,'#544343','#725957','#5c4444'));
  save();pivot(409,260,hairAngle);clipPath(leftHair);drawPlate();end();
  // The second layer overlaps at the waist and the back of the shoulder.
  save();
  if(draped)clipPath('M0 0H1024V1536H0Z M613 225H800V355L657 352L652 311L620 279L613 262Z',true);
  save();clipPath('M402 146L428 134L475 137L478 172L498 184L560 192L580 155L619 183L800 197L800 509L630 508L530 509L459 511L427 475L423 450L442 437L427 404L390 399L385 383L392 368L377 348L397 317L405 281L425 264L390 259L320 261Z');
  drawPlate();end();
  end();
  // Cover the neck joint with a shaded strip behind the chin.
  const head='M375 147L359 3H692L646 222Q609 189 596 168L594 216L579 182L563 204Q554 218 511 204L474 185L475 196L474 149Q436 137 409 146L389 147Z';
  const headTurn=-.042*tiltTo+nod*.32+.015*windup+.036*incline+.049*playful+(soft?.017:.043)*inclination-(soft?.012:.026)*flick;
  save();clipPath('M473 170L582 169L574 196L556 208Q534 212 500 200L473 193Z');C.drawImage(original,465,180,124,45,465,172,124,45);end();
  save(0,-3*incline);pivot(531,204,headTurn);clipPath(head);drawPlate();
  glance(true);glance(false);smile();iris(true,max(wink,z));iris(false,z);
  end();
  end();
  backLocks();
  flowingLocks();
  function pendant(){
   save();pivot(558,272,.069*p.hair*sin(2*u-1.5*lag)+.066*playful);clipPath('M559 274 Q546 286 564 296 L576 294 L572 278Z');drawPlate();
   shine(562,285,.37*max(0,cos(2*u))**16,6.5,'#ff353599');end()
  }
  if(draped)pendant(); // The hand passes in front of the necklace on its way to the ear.
  if(sweepOn){if(soft){if(!draped)softHair();softArm()}else{silverLock();brushArm()}}else{
  // Delayed locks at the shoulder.
  save();pivot(591,170,-.041*breeze(.82,.56)-.009*playful);
  clipPath('M584 142Q598 182 586 234Q603 269 569 310Q607 323 634 254Q617 218 597 181Z');
  drawPlate();end();
  }
  if(!draped)pendant();
  fan();
  end();
  end();
 }

 function render(data,seconds,react=0,transparent=false,edit=null,portrait=false,override=null){
  let {width:w,height:h}=C.canvas,scale=min(h/940,w/820),top=(h-scale*940)*.5;
  extra=data;p=extra.motion;t=seconds;u=t*PI/p.cycle;mood=react;
  C.setTransform(1,0,0,1,0,0);C.clearRect(0,0,w,h);C.setTransform(scale,0,0,scale,w/2,top);
  C.lineJoin='round';C.lineCap='round';C.globalAlpha=1;
  breath=(-.94*cos(2*u)+.16*sin(4*u))*p.depth;
  sway=(.81*sin(u-.2)+.19*sin(2*u-.4))*p.sway;
  nod=(sin(u-.84)+.18*sin(2*u-.3))*p.tilt*PI/180+.115*mood;
  lag=p.delay*T/p.cycle;wind=p.hair;
  look=(3.6*sin(u+.3)+1.3*sin(u*3))*p.gaze;lookY=1.35*sin(2*u+.67)*p.gaze;
  let cycle=p.cycle*2;
  blink=0;
  for(let i=0;i<p.blinks;i++){
   let d=(t+cycle*3-(i+.39+.052*sin(i*13.73))*cycle/p.blinks)%cycle;
   if(d<.241)blink=max(blink,d<.085?sin(d/.085*1.57):d<.111?1:.5+.5*cos(PI*(d-.111)/.13));
  }
  blink=max(blink,min(1,max(0,(mood-.82)/.15)));
  archeterna(override,true,false);
  C.setTransform(1,0,0,1,0,0);
 }
 return render;
}
