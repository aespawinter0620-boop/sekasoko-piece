// Adopted actor motion, with one explicit presentation clock.
const SisterMotion080=(()=>{
const meltya=(()=>{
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


return {duration,texture,grid,rigPoint,shadow,back,front:setPose,cue,span,reference,sample};})();
const luminaria=(()=>{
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


return {duration,texture,grid,rigPoint,shadow,back,front:front,cue,span,reference,sample};})();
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

return {motions,stages,placement,at,createActor};})();
