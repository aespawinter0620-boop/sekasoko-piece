// TASK-00443 · classic browser script, same public API as runtime/index.mjs
;(function(){
"use strict";
// base/meltya.mjs
const mod0 = (() => {

// TASK-00358 Meltya v03 · source coordinates 1024 × 1536
const duration=5.6,PI=Math.PI,tau=PI*2,{min,max,sin,cos,abs,pow,exp}=Math;
const clamp=x=>max(0,min(1,x)),ease=x=>x*x*(3-2*x),ramp=(x,l,h)=>ease(clamp((x-l)/(h-l))),band=(x,a,b,c,d)=>ramp(x,a,b)*(1-ramp(x,c,d));
const bell=(x,y,w,h)=>exp(-(x*x/(w*w)+y*y/(h*h)));
function pose(t,z=t-2.64,allowBlink=true){
 const u=t*tau/duration;
 const smile=band(z,.035,.445,.735,1.33);
 const cheeks=band(z,.091,.5,.765,1.38);
 const colour=band(z,.14,.681,.875,1.67);
 const thanks=band(z,.005,.24,.42,.91);
 const wave=band(z,.08,.39,.48,.93),tail=band(z,.17,.55,.68,1.1);
 const blink=allowBlink?band(t,.84,.91,.943,1.06):0;
 const lids=blink;
 const breathe=.76*sin(u*2-.7)+.24*sin(u-1.1),shift=1.85*sin(u+.25)+.55*sin(2*u-.5);
 const chestX=shift+1.1*thanks,chestY=-2.08*breathe-2.7*thanks;
 const hx=shift,hy=-1.71*breathe;
 const a=.009*sin(u+.21);
 const cors=cos(a),sn=sin(a);
 const elbowX=shift*.52-1.8*thanks,elbowY=-.78*breathe-3.3*thanks;
 const angle=-.038*band(z,.09,.35,.47,.95)+.005*sin(u*2+.5);
 return {t,z,u,smile,cheeks,colour,thanks,wave,tail,blink,lids,breathe,chestX,chestY,hx,hy,aa:cors,ab:sn,ac:-sn,ad:cors,elbowX,elbowY,ca:cos(angle),sa:sin(angle),swing:.21*sin(u*2),palm:band(z,.13,.39,.53,1.03)}
}
// A head frame, hinged torso and forearm are blended only near their joints.
function rigPoint(x,y,p){
 if(y>742)return [x,y];
 const {u,smile,thanks,wave,tail,breathe}=p;
 const torso=1-ramp(y,351,547);
 let dx=torso*p.chestX,dy=torso*p.chestY;
 if(y<=313&&x<=547){
   let hx=x-421,hy=y-211;
   if(smile>0 && y>=227 && y<=284 && x>=403 && x<=477){
     // Work in the inclined local axes of the lips, leaving the cupid's bow intact.
     const lx=x-438.6,ly=y-253.9,along=.918*lx-.396*ly,across=.396*lx+.918*ly;
     const l=bell(along+16.6,across+.2,8.8,6.3),r=bell(along-16.9,across+.02,8.7,6.45);
     const spread=smile*(-1.16*l+1.02*r),raise=smile*(1.58*l+1.39*r-.19*bell(along,across,11,5.8));
     hx+=.918*spread-.396*raise;hy-=.396*spread+.918*raise
   }
   if(p.cheeks>0 && y>=191 && y<=266 && x>=371 && x<481){
     // Only lift the lower eyelids and cheek pads; the pupils and upper lashes stay put.
     const one=(cx,cy,c,s)=>{
        const dx=x-cx,dy=y-cy,t=c*dx+s*dy,d=c*dy-s*dx;
        const lift=p.cheeks*ramp(d,1.5,8.4)*(1.02*bell(t,d-9,13.2,5.9)+.87*bell(t-(cx<420?4:0),d-18,17.4,10.6));
        hx+=s*lift;hy-=c*lift
     };
     one(394.3,224.45,.982,-.192);one(449.6,200.4,.847,-.531)
   }
   // The discs follow their studs with a small lag.
   const earring=bell(x-389,y-275,15,16)+bell(x-495,y-240,15,17);
   const xx=421+p.hx+p.aa*hx+p.ac*hy-x+earring*p.swing,yy=211+p.hy+p.ab*hx+p.ad*hy-y;
   const mask=(1-ramp(y,283,311))*(1-ramp(x,497,550));
   dx+=(xx-dx)*mask;dy+=(yy-dy)*mask;
 }
 if(y>286&&x<436){
   const fingers=band(y,292,311,347,370)*ramp(x,289,338)*(1-ramp(x,405,426));
   dx+=fingers*(2.75*thanks);dy+=fingers*(-2.17*thanks);
   const elbow=(1-ramp(x,271,310))*ramp(y,346,473)*(1-ramp(y,541,569));
   dx+=elbow*(p.chestX*.61-dx);
   dy+=elbow*(p.chestY*.65-1.61*thanks-dy)
 }
 if(x>437&&y>206&&y<=725){
   const loose=1-ramp(y,696,734);
   const pony=clamp(ramp(x,488,539)*ramp(y,214,258)+ramp(x,441,482)*ramp(y,509,570))*loose;
   const delay=(y-252)/458;
   const curl=(2.3*sin(2*u-.17-1.63*delay)+3.05*sin(u+.46-delay))*ramp(y,324,620);
   const swing=-5.8*tail+3.65*(tail-wave);
   const dist=ramp(y,271,666);
   const px=p.chestX*(1-.61*dist)+curl+dist*swing;
   const py=p.chestY*(1-.7*dist)+dist*(1.6*sin(u*2-1.62)-2.44*tail);
   dx+=pony*(px-dx);dy+=pony*(py-dy);
   const sleeve=ramp(x,444,495)*(1-ramp(x,543,577))*band(y,315,369,537,558);
   const sleevePull=ramp(y,365,540);
   dx+=sleeve*((p.chestX+(p.elbowX-p.chestX)*sleevePull)-dx);
   dy+=sleeve*((p.chestY+(p.elbowY-p.chestY)*sleevePull)-1.1*p.palm-dy);
   // Hand and fingers keep a common transform. Avoid pulling the ribbon
   // as the open palm lifts.
   const arm=band(y+.795*(x-529),480,515,573,592)*ramp(x,494,531);
   const hand=ramp(x,630,669)*band(y,360,393,442,455);
   let fa=max(arm,hand);
   if(x>=667&&y>=380&&y<=445)fa=1;
   if(y>583)fa=0;
   const a=x-529,b=y-542;
   let fx=p.elbowX+(p.ca-1)*a-p.sa*b,fy=p.elbowY+p.sa*a+(p.ca-1)*b;
   let turn=ramp(x,634,671);
   fx+=turn*((y-425)*.023*p.palm-2.05*p.palm);
   fy+=turn*(-(x-673)*.023*p.palm);
   dx+=fa*(fx-dx);dy+=fa*(fy-dy);
   if(y>561&&x<548){
     const protect=(1-ramp(x,481,533+12*ramp(y,620,681)))*ramp(y,560,617);
     dx*=1-protect;dy*=1-protect
   }
 }
 return [x+dx,y+dy]
}
function grid(){
 const xs=[228,240,265,278,298,318,345,361,373,387,395,404,410,416,420,424,428,433,439,444,449,454,459,464,471,480,493,505,517,529,543,555,567,583,599,618,636,646,658,668,682,700,729,758,796];
 const ys=[70,110,162,180,185,188,194,200,206,211,218,226,234,239,243,247,251,255,259,263,267,272,279,284,291,302,310,320,333,348,363,382,392,406,417,429,441,455,471,487,503,517,534,544,553,566,580,599,620,647,670,691,703,719,741,790,880,1130,1300,1401,1466];
 const anchors=[],indices=[],count=xs.length;
 for(let j=0;j<ys.length;j++)for(let i=0;i<count;i++){
   let v=anchors.length;anchors.push([xs[i],ys[j]]);
   if(!i||!j)continue;
   let x=xs[i],y=ys[j],x0=xs[i-1],y0=ys[j-1];
   if((y<=302&&x<286)||(y0>107&&y<222&&x0>556)||(y<377&&x0>668)||(y0>467&&y<1130&&x0>700)||(y0>729&&y<1130&&x0>568))continue;
   indices.push(v-count-1,v-count,v,v-count-1,v,v-1)
 }
 return {anchors,indices}
}

function radial(g,x,y,w,h,col,alpha){
  if(alpha<.002)return;
  g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha=clamp(alpha);
  const f=g.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,col);f.addColorStop(1,col+'00');g.fillStyle=f;g.fillRect(-1,-1,2,2);g.restore()
}
function face(g,p){
  const z=p.lids;
  g.save();g.translate(421+p.hx,211+p.hy);g.transform(p.aa,p.ab,p.ac,p.ad,0,0);g.translate(-421,-211);
  if(p.colour>.001){
    for(const [cx,cy,rot,w,h] of [[403.4,243.2,-.248,23.6,12.8],[460.8,216.6,-.565,19.5,12.6]]){
     g.save();g.translate(cx-.42*p.cheeks,cy-.77*p.cheeks);g.rotate(rot);
     radial(g,0,0,w,h,'#ef5560',p.colour*.232);
     radial(g,-.75,-.7,w*.67,h*.59,'#ff796e',p.colour*.115);
     g.restore()
    }
  }
  function eye(left){
    g.save();
    g.translate(left?394.3:449.6,left?224.45:200.4);g.rotate(left?-.193:-.56);
    if(!left)g.scale(-1.056,1);
    const inv=1-z;
    const o=1.6+z*.28, inner=left?2.13:.1,inn=inner+(1.65-inner)*z;
    const lash=-8.96*inv+z*6.1,wing=lash+1.4*inv;
    function skin(){
      const shade=left?['#91524c','#c4887d','#dca395','#edbcaa','#f5c1b3']:['#af665e','#cf9084','#e1a698','#e7b2a2','#eab2a7'];
      const edge=new Path2D('M-21 5 Q-23 -6 -15 -11 Q-9 -18 9 -14 Q19 -12 21 -3 L22 11 Q4 25 -13 12Z');
      g.save();g.clip(edge);
      // Softly blend across the original contour, including the lower lashes.
      for(let i=6;i>=0;i--){
        const gradient=g.createLinearGradient(-21,0,18,0);
        shade.forEach((v,j)=>gradient.addColorStop(j/4,v));
        g.beginPath();g.ellipse(-1,-.45,16.98+i*.79,9.15+i*.75,-.066,0,tau);
        g.save();g.fillStyle=gradient;g.globalAlpha*=i===0?1:.09+(6-i)*.105;g.fill();g.restore()
      }
      const k=g.globalAlpha;
      radial(g,-4,-6,19,7.2,'#904137',.37*k);radial(g,-.5,1,15,4,'#ffdec2',.30*k);
      radial(g,-3,7,15,4,'#b36259',.17*k);
      g.restore()
    }
    const cover=new Path2D();
    cover.moveTo(-25,-18);cover.lineTo(24,-18);cover.lineTo(24,inn);
    cover.lineTo(15.9,inn);cover.bezierCurveTo(5,lash-.04,-8,wing+.28,-22,o);cover.closePath();
    g.save();g.globalAlpha=ramp(z,0,.23);g.clip(cover);skin();g.restore();
    let k=ramp(z,.53,.91);
    if(k>0){g.save();g.globalAlpha=k;skin();g.restore()}
    g.globalAlpha=ramp(z,.005,.20);
    g.lineCap='round';
    g.strokeStyle='#83382963';g.lineWidth=.82;
    g.beginPath();g.moveTo(-14,-2.3);g.quadraticCurveTo(-3,-14+7*z,10,-4.7);g.stroke();
    g.beginPath();g.moveTo(-20.3,o-1.04);
    g.bezierCurveTo(-11.3,wing-1.83,5.3,lash-2.84,15.89,inn);
    g.bezierCurveTo(5.3,lash+1.08,-11.3,wing+4.03,-20.3,o-1.04);
    let ink=g.createLinearGradient(-20,0,15,0);ink.addColorStop(0,"#4f2118");ink.addColorStop(.29,"#1c0a0c");ink.addColorStop(.76,"#421d19");ink.addColorStop(1,"#965344");g.fillStyle=ink;g.fill();
    // Individual outer lashes rotate down with the eyelid.
    for(let [x,s] of [[-14.5,4.1],[-12.48,3.9],[-9.92,3.44],[-7.41,2.83],[-4.95,2.1],[-2.21,1.52]]){
      const d=(x+20.3)/36.2,y=(1-d)**3*(o-1.04)+3*(1-d)**2*d*(wing+3.6)+3*(1-d)*d*d*(lash+.7)+d**3*inn;
      const v=(2.4*z-1.02)*s*.38;
      g.beginPath();g.moveTo(x+1.24,y-.38);g.quadraticCurveTo(x-1.7,y+v*.8,x-s,y+v);
      g.quadraticCurveTo(x-1.68,y+v+.75,x+1.45,y+.32);g.fillStyle='#361313b9';g.fill()
    }
    g.restore()
  }
  if(z>.005){eye(true);eye(false)}
  g.restore()
}
function grounding(g,frame){
 const {x,y,s}=frame;
 g.save();g.translate(x,y);g.scale(s,s);
 radial(g,418,1447,283,49,'#190e12',.70);
 radial(g,394,1451,97,14,'#160b0d',.85);
 radial(g,584,1438,179,21,'#180807',.52);g.restore()
}
function setPose(g,p){face(g,p)}
const cue=2.64, span=1.67;
const reference=t=>pose(t%duration);
const sample=(t,elapsed=null)=>pose(t%duration,elapsed??-10,elapsed===null);
function texture(art){return art}
function back(){}
function shadow(g){grounding(g,{x:0,y:0,s:1})}
return Object.freeze({duration:duration,grid:grid,rigPoint:rigPoint,front:setPose,cue,span,reference,sample,texture,back,shadow});
})();

// base/luminaria.mjs
const mod1 = (() => {

// TASK-00358 Luminaria v02 · source coordinates 1024 × 1536
const PI=Math.PI,tau=PI*2,{min,max,sin,cos,pow,abs}=Math;
const clip=x=>max(0,min(1,x)),smo=x=>x*x*(3-2*x),ramp=(t,a,b)=>smo(clip((t-a)/(b-a))),band=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const duration=6.4;
function spin(x,y,a){return [cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y]}
function pose(t,phase=t-.82,blinkOffset=0,allowBlink=true){
 const u=t*tau/duration;
 const breath=.61*sin(u*2-.66)+.27*sin(u+1.2)+.11*sin(3*u-.9);
 const chant=band(phase,.012,.20,.65,.95);
 const blink=allowBlink?band(t,4.41+blinkOffset,4.48+blinkOffset,4.51+blinkOffset,4.61+blinkOffset):0;
 const inhale=band(phase,.10,.64,.86,1.56), down=band(phase,-.04,.37,.54,1.19);
 const lift=band(phase,.26,.83,1.01,1.65),focus=band(phase,.55,.98,1.12,1.66);
 const release=band(phase,1.02,1.37,1.47,1.88);
 const chest=breath*1.95+1.15*inhale;
 const shift=sin(u+.05)*1.90+sin(2*u-.4)*.52;
 const pitch=.007*sin(u+.84)+.018*down-.012*focus;
 const hx=shift-.85*down+.38*focus,hy=-chest+3.35*down-1.48*focus;
 const elbowX=shift*.57-.68*lift,elbowY=-chest*.21-1.28*lift;
 const handX=shift*.30+1.50*lift,handY=-.93*breath-3.66*lift+.48*release;
 const whisper=band(phase,.17,.39,.47,.70)*.74+band(phase,.63,.88,1.02,1.24);
 return {u,phase,breath,chant,blink,inhale,down,lift,focus,release,chest,shift,pitch,hx,hy,elbowX,elbowY,handX,handY,whisper}
}

// Anchor the head and crown to the neck, and keep the hand, fingers and sphere
// in a common frame. The waist and shoes never inherit head or wrist motion.
function headPoint(x,y,p){
 const [a,b]=spin(x-474,y-271,p.pitch);
 return [474+p.hx+a,271+p.hy+b]
}
function rigPoint(x,y,p){
 const {u,shift,chest,handX,handY,elbowX,elbowY,inhale,focus}=p;
 const z=1-ramp(y,352,584), headWeight=1-ramp(y,265,318);
 let dx=shift*z,dy=-chest*z;
 if(y<=318 && x<640){
   const [px,py]=headPoint(x,y,p);
   dx+=(px-x-dx)*headWeight;dy+=(py-y-dy)*headWeight
 }
 const sleeve=ramp(x,563,605)*ramp(y,363,516)*(1-ramp(y,541,588));
 dx+=(elbowX-dx)*sleeve;dy+=(elbowY-dy)*sleeve;
 if(x>=590 && y<588){
   const reach=ramp(x,607,703);
   dx+=(handX-dx)*reach;dy+=(handY-dy)*reach;
   if(x>=640&&y<=377){dx=handX;dy=handY}
 }
 if(x<427 && y>253){
   const loose=(1-ramp(x,301,355+26*ramp(y,555,845)))*ramp(y,259,535);
   const delay=(y-250)*.0023;
   const lock=sin(u*2-delay+1.2)*2.65+sin(u-delay*.72)*3.4-1.8*band(p.phase,.32+delay*.14,1.09+delay*.11,1.22+delay*.15,1.98+delay*.15);
   dx+=loose*lock*(.61+.39*ramp(y,475,898));
   dy+=loose*(1.56*cos(u*2-delay)+.88*sin(u-delay))
 }
 // The dress hangs from the waistband. Limit its response to the free hem.
 const fold=ramp(y,880,1260)*(1-ramp(y,1310,1450))*(1-ramp(x,302,446));
 dx+=fold*1.15*sin(u*2-1.6);
 return [x+dx,y+dy]
}
function texture(art,makeCanvas){
 const b=makeCanvas(1024,1536);b.width=1024;b.height=1536;
 const g=b.getContext('2d');g.drawImage(art,0,0);
 // Crystal trio moves separately. The path stays in the transparent gutter.
 g.globalCompositeOperation='destination-out';
 g.fill(new Path2D('M817 200H894V347H813L813 325L824 305L830 299L832 269Z'));
 return b
}
function grid(){
 const xs=[140,202,252,295,320,343,355,376,413,480,538,565,581,595,607,621,635,640,653,671,692,703,745,820,880];
 const ys=[65,167,237,265,277,296,318,348,377,401,422,448,482,517,541,568,588,640,687,752,823,911,975,1061,1130,1252,1354,1432,1470];
 const anchors=[],indices=[],count=xs.length;
 for(let j=0;j<ys.length;j++)for(let i=0;i<count;i++){
   let v=anchors.length;
   anchors.push([xs[i],ys[j]]);
   if(i&&j){
     const x=xs[i],y=ys[j],x0=xs[i-1],y0=ys[j-1];
     if(y<296&&x<320||y<448&&x<252||y0>568&&x0>=692)continue;
     indices.push(v-count-1,v-count,v,v-count-1,v,v-1)
   }
 }
 return {anchors,indices}
}
function line(g,path,color,w){
 g.strokeStyle=color;g.lineWidth=w;g.lineCap='round';g.stroke(new Path2D(path))
}
function fill(g,path,color){g.fillStyle=color;g.fill(new Path2D(path))}
function gradient(g,x1,y1,x2,y2,...cs){
 let a=g.createLinearGradient(x1,y1,x2,y2);cs.forEach((c,i)=>a.addColorStop(i/(cs.length-1),c));return a
}
function aura(g,x,y,r,color,alpha){
 g.save();g.globalAlpha=clip(alpha);let v=g.createRadialGradient(x,y,0,x,y,r);
 v.addColorStop(0,color);v.addColorStop(1,color+'00');g.fillStyle=v;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
}
// Each eyelid follows its own tilted lash line. The moving crease covers the
// original iris progressively, keeping its size unchanged while the eye closes.
function eyes(p,fg){
 const g=fg,z=max(p.chant,p.blink);
 if(z<.001)return;
 function lid(left){
   g.save();
   if(left){g.translate(435.7,213.65);g.rotate(-.311)}
   else{g.translate(487.5,193.15);g.rotate(-.48);g.scale(-1,1)}
   const a=left?1:.98;g.scale(a,1);
   const skin=gradient(g,-17,0,16,0,...(left?['#ae7671','#d89f96','#e7b2a9','#f6c8be']:['#c18980','#e2afa3','#efbfb3','#f5cfc0']));
   const wing=left?-1.4:-.8,base=-6.9+11.7*z,corner=-2.5+4.1*z;
   g.globalAlpha=ramp(z,.005,.20);
   const border=new Path2D();
   border.moveTo(-18.4,-2);border.bezierCurveTo(-13,-12.7,7,-12,15,-3.2);
   border.lineTo(15.2,1.4+2*z);
   border.bezierCurveTo(8,base*1.34+2,-9,base*1.37+2,-18.1,corner+1.5);border.closePath();
   g.save();g.clip(border);
   g.fillStyle=skin;g.fillRect(-20,-13,38,24);
   const shadow=gradient(g,0,-11,0,7,'#8b43436b','#ae655368','#f8c5b409','#c6857399');
   g.fillStyle=shadow;g.fillRect(-19,-11,36,22);
   g.restore();
   g.globalAlpha=ramp(z,.60,.92);
   const blend=gradient(g,-17,0,15,0,...(left?['#b67872','#d29b92','#edbab0','#f6c6bb']:['#ce968d','#dba098','#edb6ac','#f5ccc0']));
   fill(g,'M-18 -2 Q-12 -8 2 -7Q12 -8 15 -1L15 4Q9 9 -5 8Q-14 7 -18 2Z',blend);
   g.globalAlpha=ramp(z,.01,.18);
   const fold=-8.6+4.4*z;
   line(g,'M-12 -4Q-3 '+(fold*1.65)+' 10 -3.5','#9d5c548c',.74);
   const edge=base*1.27;
   const lashes=new Path2D();
   lashes.moveTo(-17,corner);lashes.bezierCurveTo(-9,edge-.95,5,edge-.2,14,.28+z*1.46);
   lashes.bezierCurveTo(7,edge+1.45,-7,edge+2.36,-13,corner+2.3);
   lashes.quadraticCurveTo(-15,corner+2.6,-18,corner+wing);lashes.closePath();
   g.fillStyle=gradient(g,-15,0,14,0,'#562f32','#27151d','#33161b','#783f37');g.fill(lashes);
   for(let [x0,dy,ext] of [[-13,0,4.1],[-10,1.2,3.4],[-7,1.7,2.6],[-4,1.9,2]]){
     const start=corner+(base-corner)*(1-x0*x0/225)+.65;
     const end=start+(z*2.35-.98)*dy;
     fill(g,'M'+x0+' '+start+'q-2 .6 '+(-ext)+' '+(end-start)+'q1.5 1.38 '+(ext+1.4)+' '+(start-end+.7)+'Z','#482127e6')
   }
   g.restore()
 }
 lid(true);lid(false)
}
function mouth(p,fg){
 if(p.whisper<.005)return;
 const g=fg,f=p.whisper;
 g.save();g.translate(476,242.4);g.rotate(-.315);g.globalAlpha=f;
 fill(g,'M-13 .6 Q-7 .6 -2 -.7 Q3 -.4 12 -1 Q7 '+(1.6+2.2*f)+' 0 '+(1+2.6*f)+' Q-6 '+(1.1+2.2*f)+' -13 .6Z',gradient(g,0,-1,0,4,'#672324','#833437','#c66768'));
 line(g,'M-4 '+(2+f*2)+'q3 .88 6 0','#ffe1cfac',.85);g.restore()
}

function star(g,x,y,r,intensity,gold=false){
 if(r<.01||intensity<.01)return;
 g.save();g.translate(x,y);g.globalAlpha=clip(intensity);g.scale(r,r);
 const hue=gold?'#ffedbf':'#dbeaff';
 fill(g,'M0 -1Q.07 -.09 .74 0Q.07 .09 0 1Q-.07 .09 -.74 0Q-.07 -.09 0 -1',hue);
 g.restore()
}
function shadow(g){
   g.save();g.translate(459,1441);g.scale(1,.14);
   aura(g,0,0,284,'#071127',.9);g.restore()
}
function back(g,p){
 const pulse=band(p.phase,.29,.94,1.02,1.72);
 aura(g,743+p.handX,277+p.handY,100+70*pulse,'#f1c480',.19+.19*pulse);
 if(pulse>.001){
    g.save();g.translate(743+p.handX,277+p.handY);g.rotate(.18*p.phase);
    for(let i=0;i<18;i++){
      const a=tau*i/18,d=86+31*ramp(p.phase,.2,1.69)+7*sin(i);
      star(g,d*cos(a),d*sin(a)*.81,1.5+i%4,pulse*.72,true)
    }
    g.restore()
 }
}
function crystals(p,fg,art){
 const g=fg;
 const keys=[
 [845,238,'M819 197H877V251L849 269L818 260Z'],
 [858,284,'M849 266L877 251L887 286L862 307L839 291Z'],
 [836,314,'M829 300L839 292L862 308L850 343H807Z']
 ];
 keys.forEach(([x,y,path],i)=>{
    const a=p.u*2-i*.84, z=band(p.phase,.25+i*.09,.78+i*.08,1+i*.03,1.78+i*.05);
    const ox=p.handX+1.5*sin(a)+z*(3.4+i*1.5),oy=p.handY+2*cos(a)-z*(4-i*2);
    g.save();g.translate(x+ox,y+oy);g.rotate(.036*sin(a)+.055*z);g.translate(-x,-y);
    g.clip(new Path2D(path));g.drawImage(art,804,196,82,150,804,196,82,150);
    g.restore();
    aura(g,x+ox,y+oy,24-i*2,'#f4d9ff',.14+.27*z);
    star(g,x+ox-3,y+oy-8,3.1+3*z,z*.88)
 });
 const spark=band(p.phase,.63,.94,.96,1.48);
 aura(g,741+p.handX,279+p.handY,30,'#fff1ae',spark*.42);
 star(g,741+p.handX,279+p.handY,19,spark*.96,true);
 star(g,714+p.handX,220+p.handY,9,band(p.phase,.12,.51,.56,1.02)*.94,true);
 star(g,428+p.hx,95+p.hy,6.5,pow(max(0,sin(p.u-.6)),10)*.8,true)
}

function front(fg,p,art){
 fg.save();fg.translate(474+p.hx,271+p.hy);fg.rotate(p.pitch);fg.translate(-474,-271);
 eyes(p,fg);mouth(p,fg);fg.restore();
 crystals(p,fg,art)
}
const cue=.78, span=2.45;
const offset=t=>[0,.53,-.38,.26,-.49][Math.floor(t/duration)%5];
const reference=t=>pose(t%duration,undefined,offset(t));
const sample=(t,elapsed=null)=>pose(t%duration,elapsed===null?-10:elapsed-.04,offset(t),elapsed===null);
return Object.freeze({duration:duration,texture:texture,grid:grid,rigPoint:rigPoint,shadow,back,front,cue,span,reference,sample});
})();

// base/index.mjs
const mod2 = (() => {
const meltya = mod0;
const luminaria = mod1;
// TASK-00368 v01. A host-owned clock, one supplied transparent Art per actor.
// Stage units are display pixels. Time is in seconds. No screen, loader or timer.


const motions = Object.freeze({meltya,luminaria});
const stages = {P:[390,844], L:[844,390]};
// [centre of visible art, shoe baseline, visible height] in each approved design.
const target={
 meltya:{P:[107.5,703,465],L:[231,372,317],source:[512,1460,1383]},
 luminaria:{P:[153,638,492],L:[317.5,366,316],source:[511.5,1459,1383]}
};
function placement(id,orientation){
 const def=target[id];
 if(!Object.hasOwn(target,id)||!['P','L'].includes(orientation))throw RangeError('actor or layout');
 const [cx,foot,height]=def[orientation], [ax,ay,h]=def.source, s=height/h;
 return {x:cx-ax*s,y:foot-ay*s,s,cx,foot,height};
}
// Each action is requested explicitly. Natural blinks are independent of the event.
// Suppress any idle blink whose start fell inside the action, including its tail.
function at(id,clockSec,elapsed=null) {
 const m=motions[id];
 if(!Object.hasOwn(motions,id)||!Number.isFinite(clockSec)||clockSec<0||
  (elapsed!==null&&(!Number.isFinite(elapsed)||elapsed<0)))throw RangeError('actor or time');
 if(elapsed===null)return m.sample(clockSec);
 if(elapsed<m.span)return m.sample(clockSec,elapsed);
 const idle=m.sample(clockSec);
 if(idle.blink>0 && elapsed<m.span+.23){
   const start=clockSec-(elapsed-m.span);
   if(start>=0 && m.sample(start).blink>0)return m.sample(clockSec,elapsed);
 }
 return idle;
}
// Reference Canvas2D renderer. Rasterize the original triangles into a transparent
// buffer. Sample with premultiplied colour to avoid dark fringes on the dress.
function rasterize(src,out,mesh,move,W,H){
 const {anchors,indices}=mesh;
 out.fill(0);
 for(let i=0;i<indices.length;i+=3){
   const a=indices[i],b=indices[i+1],c=indices[i+2];
   const [x1,y1]=move[a],[x2,y2]=move[b],[x3,y3]=move[c];
   const l=Math.max(0,Math.ceil(Math.min(x1,x2,x3))),r=Math.min(W-1,Math.floor(Math.max(x1,x2,x3)));
   const t=Math.max(0,Math.ceil(Math.min(y1,y2,y3))),e=Math.min(H-1,Math.floor(Math.max(y1,y2,y3)));
   if(r<l||e<t)continue;
   const den=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3);
   if(Math.abs(den)<1e-9)continue;
   const [u1,v1]=anchors[a],[u2,v2]=anchors[b],[u3,v3]=anchors[c];
   for(let y=t;y<=e;y++)for(let x=l;x<=r;x++){
     const A=((y2-y3)*(x-x3)+(x3-x2)*(y-y3))/den,B=((y3-y1)*(x-x3)+(x1-x3)*(y-y3))/den;
     if(A<-1e-7||B<-1e-7||A+B>1.0000001)continue;
     const u=u3+A*(u1-u3)+B*(u2-u3)-.5,v=v3+A*(v1-v3)+B*(v2-v3)-.5;
     const ix=u|0,iy=v|0,dx=u-ix,dy=v-iy;
     const a0=(iy*1024+ix)*4,a1=a0+4,a2=a0+4096,a3=a2+4;
     const f0=(1-dx)*(1-dy)*src[a0+3],f1=dx*(1-dy)*src[a1+3],f2=(1-dx)*dy*src[a2+3],f3=dx*dy*src[a3+3];
     const alpha=f0+f1+f2+f3;
     if(alpha<.5)continue;
     const j=(y*W+x)*4;
     out[j+3]=alpha;
     for(let k=0;k<3;k++)out[j+k]=(f0*src[a0+k]+f1*src[a1+k]+f2*src[a2+k]+f3*src[a3+k])/alpha;
   }
 }
}
function make(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function createActor(id,art,makeCanvas=make){
 if(!Object.hasOwn(motions,id))throw RangeError('unknown actor');
 if((art.naturalWidth||art.width)!==1024||(art.naturalHeight||art.height)!==1536)throw RangeError('1024 × 1536 RGBA Art required');
 const m=motions[id],mesh=m.grid();
 const temp=makeCanvas(1024,1536).getContext('2d');
 temp.drawImage(m.texture(art,makeCanvas),0,0,1024,1536);
 const src=temp.getImageData(0,0,1024,1536).data;
 const body=makeCanvas(1,1),g=body.getContext('2d');
 let block;
 // Draw into host context, leaving prior artwork untouched. Use a fresh layer
 // for each frame. Host origin and scale (e.g. DPR) are preserved.
 function draw(ctx,frame,p,{shadow=false,resolution=1}={}){
   const {x,y,s}=frame;
   if(![x,y,s,resolution].every(Number.isFinite)||s<=0||resolution<=0)throw RangeError('transform');
   const R=resolution, S=s*R;
   const X=Math.floor(x*R+S*130),Y=Math.floor(y*R+S*55);
   const W=Math.ceil(x*R+S*900)-X,H=Math.ceil(y*R+S*1480)-Y;
   if(body.width!==W||body.height!==H||!block){body.width=W;body.height=H;block=g.createImageData(W,H)}
   const move=mesh.anchors.map(([a,b])=>{
     const [u,v]=m.rigPoint(a,b,p);
     return [x*R+u*S-X-.5,y*R+v*S-Y-.5]
   });
   rasterize(src,block.data,mesh,move,W,H);
   g.putImageData(block,0,0);
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   if(shadow)m.shadow(ctx);
   m.back(ctx,p);ctx.restore();
   ctx.drawImage(body,X/R,Y/R,W/R,H/R);
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);m.front(ctx,p,art);ctx.restore();
 }
 return {draw,reference:m.reference,pose:(clockSec,elapsed=null)=>at(id,clockSec,elapsed),
         layout:orientation=>placement(id,orientation),duration:m.duration,cue:m.cue,span:m.span};
}
return Object.freeze({motions,stages,placement,at,createActor});
})();

