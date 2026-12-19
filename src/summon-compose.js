// Adopted 00396 / 00397 compositors with one shared logical transform.
/* 2x sprite sheet draws, in the display coordinate system used by 00367.
   assets maps file names to decoded images plus bgP, bgL, lumi, hero. */
function composeNormal386(c,layout,assets,key,options={}){
 const dir=key.charAt(0),g=layout.geometry[dir],[w,h]=g.display,P=dir==='P',s=P?1:316/492
 if(!layout.scenes[key])throw Error('Unknown scene '+key)
 function grad(stops){let v=c.createLinearGradient(0,0,0,h);stops.forEach((col,i)=>v.addColorStop(i/(stops.length-1),col));return v}
 function tint(col){c.fillStyle=col;c.fillRect(0,0,w,h)}
 function disk(x,y,a,b,start,end){c.save();c.translate(x,y);c.scale(a,b);let z=c.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,start);z.addColorStop(1,end);c.fillStyle=z;c.fillRect(-1,-1,2,2);c.restore()}
 c.save()
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 for(const id of layout.scenes[key]){
  c.save()
  if(id==='@temple'){if(!options.noTemple)c.drawImage(assets['bg'+dir],0,0,w,h)}
  else if(id==='@contact'){
   disk(P?164:292,P?631:366,P?165:122,P?15:12,'#08182a94','#09132800')
  }else if(id.startsWith('@lumi')||id==='@hero'){
    if(!options.noActors){
      let hero=id==='@hero',a=hero?'hero':'lumi',r=hero?g.art:g.summoner,box=hero?g.artCrop:g.lumiCrop
      if(id!=='@lumi'){c.shadowColor=hero?'#fff2bd':id==='@lumi2'?'#8dbfff':'#ffe5c8';c.shadowBlur=(hero?17:id==='@lumi2'?14:7)*c.canvas.width/(w*2)}
      if(options.actor)options.actor(c,a,box,r);else c.drawImage(assets[a],...box,...r)
    }
  }else{
    let t=layout.parts[id];c.globalCompositeOperation=t.blend
    if(id.endsWith('_core')){let [x,y]=g.star,point=options.star||g.star;c.translate(point[0]-x,point[1]-y)}
    if(options.drawPart)options.drawPart(c,t,id,assets[t.file]);else c.drawImage(assets[t.file],...t.src,...t.dst)
  }
  c.restore()
 }
 c.restore()
}

/* 2x sprite sheet draws, in the display coordinate system used by 00367.
   assets maps file names to decoded images plus bgP, bgL, lumi, hero. */
function composeSpecial386(c,layout,assets,key,options={}){
 const dir=key.charAt(0),g=layout.geometry[dir],[w,h]=g.display,P=dir==='P',s=P?1:316/492
 if(!layout.scenes[key])throw Error('Unknown scene '+key)
 function grad(stops){let v=c.createLinearGradient(0,0,0,h);stops.forEach((col,i)=>v.addColorStop(i/(stops.length-1),col));return v}
 function tint(col){c.fillStyle=col;c.fillRect(0,0,w,h)}
 function disk(x,y,a,b,start,end){c.save();c.translate(x,y);c.scale(a,b);let z=c.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,start);z.addColorStop(1,end);c.fillStyle=z;c.fillRect(-1,-1,2,2);c.restore()}
 c.save()
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 for(const id of layout.scenes[key]){
  c.save()
  if(id==='@temple'){if(!options.noTemple)c.drawImage(assets['bg'+dir],0,0,w,h)}
  else if(id.startsWith('@shade')){
   let t=+id.slice(-1);tint('#050423'+['','2e','85','66','57'][t])
   tint(grad(['#05042050','#05042008','#00072000',t===1?'#00031b58':'#07001788']))
   let v=c.createRadialGradient(w*.49,h*.4,w*.18,w*.49,h*.42,Math.max(w,h)*.64);['#0b021000','#09011908','#00001350'].forEach((s,i)=>v.addColorStop(i/2,s));tint(v)
  }else if(id==='@contact'){
   disk(P?164:292,P?631:366,P?165:122,P?15:12,'#08182a94','#09132800')
  }else if(id.startsWith('@lumi')||id==='@hero'){
    if(!options.noActors){
      let hero=id==='@hero',a=hero?'hero':'lumi',r=hero?g.art:g.summoner,box=hero?g.artCrop:g.lumiCrop
      if(id!=='@lumi'){c.shadowColor=hero?'#fff2bd':id==='@lumi2'?'#8dbfff':'#ffe5c8';c.shadowBlur=(hero?17:id==='@lumi2'?14:7)*c.canvas.width/(w*2)}
      if(options.actor)options.actor(c,a,box,r);else c.drawImage(assets[a],...box,...r)
    }
  }else{
    let t=layout.parts[id];c.globalCompositeOperation=t.blend
    if(id.endsWith('_core')){let [x,y]=g.star,point=options.star||g.star;c.translate(point[0]-x,point[1]-y)}
    if(options.drawPart)options.drawPart(c,t,id,assets[t.file]);else c.drawImage(assets[t.file],...t.src,...t.dst)
  }
  c.restore()
 }
 c.restore()
}

