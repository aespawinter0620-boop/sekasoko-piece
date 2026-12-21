// Adopted common display primitives. Gameplay remains in Engine.
(function(root){
'use strict'
function view(canvas,orientation,images,sourceRects,options={}){
 const P=orientation==='P', F=P?'P':'L',W=options.width||(P?390:844),H=options.height||(P?844:390),dpr=options.dpr||2
 canvas.width=W*dpr;canvas.height=H*dpr
 let c=canvas.getContext('2d'); c.scale(dpr,dpr);c.imageSmoothingQuality='high';c.lineCap='round';c.lineJoin='round'
 const jp='"Noto Serif CJK JP","Yu Mincho","Hiragino Mincho ProN",serif',rom='"Cormorant Garamond","Times New Roman",serif',sans='"Noto Sans CJK JP","Yu Gothic","Meiryo",sans-serif',num='"Lora",Georgia,serif'
 const U='#fff2d3',G='#f0cf88',C='#8ee5ff',S='#c8d5e2',A='#a2f2d5',K='#090f1c',TAU=2*Math.PI
 const backdrop=window.HudCorrection?.canvas(canvas,W,H,dpr);let paintingBackground=false;
 let foregroundBottom=0;const bound=(y,h=0)=>{if(!paintingBackground){foregroundBottom=Math.max(foregroundBottom,Math.min(H,y+h));if(backdrop)backdrop.bottom=foregroundBottom;}};
 function background(fn){if(!backdrop){fn(c);return;}const front=c;paintingBackground=true;c=backdrop.context;c.save();c.globalAlpha=front.globalAlpha;c.globalCompositeOperation=front.globalCompositeOperation;c.filter=front.filter;try{fn(c);}finally{c.restore();c=front;paintingBackground=false;}}
 const hits=[],safe=[],icons=[],layers={},gems=[],parts=[]
 let scope='ui'
 const allowed=key=>!(options.hide||[]).includes(key)
 function layer(key,fn){let previous=scope;scope=key;layers[key]=true;c.save();if(!allowed(key))c.globalAlpha=0;fn();c.restore();scope=previous}
 function hit(id,label,x,y,w,h){hits.push({id,label,box:[x,y,w,h]})}
 function protect(id,...box){safe.push({id,box})}
 function lin(x,y,u,v,...colors){let f=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>f.addColorStop(i/(colors.length-1),s));return f}
 const ver=(y,h,...v)=>lin(0,y,0,y+h,...v)
 function rect(x,y,w,h,f){bound(y,h);c.fillStyle=f;c.fillRect(x,y,w,h)}
 function fade(x,y,w,h,...colors){c.save();c.translate(x,y);c.scale(w,h);let f=c.createRadialGradient(0,0,0,0,0,1);colors.forEach((s,i)=>f.addColorStop(i/(colors.length-1),s));rect(-1,-1,2,2,f);c.restore()}
 function t(s,x,y,z,col=U,font=jp,wt=700,align='center',ls=0,max=9999){
   if(!allowed('text'))return
   c.save();c.font=wt+' '+z+'px '+font;c.letterSpacing=ls+'px';c.textAlign=align;c.fillStyle=col
   bound(y,z);const m=c.measureText(String(s));c.fillText(String(s),x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,max);c.restore()
 }
 const note=(s,x,y,z=12,col=S,align='center',max=9999)=>t(s,x,y,z,col,sans,500,align,0,max)
 const en=(s,x,y,z=12,col=G,ls=2)=>t(s,x,y,z,col,rom,700,'center',ls)
 const nm=(s,x,y,z,col=U,align='center',max=9999)=>t(s,x,y,z,col,num,700,align,0,max)
 const fmt=n=>typeof n==='number'?n.toLocaleString('en-US'):String(n)
 function paint(p,f,stroke,width=.75){if(f){c.fillStyle=f;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}}
 function circle(x,y,r,f,stroke,width){bound(y,r);let p=new Path2D();p.arc(x,y,r,0,TAU);paint(p,f,stroke,width)}
 function dia(x,y,r,col=G){c.save();c.translate(x,y);c.rotate(Math.PI/4);rect(-r*.71,-r*.71,r*1.42,r*1.42,col);c.restore()}
 function line(x,y,w,col='#bd9a5c',h=.7){rect(x,y,w,h,lin(x,0,x+w,0,col+'00',col,col,col+'00'))}
 function rule(x,y,w){line(x,y,w);dia(x+w/2,y,3);dia(x+w/2-8,y,1.3);dia(x+w/2+8,y,1.3)}
 function edge(x,y,w,h,a=7){let p=new Path2D();p.moveTo(x+a,y);p.lineTo(x+w-a,y);p.lineTo(x+w,y+a);p.lineTo(x+w,y+h-a);p.lineTo(x+w-a,y+h);p.lineTo(x+a,y+h);p.lineTo(x,y+h-a);p.lineTo(x,y+a);p.closePath();return p}
 function pic(k,x,y,w,h){bound(y,h);c.drawImage(images[k],x,y,w,h)}
 function fit(k,x,y,w,h,gravity=.5){bound(y,h);let i=images[k];if(!i)return;let [sx,sy,sw,sh]=sourceRects[k]||[0,0,i.naturalWidth,i.naturalHeight],a=Math.min(w/sw,h/sh),u=sw*a,v=sh*a,X=x+(w-u)/2,Y=y+(h-v)*gravity;c.drawImage(i,sx,sy,sw,sh,X,Y,u,v);icons.push({layer:scope,key:k,box:[X,Y,u,v]})}
 function shade(fn,b=5,col='#000c',y=1){c.save();c.shadowColor=col;c.shadowOffsetY=y*dpr;c.shadowBlur=b*dpr;fn();c.restore()}
 function plate(x,y,w,h,style=0,a=8,inner=false){bound(y,h);
   let fg=style===1?['#144b69','#112e4e','#08172c']:['#17273df5','#0c172bf8','#070e1cf9']
   let border=style===1?['#fff3bd','#e5b765','#b4914d','#ffdb78']:['#d2b578','#85632e','#75603c','#c5a05a']
   paint(edge(x,y,w,h,a),ver(y,h,...fg),ver(y,h,...border),style===1?1.4:.95)
   if(inner)paint(edge(x+3,y+3,w-6,h-6,a-1),null,'#ebd79c61',.65)
   line(x+3,y,w-6,style===1?'#fffac1':'#f7d798')
 }
 function frame(x,y,w,h,sz=36){let a=Math.round(sz*350/260),b=Math.round(sz*52/260),d=Math.round(sz*76/260)
   pic('corner',x,y,sz,a);pic('tr',x+w-sz,y,sz,a);pic('bl',x,y+h-a,sz,a);pic('br',x+w-sz,y+h-a,sz,a)
   for(let [k,Y] of [['topedge',y],['bottomedge',y+h-b]])pic(k,x+sz,Y,w-2*sz,b)
   for(let [k,X] of [['leftedge',x],['rightedge',x+w-d]]){let m=Math.min(h-a*2-1,Math.round(sz*264/260)),z=(h-2*a-m)/2
     c.drawImage(images[k],0,0,76,260,X,y+a,d,z);c.drawImage(images[k],0,260,76,264,X,y+a+z,d,m);c.drawImage(images[k],0,524,76,260,X,y+a+z+m,d,z)}
 }
 function panel(x,y,w,h,d=35){parts.push({id:'royal-frame',box:[x,y,w,h],corner:d});shade(()=>rect(x+3,y+3,w-6,h-6,'#03101e'),9);c.save();c.beginPath();c.rect(x+3,y+3,w-6,h-6);c.clip();let l=Math.max(w,h);pic('floor',x+(w-l)/2,y+(h-l)/2,l,l);rect(x,y,w,h,ver(y,h,'#14233bdc','#08152beb','#060d1bea'));c.restore();frame(x,y,w,h,d)}
 function btn(id,s,x,y,w,h,primary=false,z=16){
   hit(id,s,x,y,w,h);layer('actions',()=>{shade(()=>plate(x,y,w,h,primary?1:0,8,true),4)
   if(primary){fade(x+w/2,y+h*.47,w*.57,h*.52,'#4272a25f','#2b557100');for(let a of [x+6,x+w-6]){dia(a,y+h/2,4,'#ba803c');dia(a,y+h/2,2.6,'#fff4c2')}}
   shade(()=>t(s,x+w/2,y+h/2,z,primary?'#fff1cb':'#f1dfb9',jp,700,'center',1,w-19),2)})
 }
 function tag(s,x,y,w,col=G,z=11,h=21){paint(edge(x,y,w,h,4),'#041020cd',col+'bb',.7);t(s,x+w/2,y+h/2,z,col,sans,600,'center',0,w-6)}
 function bg(k,top=0,bot=0){if(backdrop){c.clearRect(0,0,W,H);foregroundBottom=0;backdrop.bottom=0;}background(()=>{pic(k+F,0,0,W,H);if(top)rect(0,0,W,top,ver(0,top,'#040b1bf2','#060e2090','#040c1d00'));if(bot)rect(0,H-bot,W,bot,ver(H-bot,bot,'#050e2000','#071021ca','#020b1bfa'))});}
 function gem(x,y,h=25){gems.push({center:[x,y],visibleHeight:h});layer('wd',()=>{fade(x,y,h*.88,h*.88,'#59d2ff88','#56b3ff00');fit('wd',x-h*.5,y-h*.5,h,h)})}
 function cash(x,y,value,w=139){parts.push({id:'balance',box:[x,y,w,35]});layer('balance',()=>{plate(x,y,w,35,0,7);gem(x+19,y+17,24);nm(fmt(value),x+w-40,y+17,18,U,'right',w-76);en('WD',x+w-21,y+18,13,G,.3)})}
 function numberLabel(x,y,v,label,w=304){note(label,x,y,13,S,'left');nm(fmt(v),x+w-37,y,21,U,'right',Math.min(113,w-45-13*label.length));en('WD',x+w-15,y+1,15,G,0)}
 function star(x,y,a=5,col='#fff4ca'){let p=new Path2D();p.moveTo(x,y-a);p.quadraticCurveTo(x+.5,y-.5,x+a*.68,y);p.quadraticCurveTo(x+.5,y+.5,x,y+a);p.quadraticCurveTo(x-.5,y+.5,x-a*.68,y);p.quadraticCurveTo(x-.5,y-.5,x,y-a);paint(p,col)}
 function orbit(x,y,r,qty=18,glow='#459def'){
   fade(x,y,r*1.52,r*1.52,glow+'8a',glow+'31',glow+'00')
   for(let a of [1,.945,.74])circle(x,y,r*a,null,a===1?'#e7bc7780':'#efd79844',.65)
   for(let i=0;i<60;i++){let a=i*TAU/60;c.save();c.translate(x,y);c.rotate(a);rect(-.43,-r*.94,.86,i%5?2.6:5,'#e5ca8867');c.restore()}
   for(let i=0;i<qty;i++){let a=i*2.4,d=(.74+(i*27%19)/35)*r,X=x+d*Math.cos(a),Y=y+d*Math.sin(a);if(i%4===0)star(X,Y,3+i%6);else circle(X,Y,.65+i%3*.22,i%2?'#ffffd6cc':'#a6e6ffbe')}
   for(let i=0;i<4;i++)dia(x+Math.cos(i*Math.PI/2)*r,y+Math.sin(i*Math.PI/2)*r,3)
 }
 function fig(item,x,y,w,h,base=false){
   if(base){let b=Math.min(w*.95,h*.94);layer('stands',()=>fit('base'+item.rank,x+(w-b)/2,y+h-b*.58,b,b*.59,1));h-=b*.22}
   layer('pieces',()=>{fade(x+w/2,y+h*.65,w*.62,h*.64,'#5da5db35','#567cd700');shade(()=>fit(item.asset,x,y,w,h,1),3)})
 }
 function topbar(title,sub,b,bal){let a=P?16:24;btn('back','‹  '+b,a,16,73,37,false,13);if(P)t(title,99,34,19,U,jp,700,'left',0,132);else{t(title,115,33,21,U,jp,700,'left',1);en(sub,422,35,15,G,2.8)}if(bal!=null)cash(W-a-135,17,bal,135)}
 function report(){return {orientation:F,unit:'CSS px',viewport:[W,H],hits,protected:safe,gems,parts,images:icons,layers:[...new Set(['text',...Object.keys(layers)])]}}
 return {c,background,P,F,W,H,images,jp,rom,sans,num,U,G,C,S,A,K,lin,ver,rect,fade,t,note,en,nm,fmt,paint,circle,dia,line,rule,edge,pic,fit,shade,plate,frame,panel,btn,tag,bg,gem,cash,numberLabel,star,orbit,fig,topbar,layer,hit,protect,report}
}
root.RoyalUI={view}
})(window)