// look.mjs
const mod3 = (() => {

// TASK-00438 • eye contours retained from 00434 • eye and eyebrow tracks, in the approved Art's local head frame.
// Samples only the eye regions of the supplied 1024 × 1536 source. Neither
// the head pose nor the outline of the face changes. Draw after the body.
const clamp=x=>x<0?0:x>1?1:x;
const ease=x=>(x=clamp(x),x*x*(3-2*x));
const ramp=(x,a,b)=>ease((x-a)/(b-a));
const band=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const lerp=(a,b,t)=>a+(b-a)*t;
const sprites=new WeakMap();
// The two eyes have different contours. Each knot is [x, upper, lower]
// along the native eyelid margins in an untilted local frame (six units/px).
const cast={
 meltya:{x:422,y:212,a:-.39,eyes:[
   {cx:305,cy:424,bx:272,by:319,roll:.096,lid:[[215,429,429],[238,411,444],[263,399,454],[284,397,459],[307,401,461],[337,412,459],[356,426,457],[380,448,448]]},
   {cx:652,cy:416,bx:626,by:308,roll:-.11,lid:[[562,441,441],[586,413,447],[609,400,451],[630,395,454],[657,391,453],[683,394,452],[708,404,444],[733,414,431],[745,421,421]]}
 ]},
 luminaria:{x:461.5,y:203,a:-.385,eyes:[
   {cx:320,cy:420,bx:321,by:321,roll:.045,lid:[[241,423,423],[262,409,435],[290,400,446],[310,399,450],[329,403,449],[356,413,445],[380,423,443],[397,438,438]]},
   {cx:639,cy:421,bx:644,by:320,roll:-.047,lid:[[564,439,439],[585,411,442],[602,403,449],[626,399,451],[649,401,451],[677,409,448],[699,417,441],[720,426,426]]}
 ]}
};
function eyeShape(knots,x){
 let i=1;
 while(i<knots.length-1 && knots[i][0]<x)i++;
 const a=knots[i-1],b=knots[i],u=clamp((x-a[0])/(b[0]-a[0]));
 return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)];
}
function canvas(ctx,w,h){
 let c;
 if(typeof document!=='undefined' && document.createElement)c=document.createElement('canvas');
 else if(typeof OffscreenCanvas!=='undefined')c=new OffscreenCanvas(w,h);
 else c=new ctx.canvas.constructor(w,h);
 c.width=w;c.height=h;
 return c;
}
function makeCache(ctx,id,art){
 const info=cast[id],side=70,half=side/2,cos=Math.cos(info.a),sin=Math.sin(info.a);
 const z=2,n=z*side,eyeCache=[];
 for(const eye of info.eyes){
  const cx=(eye.cx-480)/6,cy=(eye.cy-420)/6;
  const sx=Math.round(info.x+cos*cx-sin*cy)-half,sy=Math.round(info.y+sin*cx+cos*cy)-half-6;
  const patch=canvas(ctx,side,side),p=patch.getContext('2d');
  p.drawImage(art,sx,sy,side,side,0,0,side,side);
  const src=p.getImageData(0,0,side,side).data;
  const layer=canvas(ctx,n,n),g=layer.getContext('2d'),pixels=g.createImageData(n,n);
  const data=[];
  for(let v=0;v<n;v++)for(let u=0;u<n;u++){
   const ix=(u+.5)/z,iy=(v+.5)/z,dx=sx+ix-info.x,dy=sy+iy-info.y;
   const x=480+6*(cos*dx+sin*dy),y=420+6*(-sin*dx+cos*dy);
   const a=eye.lid[0][0],b=eye.lid.at(-1)[0];
   if(x<a-36||x>b+31||y<244||y>519)continue;
   const [top,bot]=eyeShape(eye.lid,x);
   const yy=y-eye.by-eye.roll*(x-eye.bx),browX=(x-eye.bx)/92;
   const brow=(1-ramp(Math.abs(browX),.45,1.07))*(1-ramp(Math.abs(yy),16,53));
   const edge=band(x,a-30,a+40,b-42,b+22);
   const sclera=band(x,a+2,a+20,b-18,b-1);
   if(brow<.001&&edge<.001)continue;
   data.push({i:4*(v*n+u),x,y,ix,iy,brow,edge,sclera,top,bot,browX});
  }
  eyeCache.push({eye,sx,sy,src,layer,g,pixels,data});
 }
 return {cos,sin,side,eyeCache};
}
function drawEye(ctx,C,id,ix,m){
 const {eye,sx,sy,src,layer,g,pixels,data}=C.eyeCache[ix],older=id==='meltya';
 const {cos,sin,side}=C,D=pixels.data;
 const {lid,round,brow}=m;
 const drop=lid-round;
 const lower=-.115*lid+round*.32;
 const vx=m.x*(ix?.90:1.08);
 const vy=m.y;
 for(const P of data){
  const {x,y,top,bot,edge,sclera}=P;
  const topNow=top+drop*edge,botNow=bot+lower*edge;
  const browDy=-(older?(ix?1:.34):1)*brow*P.brow;
  // The upper lid carries the lash line and crease. Its corners stay tied
  // to the canthi. The bottom lashes move very little.
  const skin=lerp(drop*edge*ramp(y,topNow-63,topNow-12),lower*edge*(1-ramp(y,botNow+8,botNow+42)),
      ramp(y,topNow,Math.max(topNow+1,botNow)))+browDy;
  let tx=x,ty=y-skin,shadow=0,iris=0;
  const inside=sclera*ramp(y,topNow-3,topNow+6)*(1-ramp(y,botNow-5,botNow+3));
  if(inside>0){
   const gx=x-vx,gy=y-vy;
   const [u,v]=eyeShape(eye.lid,gx);
   // The top of each iris disappears behind the moving upper lash.
   const min=u+3.2,max=v-1.3;
   // The top of the round iris becomes visible as the eyes widen. Recover
   // the dark scleral shadow without pulling the original catchlight upward.
   if(gy<u+5.5 && (round||vy>drop)){
    const d=Math.abs(gx-eye.cx);
    shadow=inside*ramp(u+5.5-gy,0,8.3);
    iris=1-ramp(d+(u+4.4-gy)*.035,30,45);
   }
   const pixelY=Math.min(max,Math.max(min,gy));
   tx=lerp(x,gx,inside);
   ty=lerp(ty,lerp(gy,pixelY,Math.min(1,(Math.abs(vy)+Math.abs(vx)+round*6)/5)),inside);
  }
  const ox=(tx-x)/6,oy=(ty-y)/6;
  const a=clamp(Math.hypot(ox,oy)*2.2);
  if(a<.001){D[P.i+3]=0;continue}
  const xx=P.ix-.5+cos*ox-sin*oy,yy=P.iy-.5+sin*ox+cos*oy;
  const u=xx|0,v=yy|0,fx=xx-u,fy=yy-v;
  const n=(u+side*v)*4,l=n+side*4;
  for(let ch=0;ch<3;ch++){
    const c=lerp(lerp(src[n+ch],src[n+ch+4],fx),lerp(src[l+ch],src[l+ch+4],fx),fy);
    const lum=(.46+.54*ramp(y,topNow+1,topNow+23));
    const matte=lum*lerp([199,159,161][ch],[67,38,24][ch],iris);
    D[P.i+ch]=lerp(c,matte,shadow*(.74+.24*iris));
   }
  D[P.i+3]=255*a;
 }
 g.putImageData(pixels,0,0);
 ctx.drawImage(layer,sx,sy,side,side);
}
// Local coordinate motion only. The host applies the approved head transform,
// and suppresses unrelated idle blinks while it calls this function.
function paintEyes(ctx,id,m,art){
 const older=id==='meltya';
 if(!m.x&&!m.y&&!m.lid&&!m.round&&!m.brow)return;
 let C=sprites.get(art);
 if(!C){C=makeCache(ctx,id,art);sprites.set(art,C)}

 ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 drawEye(ctx,C,id,0,m);drawEye(ctx,C,id,1,m);
 ctx.restore();
}
return Object.freeze({paintEyes});
})();

// stars.mjs
const mod4 = (() => {

// TASK-00438 • prescribed crystal trajectory on top of the TASK-00368 idle.
const PI=Math.PI,tau=PI*2,{min,max,sin,cos,pow,abs}=Math;
const clip=x=>max(0,min(1,x)),smo=x=>x*x*(3-2*x),ramp=(t,a,b)=>smo(clip((t-a)/(b-a))),band=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
function line(g,path,color,w){
 g.strokeStyle=color;g.lineWidth=w;g.lineCap='round';g.stroke(new Path2D(path))
}
function fill(g,path,color){g.fillStyle=color;g.fill(new Path2D(path))}
function gradient(g,x1,y1,x2,y2,...cs){
 let a=g.createLinearGradient(x1,y1,x2,y2);cs.forEach((c,i)=>a.addColorStop(i/(cs.length-1),c));return a
}
function aura(g,x,y,r,color,alpha){
 g.save();g.globalAlpha=clip(alpha);let v=g.createRadialGradient(x,y,0,x,y,r);
 v.addColorStop(0,color);v.addColorStop(1,color+'00');g.fillStyle=v;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
}
// Each eyelid follows its own tilted lash line. The moving crease covers the
// original iris progressively, keeping its size unchanged while the eye closes.
function eyes(p,fg){
 const g=fg,z=max(p.chant,p.blink);
 if(z<.001)return;
 function lid(left){
   g.save();
   if(left){g.translate(435.7,213.65);g.rotate(-.311)}
   else{g.translate(487.5,193.15);g.rotate(-.48);g.scale(-1,1)}
   const a=left?1:.98;g.scale(a,1);
   const skin=gradient(g,-17,0,16,0,...(left?['#ae7671','#d89f96','#e7b2a9','#f6c8be']:['#c18980','#e2afa3','#efbfb3','#f5cfc0']));
   const wing=left?-1.4:-.8,base=-6.9+11.7*z,corner=-2.5+4.1*z;
   g.globalAlpha=ramp(z,.005,.20);
   const border=new Path2D();
   border.moveTo(-18.4,-2);border.bezierCurveTo(-13,-12.7,7,-12,15,-3.2);
   border.lineTo(15.2,1.4+2*z);
   border.bezierCurveTo(8,base*1.34+2,-9,base*1.37+2,-18.1,corner+1.5);border.closePath();
   g.save();g.clip(border);
   g.fillStyle=skin;g.fillRect(-20,-13,38,24);
   const shadow=gradient(g,0,-11,0,7,'#8b43436b','#ae655368','#f8c5b409','#c6857399');
   g.fillStyle=shadow;g.fillRect(-19,-11,36,22);
   g.restore();
   g.globalAlpha=ramp(z,.60,.92);
   const blend=gradient(g,-17,0,15,0,...(left?['#b67872','#d29b92','#edbab0','#f6c6bb']:['#ce968d','#dba098','#edb6ac','#f5ccc0']));
   fill(g,'M-18 -2 Q-12 -8 2 -7Q12 -8 15 -1L15 4Q9 9 -5 8Q-14 7 -18 2Z',blend);
   g.globalAlpha=ramp(z,.01,.18);
   const fold=-8.6+4.4*z;
   line(g,'M-12 -4Q-3 '+(fold*1.65)+' 10 -3.5','#9d5c548c',.74);
   const edge=base*1.27;
   const lashes=new Path2D();
   lashes.moveTo(-17,corner);lashes.bezierCurveTo(-9,edge-.95,5,edge-.2,14,.28+z*1.46);
   lashes.bezierCurveTo(7,edge+1.45,-7,edge+2.36,-13,corner+2.3);
   lashes.quadraticCurveTo(-15,corner+2.6,-18,corner+wing);lashes.closePath();
   g.fillStyle=gradient(g,-15,0,14,0,'#562f32','#27151d','#33161b','#783f37');g.fill(lashes);
   for(let [x0,dy,ext] of [[-13,0,4.1],[-10,1.2,3.4],[-7,1.7,2.6],[-4,1.9,2]]){
     const start=corner+(base-corner)*(1-x0*x0/225)+.65;
     const end=start+(z*2.35-.98)*dy;
     fill(g,'M'+x0+' '+start+'q-2 .6 '+(-ext)+' '+(end-start)+'q1.5 1.38 '+(ext+1.4)+' '+(start-end+.7)+'Z','#482127e6')
   }
   g.restore()
 }
 lid(true);lid(false)
}
function mouth(p,fg){
 if(p.whisper<.005)return;
 const g=fg,f=p.whisper;
 g.save();g.translate(476,242.4);g.rotate(-.315);g.globalAlpha=f;
 fill(g,'M-13 .6 Q-7 .6 -2 -.7 Q3 -.4 12 -1 Q7 '+(1.6+2.2*f)+' 0 '+(1+2.6*f)+' Q-6 '+(1.1+2.2*f)+' -13 .6Z',gradient(g,0,-1,0,4,'#672324','#833437','#c66768'));
 line(g,'M-4 '+(2+f*2)+'q3 .88 6 0','#ffe1cfac',.85);g.restore()
}

function star(g,x,y,r,intensity,gold=false){
 if(r<.01||intensity<.01)return;
 g.save();g.translate(x,y);g.globalAlpha=clip(intensity);g.scale(r,r);
 const hue=gold?'#ffedbf':'#dbeaff';
 fill(g,'M0 -1Q.07 -.09 .74 0Q.07 .09 0 1Q-.07 .09 -.74 0Q-.07 -.09 0 -1',hue);
 g.restore()
}
function crystals(p,fg,art){
 const g=fg;
 const keys=[
 [845,238,'M819 197H877V251L849 269L818 260Z'],
 [858,284,'M849 266L877 251L887 286L862 307L839 291Z'],
 [836,314,'M829 300L839 292L862 308L850 343H807Z']
 ];
 keys.forEach(([x,y,path],i)=>{
    const a=p.u*2-i*.84, away=i===1?p.motion.gone:0;
    const t=p.motion.t;
    const trail=i===1?band(t,.15,.48,.69,1.32):0;
    const ox=p.handX+1.5*sin(a)+away*39-4*Math.sin(trail*PI)*p.motion.weight;
    const oy=p.handY+2*cos(a)+away*(12+16*band(t,.40,.72,.91,1.19))+Math.sin(trail*PI)*p.motion.weight*(t<.69?-11:12);
    g.save();g.translate(x+ox,y+oy);g.rotate(.036*sin(a)+away*.15);g.translate(-x,-y);
    g.clip(new Path2D(path));g.drawImage(art,804,196,82,150,804,196,82,150);
    g.restore();
    aura(g,x+ox,y+oy,24-i*2,'#f4d9ff',.14);
 });
 const spark=band(p.phase,.63,.94,.96,1.48);
 aura(g,741+p.handX,279+p.handY,30,'#fff1ae',spark*.42);
 star(g,741+p.handX,279+p.handY,19,spark*.96,true);
 star(g,714+p.handX,220+p.handY,9,band(p.phase,.12,.51,.56,1.02)*.94,true);
 star(g,428+p.hx,95+p.hy,6.5,pow(max(0,sin(p.u-.6)),10)*.8,true)
}

function front(fg,p,art){
 fg.save();fg.translate(474+p.hx,271+p.hy);fg.rotate(p.pitch);fg.translate(-474,-271);
 eyes(p,fg);mouth(p,fg);fg.restore();
 crystals(p,fg,art)
}
return Object.freeze({front});
})();

// mesh.mjs
const mod5 = (() => {

// Reuse the unmodified premultiplied sampler of TASK-00368.
function rasterize(src,out,mesh,move,W,H,stride=1024,x0=0,y0=0){
 const {anchors,indices}=mesh;
 out.fill(0);
 for(let i=0;i<indices.length;i+=3){
   const a=indices[i],b=indices[i+1],c=indices[i+2];
   const [x1,y1]=move[a],[x2,y2]=move[b],[x3,y3]=move[c];
   const l=Math.max(0,Math.ceil(Math.min(x1,x2,x3))),r=Math.min(W-1,Math.floor(Math.max(x1,x2,x3)));
   const t=Math.max(0,Math.ceil(Math.min(y1,y2,y3))),e=Math.min(H-1,Math.floor(Math.max(y1,y2,y3)));
   if(r<l||e<t)continue;
   const den=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3);
   if(Math.abs(den)<1e-9)continue;
   const [u1,v1]=anchors[a],[u2,v2]=anchors[b],[u3,v3]=anchors[c];
   for(let y=t;y<=e;y++)for(let x=l;x<=r;x++){
     const A=((y2-y3)*(x-x3)+(x3-x2)*(y-y3))/den,B=((y3-y1)*(x-x3)+(x1-x3)*(y-y3))/den;
     if(A<-1e-7||B<-1e-7||A+B>1.0000001)continue;
     const u=u3+A*(u1-u3)+B*(u2-u3)-.5,v=v3+A*(v1-v3)+B*(v2-v3)-.5;
     const ix=u|0,iy=v|0,dx=u-ix,dy=v-iy;
     const a0=((iy-y0)*stride+(ix-x0))*4,a1=a0+4,a2=a0+4*stride,a3=a2+4;
     const f0=(1-dx)*(1-dy)*src[a0+3],f1=dx*(1-dy)*src[a1+3],f2=(1-dx)*dy*src[a2+3],f3=dx*dy*src[a3+3];
     const alpha=f0+f1+f2+f3;
     if(alpha<.5)continue;
     const j=(y*W+x)*4;
     out[j+3]=alpha;
     for(let k=0;k<3;k++)out[j+k]=(f0*src[a0+k]+f1*src[a1+k]+f2*src[a2+k]+f3*src[a3+k])/alpha;
   }
 }
}
return Object.freeze({rasterize});
})();

// extra.mjs
const mod6 = (() => {
const {paintEyes} = mod3;
const {motions} = mod2;
const {front:luminousFront} = mod4;
const {rasterize} = mod5;
// TASK-00438. Four independently sampled portrait gestures.
// A host supplies the actor, ambient clock, action and elapsed seconds.
// No timers, game flags, audio or event registration in this layer.

const {max,min,sin,cos,PI,exp,hypot}=Math;
const unit=x=>max(0,min(1,x));
const ramp=(x,a,b)=>{let q=unit((x-a)/(b-a));return q*q*(3-2*q)};
const band=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const bell=(x,y,w,h)=>exp(-(x*x/(w*w)+y*y/(h*h)));
const blink=(t,a)=>band(t,a,a+.071,a+.103,a+.208);
const times={meltya:[0,.8,1.1],luminaria:[0,1.3,1.8]};
function gesture(id,i,t){
 const older=id==='meltya',end=times[id][i];
 const f=(a,b,c,d)=>band(t,a,b,c,d);
 const blank={x:0,y:0,lid:0,round:0,brow:0,palm:0,gather:0,rise:0,tilt:0,exhale:0,gone:0,follow:0,blink:0,t};
 if(!i||!(t>0&&t<end))return blank;
 if(older&&i===1){
  const eyes=f(.004,.14,.401,.613);
  // The palm follows the change of focus by a fraction of a beat.
  return {...blank,x:eyes*13.3,y:eyes*12,lid:f(.045,.166,.4,.575)*6,
    brow:f(.095,.232,.525,.76)*10,palm:f(.113,.394,.465,.80)}
 }
 if(older&&i===2){
  const eyes=f(.013,.194,.55,.787);
  return {...blank,x:eyes*8.5,y:eyes*17.5,lid:f(.025,.185,.53,.807)*13.3,
    gather:f(.145,.404,.663,1.038),rise:f(.27,.575,.74,1.10)}
 }
 if(!older&&i===1){
  const lock=f(.016,.174,.796,1.096),tilt=f(.102,.51,.594,.984);
  return {...blank,x:lock*13.5,y:lock*8.2+tilt*4.6,lid:f(.45,.66,.818,1.142)*8,
    tilt,exhale:f(.72,.993,1.05,1.30)}
 }
 const lock=f(.106,.308,1.235,1.409),gone=f(.05,.56,.748,1.285);
 return {...blank,x:lock*13.5+gone*3,y:lock*8.4+gone*3.6,lid:0,
   round:f(.121,.38,.656,1.156)*8,brow:f(.116,.4,.712,1.11)*7,
   gone,follow:f(.292,.684,.85,1.359),blink:blink(t,1.347)}
}






function rigGrid(body,older){
 const source=body.grid();
 const X=new Set(source.anchors.map(([x])=>x)),Y=new Set(source.anchors.map(([,y])=>y));
 const span=(arr,a,b,d)=>{for(let k=a;k<=b;k+=d)arr.add(k)};
 if(older){
  span(X,306,420,6);span(Y,300,365,3);
  span(X,625,790,7);span(Y,383,450,6);
 }else{
  span(X,623,842,7);span(Y,360,480,7);
 }
 const [xs,ys]=[X,Y].map(set=>Array.from(set).sort((a,b)=>a-b));
 const n=xs.length,anchors=[],indices=[];
 for(let y of ys)for(let x of xs){
   const k=anchors.length;anchors.push([x,y]);
   if(x===xs[0]||y===ys[0])continue;
   indices.push(k-n-1,k-n,k,k-n-1,k,k-1)
 }
 return {anchors,indices}
}
function rig(body,p,x,y,older){
 let [X,Y]=body.rigPoint(x,y,p);
 const {palm,gather,tilt,follow}=p.motion;
 if(older){
  if(palm&&x>627&&y>362&&y<461){
   // Radius and ulna rotate under the palm. The finger plane narrows
   // towards its far edge while the knuckles lead the fingertips.
   const roll=band(y,362,387,444,461)*ramp(x,627,682)*palm;
   const wristX=x-670,wristY=y-427;
   X+=roll*(wristY*.069+1.87*ramp(x,680,749));
   Y+=roll*(-wristX*.067-wristY*.15-2*bell(x-709,y-406,39,18));
  }
  if(gather&&x>280&&x<423&&y>284&&y<379){
   // Knuckles converge in order, then align with the collarbone.
   const hand=ramp(x,280,343)*(1-ramp(x,401,423))*band(y,284,310,342,379);
   const reach=ramp(x,334,397);
   const fold=reach*(1-ramp(y,348,365));
   const spread=y-326-.183*(x-374);
   X+=gather*hand*(-4.1+fold*(.071*spread+.5)-1.48*bell(x-400,y-320,9,6));
   Y+=gather*hand*(8.6-1.3*reach-.17*spread*fold);
  }
 }else{
  if(follow&&y>348&&y<577&&x>620){
   const weight=ramp(x,627,673)*(1-ramp(y,506,544))*follow;
   const w=ramp(x,668,714);
   const a=.116*weight,b=-.246*weight*w;
   const u=x-610,v=y-518,L=x-707,T=y-405;
   X+=(cos(a)-1)*u-sin(a)*v+(cos(b)-1)*L-sin(b)*T+5.9*weight;
   Y+=sin(a)*u+(cos(a)-1)*v+sin(b)*L+(cos(b)-1)*T+1.6*weight;
  }
 }
 return [X,Y]
}
// Preserve the transparent gap between the spindle and the thumb.
// The star is anchored to the centre. Only the bearing inside the rim turns.
function sphere(temp,C){
 const path=new Path2D('M640 150H838V259L833 292L811 326L810 357L757 366L753 379L710 379L700 370H640Z');
 const layer=C(1024,1536),ctx=layer.getContext('2d');
 ctx.save();ctx.clip(path);ctx.drawImage(temp.canvas,0,0);ctx.restore();
 const source=ctx.getImageData(0,0,1024,1536).data;
 temp.save();temp.globalCompositeOperation='destination-out';temp.fill(path);temp.restore();
 const left=620,top=152,w=240,h=246,out=C(w,h),g=out.getContext('2d'),block=g.createImageData(w,h);
 const anchors=[],indices=[];
 const X=Array.from({length:51},(_,i)=>648+3.7*i),Y=Array.from({length:61},(_,i)=>163+3.7*i);
 for(let y of Y)for(let x of X){
   let k=anchors.length,n=X.length;anchors.push([x,y]);
   if(y===Y[0]||x===X[0])continue;
   indices.push(k-n-1,k-n,k,k-n-1,k,k-1)
 }
 const mesh={anchors,indices};
 return (ctx,p)=>{
   const pos=anchors.map(([x,y])=>{
    const u=x-743.5,v=y-278.7,r=hypot(u,v);
    const a=-.169*p.motion.tilt*ramp(r,23.5,48);
    const dx=(cos(a)-1)*u-sin(a)*v;
    const dy=sin(a)*u+(cos(a)-1)*v;
    return [x+dx+p.handX-left-.5,y+dy+p.handY-top-.5];
   });
   rasterize(source,block.data,mesh,pos,w,h);
   g.putImageData(block,0,0);
   ctx.drawImage(out,left,top);
 }
}
function extra(id,art,C){
 const older=id==="meltya",body=motions[id];
 const temp=C(1024,1536).getContext('2d');
 temp.drawImage(body.texture(art,C),0,0);
 const wheel=older?null:sphere(temp,C);
 const source=temp.getImageData(0,0,1024,1536).data;
 const grid=rigGrid(body,older);
 const left=130,top=45,out=C(1,1),g=out.getContext('2d');
 let block;
 return function draw(ctx,clock=0,action=0,t=0,weight=1){
   if(!(action===1||action===2)||!Number.isFinite(t)||t<0||t>=times[id][action]){action=0;t=0}
   const p=body.sample(clock,null),m=p.motion=gesture(id,action,t);
   m.weight=weight;
   if(weight<1)for(const key of Object.keys(m))if(key!=='t'&&key!=='weight')m[key]*=weight;
   const calm=blink(clock%body.duration,older?4.41:5.33),b=band(t,0,.075,times[id][action]-.075,times[id][action]);
   p.blink=p.lids=max(m.blink,calm*(action&&t>0?1-b*weight:1));
   if(older){
    p.aa=p.ad=1;p.ab=p.ac=0;
    const a=Math.atan2(p.sa,p.ca)-m.palm*.059;
    p.ca=cos(a);p.sa=sin(a);p.palm=1.23*m.palm;
    p.hy-=8.5*m.rise;p.hx+=1.66*m.rise;
    p.chestY-=5.95*m.rise;p.chestX+=.92*m.rise;
    p.elbowY-=3.14*m.rise+1.32*m.palm;p.elbowX+=.74*m.rise+1.42*m.palm;
   }else{
    p.pitch=0;
    p.chest-=2.96*m.exhale;
    p.hy+=1.38*m.exhale;
    p.whisper=.53*m.exhale;
    p.handY-=2.5*m.tilt;p.handX+=.79*m.tilt;
   }
   const R=ctx.canvas.width/1024,w=Math.ceil(770*R),h=Math.ceil(1435*R);
   if(!block||out.width!==w||out.height!==h){out.width=w;out.height=h;block=g.createImageData(w,h)}
   const pos=grid.anchors.map(([x,y])=>{let [u,v]=rig(body,p,x,y,older);return [(u-left)*R-.5,(v-top)*R-.5]});
   rasterize(source,block.data,grid,pos,w,h);
   g.putImageData(block,0,0);
   ctx.save();
   body.back(ctx,p);
   ctx.drawImage(out,left,top,w/R,h/R);
   if(older)body.front(ctx,p,art);else {wheel(ctx,p);luminousFront(ctx,p,art)}
   ctx.translate(p.hx,p.hy);
   if(!p.blink)paintEyes(ctx,id,m,art);
   ctx.restore();
 }
}
return Object.freeze({times,extra});
})();

// pendant/gesture.mjs
const mod7 = (() => {

// TASK-00434. Idle track. Pose and timing are owned by the waiting screen.
// Drawing uses the supplied 1024x1536 Art and a separate, temporary right arm.
const {sin,cos,PI,min,max,hypot}=Math;
const unit=x=>max(0,min(1,x));
function ease(t,a,b){let v=unit((t-a)/(b-a));return v*v*(3-2*v)}
const lerp=(a,b,u)=>a+(b-a)*u;
const tracks={
 meltya:{duration:1.6,wrist:[301,348],tip:[402.9,319.7],corners:[[417.6,337.5],[404,344.5],[403,357]],blue:[411,347.5],elbow:[262,474]},
 luminaria:{duration:2,wrist:[412,358],tip:[477.1,311.5],corners:[[511.8,334.5],[505.7,342.2],[517,352.2]],blue:[519.1,343.7],elbow:[390,487]}
};
function gesture(id,t){
 const older=id==='meltya',base=tracks[id],{tip,wrist,elbow,corners:[a,b,c]}=base;
 const reach=ease(t,.025,.4),wipe=ease(t,.4,1),away=ease(t,1.03,1.30),back=older?ease(t,1.04,1.6):ease(t,1.50,2);
 const activity=reach*(1-back),stroke=wipe*(1-back);
 const mid=older?.55:.44;
 const path=wipe<mid?a.map((v,i)=>lerp(v,b[i],wipe/mid)):b.map((v,i)=>lerp(v,c[i],(wipe-mid)/(1-mid)));
 const touch=tip.map((v,i)=>lerp(v,path[i],activity));
 if(older){
  touch[0]-=3.6*sin(PI*reach)+3.1*sin(PI*back);touch[1]-=3.2*sin(PI*back);
 }else{
  touch[0]-=1.2*sin(PI*reach)+21.4*away*(1-back);
  touch[1]-=2.1*sin(PI*reach)+20.8*away*(1-back)+1.9*sin(PI*back);
 }
 const follow=away*(1-back),dx=older?6.85*activity-8.4*stroke:17.8*activity+5.2*stroke-16.5*follow;
 const foreAngle= Math.asin((wrist[0]+dx-elbow[0])/hypot(wrist[0]-elbow[0],wrist[1]-elbow[1]))-Math.atan2(wrist[0]-elbow[0],elbow[1]-wrist[1]);
 const sx=wrist[0]+dx,sy=elbow[1]+sin(foreAngle)*(wrist[0]-elbow[0])+cos(foreAngle)*(wrist[1]-elbow[1]);
 const turn=Math.atan2(touch[1]-sy,touch[0]-sx)-Math.atan2(tip[1]-wrist[1],tip[0]-wrist[0]);
 const k=cos(turn),s=sin(turn),D=tip[0]-wrist[0],E=tip[1]-wrist[1],rx=touch[0]-sx-k*D+s*E,ry=touch[1]-sy-s*D-k*E;
 function move(x,y,rest=false){
  const u=x-wrist[0],v=y-wrist[1],w=older?1-ease(y-.42*u,wrist[1]+6,wrist[1]+44):(1-ease(y-.64*u,339,379))*(.22+.78*ease(x,387,431));
  const flex=older?ease(x,327,406):ease(x,411,491);
  const pull=rest?activity*flex:0;
  const R=older?ease(x,317,400):ease(x,412,474);
  const bend=older?14.5+6*(1-wipe):22.6;
  const axial=u+R*(k*rx+s*ry)-pull*bend,across=v+R*(k*ry-s*rx)+pull*2.8;
  const X=sx+axial*k-across*s,Y=sy+axial*s+across*k;
  const weight=older?1-ease(y,wrist[1]+37,elbow[1]+12):unit((487-y)/129);
  const ax=x+(sx-wrist[0])*weight,ay=y+(sy-wrist[1])*weight;
  const engage=older?ease(x,283,331):ease(y,267,303)*(1-ease(y,465,493));return [lerp(x,lerp(ax,X,w),engage),lerp(y,lerp(ay,Y,w),engage)]
 }
 return {t,older,base,reach,wipe,touch,activity,follow,move,
  contact:ease(t,.33,.43)*(1-ease(t,1,1.16)),
  glint:older?ease(t,.86,1.06)*(1-ease(t,1.11,1.37)):ease(t,.56,.88)*(1-ease(t,.96,1.12)),
  speck:older?0:ease(t,.955,1.1)*(1-ease(t,1.381,1.5))};
}
return Object.freeze({ease,tracks,gesture});
})();

// pendant/arm.mjs
const mod8 = (() => {
const {ease} = mod7;
const {rasterize} = mod5;
const {max,min,floor,ceil}=Math;
const fore=[
'M259 408L276 356Q282 340 288 338.5C304 329 337 315 346 311 Q349 309 359 310L367 309Q378 308 387 313C394 316 403 317 405 319Q405 321.8 400 322L396 322Q407 329 410 333 Q411 335 407 336Q407 341 400 340L391 336Q400 343 396 346.5Q393 350 377 340L368 338L355 338Q329 353 318 355L303 360 Q298 361 292 389L284 418Z',
'M359 497C359 469 375 458 385 409C391 380 395 360 399 354L403 349L433 318Q445 315 455 309Q459 306 466 308L477 309Q481 313 470 314L462 315L455 318L475 317Q488 320 493 324Q491 330 483 328L473 325L464 328L478 328Q491 330 495 334Q494 340 484 337L475 334L461 338L477 339L495 348Q498 354 484 350L477 348L465 348Q441 365 427 369L427 371C421 388 419 410 418.7 441Q418 479 418 488L391 508Z'
];
function color(g,a,b,colors){
 const grad=g.createLinearGradient(...a,...b);
 for(let i=0;i<colors.length;i++)grad.addColorStop(i/(colors.length-1),colors[i]);return grad
}
function path(g,d,col,line=0){const p=new Path2D(d);if(line){g.strokeStyle=col;g.lineWidth=line;g.stroke(p)}else{g.fillStyle=col;g.fill(p)}}
const indexPaths=[
 'M332 318 Q341 312 349 310L361 310Q374 308 384 312L403 318Q406 321 401 321.8Q397 322.6 389 319L379 315.8Q366 318 351 315L332 324Z',
 'M417 338Q427 323 438 317L454 309Q463 307 477.2 309Q480.4 312 475.8 314L461 315Q453 319.5 441 320.8L427 331L419 342Z'
];
function beneath(canvas,older,make){
 let g=canvas.getContext('2d'),patch=make(1024,1536),c=patch.getContext('2d');
 if(older){
  g.save();g.globalCompositeOperation='destination-out';
  path(g,'M284 345L304 315L360 300L375 307L405 320L362 348L312 370L306 359L305 357Z','#fff');g.restore();
  const p='M310 378Q322 339 355 328C365 324 386 326 406 317.8L412 336L400 344L400 357Q370 353 311 378Z';
  path(g,p,color(g,[346,326],[352,372],['#d79887','#d69789','#e9b19f','#dd9c8b','#edbeae']));
  path(g,'M310 378Q322 339 355 328C365 324 386 326 405 318.25','#ffe0cb',1.4);
  path(c,'M322 361Q358 343 383 334Q351 350 335 365L315 374Z','#bb6c5482');
  path(c,'M318 363Q351 340 369 338Q345 346 322 369Z','#994132a0');
  path(c,'M332 351Q357 343 386 328Q359 343 345 353Z','#fee2cb');
  path(c,'M327 358L347 335L385 325L410 317L413 333L401 341L399 357L371 364L344 367L330 368Z',color(c,[358,333],[392,353],['#dc9d8a77','#e6a991af','#eab6a5ed','#edc1b2']));
  g.save();g.clip(new Path2D('M312 376Q322 339 355 329C365 325 386 327 416 316L414 335L401 344L402 357L318 375Z'));g.filter='blur(3px)';g.drawImage(patch,0,0);g.restore();
 }else{
  const area='M363 493L375 401Q376 349 388 314 L410 302L432 306Q453 306 462 305L478 307L501 324L501 356L449 374L407 419L382 480Z';
  path(c,area,color(c,[372,322],[455,371],['#de9f8b','#e8aa99','#f3c2b3','#eeb9a8','#eeb9ab','#f2c5b9']));
  path(c,'M369 401Q390 309 424 313C418 348 384 379 380 427Z','#f2beb2');
  path(c,'M416 338 Q452 309 476 310 Q491 313 499 326L501 353Q467 371 441 375L419 396L399 427Z',color(c,[418,341],[482,357],['#e4aa9b','#ebb9a9','#eeb8ac','#f1c3b6','#f5cbbe']));
  path(c,'M395 374Q412 317 447 314L464 318Q421 329 395 374Z','#f4d0c6cc');
  path(c,'M401 401C424 344 446 335 484 328Q428 336 401 412Z','#bd7862ae');
  path(c,'M412 387Q444 351 474 357Q428 359 405 424Z','#d79283a8');
  path(c,'M381 375 Q384 417 366 489L383 483Q402 417 414 350Z',color(c,[385,373],[376,484],['#f3c1b2','#efbcab','#eebaaa','#e5ad9e','#d6978c']));
  path(c,'M393 372 Q389 411 370 475 Q398 431 409 370Z','#bd706155');
  g.save();g.clip(new Path2D('M365 445L372 318Q402 292 425 306L452 303L453 299L477 306L497 322L505 353Q445 387 410 419L376 501L367 499Z'));g.filter='blur(5px)';g.drawImage(patch,0,0);g.restore();
  path(g,'M448 295Q466 308 496 323','#ac7050',3.2);
  path(g,'M449 295Q468 308 496 322.5','#e2b978',1.65);
  path(g,'M459 301L465 305M469 307L479 312M486 316L491 319','#f9e0ac',.87);
 }
 return canvas;
}

function armLayer(art,older,make,rest){
 const off=older?0:1, mask=rest?fore[off]:indexPaths[off],left=older?218:321,top=287,w=225,h=232;
 let im=make(1024,1536),ctx=im.getContext('2d');
 ctx.save();ctx.clip(new Path2D(mask));ctx.drawImage(art,0,0);ctx.restore();
 if(rest){
  ctx.save();ctx.globalCompositeOperation='destination-out';
  path(ctx,older?'M339 310L366 313Q384 312 399 322L410 322L410 304L339 304Z':'M427 319Q459 307 473 316L494 315L489 302L429 302Z','#fff');
  ctx.restore();
 }
 const data=ctx.getImageData(left-1,top-1,w+2,h+2).data;
 let mesh={anchors:[],indices:[]},n=0;
 const X=[],Y=[];for(let x=left;x<=left+w;x+=2)X.push(x);
 for(let y=top;y<top+h;y+=y<380?1.5:4)Y.push(y);
 for(let j=0;j<Y.length;j++)for(let i=0;i<X.length;i++){
  let a=mesh.anchors.length,b=a-X.length;
  mesh.anchors.push([X[i],Y[j]]);
  if(i&&j)mesh.indices.push(b-1,b,a-1,a-1,b,a)
 }
 // Trim triangles wholly outside the relevant mask. The index finger is
 // a small fraction of the forearm; keep native sampling within its outline.
 let slots=new Map(),anchors=[],indices=[];
 for(let i=0;i<mesh.indices.length;i+=3){
  const k=mesh.indices[i],a=mesh.anchors[k],x=a[0],y=a[1];
  if(rest?(older?(x<254||x>300&&y>391||y>422||x>414):(x<354||x>425&&y>382||y<302||y>511||x>501))
        :(older?(x<327||x>410||y<304||y>329):(x<412||x>485||y<302||y>349)))continue;
  for(let j=i;j<i+3;j++){
   const p=mesh.indices[j];
   if(!slots.has(p)){slots.set(p,anchors.length);anchors.push(mesh.anchors[p])}
   indices.push(slots.get(p));
  }
 }
 mesh={anchors,indices};slots=null;
 const b=make(1,1),g=b.getContext('2d');let block;
 return (dest,s)=>{
  const R=dest.canvas.width>=846?2:1;
  if(!block||b.width!==w*R){b.width=w*R;b.height=h*R;block=g.createImageData(w*R,h*R)}
  let points=mesh.anchors.map(([x,y])=>{let p=s.move(x,y,rest);return [(p[0]-left)*R-.5,(p[1]-top)*R-.5]});
  rasterize(data,block.data,mesh,points,b.width,b.height,w+2,left-1,top-1);
  g.putImageData(block,0,0);
  dest.save();
  dest.imageSmoothingQuality="high";
  if(rest){
   dest.save();dest.clip(new Path2D(older?'M312 378Q322 339 355 328C365 324 386 326 410 316L447 310L447 430H348L312 380Z':'M363 433L375 320L443 302L505 312L542 330L527 444L372 481Z'));
   dest.shadowColor='#6d2514b8';dest.shadowOffsetY=5.5;dest.shadowOffsetX=1.6;dest.shadowBlur=9;
   dest.drawImage(b,left,top,w,h);dest.restore();
  }
  dest.drawImage(b,left,top,w,h);
  dest.restore();
 }
}
function halo(g,x,y,r,color,op){
 g.save();g.translate(x,y);g.globalAlpha*=op;let c=g.createRadialGradient(0,0,0,0,0,r);c.addColorStop(0,color);c.addColorStop(1,color+'00');g.fillStyle=c;g.fillRect(-r,-r,2*r,2*r);g.restore()
}
function hand(art,older,make){
 const base=make(1024,1536),bg=base.getContext('2d');bg.drawImage(art,0,0);beneath(base,older,make);
 const render=armLayer(art,older,make,true),index=armLayer(art,older,make,false);
 return {base,draw(g,s){
  const [cx,cy]=s.base.blue,[tx,ty]=s.touch;
  // Light sweeps across the small blue face, never the whole pendant.
  const face=new Path2D(older?'M405 345L417 339L416 348L405 354Z':'M512 337L520 342L517 349L509 342Z');
  g.save();g.clip(face);g.globalAlpha*=s.weight;
  const p=older?ease(s.t,.84,1.19):ease(s.t,.64,1.01);
  const x=cx+24*p-12;
  const sh=g.createLinearGradient(x-3,cy-1.5,x+3,cy+1.5);
  sh.addColorStop(0,'#8cf7ff00');sh.addColorStop(.51,'#f8fcff');sh.addColorStop(1,'#8cf7ff00');
  g.fillStyle=sh;g.fillRect(cx-15,cy-13,30,26);g.restore();
  if(s.glint>.001){
   const ax=older?416:517,ay=older?342:340;
   halo(g,ax,ay,13,'#96deff',s.glint*.65);
   halo(g,ax,ay,3.75,'#fffefd',s.glint);
   if(older){
    g.save();g.translate(ax,ay);g.rotate(.27);g.scale(s.glint,s.glint);
    path(g,'M0 -8L.8 -1L5.4 0L.8 .9L0 8L-.8 .9L-5.4 0L-.8 -1Z','#fffdf7');g.restore();
   }
  }
  render(g,s);index(g,s);
  if(s.speck>0){
   let a=s.speck;
   const x=tx-.1,y=ty-.6;
   halo(g,x,y,13,'#3cbdff',a*.69);halo(g,x,y,6,'#86efff',a);
   g.save();g.globalAlpha*=a;g.beginPath();g.arc(x,y,2.32*Math.sqrt(a),0,6.29);g.fillStyle='#41caff';g.fill();
   g.beginPath();g.arc(x+.15,y-.1,1.24,0,6.29);g.fillStyle='#f2ffff';g.fill();g.restore();
  }
 }};
}
return Object.freeze({hand});
})();

// pendant/eyes.mjs
const mod9 = (() => {

// TASK-00434 • eye and eyebrow tracks, in the approved Art's local head frame.
// Samples only the eye regions of the supplied 1024 × 1536 source. Neither
// the head pose nor the outline of the face changes. Draw after the body.
const clamp=x=>x<0?0:x>1?1:x;
const ease=x=>(x=clamp(x),x*x*(3-2*x));
const ramp=(x,a,b)=>ease((x-a)/(b-a));
const band=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const lerp=(a,b,t)=>a+(b-a)*t;
const sprites=new WeakMap();
// The two eyes have different contours. Each knot is [x, upper, lower]
// along the native eyelid margins in an untilted local frame (six units/px).
const cast={
 meltya:{x:422,y:212,a:-.39,eyes:[
   {cx:305,cy:424,bx:272,by:319,roll:.096,lid:[[215,429,429],[238,411,444],[263,399,454],[284,397,459],[307,401,461],[337,412,459],[356,426,457],[380,448,448]]},
   {cx:652,cy:416,bx:626,by:308,roll:-.11,lid:[[562,441,441],[586,413,447],[609,400,451],[630,395,454],[657,391,453],[683,394,452],[708,404,444],[733,414,431],[745,421,421]]}
 ]},
 luminaria:{x:461.5,y:203,a:-.385,eyes:[
   {cx:320,cy:420,bx:321,by:321,roll:.045,lid:[[241,423,423],[262,409,435],[290,400,446],[310,399,450],[329,403,449],[356,413,445],[380,423,443],[397,438,438]]},
   {cx:639,cy:421,bx:644,by:320,roll:-.047,lid:[[564,439,439],[585,411,442],[602,403,449],[626,399,451],[649,401,451],[677,409,448],[699,417,441],[720,426,426]]}
 ]}
};
function eyeShape(knots,x){
 let i=1;
 while(i<knots.length-1 && knots[i][0]<x)i++;
 const a=knots[i-1],b=knots[i],u=clamp((x-a[0])/(b[0]-a[0]));
 return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)];
}
function motion(older,t){
 const returnT=older?ramp(t,1.235,1.457):ramp(t,1.625,1.836);
 const lock=ramp(t,.04,.29)*(1-returnT),follow=ramp(t,.415,.953)*(1-returnT);
 const lid=ramp(t,.067,.354)*(1-(older?ramp(t,1.225,1.501):ramp(t,1.057,1.24)));
 const away=older?0:band(t,1.033,1.265,1.504,1.736);
 const round=older?0:band(t,1.083,1.263,1.456,1.638);
 const warm=older?0:band(t,1.411,1.739,1.804,2);
 const brow=older?band(t,1.057,1.295,1.395,1.6):0;
 const shy=older?0:band(t,1.51,1.636,1.687,1.898);
 return {lock,follow,lid,away,round,warm,brow,shy};
}
function canvas(ctx,w,h){
 let c;
 if(typeof document!=='undefined' && document.createElement)c=document.createElement('canvas');
 else if(typeof OffscreenCanvas!=='undefined')c=new OffscreenCanvas(w,h);
 else c=new ctx.canvas.constructor(w,h);
 c.width=w;c.height=h;
 return c;
}
function makeCache(ctx,id,art){
 const info=cast[id],side=70,half=side/2,cos=Math.cos(info.a),sin=Math.sin(info.a);
 const z=2,n=z*side,eyeCache=[];
 for(const eye of info.eyes){
  const cx=(eye.cx-480)/6,cy=(eye.cy-420)/6;
  const sx=Math.round(info.x+cos*cx-sin*cy)-half,sy=Math.round(info.y+sin*cx+cos*cy)-half-6;
  const patch=canvas(ctx,side,side),p=patch.getContext('2d');
  p.drawImage(art,sx,sy,side,side,0,0,side,side);
  const src=p.getImageData(0,0,side,side).data;
  const layer=canvas(ctx,n,n),g=layer.getContext('2d'),pixels=g.createImageData(n,n);
  const data=[];
  for(let v=0;v<n;v++)for(let u=0;u<n;u++){
   const ix=(u+.5)/z,iy=(v+.5)/z,dx=sx+ix-info.x,dy=sy+iy-info.y;
   const x=480+6*(cos*dx+sin*dy),y=420+6*(-sin*dx+cos*dy);
   const a=eye.lid[0][0],b=eye.lid.at(-1)[0];
   if(x<a-36||x>b+31||y<244||y>519)continue;
   const [top,bot]=eyeShape(eye.lid,x);
   const yy=y-eye.by-eye.roll*(x-eye.bx),browX=(x-eye.bx)/92;
   const brow=(1-ramp(Math.abs(browX),.45,1.07))*(1-ramp(Math.abs(yy),16,53));
   const edge=band(x,a-30,a+40,b-42,b+22);
   const sclera=band(x,a+2,a+20,b-18,b-1);
   if(brow<.001&&edge<.001)continue;
   data.push({i:4*(v*n+u),x,y,ix,iy,brow,edge,sclera,top,bot,browX});
  }
  eyeCache.push({eye,sx,sy,src,layer,g,pixels,data});
 }
 return {cos,sin,side,eyeCache};
}
function drawEye(ctx,C,id,ix,m){
 const {eye,sx,sy,src,layer,g,pixels,data}=C.eyeCache[ix],older=id==='meltya';
 const {cos,sin,side}=C,D=pixels.data;
 const {lock,follow,lid,away,round,warm,brow,shy}=m;
 const drop=lid*(older?16.7:13.9)+follow*lid*4.25-round*13.4+shy*7.2;
 const lower=-1.7*lid+round*5.2-3.1*shy;
 const vx=(ix?-8:-3.7)*lock-1.8*follow-8.5*away;
 const vy=(older?19.8:17.4)*lock+follow*4.52-11.8*away+2.5*shy;
 for(const P of data){
  const {x,y,top,bot,edge,sclera}=P;
  const topNow=top+drop*edge,botNow=bot+lower*edge;
  const browDy=-(older?(ix?20.2:0)*brow:12*round+(6+(ix?-1:1)*P.browX*5)*warm)*P.brow;
  // The upper lid carries the lash line and crease. Its corners stay tied
  // to the canthi. The bottom lashes move very little.
  const skin=lerp(drop*edge*ramp(y,topNow-63,topNow-12),lower*edge*(1-ramp(y,botNow+8,botNow+42)),
      ramp(y,topNow,Math.max(topNow+1,botNow)))+browDy;
  let tx=x,ty=y-skin,shadow=0,iris=0;
  const inside=sclera*ramp(y,topNow-3,topNow+6)*(1-ramp(y,botNow-5,botNow+3));
  if(inside>0){
   const gx=x-vx,gy=y-vy;
   const [u,v]=eyeShape(eye.lid,gx);
   // The top of each iris disappears behind the moving upper lash.
   const min=u+3.2,max=v-1.3;
   // The top of the round iris becomes visible as the eyes widen. Recover
   // the dark scleral shadow without pulling the original catchlight upward.
   if(gy<u+5.5 && (round||away||shy)){
    const d=Math.abs(gx-eye.cx);
    shadow=inside*ramp(u+5.5-gy,0,8.3);
    iris=1-ramp(d+(u+4.4-gy)*.035,30,45);
   }
   const pixelY=Math.min(max,Math.max(min,gy));
   tx=lerp(x,gx,inside);
   ty=lerp(ty,lerp(gy,pixelY,Math.min(1,(Math.abs(vy)+Math.abs(vx)+round*6)/5)),inside);
  }
  const ox=(tx-x)/6,oy=(ty-y)/6;
  const a=clamp(Math.hypot(ox,oy)*2.2);
  if(a<.001){D[P.i+3]=0;continue}
  const xx=P.ix-.5+cos*ox-sin*oy,yy=P.iy-.5+sin*ox+cos*oy;
  const u=xx|0,v=yy|0,fx=xx-u,fy=yy-v;
  const n=(u+side*v)*4,l=n+side*4;
  for(let ch=0;ch<3;ch++){
    const c=lerp(lerp(src[n+ch],src[n+ch+4],fx),lerp(src[l+ch],src[l+ch+4],fx),fy);
    const lum=(.46+.54*ramp(y,topNow+1,topNow+23));
    const matte=lum*lerp([199,159,161][ch],[67,38,24][ch],iris);
    D[P.i+ch]=lerp(c,matte,shadow*(.74+.24*iris));
   }
  D[P.i+3]=255*a;
 }
 g.putImageData(pixels,0,0);
 ctx.drawImage(layer,sx,sy,side,side);
}
// Local coordinate motion only. The host applies the approved head transform,
// and suppresses unrelated idle blinks while it calls this function.
function paintEyes(ctx,id,t,art,weight=1){
 const older=id==='meltya';
 if((!older&&id!=='luminaria')||!(t>0&&t<(older?1.6:2)))return;
 let C=sprites.get(art);
 if(!C){C=makeCache(ctx,id,art);sprites.set(art,C)}
 const m=motion(older,t);
 if(weight<1)for(const key of Object.keys(m))m[key]*=weight;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 drawEye(ctx,C,id,0,m);drawEye(ctx,C,id,1,m);
 if(m.warm>.001){
  for(const [x,y] of [[444,229],[496,209]]) {
   ctx.save();ctx.translate(x,y);ctx.rotate(-.385);ctx.scale(20,11);
   const blush=ctx.createRadialGradient(0,0,0,0,0,1);
   blush.addColorStop(0,'#fa6577');blush.addColorStop(1,'#f8677300');
   ctx.globalAlpha*=.202*m.warm;ctx.fillStyle=blush;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
 }
 ctx.restore();
}
return Object.freeze({paintEyes});
})();

// pendant/index.mjs
const mod10 = (() => {
const {createActor,at} = mod2;
const {hand} = mod8;
const {gesture,tracks,ease} = mod7;
const {paintEyes} = mod9;
// TASK-00434. Both pendants share the same first second on the local clock.




function pendant(id,art,C){
 const older=id==='meltya',duration=tracks[id].duration;
 const h=hand(art,older,C),moving=createActor(id,h.base,C);
 const frame={x:0,y:0,s:1};
 let overlay;
 // Interpolate gesture displacements on interruption, never two sets of hands.
 return function render(ctx,clock,t,weight,rest){
  const s=gesture(id,t),R=ctx.canvas.width/1024;
  s.weight=weight;
  if(weight<1){
   const move=s.move;
   s.move=(x,y,rear)=>{const [X,Y]=move(x,y,rear);return [x+(X-x)*weight,y+(Y-y)*weight]};
   s.touch=s.touch.map((v,i)=>s.base.tip[i]+(v-s.base.tip[i])*weight);
   s.glint*=weight;s.speck*=weight;
  }
  const p=at(id,clock);
  if(older)Object.assign(p,{aa:1,ab:0,ac:0,ad:1});else p.pitch=0;
  p.lids=p.blink=0;
  const mix=ease(t,0,.103)*(1-ease(t,duration-.133,duration))*ease(weight,0,.21);
  if(mix<=0){rest(ctx,clock);return}
  let target=ctx;
  if(mix<1){
   // Only near contact onset/release: rejoin the neutral layer at identical
   // ambient time. The host target itself is never cleared or blended.
   if(!overlay||overlay.canvas.width!==ctx.canvas.width)overlay=C(ctx.canvas.width,ctx.canvas.height).getContext('2d');
   target=overlay;target.setTransform(R,0,0,R,0,0);
   target.clearRect(0,0,1024,1536);
   rest(target,clock);
   ctx.save();ctx.globalAlpha=1-mix;ctx.globalCompositeOperation='lighter';
   ctx.drawImage(target.canvas,0,0,1024,1536);ctx.restore();
   target.clearRect(0,0,1024,1536);
  }
  moving.draw(target,frame,p,{resolution:R});
  target.save();target.translate(older?p.chestX:p.shift,older?p.chestY:-p.chest);h.draw(target,s);target.restore();
  if(mix<1){
   ctx.save();ctx.globalAlpha=mix;ctx.globalCompositeOperation='lighter';
   ctx.drawImage(target.canvas,0,0,1024,1536);ctx.restore();
  }
  ctx.save();ctx.translate(p.hx,p.hy);paintEyes(ctx,id,t,art,weight);ctx.restore();
 }
}
return Object.freeze({pendant});
})();

// index.mjs
const mod11 = (() => {
const {motions,placement:baseLayout,stages} = mod2;
const {extra} = mod6;
const {pendant} = mod10;
// TASK-00443 v01. Browser module, no game imports. All times are seconds.




const clips=Object.freeze({
 polish:Object.freeze({id:'meltya',name:'ひと磨き',duration:1.60,trigger:'idle',priority:1,index:0}),
 shelf:Object.freeze({id:'meltya',name:'お目が高い',duration:.80,trigger:'shelfChanged',priority:2,index:1}),
 reserve:Object.freeze({id:'meltya',name:'お預かりします',duration:1.10,trigger:'reserved',priority:3,index:2}),
 imitate:Object.freeze({id:'luminaria',name:'お姉さまの真似',duration:2,trigger:'idle',priority:1,index:0}),
 align:Object.freeze({id:'luminaria',name:'星の時刻合わせ',duration:1.30,trigger:'entered',priority:2,index:1}),
 wander:Object.freeze({id:'luminaria',name:'迷子の一粒',duration:1.80,trigger:'idle',priority:1,index:2})
});
function check(id){if(!Object.hasOwn(motions,id))throw RangeError('unknown sister')}
function time(t){if(!Number.isFinite(t)||t<0)throw RangeError('nonnegative time in seconds required');return t}
function placement(id,orientation,offsetY=0,compact=false){
 let f=baseLayout(id,orientation);
 if(compact && id==='meltya' && orientation==='P'){
   const s=426/1383;
   f={x:107.5-512*s,y:565-1460*s,s,cx:107.5,foot:565,height:426};
 }
 if(!Number.isFinite(offsetY))throw RangeError('stage offset');
 return {...f,y:f.y+offsetY,foot:f.foot+offsetY};
}
function at(id,clockSec,action=null,elapsedSec=0){
 check(id);time(clockSec);
 if(action===null)return {id,clockSec,action:null,elapsedSec:0,weight:1};
 if(!Object.hasOwn(clips,action)||clips[action].id!==id)throw RangeError('invalid sister/action');
 if(!Number.isFinite(elapsedSec))throw RangeError('elapsed time');
 return elapsedSec<0||elapsedSec>=clips[action].duration?at(id,clockSec):{id,clockSec,action,elapsedSec,weight:1};
}
function make(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function createActor(id,art,makeCanvas=make){
 check(id);
 if((art.naturalWidth||art.width)!==1024||(art.naturalHeight||art.height)!==1536)throw RangeError('1024 x 1536 RGBA Art required');
 let rest=extra(id,art,makeCanvas),first,ctx=makeCanvas(1,1).getContext('2d');
 function draw(dest,{x,y,s},pose,{shadow=false,resolution=1/s}={}){
   if(pose===null)return; // Ownership transferred to the existing screen.
   if(!ctx)throw Error('actor disposed');
   if(pose.id!==id||![x,y,s,resolution].every(Number.isFinite)||s<=0||resolution<=0)throw RangeError('actor or transform');
   const {clockSec:clock,elapsedSec:t,action:key,weight:w}=pose;
   if(key!==null&&(!Object.hasOwn(clips,key)||clips[key].id!==id))throw RangeError('clip');
   // Even width ensures a truthful 2:3 aspect ratio at every scale.
   const W=Math.max(2,2*Math.ceil(512*Math.min(1,s*resolution))), R=W/1024;
   if(ctx.canvas.width!==W){ctx.canvas.width=W;ctx.canvas.height=W*1.5}
   ctx.setTransform(R,0,0,R,0,0);
   ctx.clearRect(0,0,1024,1536);
   if(key===null||w<=0||t<=0||t>=clips[key].duration)rest(ctx,clock);
   else if(clips[key].index===0){
     first??=pendant(id,art,makeCanvas);
     first(ctx,clock,t,w,rest);
   }else rest(ctx,clock,clips[key].index,t,w);
   dest.save();dest.translate(x,y);dest.scale(s,s);
   if(shadow)motions[id].shadow(dest);
   dest.drawImage(ctx.canvas,0,0,1024,1536);
   dest.restore();
 }
 return {id,draw,pose:(clock,action=null,elapsed=0)=>at(id,clock,action,elapsed),
    layout:(orientation,offsetY=0,compact=false)=>placement(id,orientation,offsetY,compact),
    duration:motions[id].duration,dispose(){ctx=rest=first=art=null}};
}

// Instantiate once per screen visit. No transaction, RNG, scheduling or input
// consumption. Results only indicate whether a new decorative cue was accepted.
const recoverySec=.12;
function createController(id){
 check(id);
 let last=0,active=null,release=null,next=null,hidden=false,closed=false,entered=false;
 function advance(now){
  time(now);
  if(now<last)throw RangeError('monotonic screen seconds required');
  last=now;
  if(release&&now-release.start>=recoverySec-1e-10){
   active=next?{key:next,start:release.start+recoverySec}:null;
   next=null;release=null;
  }
  if(active&&now-active.start>=clips[active.key].duration-1e-10)active=null;
 }
 function stop(now){
  if(active){
   release={...active,start:now,t:now-active.start};
   active=null;
  }
  next=null;
 }
 function event(now,type,detail={}){
  advance(now);
  if(closed)return false;
  if(type==='leave'||type==='legacy'){
   active=next=release=null;hidden=true;closed=type==='leave';return false;
  }
  if(type==='resume'){hidden=false;return false}
  if(type==='entered'){
   if(entered)return false;
   entered=true;
  }
  if(hidden)return false;
  if(type==='input'||type==='cancel'||type==='pending'||type==='unreserve'){
   stop(now);return false;
  }
  let key=null;
  if(id==='meltya'){
   if(type==='idle')key='polish';
   if(type==='shelfChanged'&&detail.changed===true)key='shelf';
   if(type==='reserved'&&detail.committed===true&&detail.adding===true)key='reserve';
  }else{
   if(type==='entered')key='align';
   if(type==='idle'&&['imitate','wander'].includes(detail.key))key=detail.key;
  }
  if(!key)return false;
  const priority=clips[key].priority;
  if(release){
   if(priority===1||key===release.key||next&&priority<=clips[next].priority)return false;
   next=key;return true;
  }
  if(active){
   if(priority<=clips[active.key].priority)return false;
   stop(now);next=key;return true;
  }
  active={key,start:now};return true;
 }
 function sample(now,ambientSec=now){
  advance(now);time(ambientSec);
  if(hidden||closed)return null;
  if(release){
   const x=Math.min(1,(now-release.start)/recoverySec);
   const pose=at(id,ambientSec,release.key,release.t);
   pose.weight=1-x*x*(3-2*x);
   return pose;
  }
  return active?at(id,ambientSec,active.key,Math.max(0,now-active.start)):at(id,ambientSec);
 }
 return {event,sample};
}
return Object.freeze({stages:stages,clips,placement,at,createActor,recoverySec,createController});
})();
globalThis.SisterMotion443 = mod11;
})();
